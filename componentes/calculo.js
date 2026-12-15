// Calculadora de tempo do Docpede: as contas e os textos, sem tela.
// Usada pela página inicial (#calculadora), pela página para secretárias (/secretarias/#calculadora)
// e pela página das clínicas (/para-clinicas/#calculadora).
// As contas usam o valor exato; só a apresentação arredonda. Testes: node --test componentes/calculo.test.js

/** Limites de cada campo (os mesmos dos controles da tela). */
export const CAMPOS = {
  pedidos: { min: 0, max: 300, passo: 1, inicial: 20 },
  minutos: { min: 0.5, max: 30, passo: 0.5, inicial: 3 },
  dias: { min: 1, max: 31, passo: 1, inicial: 22 },
  reducao: { min: 0, max: 100, passo: 1, inicial: 50 },
};

export const CENARIOS = [25, 50, 75];
export const HORAS_DA_JORNADA = 8;

/** As contas. Recebe números já conferidos e devolve tudo com precisão completa. */
export function calcular({ pedidos, minutos, dias, reducao = 0 }) {
  const pedidosMensais = pedidos * dias;
  const minutosMensais = pedidos * minutos * dias;
  const horasMensais = minutosMensais / 60;
  const horasAnuais = horasMensais * 12;
  const diasEquivalentes = horasMensais / HORAS_DA_JORNADA;
  const jornadasAnuais = horasAnuais / HORAS_DA_JORNADA;
  const horasEconomizadas = horasMensais * (reducao / 100);
  return {
    pedidosMensais,
    minutosMensais,
    horasMensais,
    horasAnuais,
    diasEquivalentes,
    jornadasAnuais,
    horasEconomizadas,
    horasEconomizadasAno: horasEconomizadas * 12,
    horasDepois: horasMensais - horasEconomizadas,
  };
}

/**
 * Lê o que a pessoa digitou ("2,5", "2.5", " 3 min") e devolve o número dentro dos limites,
 * no passo do campo. Devolve null se não der para entender.
 */
export function lerNumero(texto, campo) {
  if (typeof texto === "number") return Number.isFinite(texto) ? ajustar(texto, campo) : null;
  const limpo = String(texto ?? "").trim().replace(/\s+/g, "").replace(/,/g, ".").replace(/[^0-9.]/g, "");
  if (!limpo || limpo === "." || (limpo.match(/\./g) || []).length > 1) return null;
  const n = Number(limpo);
  return Number.isFinite(n) ? ajustar(n, campo) : null;
}

/** Põe o número dentro dos limites e no passo do campo (0,5 em 0,5 para os minutos). */
export function ajustar(n, { min, max, passo }) {
  const noPasso = Math.round(n / passo) * passo;
  const limitado = Math.min(max, Math.max(min, noPasso));
  return Math.round(limitado * 1000) / 1000;
}

const br = (n, casas = 0) => n.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: casas });

/** Número para o campo: 2,5 / 20 / 1.320 */
export function numeroBr(n, casas = 1) {
  return br(n, casas);
}

/** "1 minuto", "0,5 minuto", "1,5 minuto", "2 minutos" (no português, o plural começa no 2). */
export function plural(n, um, varios, casas = 1) {
  return `${br(n, casas)} ${n !== 0 && Math.abs(n) < 2 ? um : varios}`;
}

/**
 * Duração em horas, para ler: "22 horas", "1 hora", "5h30", "45 minutos", "menos de 1 minuto".
 * Arredonda para o minuto mais próximo só na hora de mostrar.
 */
export function duracao(horas) {
  const min = Math.round(horas * 60);
  if (horas <= 0) return "0 horas";
  if (min < 1) return "menos de 1 minuto";
  if (min < 60) return plural(min, "minuto", "minutos", 0);
  const h = Math.floor(min / 60), m = min % 60;
  if (m === 0) return plural(h, "hora", "horas", 0);
  return `${br(h)}h${String(m).padStart(2, "0")}`;
}

/** Duração por extenso, para mensagens: "22 horas", "5 horas e 30 minutos", "1 hora e 1 minuto", "45 minutos". */
export function duracaoPorExtenso(horas) {
  const min = Math.round(horas * 60);
  if (min < 60) return duracao(horas);
  const h = Math.floor(min / 60), m = min % 60;
  const ph = plural(h, "hora", "horas", 0);
  return m === 0 ? ph : `${ph} e ${plural(m, "minuto", "minutos", 0)}`;
}

/** Duração curta, para tabelas e barras: "22h", "5h30", "45 min". */
export function duracaoCurta(horas) {
  const min = Math.round(horas * 60);
  if (min <= 0) return "0h";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m === 0 ? `${br(h)}h` : `${br(h)}h${String(m).padStart(2, "0")}`;
}

/** O número grande e a unidade, separados (o número fica enorme na tela). */
export function destaque(horas) {
  const min = Math.round(horas * 60);
  if (horas <= 0) return { numero: "0", unidade: "horas" };
  if (min < 1) return { numero: "< 1", unidade: "minuto" };
  if (min < 60) return { numero: br(min), unidade: min === 1 ? "minuto" : "minutos" };
  const h = Math.floor(min / 60), m = min % 60;
  if (m === 0) return { numero: br(h), unidade: h === 1 ? "hora" : "horas" };
  return { numero: `${br(h)}h${String(m).padStart(2, "0")}`, unidade: "" };
}

/** "Isso equivale a quase 3 dias de trabalho por mês." (jornadas de 8 horas) */
export function fraseDosDias(horasMensais) {
  if (horasMensais <= 0) return "Sem pedidos, nenhuma hora vai para essa tarefa.";
  const d = horasMensais / HORAS_DA_JORNADA;
  const inteiro = Math.floor(d), resto = d - inteiro;
  const dias = (n) => `${br(n)} ${n === 1 ? "dia" : "dias"}`;
  let quanto;
  if (d < 0.5) return "Menos de meio dia de trabalho por mês.";
  if (d < 0.75) quanto = "mais de meio dia";
  else if (d < 1) quanto = "quase 1 dia inteiro";
  else if (Math.abs(resto) < 1e-9) quanto = dias(inteiro);
  else if (resto >= 0.75) quanto = `quase ${dias(inteiro + 1)}`;
  else if (resto <= 0.25) quanto = `pouco mais de ${dias(inteiro)}`;
  else if (Math.abs(resto - 0.5) < 1e-9) quanto = `${br(d, 1)} dias`;
  else quanto = `entre ${br(inteiro)} e ${dias(inteiro + 1)}`;
  return `Isso equivale a ${quanto} de trabalho por mês.`;
}

/** "O equivalente a 33 jornadas de 8 horas." */
export function fraseDasJornadas(jornadas) {
  if (jornadas <= 0) return "Nenhuma jornada de trabalho no ano.";
  const arredondado = Math.round(jornadas * 10) / 10;
  const exato = Math.abs(jornadas - arredondado) < 1e-9;
  if (arredondado < 0.1) return "Menos de uma jornada de 8 horas no ano.";
  const n = br(arredondado, 1);
  const palavra = arredondado < 2 ? "jornada" : "jornadas";
  return `O equivalente a ${exato ? "" : "cerca de "}${n} ${palavra} de 8 horas.`;
}

/** Como a redução aparece no texto: "pela metade", "em 25%". */
export function fraseDaReducao(reducao) {
  if (reducao === 50) return "pela metade";
  if (reducao === 100) return "a zero";
  return `em ${br(reducao)}%`;
}

const SITE = "https://docpede.com.br/";

/** Link com a origem da campanha (sem nada da pessoa). */
export function linkComOrigem({ fonte, meio, campanha, ancora = "", caminho = "" }) {
  const u = new URL(caminho, SITE);
  u.searchParams.set("utm_source", fonte);
  u.searchParams.set("utm_medium", meio);
  u.searchParams.set("utm_campaign", campanha);
  return u.toString() + ancora;
}

/** A mensagem com os números da simulação. publico: "secretaria" (para o médico), "clinica" ou "geral". */
export function mensagemDoResultado(valores, publico, link) {
  const r = calcular(valores);
  const min = plural(valores.minutos, "minuto", "minutos");
  const ped = plural(valores.pedidos, "pedido", "pedidos", 0);
  const dias = plural(valores.dias, "dia", "dias", 0);
  const mes = duracaoPorExtenso(r.horasMensais), ano = duracaoPorExtenso(r.horasAnuais);
  if (publico === "secretaria") {
    const linhas = [
      "Doutor(a), fiz uma simulação da nossa rotina de pedidos pelo WhatsApp.",
      `Considerando ${ped} por dia, ${min} para organizar cada um e ${dias} de trabalho no mês, dedicamos aproximadamente ${mes} por mês a essa tarefa.`,
      `Isso equivale a ${ano} por ano.`,
    ];
    if (valores.reducao > 0 && r.horasMensais > 0) {
      linhas.push(`Se conseguíssemos reduzir esse tempo ${fraseDaReducao(valores.reducao)}, poderíamos economizar ${duracaoPorExtenso(r.horasEconomizadas)} por mês.`);
    }
    linhas.push("Encontrei uma ferramenta que pode nos ajudar a organizar esses pedidos. Podemos experimentar gratuitamente por 14 dias.", link);
    return linhas.join("\n\n");
  }
  if (publico === "clinica") {
    return [
      "Fiz uma simulação do tempo que a recepção da clínica dedica aos pedidos dos pacientes.",
      `Com ${ped} por dia, somando todos os médicos, ${min} para organizar cada um e ${dias} de trabalho no mês, são cerca de ${mes} por mês, ou ${ano} por ano.`,
      `É uma estimativa. Faça a sua simulação: ${link}`,
    ].join("\n\n");
  }
  return [
    "Fiz uma simulação do tempo que o consultório dedica aos pedidos dos pacientes pelo WhatsApp.",
    `Com ${ped} por dia, ${min} para organizar cada um e ${dias} de trabalho no mês, são cerca de ${mes} por mês, ou ${ano} por ano.`,
    `Faça a sua simulação: ${link}`,
  ].join("\n\n");
}
