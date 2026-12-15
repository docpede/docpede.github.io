// Preço do Docpede Clínicas: as contas, sem tela. Usada pela página /para-clinicas/.
// A mesma regra está no sistema, em supabase/functions/_compartilhado/planos.ts: mudou uma, muda a outra.
// O servidor do sistema sempre recalcula o valor; a página só mostra.
// Testes: node --test componentes/precoClinica.test.js
//
//   mensal (centavos) = 24700 + max(0, médicos - 5) × 3900
//   anual             = 10 × mensal (2 mensalidades de economia)
//   médicos: inteiro de 1 a 200

export const BASE_CENTAVOS = 24700;
export const INCLUIDOS = 5;
export const ADICIONAL_CENTAVOS = 3900;
export const MESES_PAGOS_NO_ANUAL = 10;
export const MIN_MEDICOS = 1;
export const MAX_MEDICOS = 200;
export const INICIAL = 5;
export const WHATSAPP = "5543988253158";

/** Número de médicos válido (inteiro de 1 a 200) ou null. Aceita texto ("10", " 7 "). */
export function lerMedicos(v) {
  if (v === null || v === undefined) return null;
  const t = String(v).trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return n >= MIN_MEDICOS && n <= MAX_MEDICOS ? n : null;
}

/** Prende o número entre 1 e 200 (para os botões − e + e o controle deslizante). */
export function prender(n) {
  const v = Math.round(Number(n));
  if (!Number.isFinite(v)) return INICIAL;
  return Math.min(MAX_MEDICOS, Math.max(MIN_MEDICOS, v));
}

export function mensalCentavos(medicos) {
  return BASE_CENTAVOS + Math.max(0, medicos - INCLUIDOS) * ADICIONAL_CENTAVOS;
}

export function anualCentavos(medicos) {
  return MESES_PAGOS_NO_ANUAL * mensalCentavos(medicos);
}

/** Tudo o que a calculadora mostra, em centavos. */
export function precoClinica(medicos) {
  const mensal = mensalCentavos(medicos), anual = anualCentavos(medicos);
  return {
    medicos,
    adicionais: Math.max(0, medicos - INCLUIDOS),
    mensal,
    anual,
    anualPorMes: Math.round(anual / 12),
    economiaAnual: 12 * mensal - anual,
    mediaPorMedico: Math.round(mensal / medicos),
  };
}

/** "R$ 247", "R$ 1.222", "R$ 44,20" (centavos só quando existem). */
export function reais(centavos) {
  const inteiro = centavos % 100 === 0;
  const n = centavos / 100;
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: inteiro ? 0 : 2, maximumFractionDigits: inteiro ? 0 : 2 });
}

/** "1 médico", "10 médicos" */
export function medicosPorExtenso(n) {
  return n === 1 ? "1 médico" : `${n.toLocaleString("pt-BR")} médicos`;
}

/** "Testar 14 dias grátis": leva a escolha para o cadastro do sistema. */
export function linkDoTeste(medicos, periodo) {
  if (medicos === undefined) return "/app/criar-conta?modalidade=clinica";
  const p = periodo === "anual" ? "anual" : "mensal";
  return `/app/criar-conta?modalidade=clinica&medicos=${prender(medicos)}&periodo=${p}`;
}

/** A mensagem pronta de "Agendar demonstração". Nunca é enviada sozinha: a pessoa revisa no WhatsApp. */
export function mensagemDeDemonstracao(medicos) {
  if (medicos === undefined) return "Olá! Vim pela página do Docpede Clínicas e gostaria de agendar uma demonstração.";
  const n = prender(medicos);
  return `Olá! Vim pela página do Docpede Clínicas. Somos uma clínica com ${medicosPorExtenso(n)} e gostaria de agendar uma demonstração.`;
}

export function linkDaDemonstracao(medicos) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemDeDemonstracao(medicos))}`;
}
