// Página do Docpede Clínicas: a história do pedido, a marca ao vivo, os papéis, o acompanhamento e o preço.
// As telas são desenhadas aqui mesmo (./telas.js). O 3D só carrega depois do primeiro gesto.
// "Experimente com a sua marca" acontece só neste aparelho: nada é enviado nem guardado.
import { CLINICAS, marcaPropria, desenhar, contraste, letraSobre } from "./telas.js";
import { precoClinica, reais, lerMedicos, prender, linkDoTeste, linkDaDemonstracao, mensagemDeDemonstracao, MIN_MEDICOS, MAX_MEDICOS, INICIAL } from "/componentes/precoClinica.js";

const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (v) => v * v * (3 - 2 * v);
const mistura = (a, b, t) => a + (b - a) * t;

function medir(evento, dados = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(Object.assign({ event: evento }, dados));
}
medir("clinicas_page_view", { pagina: "para-clinicas" });

/* ---------- topo, barra de rolagem e entradas (iguais às outras páginas) ---------- */
const topo = $("#topo");
const escuras = [$("#problema")];
function aoRolarTopo() {
  topo.classList.toggle("rolou", window.scrollY > 8);
  let sobre = false;
  escuras.forEach((s) => { const c = s.getBoundingClientRect(); if (c.top <= 23 && c.bottom > 23) sobre = true; });
  topo.classList.toggle("no-escuro", sobre);
}
window.addEventListener("scroll", aoRolarTopo, { passive: true });
aoRolarTopo();

(function barra() {
  const trilha = $("#sb-trilha"), barraSb = $("#sb-barra");
  if (!trilha || !barraSb || !window.matchMedia("(hover: hover)").matches) return;
  const escurasSb = $$(".problema, footer");
  let raf = 0, arrastando = false, offsetY = 0;
  function atualizar() {
    raf = 0;
    const docH = document.documentElement.scrollHeight, winH = window.innerHeight, maxScroll = Math.max(1, docH - winH);
    const trilhaH = trilha.clientHeight || winH - 8, thumbH = Math.max(44, Math.min(trilhaH * 0.45, (winH / docH) * trilhaH));
    const y = lim(window.scrollY / maxScroll) * (trilhaH - thumbH);
    barraSb.style.height = thumbH.toFixed(1) + "px";
    barraSb.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
    const centroY = 4 + y + thumbH / 2;
    trilha.classList.toggle("escura", escurasSb.some((s) => { const r = s.getBoundingClientRect(); return centroY >= r.top && centroY <= r.bottom; }));
  }
  const pedir = () => { if (!raf) raf = requestAnimationFrame(atualizar); };
  function irPara(clientY) {
    const r = trilha.getBoundingClientRect(), thumbH = barraSb.offsetHeight || 44;
    window.scrollTo({ top: lim((clientY - r.top - offsetY) / Math.max(1, r.height - thumbH)) * (document.documentElement.scrollHeight - innerHeight), behavior: "auto" });
  }
  trilha.addEventListener("pointerdown", (e) => {
    e.preventDefault(); arrastando = true; trilha.classList.add("arrastando");
    const rb = barraSb.getBoundingClientRect();
    offsetY = e.clientY >= rb.top && e.clientY <= rb.bottom ? e.clientY - rb.top : rb.height / 2;
    try { trilha.setPointerCapture(e.pointerId); } catch (_) {}
    irPara(e.clientY);
  });
  trilha.addEventListener("pointermove", (e) => { if (arrastando) irPara(e.clientY); });
  const soltar = (e) => { if (!arrastando) return; arrastando = false; trilha.classList.remove("arrastando"); try { trilha.releasePointerCapture(e.pointerId); } catch (_) {} };
  trilha.addEventListener("pointerup", soltar);
  trilha.addEventListener("pointercancel", soltar);
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir, { passive: true });
  atualizar();
})();

(function entradas() {
  const alvos = $$("[data-r]");
  if (!("IntersectionObserver" in window)) return alvos.forEach((el) => el.classList.add("vis"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  alvos.forEach((el) => io.observe(el));
})();

// Menus (Soluções e o menu do celular): fecham ao tocar fora, ao escolher um link e com Esc
(function menus() {
  const menus = $$("details.solucoes, details.menu-mob");
  document.addEventListener("click", (e) => menus.forEach((m) => { if (m.open && (!m.contains(e.target) || e.target.closest("a"))) m.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector("summary").focus(); } });
  });
  menus.forEach((m) => m.addEventListener("toggle", () => { if (m.open) menus.forEach((o) => { if (o !== m) o.open = false; }); }));
})();

/* ---------- aparelhos: cada um tem duas camadas, e a página desenha na escondida e troca ---------- */
let marca = CLINICAS[0];
let versaoDaMarca = 0;
const aparelhos = new Map();

/** Mostra a tela `nome` no aparelho `el`. `girar` faz o celular dar uma volta (no 3D) na troca. */
function mostrar(el, nome, op, girar = false) {
  if (!el) return;
  let e = aparelhos.get(el);
  if (!e) { e = { camada: 0, chave: "" }; aparelhos.set(el, e); }
  const chave = nome + "|" + JSON.stringify(op ?? null) + "|" + versaoDaMarca;
  e.nome = nome; e.op = op;
  if (e.chave === chave) return;
  e.chave = chave;
  const cs = $$(":scope > canvas:not(.ap-3d)", el);
  const prox = 1 - e.camada;
  desenhar(cs[prox], nome, marca, op);
  cs[prox].classList.add("ativa");
  cs[e.camada].classList.remove("ativa");
  e.camada = prox;
  if (girar && !calmo) el.dataset.girar = String((+el.dataset.girar || 0) + 1);
  el.dataset.tela = String(prox);
}

/** Troca a marca de todas as telas da página (a da personalização gira o celular). */
function trocarMarca(nova, girar = true) {
  marca = nova;
  versaoDaMarca++;
  mostrar($("#mac-marca"), "quadro", {});
  mostrar($("#fone-marca"), "inicio", null, girar);
  historia.redesenhar();
  papeis.redesenhar();
  montarFiltro();
}

/* ---------- 1. a história: do celular do paciente ao quadro da recepção ---------- */
const PASSOS = [0, 0.1, 0.2, 0.3, 0.4, 0.52, 0.64, 0.82];
function telasDoPasso(n) {
  const medico = marca.medicos[0].nome;
  const fone = [["inicio"], ["especialidades", 0], ["medicos", 0], ["pedido", 0], ["enviado", 0], ["enviado", 0], ["enviado", 0], ["aviso"]][n];
  const mac = n < 5 ? ["quadro", {}] : n === 5 ? ["quadro", { novo: true }] : n === 6 ? ["quadro", { medico, recebido: true }] : ["quadro", { medico, emitido: true }];
  return { fone, mac };
}

const historia = (function () {
  const sec = $("#como-funciona"), palco = $("#palco-historia");
  const apMac = $(".mac-h", palco), apFone = $(".fone-h", palco);
  const mac = $("#mac-historia"), fone = $("#fone-historia");
  const botoes = $$("[data-passo]", sec), legenda = $(".legenda-atual", sec);
  let passo = -1, anima = !calmo, W = 0, H = 0, celular = false, pedido = 0;

  function irAoPasso(n) {
    if (n === passo) return;
    passo = n;
    const t = telasDoPasso(n);
    mostrar(fone, t.fone[0], t.fone[1]);
    mostrar(mac, t.mac[0], t.mac[1]);
    botoes.forEach((b, i) => {
      const li = b.parentElement;
      li.classList.toggle("ativo", i === n);
      li.classList.toggle("feito", i < n);
      if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    legenda.textContent = $(".sr", botoes[n]).textContent;
  }

  // Quadros-chave: onde fica cada aparelho (centro em px a partir do meio do palco, escala, opacidade, giro extra)
  function quadros() {
    if (celular) return {
      A: { mac: [0, -0.2 * H, 1, 1, 0], fone: [0.24 * W, 0.17 * H, 0.85, 1, 0] },
      B: { mac: [0, -0.24 * H, 0.92, 0.35, 0], fone: [0.1 * W, 0.08 * H, 1.06, 1, 0] },
      C: { mac: [0, -0.1 * H, 1, 1, 0], fone: [0.28 * W, 0.26 * H, 0.7, 1, 0] },
      D: { mac: [0, -0.24 * H, 0.92, 0.5, 0], fone: [0.1 * W, 0.08 * H, 1.06, 1, 0] },
    };
    return {
      A: { mac: [-0.08 * W, 0, 0.9, 1, 8], fone: [0.3 * W, 0.08 * H, 0.62, 1, -10] },
      B: { mac: [-0.3 * W, -0.02 * H, 0.6, 0.28, 22], fone: [0.06 * W, 0, 1, 1, 0] },
      C: { mac: [-0.04 * W, 0, 1, 1, 0], fone: [0.37 * W, 0.14 * H, 0.5, 1, -14] },
      D: { mac: [-0.2 * W, 0, 0.74, 0.5, 10], fone: [0.16 * W, 0, 0.92, 1, 0] },
    };
  }
  // em que ponto da rolagem cada quadro começa e termina
  const LINHA = [[0, "A"], [0.03, "A"], [0.09, "B"], [0.46, "B"], [0.54, "C"], [0.76, "C"], [0.84, "D"], [1, "D"]];
  function quadroEm(p, q) {
    for (let i = 0; i < LINHA.length - 1; i++) {
      const [p0, a] = LINHA[i], [p1, b] = LINHA[i + 1];
      if (p <= p1) {
        const t = suave(lim((p - p0) / Math.max(0.0001, p1 - p0)));
        const qa = q[a], qb = q[b];
        return { mac: qa.mac.map((v, k) => mistura(v, qb.mac[k], t)), fone: qa.fone.map((v, k) => mistura(v, qb.fone[k], t)) };
      }
    }
    return q.D;
  }
  function por(ap, [x, y, s, o]) {
    ap.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(4)})`;
    ap.style.opacity = o.toFixed(3);
  }

  function medidas() {
    celular = window.innerWidth < 900;
    W = palco.clientWidth; H = palco.clientHeight;
    let mw, ph;
    if (celular) { mw = Math.min(W, H * 0.62 * 1.5); ph = H * 0.66; }
    else { mw = Math.min(W * 0.74, H * 0.9 * 1.5); ph = Math.min(H * 0.98, W * 0.9); }
    apMac.style.width = mw.toFixed(1) + "px"; apMac.style.height = (mw / 1.5).toFixed(1) + "px";
    apFone.style.width = (ph * 280 / 580).toFixed(1) + "px"; apFone.style.height = ph.toFixed(1) + "px";
  }

  function progresso() {
    const r = sec.getBoundingClientRect();
    return lim(-r.top / Math.max(1, r.height - window.innerHeight));
  }

  function pintar() {
    pedido = 0;
    const q = quadros();
    if (!anima) { por(apMac, q.A.mac); por(apFone, q.A.fone); mac.dataset.entrada = "1"; return; }
    const p = progresso();
    const f = quadroEm(p, q);
    por(apMac, f.mac); por(apFone, f.fone);
    if (!celular) {
      mac.dataset.ry = f.mac[4].toFixed(1); fone.dataset.ry = f.fone[4].toFixed(1);
      // a tampa do MacBook termina de abrir quando a atenção chega nele
      mac.dataset.entrada = mistura(0.55, 1, suave(lim(p / 0.52))).toFixed(3);
    } else if (mac.dataset.entrada !== "1") { mac.dataset.entrada = "1"; mac.dataset.ry = "0"; fone.dataset.ry = "0"; }
    let n = 0;
    PASSOS.forEach((t, i) => { if (p >= t) n = i; });
    irAoPasso(n);
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(pintar); };

  function iniciar() {
    if (anima) sec.classList.add("anima");
    medidas();
    irAoPasso(0);
    pintar();
    addEventListener("scroll", () => { if (anima) pedir(); }, { passive: true });
    addEventListener("resize", () => { medidas(); passo = -1; pintar(); });
    botoes.forEach((b, i) => b.addEventListener("click", () => {
      medir("clinicas_historia_passo", { passo: i + 1 });
      if (!anima) return irAoPasso(i);
      const topoSec = sec.getBoundingClientRect().top + window.scrollY;
      const alvo = Math.min(1, PASSOS[i] + 0.025);
      window.scrollTo({ top: topoSec + alvo * (sec.offsetHeight - window.innerHeight), behavior: "smooth" });
    }));
  }
  return { iniciar, redesenhar: () => { const n = passo; passo = -1; irAoPasso(Math.max(0, n)); } };
})();

/* ---------- 2. personalização ---------- */
const personalizacao = (function () {
  const macM = $("#mac-marca"), foneM = $("#fone-marca");
  const radios = $$("[data-clinica]");
  const nome = $("#m-nome"), cor = $("#m-cor"), arquivo = $("#m-logo"), arquivoNome = $("#m-logo-nome");
  const amostras = $$(".amostras [data-cor]"), outra = $(".outra-cor"), aviso = $("#aviso-cor"), limpar = $("#m-limpar");
  const propria = { nome: "", cor: "", logo: null };
  let usandoPropria = false, espera = 0;

  function escolherClinica(id, foco) {
    const c = CLINICAS.find((x) => x.id === id) || CLINICAS[0];
    radios.forEach((r) => { const sim = r.dataset.clinica === c.id; r.setAttribute("aria-checked", String(sim)); r.tabIndex = sim ? 0 : -1; if (sim && foco) r.focus(); });
    usandoPropria = false; limpar.hidden = true;
    trocarMarca(c);
    medir("clinicas_marca_exemplo", { clinica: c.id });
  }
  radios.forEach((r, i) => {
    r.tabIndex = r.getAttribute("aria-checked") === "true" ? 0 : -1;
    r.addEventListener("click", () => escolherClinica(r.dataset.clinica));
    r.addEventListener("keydown", (e) => {
      const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!passo) return;
      e.preventDefault();
      escolherClinica(radios[(i + passo + radios.length) % radios.length].dataset.clinica, true);
    });
  });

  function avisarCor(c) {
    if (!c) { aviso.textContent = ""; return; }
    const letra = letraSobre(c);
    if (letra !== "#FFFFFF") aviso.textContent = "Com esta cor clara, o texto dos botões fica preto para continuar legível.";
    else if (contraste(c, "#FFFFFF") < 4.5) aviso.textContent = "Nos textos coloridos, a cor fica um pouco mais escura para continuar legível.";
    else aviso.textContent = "";
  }
  function aplicarPropria(girar = true) {
    usandoPropria = true; limpar.hidden = false;
    radios.forEach((r) => { r.setAttribute("aria-checked", "false"); });
    radios[0].tabIndex = 0;
    const m = marcaPropria(propria);
    trocarMarca(m, girar);
    medir("clinicas_marca_propria", { campo: girar ? "logo_ou_cor" : "nome" });
  }
  nome.addEventListener("input", () => {
    propria.nome = nome.value.slice(0, 40);
    clearTimeout(espera);
    espera = setTimeout(() => aplicarPropria(false), 180);
  });
  function escolherCor(c, botao) {
    propria.cor = c;
    amostras.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
    outra.classList.toggle("ativa", !botao);
    avisarCor(c);
    aplicarPropria(true);
  }
  amostras.forEach((b) => { b.setAttribute("aria-pressed", "false"); b.addEventListener("click", () => escolherCor(b.dataset.cor, b)); });
  cor.addEventListener("input", () => { clearTimeout(espera); espera = setTimeout(() => escolherCor(cor.value.toUpperCase(), null), 120); });

  // O logotipo fica só na memória desta aba: vira uma imagem local (blob:) e o endereço é desfeito logo depois.
  arquivo.addEventListener("change", () => {
    const f = arquivo.files && arquivo.files[0];
    if (!f) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type)) { arquivoNome.textContent = "Escolha uma imagem PNG, JPG, WEBP ou SVG."; arquivo.value = ""; return; }
    if (f.size > 5 * 1024 * 1024) { arquivoNome.textContent = "Imagem grande demais. Escolha uma de até 5 MB."; arquivo.value = ""; return; }
    const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      propria.logo = img;
      arquivoNome.textContent = f.name.length > 34 ? f.name.slice(0, 31) + "…" : f.name;
      aplicarPropria(true);
    };
    img.onerror = () => { URL.revokeObjectURL(url); arquivoNome.textContent = "Não deu para abrir esta imagem. Tente outra."; };
    img.src = url;
    arquivo.value = "";
  });
  limpar.addEventListener("click", () => {
    propria.nome = ""; propria.cor = ""; propria.logo = null;
    nome.value = ""; aviso.textContent = ""; arquivoNome.textContent = "PNG, JPG, WEBP ou SVG";
    amostras.forEach((b) => b.setAttribute("aria-pressed", "false")); outra.classList.remove("ativa");
    escolherClinica("aravi");
    radios[0].focus();
  });
  $("#sua-marca").addEventListener("submit", (e) => { e.preventDefault(); nome.blur(); });

  return { iniciar() { mostrar(macM, "quadro", {}); mostrar(foneM, "inicio"); }, usandoPropria: () => usandoPropria };
})();

/* ---------- 3. o problema: as peças soltas viram colunas por médico ---------- */
const problema = (function () {
  const sec = $("#problema"), mesa = $("#mesa"), dores = $(".dores", sec), resolve = $(".resolve", sec);
  const pecas = $$(".pz", mesa), titulos = $$(".col-t", mesa);
  let anima = !calmo, pedido = 0;
  function pintar() {
    pedido = 0;
    const W = mesa.clientWidth, H = mesa.clientHeight;
    const alto = Math.max(...pecas.map((p) => p.offsetHeight)) || 56;
    let p = 1;
    if (anima) { const r = sec.getBoundingClientRect(); p = lim(-r.top / Math.max(1, r.height - innerHeight)); }
    const ordem = suave(lim((p - 0.12) / 0.45));
    pecas.forEach((el) => {
      const [cx, cy, cr] = el.dataset.caos.split(",").map(Number);
      const ord = el.dataset.ordem.split(",").map(Number);
      const x0 = (cx / 100) * W, y0 = (cy / 100) * (H - alto), bolha = ord[0] < 0;
      let x1 = x0, y1 = y0, o = 1;
      if (bolha) o = 1 - suave(lim((p - 0.08) / 0.3));
      else { x1 = ord[0] * 0.35 * W; y1 = 34 + ord[1] * (alto + 12); }
      el.style.transform = `translate(${mistura(x0, x1, ordem).toFixed(1)}px, ${mistura(y0, y1, ordem).toFixed(1)}px) rotate(${mistura(cr, 0, bolha ? 0 : ordem).toFixed(2)}deg)`;
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "";
    });
    titulos.forEach((t) => { t.style.opacity = suave(lim((p - 0.4) / 0.2)).toFixed(3); });
    dores.style.opacity = mistura(1, 0.35, suave(lim((p - 0.3) / 0.3))).toFixed(3);
    if (anima) {
      const r = suave(lim((p - 0.6) / 0.18));
      resolve.style.opacity = r.toFixed(3);
      resolve.style.transform = `translateY(${((1 - r) * 18).toFixed(1)}px)`;
    }
  }
  return {
    iniciar() {
      if (anima) sec.classList.add("anima");
      pintar();
      addEventListener("scroll", () => { if (anima && !pedido) pedido = requestAnimationFrame(pintar); }, { passive: true });
      addEventListener("resize", pintar);
      document.fonts && document.fonts.ready.then(pintar);
    },
  };
})();

/* ---------- 4. uma experiência para cada pessoa ---------- */
const papeis = (function () {
  const abas = $$('[role="tab"]', $(".abas")), paineis = abas.map((a) => document.getElementById(a.getAttribute("aria-controls")));
  const palco = $("#palco-papeis"), mac = $("#mac-papeis"), fone = $("#fone-papeis");
  let atual = 0;
  function telas(n) {
    const medico = marca.medicos[0].nome;
    return [
      { mac: ["indicadores"], fone: ["equipe"], foco: "mac" },
      { mac: ["quadro", { medico, recebido: true }], fone: ["quadroFone", { medico }], foco: "mac" },
      { mac: ["quadro", { novo: true }], fone: ["quadroFone", {}], foco: "mac" },
      { mac: ["quadro", {}], fone: ["inicio"], foco: "fone" },
    ][n];
  }
  function ir(n, foco) {
    atual = n;
    abas.forEach((a, i) => { const sim = i === n; a.setAttribute("aria-selected", String(sim)); a.tabIndex = sim ? 0 : -1; paineis[i].hidden = !sim; paineis[i].classList.toggle("ativo", sim); });
    if (foco) abas[n].focus();
    const t = telas(n);
    mostrar(mac, t.mac[0], t.mac[1]);
    mostrar(fone, t.fone[0], t.fone[1]);
    palco.dataset.foco = t.foco;
  }
  abas.forEach((a, i) => {
    a.addEventListener("click", () => { ir(i); medir("clinicas_papel", { papel: ["gestor", "medico", "secretaria", "paciente"][i] }); });
    a.addEventListener("keydown", (e) => {
      let n = null;
      if (e.key === "ArrowRight") n = (i + 1) % abas.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + abas.length) % abas.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = abas.length - 1;
      if (n === null) return;
      e.preventDefault(); ir(n, true);
    });
  });
  return { iniciar: () => ir(0), redesenhar: () => ir(atual) };
})();

/* ---------- 5. acompanhamento: filtro por profissional ---------- */
const filtro = $("#filtro-acomp"), macAcomp = $("#mac-acomp");
let medicoDoFiltro = "";
function montarFiltro() {
  const nomes = marca.medicos.slice(0, 3).map((d) => d.nome);
  if (medicoDoFiltro && !nomes.includes(medicoDoFiltro)) medicoDoFiltro = "";
  const botoes = $$("button", filtro);
  botoes.forEach((b, i) => {
    const n = i === 0 ? "" : nomes[i - 1] || "";
    b.dataset.medico = n;
    b.textContent = i === 0 ? "Todos" : n.split(/\s+/).slice(0, 2).join(" ");
    b.hidden = i > 0 && !n;
    b.setAttribute("aria-pressed", String(n === medicoDoFiltro));
  });
  mostrar(macAcomp, "acompanhamento", medicoDoFiltro ? { medico: medicoDoFiltro } : {});
}
filtro.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  medicoDoFiltro = b.dataset.medico || "";
  montarFiltro();
  medir("clinicas_filtro_acompanhamento", { filtro: medicoDoFiltro ? "profissional" : "todos" });
});

/* ---------- 8. preço ---------- */
(function preco() {
  const campo = $("#pc-medicos"), trilho = $("#pc-trilho"), erro = $("#pc-erro"), leitor = $("#pc-leitor");
  const menos = $('.pc-passo[data-passo="-1"]'), mais = $('.pc-passo[data-passo="1"]');
  const per = $$(".periodo [data-periodo]");
  const el = (id) => document.getElementById(id);
  let medicos = INICIAL, periodo = "mensal", mostrado = null, anim = 0, falar = 0;

  function animarPreco(centavos) {
    const alvo = el("pc-preco");
    if (calmo || mostrado === null) { mostrado = centavos; alvo.textContent = reais(centavos); return; }
    cancelAnimationFrame(anim);
    const de = mostrado, t0 = performance.now(), dur = 380;
    const passo = (t) => {
      const k = suave(lim((t - t0) / dur));
      mostrado = Math.round(mistura(de, centavos, k));
      alvo.textContent = reais(k >= 1 ? centavos : Math.round(mostrado / 100) * 100);
      if (k < 1) anim = requestAnimationFrame(passo); else mostrado = centavos;
    };
    anim = requestAnimationFrame(passo);
  }

  function pintar(origem) {
    const p = precoClinica(medicos);
    const anual = periodo === "anual";
    if (origem !== "campo") campo.value = String(medicos);
    trilho.value = String(medicos);
    trilho.style.setProperty("--p", (((medicos - MIN_MEDICOS) / (MAX_MEDICOS - MIN_MEDICOS)) * 100).toFixed(2) + "%");
    menos.disabled = medicos <= MIN_MEDICOS; mais.disabled = medicos >= MAX_MEDICOS;
    animarPreco(anual ? p.anualPorMes : p.mensal);
    el("pc-cobrado").textContent = anual ? `Cobrado uma vez por ano: ${reais(p.anual)}` : "Por mês, sem fidelidade";
    if (medicos <= 5) {
      el("pc-l1").textContent = "Até cinco médicos incluídos.";
      el("pc-l2").textContent = "R$ 39 por médico adicional.";
    } else {
      el("pc-l1").textContent = `${reais(p.mediaPorMedico)} por médico`;
      el("pc-l2").textContent = "Recepção e equipe administrativa incluídas.";
    }
    el("pc-n").textContent = String(medicos);
    el("pc-mensal").textContent = reais(p.mensal);
    el("pc-media").textContent = reais(p.mediaPorMedico);
    el("pc-anual").textContent = `${reais(p.anual)} por ano`;
    el("pc-economia").textContent = `${reais(p.economiaAnual)} por ano`;
    const teste = linkDoTeste(medicos, periodo), demo = linkDaDemonstracao(medicos);
    el("pc-teste").href = teste; el("pc-demo").href = demo;
    // o chat do site abre com a mensagem pronta (o link do WhatsApp fica para quem está sem JavaScript)
    el("pc-demo").setAttribute("data-chat-texto", mensagemDeDemonstracao(medicos));
    clearTimeout(falar);
    falar = setTimeout(() => {
      leitor.textContent = `${medicos} ${medicos === 1 ? "médico" : "médicos"}: ${anual ? `${reais(p.anualPorMes)} por mês no plano anual, ${reais(p.anual)} por ano` : `${reais(p.mensal)} por mês`}.`;
    }, 500);
  }
  function definir(n, origem) {
    const novo = prender(n);
    if (novo === medicos && origem !== "campo") { pintar(origem); return; }
    medicos = novo; erro.textContent = "";
    pintar(origem);
  }
  campo.addEventListener("input", () => {
    const so = campo.value.replace(/\D/g, "").slice(0, 3);
    if (so !== campo.value) campo.value = so;
    const n = lerMedicos(so);
    if (n === null) { erro.textContent = so ? `Escolha de ${MIN_MEDICOS} a ${MAX_MEDICOS} médicos.` : ""; return; }
    definir(n, "campo");
  });
  campo.addEventListener("blur", () => { campo.value = String(medicos); erro.textContent = ""; });
  campo.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { e.preventDefault(); definir(medicos + 1); }
    if (e.key === "ArrowDown") { e.preventDefault(); definir(medicos - 1); }
    if (e.key === "Enter") campo.blur();
  });
  trilho.addEventListener("input", () => definir(+trilho.value, "trilho"));
  trilho.addEventListener("change", () => medir("clinicas_preco_medicos", { medicos }));
  // Segurar o + ou o − repete, cada vez mais rápido
  [menos, mais].forEach((b) => {
    const d = +b.dataset.passo;
    let t = 0, vezes = 0;
    const parar = () => { clearTimeout(t); t = 0; };
    const repetir = () => { definir(medicos + d); vezes++; t = setTimeout(repetir, vezes > 8 ? 50 : 120); };
    b.addEventListener("pointerdown", (e) => { if (e.button) return; vezes = 0; t = setTimeout(repetir, 420); });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, parar));
    b.addEventListener("click", () => { if (vezes) { vezes = 0; return; } definir(medicos + d); });
  });
  per.forEach((b) => b.addEventListener("click", () => {
    periodo = b.dataset.periodo;
    per.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    pintar();
    medir("clinicas_preco_periodo", { periodo });
  }));
  pintar();
})();

/* ---------- conversões (sem dado pessoal) ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[data-cta], a[data-demo], a.chat-bt");
  if (!a) return;
  medir(a.hasAttribute("data-cta") ? "clinicas_cta_teste" : "clinicas_cta_conversa", { local: a.dataset.cta || a.dataset.demo || "flutuante" });
});

/* ---------- começar: as telas esperam a fonte para o texto sair certo ---------- */
function comecar() {
  historia.iniciar();
  personalizacao.iniciar();
  papeis.iniciar();
  montarFiltro();
  problema.iniciar();
}
const fonte = document.fonts ? Promise.race([document.fonts.load("700 20px Manrope"), new Promise((ok) => setTimeout(ok, 1500))]) : Promise.resolve();
fonte.then(comecar, comecar);

/* ---------- 3D: depois do primeiro gesto, com um aparelho perto da tela ---------- */
/* WebGL acelerado por placa de vídeo? Sem GPU (renderização por software: testes automáticos, máquinas virtuais,
   aceleração desligada) o 3D trava a página. Ali ficam as molduras, sem baixar o 3D. Com GPU, nada muda. */
function webglRapido() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const nome = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    const perde = gl.getExtension("WEBGL_lose_context");
    if (perde) perde.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(nome);
  } catch (e) { return false; }
}

(function tresD() {
  const els = $$("[data-aparelho]");
  if ((navigator.connection && navigator.connection.saveData) || !els.length || !("IntersectionObserver" in window) || !webglRapido()) return;
  let ja = false;
  const o = new IntersectionObserver((es) => {
    if (ja || !es.some((e) => e.isIntersecting)) return;
    ja = true; o.disconnect();
    fonte.then(() => import("/3d/docpede3d.js")).then((m) => m.montarAparelhos("/3d/")).catch(() => {});
  }, { rootMargin: "300px 0px" });
  const gestos = ["scroll", "pointerdown", "keydown", "touchstart", "wheel"];
  let comecou = false;
  function observar() {
    if (comecou) return;
    comecou = true;
    gestos.forEach((g) => removeEventListener(g, observar, true));
    els.forEach((a) => o.observe(a));
  }
  function esperar() {
    if (window.scrollY > 0) return observar();
    gestos.forEach((g) => addEventListener(g, observar, { capture: true, passive: true, once: true }));
  }
  if (document.readyState === "complete") esperar(); else addEventListener("load", esperar);
})();

/* ---------- calculadora: o código só vem quando a seção está chegando ---------- */
(function calculadora() {
  const calc = $("[data-calculadora]");
  if (!calc) return;
  const carregar = () => import("/componentes/calculadora.js").catch(() => calc.classList.add("pronta"));
  if (location.hash === "#calculadora" || !("IntersectionObserver" in window)) return carregar();
  const o = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; o.disconnect(); carregar(); }, { rootMargin: "900px 0px" });
  o.observe(calc);
})();
