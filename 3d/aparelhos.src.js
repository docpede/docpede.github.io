// MacBook e iPhone 3D no lugar das molduras desenhadas do site.
// Modelos "MacBook Pro PROLED XDR" e "iPhone 17 Pro" de Ranguel (Sketchfab), CC BY 4.0, adaptados.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const G = Math.PI / 180;
const lim = (v) => Math.min(1, Math.max(0, v));
const suave = (v) => v * v * (3 - 2 * v);
// "Reduzir movimento" ligado no aparelho: os aparelhos ficam parados na pose final, sem entrada,
// sem seguir o mouse, sem giro na troca de tela e sem esmaecer. Muda na hora se a pessoa trocar a preferência.
const menosMovimento = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
let calmo = !!(menosMovimento && menosMovimento.matches);

let renderer, cena, camera, luzAcento;
const MAX = 2400; // maior lado desenhado (nítido e fluido)
let TW = 16, TH = 16; // tamanho atual do desenho (só cresce)
const EIXO_X = new THREE.Vector3(1, 0, 0);
const DOBRADICA = new THREE.Vector3(0, 0.00016, -0.10546);
const CORES_MARCA = [0x9b5de5, 0x2ec4b6, 0xe07a5f];

function preparar() {
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(TW, TH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  cena = new THREE.Scene();
  cena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.78;
  const luz = (cor, forca, x, y, z) => { const l = new THREE.DirectionalLight(cor, forca); l.position.set(x, y, z); cena.add(l); return l; };
  luz(0xffffff, 2.0, -3, 4.5, 5);    // principal (key)
  luz(0xc4dcff, 2.5, 5, 2.2, -2.5);  // contorno frio (rim)
  luz(0xffe4c8, 1.0, -5, -1, -3);    // preenchimento quente
  luzAcento = luz(0x3ee39a, 0.6, -3.5, 2.8, -3.5); // contorno adaptativo por seção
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
  c.fillStyle = 'rgba(255,255,255,.78)'; c.font = '600 17px Manrope, system-ui, sans-serif'; c.textBaseline = 'middle';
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
  let ultimoTempo = -1;
  tela.pintar = (forcar) => {
    const pronto = video.readyState >= 2;
    if (!forcar && pronto && video.currentTime === ultimoTempo) return false;
    if (pronto) ultimoTempo = video.currentTime;
    const fonte = pronto ? video : (capa.complete && capa.naturalWidth ? capa : null);
    c.fillStyle = '#FAFCFB'; c.fillRect(0, 0, 1512, 996);
    if (fonte) c.drawImage(fonte, 0, 38, 1512, 945);
    barraDoMac(c, 1512);
    tela.t.needsUpdate = true;
    return true;
  };
  capa.onload = () => tela.pintar(true);
  tela.pintar(true);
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

// Aparelho com várias telas (páginas novas, como /secretarias/ e /para-clinicas/): uma <img> (ou um
// <canvas> desenhado pela própria página) por tela, e a troca é um esmaecer suave de uma para a outra.
// O desenho é o mesmo de telaCelular e telaQuadro, para ficar igual. Um <canvas> já vem com a tela
// inteira do celular (inclusive a faixa da ilha), então ocupa tudo.
const TROCA_MS = 700;
const largura = (f) => f.naturalWidth || f.width || 0;
const altura = (f) => f.naturalHeight || f.height || 0;
function telaComposta(tipo, imgs) {
  const mac = tipo === 'mac';
  const W = mac ? 1512 : 560, H = mac ? 996 : 1214;
  const tela = telaNova(W, H), c = tela.c;
  let atual = 0, anterior = 0, t0 = 0;
  const umaTela = (img, alfa) => {
    const iw = img ? largura(img) : 0, ih = img ? altura(img) : 0;
    if (!iw || !ih || alfa <= 0) return;
    c.save(); c.globalAlpha = alfa;
    if (mac) {
      // cobre a tela abaixo da barra do Mac, sem deformar
      const k = Math.max(W / iw, (H - 38) / ih);
      c.beginPath(); c.rect(0, 38, W, H - 38); c.clip();
      c.drawImage(img, (W - iw * k) / 2, 38, iw * k, ih * k);
    } else {
      retangulo(c, 0, 0, W, H, 92); c.clip();
      c.translate(W, 0); c.scale(-1, 1); // o UV do aparelho girado é espelhado
      const faixa = img.tagName === 'CANVAS' ? 0 : 62, k = Math.max(W / iw, (H - faixa) / ih);
      c.drawImage(img, (W - iw * k) / 2, faixa, iw * k, ih * k);
    }
    c.restore();
  };
  tela.pintar = () => {
    const k = t0 ? suave(lim((performance.now() - t0) / TROCA_MS)) : 1;
    c.imageSmoothingQuality = 'high';
    if (mac) { c.fillStyle = '#F5F6F7'; c.fillRect(0, 0, W, H); }
    else {
      c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      c.save(); retangulo(c, 0, 0, W, H, 92); c.clip(); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore();
    }
    if (k < 1) umaTela(imgs[anterior], 1);
    umaTela(imgs[atual], k);
    if (mac) barraDoMac(c, W);
    else { c.fillStyle = '#000'; retangulo(c, W / 2 - 80, 16, 160, 44, 22); c.fill(); }
    tela.t.needsUpdate = true;
    if (k >= 1) { t0 = 0; tela.emTroca = false; }
  };
  tela.ir = (n) => {
    n = Math.max(0, Math.min(imgs.length - 1, n | 0));
    if (n === atual) return;
    anterior = atual; atual = n;
    t0 = calmo ? 0 : performance.now();
    tela.emTroca = !calmo;
    tela.pintar();
  };
  tela.fixar = (n) => { atual = anterior = Math.max(0, Math.min(imgs.length - 1, n | 0)); t0 = 0; tela.emTroca = false; tela.pintar(); };
  tela.terminar = () => { if (t0) { t0 = 0; tela.emTroca = false; tela.pintar(); } };
  tela.emTroca = false;
  tela.pintar();
  return tela;
}

const carregada = (img) => new Promise((ok, erro) => {
  if (img.tagName === 'CANVAS') return ok(img);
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
  let oledMat = null;
  raiz.traverse((o) => {
    if (!o.isMesh || o.userData.fundo) return;
    const n = o.material.name;
    if (n === 'OLED') {
      oledMat = new THREE.MeshBasicMaterial({ name: n, map: tela.t, toneMapped: false, side: THREE.DoubleSide });
      o.material = oledMat;
    } else if (n === 'Glass' || n === 'Display glass' || n === 'Display glass nanotexture') {
      // vidro físico com reflexo especular suave (sheen de estúdio sem perder nitidez do texto)
      o.material = new THREE.MeshPhysicalMaterial({
        name: n, color: 0xffffff, transparent: true, opacity: 0.085,
        roughness: 0.06, metalness: 0, reflectivity: 0.9,
        clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.35, depthWrite: false,
      });
    } else if (n === 'Apple logo') {
      o.material = o.material.clone();
      o.material.emissiveIntensity = 0.14;
      if ('roughness' in o.material) o.material.roughness = 0.12;
      if ('metalness' in o.material) o.material.metalness = 0.92;
    } else if (n === 'Backlight') {
      o.visible = false;
    } else if (n === 'Keycap') {
      // as teclas do arquivo só têm as letras; o corpo preto de cada uma é desenhado aqui
      teclas.push(o);
    } else if (n === 'Black anodized aluminum') {
      o.material = new THREE.MeshStandardMaterial({
        name: n, color: 0x101214, roughness: 0.44, metalness: 0.62, envMapIntensity: 0.72, side: THREE.DoubleSide,
      });
    } else if (n === 'Camera lens') {
      o.material = new THREE.MeshPhysicalMaterial({
        name: n, color: 0x050810, roughness: 0.05, metalness: 0.1,
        clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.5,
      });
    } else if (n === 'Camera frame') {
      o.material = new THREE.MeshStandardMaterial({
        name: n, color: 0x15171c, roughness: 0.28, metalness: 0.85, envMapIntensity: 0.9,
      });
    }
  });
  teclas.forEach((o) => {
    const corpo = o.clone(); corpo.userData.fundo = true;
    corpo.material = new THREE.MeshStandardMaterial({
      color: 0x090a0c, roughness: 0.52, metalness: 0.05, envMapIntensity: 0.35,
      side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    });
    o.parent.add(corpo); o.renderOrder = 2;
  });
  return oledMat;
}

/* ---------- uma vista = um aparelho num canvas 2D ---------- */
const vistas = new Set();
let rodando = false, rato = { x: 0, y: 0 };

class Vista {
  constructor(el, tipo, raiz, tela, op) {
    this.el = el; this.tipo = tipo; this.tela = tela; this.op = op || {};
    this.escuro = !!el.closest('.noite, .escuro, .cine, .seguranca');
    this.corAcento = this.op.corAcento || (this.escuro ? 0x3ee39a : 0xffffff);
    this.canvas = document.createElement('canvas'); this.canvas.className = 'ap-3d'; this.canvas.setAttribute('aria-hidden', 'true');
    this.ctx = this.canvas.getContext('2d');
    el.appendChild(this.canvas);
    const obj = raiz.clone(true);
    this.oledMat = materiais(obj, tela);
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
    // cache de meshes e bounding boxes para evitar traverse por frame
    this.meshes = [];
    this.giro.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      this.meshes.push(o);
    });
    this.atual = null; this.visivel = false; this.sujo = true;
    this.inicio = 0; // para as entradas por tempo (abas)
    this.fixo = null; // quando outra animação comanda (cena do problema)
    // interação de arrastar com física de mola
    this.arrastando = false; this.arrastou = false;
    this.dragX = 0; this.dragY = 0; this.velX = 0; this.velY = 0;
    // giro extra para troca de cor no iPhone único
    this.spinAlvo = 0; this.spinAtual = 0; this.trocaPendente = null;
    // inclinação extra comandada pela página (data-ry e data-rx, em graus)
    this.extraRy = 0; this.extraRx = 0;
    if (!this.op.semArrastar) this.ligarArrastar();
  }

  ligarArrastar() {
    const cv = this.canvas;
    const maxX = this.tipo === 'mac' ? 36 : 65;
    const maxY = this.tipo === 'mac' ? 16 : 22;
    let ativo = false, bloqueadoScroll = false, x0 = 0, y0 = 0, dx0 = 0, dy0 = 0, pid = null;

    cv.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      ativo = true; bloqueadoScroll = false; this.arrastou = false;
      x0 = e.clientX; y0 = e.clientY; dx0 = this.dragX; dy0 = this.dragY; pid = e.pointerId;
      if (e.pointerType === 'mouse') {
        this.arrastando = true;
        cv.classList.add('arrastando');
        try { cv.setPointerCapture(pid); } catch (_) {}
      }
    });

    const mover = (e) => {
      if (!ativo || e.pointerId !== pid || bloqueadoScroll) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (!this.arrastando) {
        if (Math.hypot(dx, dy) < 6) return;
        // no toque, se o gesto for vertical deixa a página rolar normalmente
        if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.1) {
          bloqueadoScroll = true; ativo = false; return;
        }
        this.arrastando = true;
        cv.classList.add('arrastando');
        try { cv.setPointerCapture(pid); } catch (_) {}
      }
      if (Math.hypot(dx, dy) > 5) this.arrastou = true;
      const sens = this.tipo === 'mac' ? 0.2 : 0.34;
      this.dragX = Math.max(-maxX, Math.min(maxX, dx0 + dx * sens));
      this.dragY = Math.max(-maxY, Math.min(maxY, dy0 + dy * sens * 0.65));
      this.velX = 0; this.velY = 0;
      acordar();
    };

    const soltar = (e) => {
      if (!ativo || (pid !== null && e.pointerId !== pid)) return;
      ativo = false; pid = null;
      if (this.arrastando) {
        this.arrastando = false;
        cv.classList.remove('arrastando');
        acordar();
      }
    };

    cv.addEventListener('pointermove', mover);
    cv.addEventListener('pointerup', soltar);
    cv.addEventListener('pointercancel', soltar);
  }

  trocarTelaComGiro(novaTela, corAcento, sentido) {
    if (calmo) { this.aplicarTroca({ tela: novaTela, cor: corAcento }); acordar(); return; }
    const dir = sentido || 1;
    const inicio = this.spinAtual;
    this.spinAlvo += dir * 360;
    this.trocaPendente = { tela: novaTela, cor: corAcento, meio: inicio + dir * 170, dir, feito: false };
    acordar();
  }

  // gira uma volta inteira e, de costas, troca o que aparece na tela (fn)
  girarETrocar(fn) {
    if (calmo) { this.aplicarTroca({ fn }); acordar(); return; }
    if (this.trocaPendente && !this.trocaPendente.feito) this.aplicarTroca(this.trocaPendente);
    const inicio = this.spinAtual;
    this.spinAlvo += 360;
    this.trocaPendente = { fn, meio: inicio + 170, dir: 1, feito: false };
    acordar();
  }

  aplicarTroca(tp) {
    tp.feito = true;
    if (tp.fn) tp.fn();
    else {
      this.tela = tp.tela;
      this.corAcento = tp.cor;
      if (this.oledMat) { this.oledMat.map = this.tela.t; this.oledMat.needsUpdate = true; }
    }
    this.sujo = true;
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
      const zAlvo = this.op.zoom ? 0.86 + 0.17 * k : 0.9 + 0.1 * k;
      const rxBase = this.op.zoom ? 4.8 : 7;
      return {
        e,
        tampa: -1.5 - 106.5 * abre,
        ry: (1 - k) * -24 + mx * 2.8 + this.dragX + this.extraRy,
        rx: rxBase + (1 - k) * 15 - my * 1.6 + this.dragY + this.extraRx,
        z: zAlvo,
      };
    }
    const lado = this.op.lado || -1;
    return {
      e,
      tampa: 0,
      ry: lado * (1 - k) * (this.op.giro || 150) + mx * 6.5 + lado * -5 + this.dragX + this.spinAtual + this.extraRy,
      rx: (1 - k) * 14 - my * 4 + 2 + this.dragY + this.extraRx,
      z: 0.84 + 0.16 * k,
    };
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
    for (let m = 0; m < this.meshes.length; m++) {
      const o = this.meshes[m], b = o.geometry.boundingBox;
      for (let i = 0; i < 8; i++) {
        p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).project(camera);
        x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
      }
    }
    const s = Math.min(1.94 / (x1 - x0), 1.94 / (y1 - y0)) * z; // z <= 1: aproximação da entrada
    const lw = w / s, lh = h / s;
    camera.setViewOffset(w, h, (((x0 + x1) / 2 + 1) / 2) * w - lw / 2, ((1 - (y0 + y1) / 2) / 2) * h - lh / 2, lw, lh);
    camera.updateProjectionMatrix();
  }

  medir() {
    const l = this.canvas.offsetWidth, a = this.canvas.offsetHeight;
    if (!l || !a) return [0, 0];
    // desenha com o dobro de pontos (ou mais) e o navegador reduz: texto nítido
    const d = Math.min(2.4, Math.max(2, window.devicePixelRatio || 1));
    const k = Math.min(d, MAX / l, MAX / a);
    return [Math.round(l * k), Math.round(a * k)];
  }

  // devolve true enquanto ainda há movimento
  passo() {
    let mexe = false;

    // física de mola para retornar suavemente após soltar o arraste
    if (calmo && !this.arrastando) { this.dragX = 0; this.dragY = 0; this.velX = 0; this.velY = 0; }
    if (!this.arrastando && (Math.abs(this.dragX) > 0.03 || Math.abs(this.dragY) > 0.03 || Math.abs(this.velX) > 0.03 || Math.abs(this.velY) > 0.03)) {
      const k = 0.085, damp = 0.78;
      this.velX = (this.velX - this.dragX * k) * damp;
      this.velY = (this.velY - this.dragY * k) * damp;
      this.dragX += this.velX;
      this.dragY += this.velY;
      mexe = true;
    } else if (!this.arrastando) {
      this.dragX = 0; this.dragY = 0; this.velX = 0; this.velY = 0;
    }

    // giro de 360° da troca de marca
    if (!calmo && Math.abs(this.spinAlvo - this.spinAtual) > 0.08) {
      this.spinAtual += (this.spinAlvo - this.spinAtual) * 0.13;
      mexe = true;
      if (this.trocaPendente && !this.trocaPendente.feito) {
        const passou = this.trocaPendente.dir > 0 ? this.spinAtual >= this.trocaPendente.meio : this.spinAtual <= this.trocaPendente.meio;
        if (passou) this.aplicarTroca(this.trocaPendente);
      }
    } else if (this.spinAtual !== this.spinAlvo) {
      this.spinAtual = this.spinAlvo;
      if (this.trocaPendente && !this.trocaPendente.feito) this.aplicarTroca(this.trocaPendente);
    }

    const a = this.alvo(), t = this.atual || (this.atual = Object.assign({}, a));
    const fator = this.arrastando ? 0.32 : calmo ? 1 : 0.14;
    for (const c of ['tampa', 'ry', 'rx', 'z']) {
      const d = a[c] - t[c];
      if (Math.abs(d) > 0.02 * (c === 'z' ? 0.05 : 1)) { t[c] += d * fator; mexe = true; } else t[c] = a[c];
    }
    if (this.tela.pintar && this.video && !this.video.paused) {
      if (this.tela.pintar(false)) this.sujo = true;
      mexe = true;
    }
    if (this.tela.emTroca) { this.tela.pintar(); this.sujo = true; mexe = true; }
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
    // iluminação adaptativa por seção (escuro = rim light verde/cor da marca; claro = neutro)
    luzAcento.color.setHex(this.corAcento);
    luzAcento.intensity = this.escuro ? 2.4 : 0.55;
    cena.environmentIntensity = this.escuro ? 0.85 : 0.72;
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
      this.pronta = true;
      this.el.classList.add('em3d');
      // a classe muda o tamanho da caixa: redesenha depois do novo layout e revela com fade
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.sujo = true;
        this.canvas.classList.add('pronto');
        acordar();
      }));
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
    const dono = el.closest('.vis-cena');
    let estava = false;
    const ver = () => {
      const agora = dono.classList.contains('ativa');
      if (agora && !estava) { v.inicio = performance.now(); v.atual = null; acordar(); }
      estava = agora;
    };
    const mo = new MutationObserver(ver);
    mo.observe(dono, { attributes: true, attributeFilter: ['class'] });
    // a primeira aba só anima quando entra na tela
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); ver(); v.sujo = true; acordar(); } }, { threshold: 0.2 }).observe(el.closest('.vis-palco'));
  };

  // celulares
  const iphone = await modelo(base + 'iphone.glb');

  // caso especial: aba "Sua marca" usa 1 único iPhone 3D que gira 360° e troca a tela/cor em tempo real
  const visMarca = document.querySelector('.vis-marca');
  if (visMarca) {
    const fonesMarca = Array.from(visMarca.querySelectorAll(':scope > .fone'));
    const imgsMarca = fonesMarca.map((f) => f.querySelector('img'));
    Promise.all(imgsMarca.map(carregada)).then((imgs) => {
      const telas = imgs.map((img) => telaCelular(img));
      const host = fonesMarca[0];
      visMarca.classList.add('marca-3d');
      const v = nova(new Vista(host, 'fone', iphone, telas[0], {
        porTempo: true,
        lado: -1,
        giro: 180,
        corAcento: CORES_MARCA[0],
      }));
      porAba(v, host);
      let idxAtual = 0;
      const observarCor = () => {
        const novoIdx = fonesMarca.findIndex((f) => f.classList.contains('ativa'));
        if (novoIdx >= 0 && novoIdx !== idxAtual) {
          const sentido = novoIdx > idxAtual ? 1 : -1;
          idxAtual = novoIdx;
          v.trocarTelaComGiro(telas[novoIdx], CORES_MARCA[novoIdx] || 0x3ee39a, sentido);
        }
      };
      const moCor = new MutationObserver(observarCor);
      fonesMarca.forEach((f) => moCor.observe(f, { attributes: true, attributeFilter: ['class'] }));
    }).catch(() => {});
  }

  // aparelhos com várias telas: <div data-aparelho="fone|mac" data-tela="0"> com uma <img> (ou um <canvas>) por tela.
  //   data-tela: qual tela aparece (a página troca, e a tela esmaece de uma para a outra)
  //   data-entrada: "tempo" (entra sozinho quando aparece), um número de 0 a 1 (a página comanda pela rolagem)
  //   ou nada (entra conforme a rolagem, como os outros aparelhos). data-lado="1" gira do outro lado.
  //   data-ry e data-rx: inclinação extra em graus (a página comanda; o aparelho vai até lá suavemente).
  //   data-girar: mudou junto com data-tela, o celular dá uma volta e troca a tela de costas (em vez de esmaecer).
  const comTelas = (el, raiz) => {
    const imgs = Array.from(el.querySelectorAll(':scope > img, :scope > canvas:not(.ap-3d)'));
    if (!imgs.length) return;
    Promise.all(imgs.map(carregada)).then(() => {
      const tipo = el.dataset.aparelho === 'mac' ? 'mac' : 'fone';
      const tela = telaComposta(tipo, imgs);
      tela.fixar(+el.dataset.tela || 0);
      const modo = el.dataset.entrada;
      const v = nova(new Vista(el, tipo, raiz, tela, {
        porTempo: modo === 'tempo', lado: +el.dataset.lado || -1, giro: +el.dataset.giro || 150, zoom: el.hasAttribute('data-zoom'),
      }));
      if (modo && modo !== 'tempo') v.fixo = lim(+modo || 0);
      if (modo === 'tempo') {
        new IntersectionObserver((es, o) => {
          if (!es[0].isIntersecting) return;
          o.disconnect(); v.inicio = performance.now(); v.atual = null; v.sujo = true; acordar();
        }, { threshold: 0.15 }).observe(el);
      }
      let giro = el.dataset.girar || '';
      const inclinar = () => { v.extraRy = +el.dataset.ry || 0; v.extraRx = +el.dataset.rx || 0; };
      inclinar();
      new MutationObserver(() => {
        const n = +el.dataset.tela || 0;
        if ((el.dataset.girar || '') !== giro) {
          giro = el.dataset.girar || '';
          if (tipo === 'fone' && !calmo) v.girarETrocar(() => tela.fixar(n));
          else tela.ir(n);
        } else tela.ir(n);
        const m = el.dataset.entrada;
        if (m && m !== 'tempo') v.fixo = lim(+m || 0);
        inclinar();
        v.sujo = true; acordar();
      }).observe(el, { attributes: true, attributeFilter: ['data-tela', 'data-entrada', 'data-ry', 'data-rx', 'data-girar'] });
      acordar();
    }).catch(() => {});
  };
  document.querySelectorAll('[data-aparelho="fone"]').forEach((el) => comTelas(el, iphone));

  // demais celulares da página
  const fones = Array.from(document.querySelectorAll('.fone')).filter((el) => !el.closest('.vis-marca') && !el.hasAttribute('data-aparelho'));
  for (const el of fones) {
    const img = el.querySelector('img');
    carregada(img).then(() => {
      const aba = !!el.closest('.vis-cena');
      const irmaos = Array.from(el.parentElement.querySelectorAll(':scope > .fone'));
      const v = nova(new Vista(el, 'fone', iphone, telaCelular(img), {
        porTempo: aba,
        lado: el.closest('.dupla') && irmaos.indexOf(el) === 1 ? 1 : -1,
        giro: 150,
      }));
      if (aba) porAba(v, el);
    }).catch(() => {});
  }

  // notebooks
  const macbook = await modelo(base + 'macbook.glb');
  document.querySelectorAll('[data-aparelho="mac"]').forEach((el) => comTelas(el, macbook));
  document.querySelectorAll('.visor .tela').forEach((el) => {
    carregada(el.querySelector('img')).then((img) => {
      const zoom = el.classList.contains('zoom');
      const v = nova(new Vista(el, 'mac', macbook, telaQuadro(img, zoom), { porTempo: true, zoom }));
      porAba(v, el);
    }).catch(() => {});
  });

  const video = document.getElementById('video-sistema');
  if (video) {
    const el = video.closest('.tela-video');
    const v = nova(new Vista(el, 'mac', macbook, telaVideo(video), {}));
    v.video = video;
    // clique rápido pausa/reproduz; arrastar gira o MacBook sem pausar
    v.canvas.addEventListener('click', () => { if (!v.arrastou) video.click(); });
    ['play', 'pause', 'seeked', 'loadeddata'].forEach((n) => video.addEventListener(n, () => { v.tela.pintar(true); v.sujo = true; acordar(); }));
  }

  // "Um quadro. Só seu.": a tampa abre comandada pela rolagem da própria cena
  const fim = document.querySelector('.cine-quadro');
  if (fim) {
    carregada(fim.querySelector('img')).then((img) => {
      const emCena = !!fim.closest('.cine.anima');
      const v = nova(new Vista(fim, 'mac', macbook, telaQuadro(img), {}));
      if (emCena) v.fixo = +fim.dataset.abre || 0;
      // a cena pode ser ligada ou desligada depois (preferência de movimento): sempre ouve a página
      fim.addEventListener('abre', () => { v.fixo = +fim.dataset.abre; acordar(); });
      acordar();
    }).catch(() => {});
  }

  window.addEventListener('scroll', acordar, { passive: true });
  window.addEventListener('resize', () => { vistas.forEach((v) => (v.sujo = true)); acordar(); });
  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      if (calmo) return;
      rato = { x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 };
      acordar();
    }, { passive: true });
  }
  // a pessoa ligou ou desligou "reduzir movimento" com a página aberta
  if (menosMovimento) {
    const aoMudar = () => {
      calmo = menosMovimento.matches;
      vistas.forEach((v) => {
        if (calmo) {
          v.spinAtual = v.spinAlvo;
          if (v.trocaPendente && !v.trocaPendente.feito) v.aplicarTroca(v.trocaPendente);
          if (v.tela.terminar) v.tela.terminar();
        }
        v.sujo = true;
      });
      acordar();
    };
    if (menosMovimento.addEventListener) menosMovimento.addEventListener('change', aoMudar);
    else if (menosMovimento.addListener) menosMovimento.addListener(aoMudar);
  }
  if (document.fonts) document.fonts.ready.then(() => { vistas.forEach((v) => (v.sujo = true)); acordar(); });
}
