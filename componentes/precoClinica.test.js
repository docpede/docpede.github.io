// Testes do preço do Docpede Clínicas. Rodar: node --test componentes/precoClinica.test.js
// A tabela abaixo é o contrato com o sistema (supabase/functions/_compartilhado/planos.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mensalCentavos, anualCentavos, precoClinica, reais, lerMedicos, prender, linkDoTeste,
  mensagemDeDemonstracao, linkDaDemonstracao, medicosPorExtenso,
} from "./precoClinica.js";

test("mensal: a tabela obrigatória", () => {
  const tabela = { 1: 247, 3: 247, 5: 247, 6: 286, 10: 442, 15: 637, 20: 832, 30: 1222, 50: 2002, 100: 3952 };
  for (const [medicos, reaisPorMes] of Object.entries(tabela)) {
    assert.equal(mensalCentavos(Number(medicos)), reaisPorMes * 100, `${medicos} médicos`);
  }
});

test("mensal: o texto mostrado", () => {
  const tabela = { 1: "R$ 247", 5: "R$ 247", 6: "R$ 286", 10: "R$ 442", 30: "R$ 1.222", 50: "R$ 2.002", 100: "R$ 3.952" };
  for (const [medicos, texto] of Object.entries(tabela)) assert.equal(reais(mensalCentavos(Number(medicos))), texto);
});

test("anual: 10 mensalidades e o valor por mês", () => {
  const tabela = { 5: [247000, "R$ 2.470", "R$ 205,83"], 10: [442000, "R$ 4.420", "R$ 368,33"], 20: [832000, "R$ 8.320", "R$ 693,33"], 50: [2002000, "R$ 20.020", "R$ 1.668,33"] };
  for (const [medicos, [centavos, ano, mes]] of Object.entries(tabela)) {
    const p = precoClinica(Number(medicos));
    assert.equal(anualCentavos(Number(medicos)), centavos);
    assert.equal(p.anual, centavos);
    assert.equal(reais(p.anual), ano);
    assert.equal(reais(p.anualPorMes), mes);
    assert.equal(p.economiaAnual, 2 * p.mensal, "economia = 2 mensalidades");
  }
});

test("média por médico e adicionais", () => {
  assert.equal(reais(precoClinica(10).mediaPorMedico), "R$ 44,20");
  assert.equal(reais(precoClinica(5).mediaPorMedico), "R$ 49,40");
  assert.equal(precoClinica(10).adicionais, 5);
  assert.equal(precoClinica(3).adicionais, 0);
  assert.equal(reais(precoClinica(5).economiaAnual), "R$ 494");
});

test("número de médicos: só inteiro de 1 a 200", () => {
  assert.equal(lerMedicos("10"), 10);
  assert.equal(lerMedicos(" 7 "), 7);
  assert.equal(lerMedicos("1"), 1);
  assert.equal(lerMedicos("200"), 200);
  for (const ruim of ["0", "201", "2,5", "abc", "", "-3", null, undefined]) assert.equal(lerMedicos(ruim), null, String(ruim));
  assert.equal(prender(0), 1);
  assert.equal(prender(999), 200);
  assert.equal(prender(7.4), 7);
});

test("links: teste grátis e demonstração", () => {
  assert.equal(linkDoTeste(), "/app/criar-conta?modalidade=clinica");
  assert.equal(linkDoTeste(10, "mensal"), "/app/criar-conta?modalidade=clinica&medicos=10&periodo=mensal");
  assert.equal(linkDoTeste(10, "anual"), "/app/criar-conta?modalidade=clinica&medicos=10&periodo=anual");
  assert.equal(medicosPorExtenso(1), "1 médico");
  assert.equal(mensagemDeDemonstracao(10), "Olá! Vim pela página do Docpede Clínicas. Somos uma clínica com 10 médicos e gostaria de agendar uma demonstração.");
  assert.ok(linkDaDemonstracao(10).startsWith("https://wa.me/5541997470922?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina"));
});
