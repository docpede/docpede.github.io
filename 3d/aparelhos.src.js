// MacBook e iPhone 3D no lugar das molduras desenhadas do site.
// Modelos "MacBook Pro PROLED XDR" e "iPhone 17 Pro" de Ranguel (Sketchfab), CC BY 4.0, adaptados.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const G = Math.PI / 180;
const lim = (v) => Math.min(1, Math.max(0, v));
const suave = (v) => v * v * (3 - 2 * v);
const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer, cena, camera;
const MAX = 2800; // maior lado desenhado
let TW = 16, TH = 16; // tamanho atual do desenho (só cresce)
const EIXO_X = new THREE.Vector3(1, 0, 0);
const DOBRADICA = new THREE.Vector3(0, 0.00016, -0.10546);

function preparar() {
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(1);
  renderer.setSize(TW, TH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  cena = new THREE.Scene();
  cena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.7;
  const luz = (cor, forca, x, y, z) => { const l = new THREE.DirectionalLight(cor, forca); l.position.set(x, y, z); cena.add(l); };
  luz(0xffffff, 1.9, -3, 4, 5);
  luz(0xbfd4ff, 2.6, 5, 2, -2);
  luz(0xffe2c4, 1.1, -5, -1, -3);
  camera = new THREE.PerspectiveCamera(20, 1, 0.05, 20);
}

/* ---------- telas ---------- */
function retangulo(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

function telaNova(w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return { cv, c: cv.getContext('2d'), t };
}

function barraDoMac(c, W) {
  c.fillStyle = '#000'; c.fillRect(0, 0, W, 38);
  c.fillStyle = 'rgba(255,255,255,.75)'; c.font = '600 17px Manrope, system-ui, sans-serif'; c.textBaseline = 'middle';
  c.textAlign = 'left'; c.fillText('docpede', 30, 20);
  c.textAlign = 'right'; c.fillText(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), W - 30, 20);
}

// o quadro ocupa a tela toda, sem o menu lateral, para dar para ler
function telaQuadro(img, perto) {
  const tela = telaNova(1512, 996), c = tela.c;
  const k = img.naturalWidth / 1440;
  c.imageSmoothingQuality = 'high';
  c.fillStyle = '#FAFCFB'; c.fillRect(0, 0, 1512, 996);
  const larg = perto || window.innerWidth < 900 ? 834 : 1128; // 834 = três colunas inteiras
  c.drawImage(img, 292 * k, 0, larg * k, larg * 958 / 1512 * k, 0, 38, 1512, 958);
  barraDoMac(c, 1512);
  tela.t.needsUpdate = true;
  return tela;
}

function telaVideo(video) {
  const tela = telaNova(1512, 996), c = tela.c;
  const capa = new Image(); capa.src = video.poster;
  tela.pintar = () => {
    const fonte = video.readyState >= 2 ? video : (capa.complete && capa.naturalWidth ? capa : null);
    c.fillStyle = '#FAFCFB'; c.fillRect(0, 0, 1512, 996);
    if (fonte) c.drawImage(fonte, 0, 38, 1512, 945);
    barraDoMac(c, 1512);
    tela.t.needsUpdate = true;
  };
  capa.onload = tela.pintar; tela.pintar();
  return tela;
}

function telaCelular(img) {
  const tela = telaNova(560, 1214), c = tela.c;
  c.fillStyle = '#000'; c.fillRect(0, 0, 560, 1214);
  c.save(); retangulo(c, 0, 0, 560, 1214, 92); c.clip();
  c.fillStyle = '#fff'; c.fillRect(0, 0, 560, 1214);
  // cobre a tela mantendo o topo; a faixa de cima fica para a ilha
  c.translate(560, 0); c.scale(-1, 1); // o UV do aparelho girado é espelhado
  const faixa = 62, k = Math.max(560 / img.naturalWidth, (1214 - faixa) / img.naturalHeight);
  c.drawImage(img, (560 - img.naturalWidth * k) / 2, faixa, img.naturalWidth * k, img.naturalHeight * k);
  c.restore();
  c.fillStyle = '#000'; retangulo(c, 280 - 80, 16, 160, 44, 22); c.fill();
  tela.t.needsUpdate = true;
  return tela;
}

const carregada = (img) => new Promise((ok, erro) => {
  img.loading = 'eager';
  if (img.complete && img.naturalWidth) return ok(img);
  img.addEventListener('load', () => ok(img), { once: true });
  img.addEventListener('error', erro, { once: true });
});

/* ---------- modelos ---------- */
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = {};
function modelo(url) { return cache[url] || (cache[url] = loader.loadAsync(url).then((g) => g.scene)); }

function materiais(raiz, tela) {
  const teclas = [];
  raiz.traverse((o) => {
    if (!o.isMesh || o.userData.fundo) return;
    const n = o.material.name;
    if (n === 'OLED') o.material = new THREE.MeshBasicMaterial({ name: n, map: tela.t, toneMapped: false, side: THREE.DoubleSide });
    else if (n === 'Glass' || n === 'Display glass' || n === 'Display glass nanotexture') {
      o.material = o.material.clone(); o.material.opacity = 0.05;
    } else if (n === 'Apple logo') { o.material = o.material.clone(); o.material.emissiveIntensity = 0.12; }
    else if (n === 'Backlight') o.visible = false;
    // as teclas do arquivo só têm as letras; o corpo preto de cada uma é desenhado aqui
    else if (n === 'Keycap') teclas.push(o);
    else if (n === 'Black anodized aluminum') o.material = new THREE.MeshStandardMaterial({ name: n, color: 0x0b0b0d, roughness: 0.7, metalness: 0.2, envMapIntensity: 0.35, side: THREE.DoubleSide });
    else if (n === 'Camera lens' || n === 'Camera frame') o.material = new THREE.MeshBasicMaterial({ name: n, color: 0x050507 });
  });
  teclas.forEach((o) => {
    const corpo = o.clone(); corpo.userData.fundo = true;
    corpo.material = new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.55, metalness: 0, envMapIntensity: 0.3, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    o.parent.add(corpo); o.renderOrder = 2;
  });
}

/* ---------- uma vista = um aparelho num canvas 2D ---------- */
const vistas = new Set();
let rodando = false, rato = { x: 0, y: 0 };

class Vista {
  constructor(el, tipo, raiz, tela, op) {
    this.el = el; this.tipo = tipo; this.tela = tela; this.op = op || {};
    this.canvas = document.createElement('canvas'); this.canvas.className = 'ap-3d'; this.canvas.setAttribute('aria-hidden', 'true');
    this.ctx = this.canvas.getContext('2d');
    el.appendChild(this.canvas);
    const obj = raiz.clone(true); materiais(obj, tela);
    this.giro = new THREE.Group(); this.giro.add(obj);
    if (tipo === 'mac') {
      this.tampa = obj.getObjectByName('Lid');
      // a compressão mexe na origem da peça: gira em torno da dobradiça original
      this.tampaPos = this.tampa.position.clone(); this.tampaQuat = this.tampa.quaternion.clone();
      // centro do notebook aberto
      obj.position.set(0, -0.092, 0.045);
      this.larg = 0.318; this.alt = 0.236;
    } else {
      obj.rotation.y = Math.PI; // o arquivo do celular vem de costas
      this.larg = 0.074; this.alt = 0.151;
    }
    this.atual = null; this.visivel = false; this.sujo = true;
    this.inicio = 0; // para as entradas por tempo (abas)
    this.fixo = null; // quando outra animação comanda (cena do problema)
  }

  // 0 = entrando, 1 = no lugar
  entrada() {
    if (calmo) return 1;
    if (this.fixo !== null) return this.fixo;
    if (this.op.porTempo) return this.inicio ? lim((performance.now() - this.inicio) / 1500) : 0;
    const r = this.el.getBoundingClientRect(), h = window.innerHeight;
    return lim((h - r.top) / Math.min(h * 0.85, r.height + h * 0.35));
  }

  alvo() {
    return this.pose(this.entrada(), calmo ? 0 : rato.x, calmo ? 0 : rato.y);
  }

  pose(e, mx, my) {
    const k = suave(e);
    if (this.tipo === 'mac') {
      const abre = suave(lim((e - 0.08) / 0.82));
      return { e, tampa: -1.5 - 106.5 * abre, ry: (1 - k) * -24 + mx * 2.5, rx: 7 + (1 - k) * 15 - my * 1.5, z: 0.9 + 0.1 * k };
    }
    const lado = this.op.lado || -1;
    return { e, tampa: 0, ry: lado * (1 - k) * (this.op.giro || 150) + mx * 6 + lado * -5, rx: (1 - k) * 14 - my * 4 + 2, z: 0.84 + 0.16 * k };
  }

  posicionar(t) {
    if (this.tampa) {
      const q = new THREE.Quaternion().setFromAxisAngle(EIXO_X, (t.tampa + 110) * G);
      this.tampa.position.copy(this.tampaPos).sub(DOBRADICA).applyQuaternion(q).add(DOBRADICA);
      this.tampa.quaternion.copy(q).multiply(this.tampaQuat);
    }
    this.giro.rotation.set(t.rx * G, t.ry * G, 0);
  }

  // Enquadra a posição atual: o aparelho fica o maior possível e nunca encosta na borda.
  enquadrar(w, h, z) {
    const dist = this.alt * 7;
    camera.clearViewOffset();
    camera.fov = 2 * Math.atan(this.alt * 1.6 / 2 / dist) / G;
    camera.aspect = w / h; camera.position.set(0, 0, dist); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const p = this.ponto || (this.ponto = new THREE.Vector3());
    this.giro.updateMatrixWorld(true);
    this.giro.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox;
      for (let i = 0; i < 8; i++) {
        p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).project(camera);
        x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
      }
    });
    const s = Math.min(1.94 / (x1 - x0), 1.94 / (y1 - y0)) * z; // z <= 1: aproximação da entrada
    const lw = w / s, lh = h / s;
    camera.setViewOffset(w, h, (((x0 + x1) / 2 + 1) / 2) * w - lw / 2, ((1 - (y0 + y1) / 2) / 2) * h - lh / 2, lw, lh);
    camera.updateProjectionMatrix();
  }

  medir() {
    const l = this.canvas.offsetWidth, a = this.canvas.offsetHeight;
    if (!l || !a) return [0, 0];
    // desenha com o dobro de pontos (ou mais) e o navegador reduz: texto nítido
    const d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    const k = Math.min(d, MAX / l, MAX / a);
    return [Math.round(l * k), Math.round(a * k)];
  }

  // devolve true enquanto ainda há movimento
  passo() {
    const a = this.alvo(), t = this.atual || (this.atual = Object.assign({}, a));
    let mexe = false;
    for (const c of ['tampa', 'ry', 'rx', 'z']) {
      const d = a[c] - t[c];
      if (Math.abs(d) > 0.02 * (c === 'z' ? 0.05 : 1)) { t[c] += d * 0.14; mexe = true; } else t[c] = a[c];
    }
    if (this.tela.pintar && this.video && !this.video.paused) { this.tela.pintar(); mexe = true; this.sujo = true; }
    const emTempo = this.op.porTempo && this.inicio && a.e < 1;
    const [w, h] = this.medir();
    if (!w || !h) return false;
    if (mexe || emTempo || this.sujo || this.canvas.width !== w || this.canvas.height !== h) this.desenhar(w, h);
    return mexe || emTempo;
  }

  desenhar(w, h) {
    const t = this.atual;
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    if (w > TW || h > TH) { TW = Math.max(TW, w); TH = Math.max(TH, h); renderer.setSize(TW, TH, false); }
    this.posicionar(t);
    this.enquadrar(w, h, t.z);
    cena.add(this.giro);
    renderer.setViewport(0, TH - h, w, h); renderer.setScissor(0, TH - h, w, h); renderer.setScissorTest(true);
    renderer.clear();
    renderer.render(cena, camera);
    cena.remove(this.giro);
    this.ctx.clearRect(0, 0, w, h);
    this.ctx.imageSmoothingQuality = 'high';
    this.ctx.drawImage(renderer.domElement, 0, 0, w, h, 0, 0, w, h);
    this.sujo = false;
    if (!this.pronta) {
      this.pronta = true; this.el.classList.add('em3d');
      // a classe muda o tamanho da caixa: redesenha depois do novo layout
      requestAnimationFrame(() => requestAnimationFrame(() => { this.sujo = true; acordar(); }));
    }
  }
}

function acordar() { if (!rodando) { rodando = true; requestAnimationFrame(volta); } }
function volta() {
  let mexe = false;
  vistas.forEach((v) => { if (v.visivel && v.ativa()) mexe = v.passo() || mexe; });
  if (mexe) requestAnimationFrame(volta); else rodando = false;
}
Vista.prototype.ativa = function () {
  if (!this.op.porTempo) return true;
  return this.inicio > 0 || !this.pronta;
};

export async function montarAparelhos(base) {
  preparar();
  const olho = new IntersectionObserver((es) => {
    es.forEach((e) => vistas.forEach((v) => { if (v.el === e.target) { v.visivel = e.isIntersecting; v.sujo = true; } }));
    acordar();
  }, { rootMargin: '10% 0px' });
  const tamanho = new ResizeObserver(() => { vistas.forEach((v) => (v.sujo = true)); acordar(); });
  const nova = (v) => { vistas.add(v); olho.observe(v.el); tamanho.observe(v.canvas); return v; };

  // abas do produto: cada aparelho entra quando a sua aba é aberta
  const porAba = (v, el) => {
    const dono = el.parentElement.classList.contains('vis-marca') ? el : el.closest('.vis-cena');
    let estava = false;
    const ver = () => {
      const agora = dono.classList.contains('ativa') && (dono === el ? el.closest('.vis-cena').classList.contains('ativa') : true);
      if (agora && !estava) { v.inicio = performance.now(); v.atual = null; acordar(); }
      estava = agora;
    };
    const mo = new MutationObserver(ver);
    mo.observe(dono, { attributes: true, attributeFilter: ['class'] });
    if (dono === el) mo.observe(el.closest('.vis-cena'), { attributes: true, attributeFilter: ['class'] });
    // a primeira aba só anima quando entra na tela
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); ver(); v.sujo = true; acordar(); } }, { threshold: 0.2 }).observe(el.closest('.vis-palco'));
  };

  // celulares
  const fones = Array.from(document.querySelectorAll('.fone'));
  const iphone = await modelo(base + 'iphone.glb');
  for (const [i, el] of fones.entries()) {
    const img = el.querySelector('img');
    carregada(img).then(() => {
      const aba = !!el.closest('.vis-cena');
      const irmaos = Array.from(el.parentElement.querySelectorAll(':scope > .fone'));
      const v = nova(new Vista(el, 'fone', iphone, telaCelular(img), {
        porTempo: aba,
        lado: el.closest('.dupla') && irmaos.indexOf(el) === 1 ? 1 : -1,
        giro: el.parentElement.classList.contains('vis-marca') ? 360 : 150,
      }));
      if (aba) porAba(v, el);
    }).catch(() => {});
  }

  // notebooks
  const macbook = await modelo(base + 'macbook.glb');
  document.querySelectorAll('.visor .tela').forEach((el) => {
    carregada(el.querySelector('img')).then((img) => {
      const v = nova(new Vista(el, 'mac', macbook, telaQuadro(img, el.classList.contains('zoom')), { porTempo: true }));
      porAba(v, el);
    }).catch(() => {});
  });

  const video = document.getElementById('video-sistema');
  if (video) {
    const el = video.closest('.tela-video');
    const v = nova(new Vista(el, 'mac', macbook, telaVideo(video), {}));
    v.video = video;
    v.canvas.addEventListener('click', () => video.click());
    ['play', 'pause', 'seeked', 'loadeddata'].forEach((n) => video.addEventListener(n, () => { v.tela.pintar(); v.sujo = true; acordar(); }));
  }

  // "Um quadro. Só seu.": a tampa abre comandada pela rolagem da própria cena
  const fim = document.querySelector('.cine-quadro');
  if (fim) {
    carregada(fim.querySelector('img')).then((img) => {
      const emCena = !!fim.closest('.cine.anima');
      const v = nova(new Vista(fim, 'mac', macbook, telaQuadro(img), {}));
      if (emCena) {
        v.fixo = +fim.dataset.abre || 0;
        fim.addEventListener('abre', () => { v.fixo = +fim.dataset.abre; acordar(); });
      }
      acordar();
    }).catch(() => {});
  }

  window.addEventListener('scroll', acordar, { passive: true });
  window.addEventListener('resize', () => { vistas.forEach((v) => (v.sujo = true)); acordar(); });
  if (window.matchMedia('(hover: hover)').matches && !calmo) {
    window.addEventListener('mousemove', (e) => {
      rato = { x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 };
      acordar();
    }, { passive: true });
  }
  if (document.fonts) document.fonts.ready.then(() => { vistas.forEach((v) => (v.sujo = true)); acordar(); });
}
