// Telas de exemplo do Docpede Clínicas, desenhadas no próprio navegador (canvas 2D) com a marca de cada clínica.
// Viram a tela do iPhone e do MacBook em 3D (ver /3d/aparelhos.src.js) ou aparecem na moldura, sem 3D.
// Clínicas, médicos e pacientes são todos inventados. Nada daqui sai do aparelho.

/* ---------- clínicas fictícias ---------- */
const SERVICOS_PADRAO = [
  { tipo: "receita", nome: "Renovar receita", prazo: "Resposta em até 2 dias úteis" },
  { tipo: "atestado", nome: "Atestado", prazo: "Resposta em até 2 dias úteis" },
  { tipo: "laudo", nome: "Laudo", prazo: "Resposta em até 7 dias úteis" },
  { tipo: "exame", nome: "Pedido de exames", prazo: "Resposta em até 3 dias úteis" },
];

export const CLINICAS = [
  {
    id: "aravi", nome: "Centro Médico Aravi", curto: "Aravi", area: "Centro multidisciplinar", cor: "#1F5FA8", marca: "mais",
    especialidades: ["Clínica médica", "Endocrinologia", "Cardiologia", "Neurologia", "Dermatologia"],
    medicos: [
      { nome: "Dra. Paula Siqueira", esp: "Clínica médica" },
      { nome: "Dr. Eduardo Lacerda", esp: "Endocrinologia" },
      { nome: "Dra. Camila Torres", esp: "Cardiologia" },
      { nome: "Dr. Bruno Saldanha", esp: "Neurologia" },
      { nome: "Dra. Renata Vidal", esp: "Dermatologia" },
    ],
    servicos: SERVICOS_PADRAO,
    unidades: ["Unidade Centro", "Unidade Lago Sul"],
  },
  {
    id: "valecor", nome: "Valecor Cardiologia", curto: "Valecor", area: "Cardiologia", cor: "#B42D3C", marca: "pulso",
    especialidades: ["Cardiologia clínica", "Arritmia", "Insuficiência cardíaca", "Cardiologia do esporte"],
    medicos: [
      { nome: "Dr. Rafael Moreira", esp: "Cardiologia clínica" },
      { nome: "Dra. Lívia Prado", esp: "Arritmia" },
      { nome: "Dr. Tiago Ramos", esp: "Insuficiência cardíaca" },
      { nome: "Dra. Júlia Arantes", esp: "Cardiologia do esporte" },
    ],
    servicos: [SERVICOS_PADRAO[0], SERVICOS_PADRAO[3], SERVICOS_PADRAO[1], SERVICOS_PADRAO[2]],
    unidades: ["Unidade Paulista", "Unidade Moema"],
  },
  {
    id: "lirial", nome: "Lirial Dermatologia", curto: "Lirial", area: "Dermatologia", cor: "#A85A42", marca: "folha",
    especialidades: ["Dermatologia clínica", "Tricologia", "Dermatologia pediátrica", "Oncologia cutânea"],
    medicos: [
      { nome: "Dra. Bianca Nogueira", esp: "Dermatologia clínica" },
      { nome: "Dra. Marina Teles", esp: "Tricologia" },
      { nome: "Dr. Otávio Lins", esp: "Dermatologia pediátrica" },
      { nome: "Dra. Fernanda Baltar", esp: "Oncologia cutânea" },
    ],
    servicos: SERVICOS_PADRAO,
    unidades: ["Unidade Savassi"],
  },
  {
    id: "calmaris", nome: "Calmaris", curto: "Calmaris", area: "Psiquiatria e psicologia", cor: "#574B8C", marca: "onda",
    especialidades: ["Psiquiatria", "Psiquiatria da infância", "Psicogeriatria"],
    medicos: [
      { nome: "Dra. Helena Duarte", esp: "Psiquiatria" },
      { nome: "Dr. Caio Vilela", esp: "Psiquiatria" },
      { nome: "Dra. Sofia Amaral", esp: "Psiquiatria da infância" },
      { nome: "Dr. Henrique Bastos", esp: "Psicogeriatria" },
    ],
    servicos: [SERVICOS_PADRAO[0], { tipo: "laudo", nome: "Relatório", prazo: "Resposta em até 7 dias úteis" }, SERVICOS_PADRAO[1], SERVICOS_PADRAO[3]],
    unidades: ["Unidade Batel"],
  },
];

/** A marca que a pessoa monta na página (nome, cor, logo). Usa os médicos de exemplo do centro multidisciplinar. */
export function marcaPropria({ nome, cor, logo }) {
  const base = CLINICAS[0];
  const n = (nome || "").trim() || "Sua clínica";
  return Object.assign({}, base, { id: "propria", nome: n, curto: n.split(/\s+/).slice(0, 2).join(" "), area: "Clínica médica", cor: cor || "#0BA360", marca: "iniciais", logo: logo || null });
}

const PACIENTES = ["Luciana Ferraz", "Pedro Albuquerque", "Joana Ribeiro", "Marcos Tavares", "Teresa Campos", "André Pires", "Sílvia Moura", "Rui Fontes", "Clara Menezes", "Diego Barros", "Vera Lúcia Santos", "Otávio Reis"];
export const PROTOCOLO = "DP-7K2M9Q";

/* ---------- cores ---------- */
function rgb(h) {
  const t = h.replace("#", "");
  const n = parseInt(t.length === 3 ? t.split("").map((c) => c + c).join("") : t, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hex([r, g, b]) { return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join(""); }
function luz(c) {
  const [r, g, b] = rgb(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contraste(a, b) { const x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
export const TINTA = "#0E1A14";
/** Letra branca ou preta sobre a cor (a que der mais contraste; branca se passar de 4,5). */
export function letraSobre(cor) { return contraste(cor, "#FFFFFF") >= 4.5 || contraste(cor, "#FFFFFF") >= contraste(cor, TINTA) ? "#FFFFFF" : TINTA; }
function misturar(a, b, t) { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); }
/** A cor da marca para texto sobre branco: escurece até ler bem (4,5). */
export function corDeTexto(cor) { let c = cor, t = 0; while (contraste(c, "#FFFFFF") < 4.5 && t < 1) { t += 0.05; c = misturar(cor, "#000000", t); } return c; }
/** Contorno de destaque: a cor da marca, ou mais escura se ela for clara demais para aparecer no branco. */
function corDeLinha(cor) { return contraste(cor, "#FFFFFF") < 2 ? corDeTexto(cor) : cor; }
/** Fundo claro com um toque da marca. */
export function corClara(cor, t = 0.9) { return misturar(cor, "#FFFFFF", t); }

const C = { fundo: "#FAFCFB", linha: "#E3ECE7", tinta: TINTA, cinza: "#5B6B63", coluna: "#F0F4F2" };
const SELOS = {
  vermelho: ["#DC1F26", "#FFFFFF"], amarelo: ["#FFC21A", TINTA], rosa: ["#DB0A7B", "#FFFFFF"],
  azul: ["#2563EB", "#FFFFFF"], verde: ["#067A48", "#FFFFFF"], cinza: ["#E9EFEC", TINTA],
};

/* ---------- desenho ---------- */
const FONTE = '"Manrope", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); }
function caixa(c, x, y, w, h, r, fundo, borda) { rr(c, x, y, w, h, r); if (fundo) { c.fillStyle = fundo; c.fill(); } if (borda) { c.strokeStyle = borda; c.lineWidth = 2; c.stroke(); } }
function texto(c, s, x, y, { t = 20, p = 500, cor = C.tinta, al = "left", max = 0, base = "alphabetic" } = {}) {
  c.font = `${p} ${t}px ${FONTE}`; c.fillStyle = cor; c.textAlign = al; c.textBaseline = base;
  let str = String(s);
  if (max && c.measureText(str).width > max) { while (str.length > 1 && c.measureText(str + "…").width > max) str = str.slice(0, -1); str = str.trimEnd() + "…"; }
  c.fillText(str, x, y);
  return c.measureText(str).width;
}
function largura(c, s, t, p) { c.font = `${p} ${t}px ${FONTE}`; return c.measureText(s).width; }
// texto em várias linhas; devolve o y da última
function paragrafo(c, s, x, y, max, alturaLinha, op) {
  const palavras = String(s).split(" "); let linha = "", yy = y;
  c.font = `${op.p || 500} ${op.t || 20}px ${FONTE}`;
  for (const w of palavras) {
    const tenta = linha ? linha + " " + w : w;
    if (c.measureText(tenta).width > max && linha) { texto(c, linha, x, yy, op); linha = w; yy += alturaLinha; } else linha = tenta;
  }
  if (linha) texto(c, linha, x, yy, op);
  return yy;
}
function selo(c, s, x, y, tipo, t = 15) {
  const [f, l] = SELOS[tipo] || SELOS.cinza;
  const w = largura(c, s, t, 700) + t * 1.4, h = t * 2;
  caixa(c, x, y, w, h, h / 2, f);
  texto(c, s, x + t * 0.7, y + h / 2 + 1, { t, p: 700, cor: l, base: "middle" });
  return w;
}

const ICONES = {
  receita: "M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7zM8.5 8.5l7 7",
  atestado: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6",
  laudo: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 15l2 2 4-4",
  exame: "M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3",
  inicio: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  lista: "M11 6h10M11 12h10M11 18h10M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18h4",
  busca: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  agenda: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  equipe: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-5-6.7",
  unidade: "M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3",
  grafico: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  marca: "M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01",
  retorno: "M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4",
  quadro: "M4 4h6v16H4zM14 4h6v10h-6z",
  pacientes: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  sino: "M6 17h12l-1.5-2v-4a4.5 4.5 0 0 0-9 0v4zM10 20h4",
  seta: "M9 5l7 7-7 7",
  voltar: "M15 5l-7 7 7 7",
  certo: "M5 12.5l4.5 4.5L19 7",
  baixo: "M6 9l6 6 6-6",
  cadeado: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
};
const caminhos = {};
function icone(c, nome, x, y, tam, cor, grossura = 1.8) {
  const p = caminhos[nome] || (caminhos[nome] = new Path2D(ICONES[nome]));
  c.save(); c.translate(x, y); c.scale(tam / 24, tam / 24);
  c.strokeStyle = cor; c.lineWidth = grossura; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(p); c.restore();
}

// Símbolos das clínicas (grade de 48), em branco sobre a cor
export const MARCAS = {
  mais: "M24 13v22M13 24h22",
  pulso: "M8 26h8l4-9 6 17 5-12 3 4h6",
  folha: "M14 35c0-13 8-21 22-23-1 15-9 23-22 23zM14 35l11-11",
  onda: "M10 19c5-5 9-5 14 0s9 5 14 0M10 30c5-5 9-5 14 0s9 5 14 0",
};
function iniciais(nome) {
  const p = nome.replace(/^(dra?\.|centro m[eé]dico|cl[ií]nica|instituto)\s+/i, "").split(/\s+/).filter(Boolean);
  return ((p[0] || "S")[0] + (p[1] ? p[1][0] : "")).toUpperCase();
}
/** O logo da clínica num quadrado arredondado (ou a imagem enviada pela pessoa). */
function logo(c, m, x, y, tam, raio) {
  const r = raio === undefined ? tam * 0.3 : raio;
  if (m.logo) {
    caixa(c, x, y, tam, tam, r, "#FFFFFF", C.linha);
    const iw = m.logo.naturalWidth || m.logo.width, ih = m.logo.naturalHeight || m.logo.height;
    const k = Math.min((tam * 0.8) / iw, (tam * 0.8) / ih);
    c.save(); rr(c, x, y, tam, tam, r); c.clip();
    c.drawImage(m.logo, x + (tam - iw * k) / 2, y + (tam - ih * k) / 2, iw * k, ih * k);
    c.restore();
    return;
  }
  caixa(c, x, y, tam, tam, r, m.cor);
  const letra = letraSobre(m.cor);
  if (m.marca === "iniciais" || !MARCAS[m.marca]) {
    texto(c, iniciais(m.nome), x + tam / 2, y + tam / 2 + tam * 0.03, { t: tam * 0.4, p: 800, cor: letra, al: "center", base: "middle" });
    return;
  }
  const p = caminhos["m-" + m.marca] || (caminhos["m-" + m.marca] = new Path2D(MARCAS[m.marca]));
  c.save(); c.translate(x, y); c.scale(tam / 48, tam / 48);
  c.strokeStyle = letra; c.lineWidth = 4.2; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(p); c.restore();
}
function avatar(c, nome, x, y, d, fundo, cor) {
  c.beginPath(); c.arc(x + d / 2, y + d / 2, d / 2, 0, Math.PI * 2); c.fillStyle = fundo; c.fill();
  texto(c, iniciais(nome), x + d / 2, y + d / 2 + 1, { t: d * 0.38, p: 700, cor, al: "center", base: "middle" });
}
const primeiroNome = (n) => n.replace(/^(Dra?\.)\s+/, "$1 ").split(" ").slice(0, 2).join(" ");

/* ---------- pedidos de exemplo de cada clínica ---------- */
function nomeDoTipo(m, tipo) {
  const s = m.servicos.find((x) => x.tipo === tipo);
  if (tipo === "receita") return "Renovação de receita";
  return s ? s.nome : tipo;
}
export function pedidosDe(m) {
  const d = m.medicos, n = d.length;
  const L = [
    ["novos", "Pedro Albuquerque", "exame", 1, "chegou há 12 min", []],
    ["novos", "Joana Ribeiro", "atestado", 2, "chegou há 40 min", []],
    ["novos", "Marcos Tavares", "receita", 3, "chegou há 2 h", [["Possível repetido", "rosa"]]],
    ["novos", "Teresa Campos", "laudo", 0, "chegou há 1 dia", [["Atrasado", "vermelho"]]],
    ["analise", "André Pires", "receita", 0, "chegou há 3 h", []],
    ["analise", "Sílvia Moura", "receita", 1, "chegou há 5 h", [["Limite de renovações", "amarelo"]]],
    ["analise", "Rui Fontes", "atestado", 2, "chegou há 1 dia", []],
    ["espera", "Clara Menezes", "exame", 3, "esperando há 6 h", [["Aguardando paciente", "amarelo"]]],
    ["prontos", "Diego Barros", "receita", 1, "concluído há 1 h", [["Emitido", "verde"]]],
    ["prontos", "Vera Lúcia Santos", "laudo", 0, "concluído há 3 h", [["Emitido", "verde"]]],
    ["prontos", "Otávio Reis", "atestado", 2, "concluído ontem", [["Precisa de consulta", "amarelo"]]],
  ];
  return L.map(([etapa, paciente, tipo, i, tempo, selos]) => ({ etapa, paciente, tipo: nomeDoTipo(m, tipo), medico: d[i % n].nome, tempo, selos }));
}
export function pedidoNovo(m, medico) {
  return { etapa: "novos", paciente: PACIENTES[0], tipo: "Renovação de receita", medico: medico || m.medicos[0].nome, tempo: "chegou agora", selos: [["Novo", "azul"]], novo: true };
}

/* ---------- celular (560 × 1214, com a faixa da ilha no topo) ---------- */
export const FONE = { w: 560, h: 1214 };
function barraDeStatus(c, cor) {
  texto(c, "9:41", 64, 44, { t: 24, p: 700, cor });
  c.fillStyle = cor;
  for (let i = 0; i < 4; i++) { rr(c, 418 + i * 9, 38 - i * 4, 6, 8 + i * 4, 2); c.fill(); }
  caixa(c, 462, 28, 40, 20, 6, null); c.strokeStyle = cor; c.lineWidth = 2; c.stroke();
  rr(c, 466, 32, 28, 12, 3); c.fill();
}
function barraDeBaixo(c, m, ativa) {
  caixa(c, 0, 1104, 560, 110, 0, "#FFFFFF");
  c.fillStyle = C.linha; c.fillRect(0, 1104, 560, 2);
  const itens = [["inicio", "Início", 140], ["lista", "Meus pedidos", 420]];
  itens.forEach(([ic, rot, x], i) => {
    const on = i === ativa;
    if (on) caixa(c, x - 50, 1118, 100, 46, 23, corClara(m.cor, 0.86));
    icone(c, ic, x - 14, 1127, 28, on ? corDeTexto(m.cor) : C.cinza);
    texto(c, rot, x, 1190, { t: 19, p: on ? 700 : 600, cor: on ? corDeTexto(m.cor) : C.cinza, al: "center" });
  });
  caixa(c, 200, 1200, 160, 7, 4, "#0E1A14");
}
function topoDoFluxo(c, m, titulo, passo) {
  caixa(c, 0, 0, 560, 1214, 0, C.fundo);
  caixa(c, 0, 0, 560, 170, 0, "#FFFFFF");
  c.fillStyle = C.linha; c.fillRect(0, 170, 560, 2);
  barraDeStatus(c, C.tinta);
  icone(c, "voltar", 34, 98, 32, C.tinta, 2.2);
  logo(c, m, 86, 90, 48);
  texto(c, titulo, 150, 122, { t: 24, p: 700, max: 330 });
  if (passo) {
    texto(c, passo, 36, 236, { t: 19, p: 700, cor: corDeTexto(m.cor) });
    const [a, b] = passo.match(/\d+/g).map(Number);
    for (let i = 0; i < b; i++) caixa(c, 36 + i * 164, 254, 152, 8, 4, i < a ? m.cor : C.linha);
  }
}
function botaoGrande(c, m, rotulo, y) {
  caixa(c, 36, y, 488, 88, 44, m.cor);
  texto(c, rotulo, 280, y + 45, { t: 25, p: 700, cor: letraSobre(m.cor), al: "center", base: "middle" });
}
function opcao(c, m, y, h, marcada) {
  caixa(c, 36, y, 488, h, 28, "#FFFFFF", marcada ? m.cor : C.linha);
  if (marcada) { rr(c, 36, y, 488, h, 28); c.lineWidth = 4; c.strokeStyle = corDeLinha(m.cor); c.stroke(); }
  const cx = 478, cy = y + h / 2;
  c.beginPath(); c.arc(cx, cy, 16, 0, Math.PI * 2);
  if (marcada) { c.fillStyle = m.cor; c.fill(); icone(c, "certo", cx - 11, cy - 11, 22, letraSobre(m.cor), 3); }
  else { c.strokeStyle = "#C5D1CB"; c.lineWidth = 2.5; c.stroke(); }
}

export function foneInicio(c, m) {
  const letra = letraSobre(m.cor);
  caixa(c, 0, 0, 560, 1214, 0, C.fundo);
  // capa: a cor da clínica, com formas leves
  c.fillStyle = m.cor; c.fillRect(0, 0, 560, 268);
  c.save(); c.globalAlpha = 0.1; c.fillStyle = letra;
  c.beginPath(); c.arc(470, 40, 170, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(40, 250, 120, 0, Math.PI * 2); c.fill(); c.restore();
  barraDeStatus(c, letra);
  // nome no topo
  const wNome = Math.min(400, largura(c, m.nome, 21, 700) + 92);
  caixa(c, 30, 84, wNome, 64, 32, "#FFFFFF");
  logo(c, m, 38, 92, 48, 24);
  texto(c, m.nome, 98, 124, { t: 21, p: 700, max: wNome - 84, base: "middle" });
  // logo grande
  c.beginPath(); c.arc(280, 268, 74, 0, Math.PI * 2); c.fillStyle = "#FFFFFF"; c.fill();
  logo(c, m, 222, 210, 116, 58);
  texto(c, m.nome, 280, 392, { t: 33, p: 700, al: "center", max: 500 });
  texto(c, `${m.area} · ${m.medicos.length} médicos`, 280, 430, { t: 20, p: 500, cor: C.cinza, al: "center", max: 500 });
  texto(c, "Peça pelo celular e acompanhe cada passo.", 280, 474, { t: 20, p: 500, cor: C.cinza, al: "center", max: 500 });
  // especialidades
  texto(c, "Especialidades", 36, 540, { t: 20, p: 700, cor: C.cinza });
  let x = 36, y = 560;
  m.especialidades.forEach((e) => {
    const w = largura(c, e, 19, 700) + 36;
    if (x + w > 524) { x = 36; y += 58; }
    if (y > 620) return;
    caixa(c, x, y, w, 46, 23, corClara(m.cor, 0.88));
    texto(c, e, x + 18, y + 24, { t: 19, p: 700, cor: corDeTexto(m.cor), base: "middle" });
    x += w + 10;
  });
  // serviços
  texto(c, "O que você precisa?", 36, 712, { t: 20, p: 700, cor: C.cinza });
  m.servicos.forEach((s, i) => {
    const cx = 36 + (i % 2) * 250, cy = 730 + Math.floor(i / 2) * 104;
    caixa(c, cx, cy, 238, 92, 26, "#FFFFFF", C.linha);
    caixa(c, cx + 16, cy + 18, 56, 56, 18, corClara(m.cor, 0.88));
    icone(c, s.tipo, cx + 30, cy + 32, 28, corDeTexto(m.cor));
    if (largura(c, s.nome, 19, 700) > 136) paragrafo(c, s.nome, cx + 86, cy + 40, 136, 24, { t: 19, p: 700, base: "middle" });
    else texto(c, s.nome, cx + 86, cy + 52, { t: 19, p: 700, max: 140, base: "middle" });
  });
  botaoGrande(c, m, "Fazer um pedido", 960);
  barraDeBaixo(c, m, 0);
}

export function foneEspecialidades(c, m, escolhida = 0) {
  topoDoFluxo(c, m, "Novo pedido", "Passo 1 de 3");
  texto(c, "Qual especialidade?", 36, 336, { t: 36, p: 700 });
  texto(c, "Escolha onde você já é atendido.", 36, 378, { t: 20, cor: C.cinza });
  m.especialidades.slice(0, 5).forEach((e, i) => {
    const y = 412 + i * 104;
    opcao(c, m, y, 90, i === escolhida);
    texto(c, e, 64, y + 46, { t: 23, p: 700, base: "middle", max: 360 });
  });
  botaoGrande(c, m, "Continuar", 1080);
}

export function foneMedicos(c, m, esp = 0, escolhido = 0) {
  topoDoFluxo(c, m, "Novo pedido", "Passo 2 de 3");
  texto(c, "Com qual médico?", 36, 336, { t: 36, p: 700 });
  texto(c, m.especialidades[esp] || m.area, 36, 378, { t: 20, cor: C.cinza });
  const lista = m.medicos.slice(0, 4);
  lista.forEach((d, i) => {
    const y = 412 + i * 124;
    opcao(c, m, y, 110, i === escolhido);
    avatar(c, d.nome, 60, y + 23, 64, corClara(m.cor, 0.86), corDeTexto(m.cor));
    texto(c, d.nome, 144, y + 48, { t: 23, p: 700, max: 290 });
    texto(c, `${d.esp} · ${m.unidades[i % m.unidades.length]}`, 144, y + 80, { t: 18, cor: C.cinza, max: 290 });
  });
  botaoGrande(c, m, "Continuar", 1080);
}

export function fonePedido(c, m, medico = 0) {
  topoDoFluxo(c, m, "Novo pedido", "Passo 3 de 3");
  texto(c, "O que você precisa?", 36, 336, { t: 36, p: 700 });
  texto(c, `Para ${m.medicos[medico].nome}`, 36, 378, { t: 20, cor: C.cinza, max: 488 });
  m.servicos.forEach((s, i) => {
    const y = 412 + i * 124;
    opcao(c, m, y, 110, i === 0);
    caixa(c, 58, y + 25, 60, 60, 18, corClara(m.cor, 0.88));
    icone(c, s.tipo, 74, y + 41, 28, corDeTexto(m.cor));
    texto(c, s.nome, 140, y + 50, { t: 23, p: 700, max: 290 });
    texto(c, s.prazo, 140, y + 82, { t: 18, cor: C.cinza, max: 290 });
  });
  botaoGrande(c, m, "Enviar pedido", 1080);
}

export function foneEnviado(c, m, medico = 0) {
  caixa(c, 0, 0, 560, 1214, 0, C.fundo);
  barraDeStatus(c, C.tinta);
  logo(c, m, 36, 92, 48);
  texto(c, m.nome, 98, 124, { t: 21, p: 700, max: 400, base: "middle" });
  c.beginPath(); c.arc(280, 300, 74, 0, Math.PI * 2); c.fillStyle = corClara(m.cor, 0.86); c.fill();
  c.beginPath(); c.arc(280, 300, 50, 0, Math.PI * 2); c.fillStyle = m.cor; c.fill();
  icone(c, "certo", 252, 272, 56, letraSobre(m.cor), 3);
  texto(c, "Pedido enviado", 280, 438, { t: 38, p: 700, al: "center" });
  texto(c, "A equipe já recebeu o seu pedido.", 280, 480, { t: 20, cor: C.cinza, al: "center" });
  caixa(c, 36, 530, 488, 300, 28, "#FFFFFF", C.linha);
  const linhas = [["Protocolo", PROTOCOLO], ["Pedido", "Renovação de receita"], ["Médico", m.medicos[medico].nome], ["Unidade", m.unidades[0]]];
  linhas.forEach(([a, b], i) => {
    const y = 586 + i * 70;
    texto(c, a, 64, y, { t: 19, cor: C.cinza });
    texto(c, b, 496, y, { t: 20, p: 700, al: "right", max: 300 });
    if (i < 3) { c.fillStyle = C.linha; c.fillRect(64, y + 26, 432, 2); }
  });
  caixa(c, 36, 860, 488, 96, 24, corClara(m.cor, 0.92));
  icone(c, "sino", 62, 888, 30, corDeTexto(m.cor));
  paragrafo(c, "Você recebe um aviso quando o pedido for atualizado.", 110, 900, 380, 28, { t: 19, p: 600, cor: corDeTexto(m.cor) });
  botaoGrande(c, m, "Acompanhar pedido", 990);
}

export function foneAviso(c, m) {
  // tela bloqueada: o aviso só diz "Seu pedido foi atualizado" e o protocolo
  const g = c.createLinearGradient(0, 0, 0, 1214);
  g.addColorStop(0, misturar(m.cor, "#0B0F0D", 0.55)); g.addColorStop(1, misturar(m.cor, "#0B0F0D", 0.86));
  c.fillStyle = g; c.fillRect(0, 0, 560, 1214);
  barraDeStatus(c, "#FFFFFF");
  icone(c, "cadeado", 266, 96, 28, "rgba(255,255,255,.9)", 2.2);
  texto(c, "terça-feira, 15 de dezembro", 280, 196, { t: 22, p: 600, cor: "rgba(255,255,255,.86)", al: "center" });
  texto(c, "9:41", 280, 318, { t: 128, p: 600, cor: "#FFFFFF", al: "center" });
  caixa(c, 24, 640, 512, 146, 36, "rgba(245,247,246,.9)");
  logo(c, m, 48, 668, 56, 16);
  texto(c, m.curto.toUpperCase(), 122, 690, { t: 16, p: 700, cor: "#3C4A43", max: 280 });
  texto(c, "agora", 506, 690, { t: 16, p: 600, cor: "#5B6B63", al: "right" });
  texto(c, "Seu pedido foi atualizado", 122, 726, { t: 23, p: 700, max: 390 });
  texto(c, `Protocolo ${PROTOCOLO}`, 122, 760, { t: 21, cor: "#3C4A43" });
  caixa(c, 200, 1188, 160, 7, 4, "rgba(255,255,255,.85)");
}

function cartaoMob(c, m, p, y, destaque) {
  caixa(c, 24, y, 512, 150, 26, "#FFFFFF", destaque ? null : C.linha);
  if (destaque) { rr(c, 24, y, 512, 150, 26); c.lineWidth = 4; c.strokeStyle = corDeLinha(m.cor); c.stroke(); }
  texto(c, p.paciente, 52, y + 46, { t: 22, p: 700, max: 300 });
  texto(c, p.tipo, 52, y + 80, { t: 19, cor: C.cinza, max: 300 });
  texto(c, `${primeiroNome(p.medico)} · ${p.tempo}`, 52, y + 118, { t: 17, cor: C.cinza, max: 430 });
  let x = 508;
  p.selos.slice(0, 1).forEach(([s, t]) => { const w = largura(c, s, 15, 700) + 21; selo(c, s, x - w, y + 22, t); x -= w + 8; });
}
export function foneQuadro(c, m, { medico = null } = {}) {
  caixa(c, 0, 0, 560, 1214, 0, C.fundo);
  caixa(c, 0, 0, 560, 156, 0, "#FFFFFF");
  barraDeStatus(c, C.tinta);
  logo(c, m, 28, 84, 52);
  texto(c, m.nome, 94, 112, { t: 21, p: 700, max: 360, base: "middle" });
  icone(c, "sino", 494, 96, 30, C.tinta);
  texto(c, medico ? "Seus pedidos" : "Pedidos", 28, 222, { t: 38, p: 700 });
  texto(c, medico || "Todos os profissionais", 28, 258, { t: 19, cor: C.cinza, max: 500 });
  const abas = [["Novos", 4], ["Análise", 3], ["Espera", 1], ["Prontos", 3]];
  caixa(c, 24, 284, 512, 64, 32, "#ECF1EE");
  abas.forEach(([a, n], i) => {
    const x = 28 + i * 127;
    if (i === 0) caixa(c, x, 288, 123, 56, 28, "#FFFFFF");
    texto(c, `${a} ${n}`, x + 61, 318, { t: 18, p: 700, cor: i === 0 ? C.tinta : C.cinza, al: "center", base: "middle" });
  });
  let lista = [pedidoNovo(m, medico || m.medicos[0].nome)].concat(pedidosDe(m).filter((p) => p.etapa === "novos"));
  if (medico) lista = lista.filter((p) => p.medico === medico).concat(pedidosDe(m).filter((p) => p.medico === medico && p.etapa === "analise"));
  lista.slice(0, 4).forEach((p, i) => cartaoMob(c, m, p, 372 + i * 166, p.novo));
  caixa(c, 0, 1104, 560, 110, 0, "#FFFFFF"); c.fillStyle = C.linha; c.fillRect(0, 1104, 560, 2);
  [["quadro", "Pedidos"], ["retorno", "Retornos"], ["pacientes", "Pacientes"], ["lista", "Mais"]].forEach(([ic, r], i) => {
    const x = 70 + i * 140, on = i === 0;
    if (on) caixa(c, x - 44, 1118, 88, 44, 22, corClara(m.cor, 0.86));
    icone(c, ic, x - 13, 1126, 26, on ? corDeTexto(m.cor) : C.cinza);
    texto(c, r, x, 1188, { t: 17, p: on ? 700 : 600, cor: on ? corDeTexto(m.cor) : C.cinza, al: "center" });
  });
}

export function foneEquipe(c, m) {
  caixa(c, 0, 0, 560, 1214, 0, C.fundo);
  caixa(c, 0, 0, 560, 156, 0, "#FFFFFF");
  barraDeStatus(c, C.tinta);
  logo(c, m, 28, 84, 52);
  texto(c, m.nome, 94, 112, { t: 21, p: 700, max: 400, base: "middle" });
  texto(c, "Equipe", 28, 222, { t: 38, p: 700 });
  const wU = largura(c, m.unidades[0], 18, 700) + 70;
  caixa(c, 28, 244, wU, 48, 24, "#FFFFFF", C.linha);
  icone(c, "unidade", 42, 256, 24, C.cinza);
  texto(c, m.unidades[0], 74, 269, { t: 18, p: 700, base: "middle" });
  const pessoas = m.medicos.slice(0, 4).map((d) => [d.nome, d.nome.startsWith("Dra") ? "Médica" : "Médico", "Acesso próprio · prescreve"])
    .concat([["Rita Gomes", "Recepção", "Organiza os pedidos"], ["Júlio Neves", "Gestão", "Vê os indicadores"]]);
  pessoas.slice(0, 6).forEach(([n, papel, acesso], i) => {
    const y = 318 + i * 116;
    caixa(c, 24, y, 512, 104, 24, "#FFFFFF", C.linha);
    avatar(c, n, 44, y + 22, 60, papel.startsWith("Méd") ? corClara(m.cor, 0.86) : "#E9EFEC", papel.startsWith("Méd") ? corDeTexto(m.cor) : C.tinta);
    texto(c, n, 122, y + 46, { t: 21, p: 700, max: 250 });
    texto(c, acesso, 122, y + 78, { t: 17, cor: C.cinza, max: 250 });
    const w = largura(c, papel, 15, 700) + 21;
    selo(c, papel, 512 - w, y + 34, papel.startsWith("Méd") ? "azul" : "cinza");
  });
  botaoGrande(c, m, "Convidar pessoa", 1030);
  caixa(c, 200, 1200, 160, 7, 4, C.tinta);
}

/* ---------- MacBook (1512 × 958, abaixo da barra do Mac) ---------- */
export const MAC = { w: 1512, h: 958 };
const MENU = [["quadro", "Pedidos"], ["retorno", "Acompanhamento"], ["pacientes", "Pacientes"], ["agenda", "Agenda"], ["equipe", "Equipe"], ["unidade", "Unidades"], ["grafico", "Indicadores"], ["marca", "Sua marca"]];
function casca(c, m, ativo, quem = ["Rita Gomes", "Recepção"]) {
  caixa(c, 0, 0, 1512, 958, 0, C.fundo);
  // menu lateral com a marca
  caixa(c, 0, 0, 262, 958, 0, "#FFFFFF");
  c.fillStyle = C.linha; c.fillRect(262, 0, 2, 958);
  logo(c, m, 26, 26, 52);
  texto(c, m.curto, 92, 46, { t: 21, p: 800, max: 160 });
  texto(c, m.area, 92, 72, { t: 15, cor: C.cinza, max: 160 });
  caixa(c, 22, 104, 218, 48, 24, "#FFFFFF", C.linha);
  icone(c, "unidade", 36, 116, 22, C.cinza);
  texto(c, m.unidades.length > 1 ? "Todas as unidades" : m.unidades[0], 66, 129, { t: 16, p: 700, base: "middle", max: 140 });
  icone(c, "baixo", 210, 118, 18, C.cinza);
  MENU.forEach(([ic, r], i) => {
    const y = 180 + i * 58, on = i === ativo;
    if (on) caixa(c, 14, y, 234, 48, 24, corClara(m.cor, 0.86));
    icone(c, ic, 32, y + 12, 24, on ? corDeTexto(m.cor) : "#4B5650");
    texto(c, r, 70, y + 25, { t: 18, p: on ? 800 : 600, cor: on ? corDeTexto(m.cor) : "#33413A", base: "middle" });
  });
  c.fillStyle = C.linha; c.fillRect(22, 870, 218, 2);
  avatar(c, quem[0], 22, 888, 48, "#E9EFEC", C.tinta);
  texto(c, quem[0], 82, 908, { t: 17, p: 700, max: 160 });
  texto(c, quem[1], 82, 930, { t: 15, cor: C.cinza, max: 160 });
  // barra de cima
  caixa(c, 300, 18, 520, 54, 27, "#FFFFFF", C.linha);
  icone(c, "busca", 322, 33, 24, C.cinza);
  texto(c, "Paciente, protocolo ou CPF", 360, 46, { t: 17, cor: C.cinza, base: "middle" });
  icone(c, "sino", 1384, 31, 28, C.tinta);
  avatar(c, quem[0], 1430, 22, 48, corClara(m.cor, 0.86), corDeTexto(m.cor));
}
function botaoMac(c, m, rotulo, x, y) {
  const w = largura(c, rotulo, 17, 700) + 44;
  caixa(c, x - w, y, w, 50, 25, m.cor);
  texto(c, rotulo, x - w / 2, y + 26, { t: 17, p: 700, cor: letraSobre(m.cor), al: "center", base: "middle" });
}
function chips(c, m, lista, ativa, x, y) {
  lista.forEach((s, i) => {
    const on = i === ativa, w = largura(c, s, 16, 700) + 36;
    if (x + w > 1480) return;
    caixa(c, x, y, w, 44, 22, on ? m.cor : "#FFFFFF", on ? null : C.linha);
    texto(c, s, x + w / 2, y + 23, { t: 16, p: 700, cor: on ? letraSobre(m.cor) : "#33413A", al: "center", base: "middle" });
    x += w + 10;
  });
}
function cartaoMac(c, m, p, x, y, w, destaque) {
  const h = 118 + (p.selos.length ? 40 : 0);
  caixa(c, x, y, w, h, 22, "#FFFFFF", destaque ? null : C.linha);
  if (destaque) { rr(c, x, y, w, h, 22); c.lineWidth = 4; c.strokeStyle = corDeLinha(m.cor); c.stroke(); }
  texto(c, p.paciente, x + 20, y + 38, { t: 19, p: 700, max: w - 40 });
  texto(c, p.tipo, x + 20, y + 66, { t: 16, cor: C.cinza, max: w - 40 });
  avatar(c, p.medico, x + 20, y + 80, 24, corClara(m.cor, 0.86), corDeTexto(m.cor));
  texto(c, `${primeiroNome(p.medico)} · ${p.tempo}`, x + 52, y + 98, { t: 14.5, cor: C.cinza, max: w - 72 });
  let sx = x + 20;
  p.selos.forEach(([s, t]) => { sx += selo(c, s, sx, y + 116, t, 14) + 8; });
  return h;
}
const ETAPAS = [["novos", "Novos"], ["analise", "Em análise"], ["espera", "Aguardando paciente"], ["prontos", "Concluídos"]];

/** Quadro de pedidos. medico: só os pedidos dele; novo: o pedido que acabou de chegar; recebido: o pedido já com o médico. */
export function macQuadro(c, m, { medico = null, novo = false, recebido = false, emitido = false } = {}) {
  casca(c, m, 0, medico ? [medico, m.medicos.find((d) => d.nome === medico)?.esp || "Médico"] : undefined);
  const todos = pedidosDe(m);
  const chegou = pedidoNovo(m);
  let lista = todos.slice();
  if (emitido) lista.unshift(Object.assign({}, chegou, { etapa: "prontos", tempo: "concluído agora", selos: [["Emitido", "verde"]] }));
  else if (novo || recebido) lista.unshift(recebido ? Object.assign({}, chegou, { etapa: "analise", tempo: "chegou há 2 min", selos: [] }) : chegou);
  if (medico) lista = lista.filter((p) => p.medico === medico);
  texto(c, medico ? "Seus pedidos" : "Pedidos", 300, 138, { t: 40, p: 800 });
  texto(c, medico ? `${medico} · ${lista.filter((p) => p.etapa !== "prontos").length} pedidos abertos` : `${lista.filter((p) => p.etapa !== "prontos").length} pedidos abertos · ${m.medicos.length} profissionais`, 300, 174, { t: 18, cor: C.cinza });
  botaoMac(c, m, "Novo pedido", 1480, 104);
  if (!medico) chips(c, m, ["Todos os profissionais"].concat(m.medicos.map((d) => primeiroNome(d.nome))), 0, 300, 200);
  const y0 = medico ? 210 : 268, cw = 284;
  ETAPAS.forEach(([id, nome], i) => {
    const x = 300 + i * (cw + 14), daqui = lista.filter((p) => p.etapa === id);
    caixa(c, x, y0, cw, 958 - y0 + 20, 26, C.coluna);
    texto(c, nome, x + 20, y0 + 40, { t: 18, p: 700 });
    caixa(c, x + cw - 50, y0 + 18, 34, 32, 10, "#FFFFFF");
    texto(c, String(daqui.length), x + cw - 33, y0 + 35, { t: 16, p: 700, al: "center", base: "middle" });
    let y = y0 + 64;
    daqui.forEach((p) => { if (y > 900) return; y += cartaoMac(c, m, p, x + 10, y, cw - 20, p.novo || ((recebido || emitido) && p.paciente === chegou.paciente)) + 12; });
  });
}

export function macIndicadores(c, m) {
  casca(c, m, 6, ["Júlio Neves", "Gestão"]);
  texto(c, "Visão da clínica", 300, 138, { t: 40, p: 800 });
  texto(c, "Dezembro · números de exemplo", 300, 174, { t: 18, cor: C.cinza });
  chips(c, m, ["Todas as unidades"].concat(m.unidades), 0, 300, 200);
  const kpis = [["18", "Pedidos abertos"], ["214", "Concluídos no mês"], ["96", "Em acompanhamento"], [String(m.medicos.length + 3), "Pessoas na equipe"]];
  kpis.forEach(([n, r], i) => {
    const x = 300 + i * 298;
    caixa(c, x, 266, 284, 118, 26, "#FFFFFF", C.linha);
    texto(c, n, x + 24, 330, { t: 40, p: 800 });
    texto(c, r, x + 24, 362, { t: 17, cor: C.cinza });
  });
  // pedidos por profissional
  caixa(c, 300, 404, 700, 540, 26, "#FFFFFF", C.linha);
  texto(c, "Pedidos por profissional", 326, 450, { t: 21, p: 800 });
  texto(c, "No mês", 974, 450, { t: 16, cor: C.cinza, al: "right" });
  const valores = [62, 48, 41, 35, 28, 22];
  m.medicos.slice(0, 5).forEach((d, i) => {
    const y = 492 + i * 86, v = valores[i], w = (v / 62) * 380;
    avatar(c, d.nome, 326, y, 44, corClara(m.cor, 0.86), corDeTexto(m.cor));
    texto(c, d.nome, 386, y + 18, { t: 17, p: 700, max: 220 });
    texto(c, d.esp, 386, y + 40, { t: 14.5, cor: C.cinza, max: 220 });
    caixa(c, 560, y + 12, 380, 20, 10, "#EEF2F0");
    caixa(c, 560, y + 12, w, 20, 10, m.cor);
    texto(c, String(v), 974, y + 28, { t: 17, p: 800, al: "right" });
  });
  // equipe e permissões
  caixa(c, 1016, 404, 464, 540, 26, "#FFFFFF", C.linha);
  texto(c, "Equipe e permissões", 1042, 450, { t: 21, p: 800 });
  const eq = [[m.medicos[0].nome, "Prescreve e decide", "azul", "Médico"], [m.medicos[1].nome, "Prescreve e decide", "azul", "Médico"], ["Rita Gomes", "Organiza os pedidos", "cinza", "Recepção"], ["Ana Clara Lopes", "Organiza os pedidos", "cinza", "Recepção"], ["Júlio Neves", "Indicadores e equipe", "verde", "Gestão"]];
  eq.forEach(([n, a, t, papel], i) => {
    const y = 484 + i * 88;
    avatar(c, n, 1042, y, 44, "#E9EFEC", C.tinta);
    texto(c, n, 1100, y + 18, { t: 16.5, p: 700, max: 220 });
    texto(c, a, 1100, y + 40, { t: 14.5, cor: C.cinza, max: 220 });
    const w = largura(c, papel, 13, 700) + 18;
    selo(c, papel, 1456 - w, y + 8, t, 13);
  });
}

/** Calendário de acompanhamento. medico: filtra os retornos de um profissional. */
export function macAcompanhamento(c, m, { medico = null } = {}) {
  casca(c, m, 1);
  const idx = medico ? Math.max(0, m.medicos.findIndex((d) => d.nome === medico)) : -1;
  texto(c, "Acompanhamento", 300, 138, { t: 40, p: 800 });
  texto(c, "Retornos da semana, quem está pendente e quem já tem consulta marcada.", 300, 174, { t: 18, cor: C.cinza });
  chips(c, m, ["Todos os profissionais"].concat(m.medicos.map((d) => primeiroNome(d.nome))), idx + 1, 300, 200);
  const k = medico ? [[2, "Pendentes"], [3, "Voltam esta semana"], [2, "Consultas marcadas"]] : [[6, "Pendentes"], [11, "Voltam esta semana"], [7, "Consultas marcadas"]];
  k.forEach(([n, r], i) => {
    const x = 300 + i * 398;
    caixa(c, x, 266, 384, 104, 26, i === 0 ? "#FEF3F2" : "#FFFFFF", i === 0 ? null : C.linha);
    texto(c, String(n), x + 24, 324, { t: 38, p: 800, cor: i === 0 ? "#B42318" : C.tinta });
    texto(c, r, x + 24, 352, { t: 17, cor: C.cinza });
  });
  // calendário de retornos
  caixa(c, 300, 388, 1180, 236, 26, "#FFFFFF", C.linha);
  texto(c, "Calendário de retornos", 326, 430, { t: 20, p: 800 });
  const col = ["Pendentes", "Esta semana", "Próxima", "Em 2 sem.", "Em 3 sem.", "Depois"];
  const alt = medico ? [2, 3, 1, 2, 1, 1] : [6, 11, 5, 4, 6, 3];
  col.forEach((r, i) => {
    const x = 400 + i * 196, h = 16 + alt[i] * 9;
    texto(c, String(alt[i]), x, 470, { t: 18, p: 700, al: "center" });
    caixa(c, x - 22, 588 - h, 44, h, 22, i === 0 ? "#DC1F26" : i === 1 ? m.cor : misturar(m.cor, "#FFFFFF", 0.35));
    texto(c, r, x, 614, { t: 15, cor: C.cinza, al: "center" });
  });
  // lista
  const rows = [
    ["Marcos Tavares", "Receita de 60 dias · acabou há 5 dias", 0, ["Não pediu · 5 dias", "vermelho"]],
    ["Teresa Campos", "Receita de 90 dias · acaba em 4 dias", 1, ["Acaba em 4 dias", "amarelo"]],
    ["Clara Menezes", "Retorno pedido pelo médico", 2, ["Consulta marcada · 18/12", "azul"]],
    ["Diego Barros", "Receita de 180 dias · em dia", 3, ["Pode renovar", "verde"]],
    ["Sílvia Moura", "Laudo de 30 dias · acaba em 9 dias", 1, ["Chamar para consulta", "amarelo"]],
    ["Rui Fontes", "Receita de 30 dias · acabou há 2 dias", 0, ["Não pediu · 2 dias", "vermelho"]],
  ].map((r) => r.concat([m.medicos[r[2] % m.medicos.length].nome])).filter((r) => !medico || r[4] === medico || (idx >= 0 && r[2] % m.medicos.length === idx));
  const linhas = (medico && rows.length < 3 ? rows.concat([["Joana Ribeiro", "Receita de 90 dias · em dia", idx, ["Pode renovar", "verde"], medico]]) : rows).slice(0, 4);
  texto(c, "Quem precisa de atenção", 300, 670, { t: 20, p: 800 });
  linhas.forEach(([n, d, , [s, t], med], i) => {
    const y = 690 + i * 64;
    caixa(c, 300, y, 1180, 56, 18, "#FFFFFF", C.linha);
    texto(c, n, 324, y + 35, { t: 17, p: 700, max: 220 });
    texto(c, `${d} · ${med}`, 540, y + 35, { t: 15.5, cor: C.cinza, max: 560 });
    const w = largura(c, s, 14, 700) + 20;
    selo(c, s, 1456 - w, y + 14, t, 14);
  });
}

/* ---------- a tela certa pelo nome ---------- */
export const TELAS = {
  inicio: [FONE, foneInicio], especialidades: [FONE, foneEspecialidades], medicos: [FONE, foneMedicos], pedido: [FONE, fonePedido],
  enviado: [FONE, foneEnviado], aviso: [FONE, foneAviso], quadroFone: [FONE, foneQuadro], equipe: [FONE, foneEquipe],
  quadro: [MAC, macQuadro], indicadores: [MAC, macIndicadores], acompanhamento: [MAC, macAcompanhamento],
};

/** Desenha a tela no canvas (o tamanho do canvas é ajustado aqui). */
export function desenhar(canvas, nome, marca, op) {
  const [tam, f] = TELAS[nome];
  if (canvas.width !== tam.w) canvas.width = tam.w;
  if (canvas.height !== tam.h) canvas.height = tam.h;
  const c = canvas.getContext("2d");
  c.save(); c.clearRect(0, 0, tam.w, tam.h);
  if (op === undefined) f(c, marca); else if (typeof op === "object") f(c, marca, op); else f(c, marca, op);
  c.restore();
}
