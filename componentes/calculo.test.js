// Testes da calculadora de tempo. Rodar: node --test componentes/calculo.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CAMPOS, calcular, lerNumero, ajustar, duracao, duracaoCurta, destaque, fraseDosDias, fraseDasJornadas,
  fraseDaReducao, plural, linkComOrigem, mensagemDoResultado, duracaoPorExtenso } from "./calculo.js";

const quase = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} deveria ser ${b}`);

test("exemplo obrigatório: 20 pedidos, 3 minutos, 22 dias", () => {
  const r = calcular({ pedidos: 20, minutos: 3, dias: 22 });
  assert.equal(r.pedidosMensais, 440);
  assert.equal(r.minutosMensais, 1320);
  quase(r.horasMensais, 22);
  quase(r.diasEquivalentes, 2.75);
  quase(r.horasAnuais, 264);
  quase(r.jornadasAnuais, 33);
  assert.equal(duracao(r.horasMensais), "22 horas");
  assert.equal(duracao(r.horasAnuais), "264 horas");
  assert.equal(fraseDosDias(r.horasMensais), "Isso equivale a quase 3 dias de trabalho por mês.");
  assert.equal(fraseDasJornadas(r.jornadasAnuais), "O equivalente a 33 jornadas de 8 horas.");
  assert.deepEqual(destaque(r.horasMensais), { numero: "22", unidade: "horas" });
});

test("cenários de redução para 22 horas por mês", () => {
  const base = { pedidos: 20, minutos: 3, dias: 22 };
  const esperado = { 25: ["5h30", "66h"], 50: ["11h", "132h"], 75: ["16h30", "198h"] };
  for (const [p, [mes, ano]] of Object.entries(esperado)) {
    const r = calcular({ ...base, reducao: Number(p) });
    assert.equal(duracaoCurta(r.horasEconomizadas), mes, `${p}% por mês`);
    assert.equal(duracaoCurta(r.horasEconomizadasAno), ano, `${p}% por ano`);
    quase(r.horasDepois + r.horasEconomizadas, r.horasMensais);
  }
});

test("precisão completa: só a apresentação arredonda", () => {
  const r = calcular({ pedidos: 7, minutos: 2.5, dias: 21 });
  quase(r.minutosMensais, 367.5);
  quase(r.horasMensais, 6.125);
  assert.equal(duracao(r.horasMensais), "6h08"); // 367,5 min arredonda para 368
  quase(r.horasAnuais, 73.5);
  assert.equal(duracao(r.horasAnuais), "73h30");
});

test("valores mínimos e máximos", () => {
  const minimo = calcular({ pedidos: CAMPOS.pedidos.min, minutos: CAMPOS.minutos.min, dias: CAMPOS.dias.min });
  assert.equal(minimo.horasMensais, 0);
  assert.equal(duracao(minimo.horasMensais), "0 horas");
  assert.equal(fraseDosDias(0), "Sem pedidos, nenhuma hora vai para essa tarefa.");
  assert.equal(fraseDasJornadas(0), "Nenhuma jornada de trabalho no ano.");

  const um = calcular({ pedidos: 1, minutos: 0.5, dias: 1 });
  assert.equal(um.minutosMensais, 0.5);
  assert.equal(duracao(um.horasMensais), "1 minuto"); // 0,5 arredonda para 1
  assert.equal(duracaoCurta(um.horasMensais), "1 min");

  const maximo = calcular({ pedidos: 300, minutos: 30, dias: 31 });
  assert.equal(maximo.minutosMensais, 279000);
  assert.equal(duracao(maximo.horasMensais), "4.650 horas");
  assert.equal(duracao(maximo.horasAnuais), "55.800 horas");
  assert.equal(fraseDasJornadas(maximo.jornadasAnuais), "O equivalente a 6.975 jornadas de 8 horas.");
});

test("menos de uma hora, uma hora e singular", () => {
  assert.equal(duracao(45 / 60), "45 minutos");
  assert.equal(duracao(1 / 60), "1 minuto");
  assert.equal(duracao(0.004 / 60), "menos de 1 minuto");
  assert.equal(duracao(1), "1 hora");
  assert.equal(duracao(1.5), "1h30");
  assert.deepEqual(destaque(0.75), { numero: "45", unidade: "minutos" });
  assert.deepEqual(destaque(1), { numero: "1", unidade: "hora" });
  assert.deepEqual(destaque(5.5), { numero: "5h30", unidade: "" });
  assert.equal(fraseDasJornadas(1), "O equivalente a 1 jornada de 8 horas.");
  assert.equal(fraseDasJornadas(1.5), "O equivalente a 1,5 jornada de 8 horas.");
  assert.equal(fraseDasJornadas(10 / 3), "O equivalente a cerca de 3,3 jornadas de 8 horas.");
});

test("frase dos dias de trabalho", () => {
  assert.equal(fraseDosDias(2), "Menos de meio dia de trabalho por mês.");
  assert.equal(fraseDosDias(5), "Isso equivale a mais de meio dia de trabalho por mês.");
  assert.equal(fraseDosDias(7), "Isso equivale a quase 1 dia inteiro de trabalho por mês.");
  assert.equal(fraseDosDias(8), "Isso equivale a 1 dia de trabalho por mês.");
  assert.equal(fraseDosDias(9), "Isso equivale a pouco mais de 1 dia de trabalho por mês.");
  assert.equal(fraseDosDias(20), "Isso equivale a 2,5 dias de trabalho por mês.");
  assert.equal(fraseDosDias(19), "Isso equivale a entre 2 e 3 dias de trabalho por mês.");
  assert.equal(fraseDosDias(24), "Isso equivale a 3 dias de trabalho por mês.");
});

test("leitura do que a pessoa digita (vírgula brasileira, limites e passo)", () => {
  assert.equal(lerNumero("2,5", CAMPOS.minutos), 2.5);
  assert.equal(lerNumero("2.5", CAMPOS.minutos), 2.5);
  assert.equal(lerNumero(" 3 min ", CAMPOS.minutos), 3);
  assert.equal(lerNumero("2,7", CAMPOS.minutos), 2.5); // passo de 0,5
  assert.equal(lerNumero("2,8", CAMPOS.minutos), 3);
  assert.equal(lerNumero("0", CAMPOS.minutos), 0.5); // mínimo
  assert.equal(lerNumero("45", CAMPOS.minutos), 30); // máximo
  assert.equal(lerNumero("1000", CAMPOS.pedidos), 300);
  assert.equal(lerNumero("-5", CAMPOS.pedidos), 5); // o sinal de menos não vale
  assert.equal(lerNumero("12,4", CAMPOS.pedidos), 12);
  assert.equal(lerNumero("0", CAMPOS.dias), 1);
  assert.equal(lerNumero("40", CAMPOS.dias), 31);
  assert.equal(lerNumero("", CAMPOS.dias), null);
  assert.equal(lerNumero("abc", CAMPOS.dias), null);
  assert.equal(lerNumero("1,2,3", CAMPOS.dias), null);
  assert.equal(lerNumero(".", CAMPOS.dias), null);
  assert.equal(lerNumero(Number.NaN, CAMPOS.dias), null);
  assert.equal(ajustar(0.25, CAMPOS.minutos), 0.5);
});

test("plural em português", () => {
  assert.equal(plural(0, "pedido", "pedidos", 0), "0 pedidos");
  assert.equal(plural(1, "pedido", "pedidos", 0), "1 pedido");
  assert.equal(plural(0.5, "minuto", "minutos"), "0,5 minuto");
  assert.equal(plural(1.5, "minuto", "minutos"), "1,5 minuto");
  assert.equal(plural(2, "minuto", "minutos"), "2 minutos");
});

test("mensagens para compartilhar acompanham os números", () => {
  const link = linkComOrigem({ fonte: "secretaria", meio: "whatsapp", campanha: "calculadora" });
  assert.equal(link, "https://docpede.com.br/?utm_source=secretaria&utm_medium=whatsapp&utm_campaign=calculadora");
  const m = mensagemDoResultado({ pedidos: 20, minutos: 3, dias: 22, reducao: 50 }, "secretaria", link);
  assert.match(m, /^Doutor\(a\), fiz uma simulação/);
  assert.match(m, /20 pedidos por dia, 3 minutos para organizar cada um e 22 dias de trabalho no mês, dedicamos aproximadamente 22 horas por mês/);
  assert.match(m, /Isso equivale a 264 horas por ano\./);
  assert.match(m, /reduzir esse tempo pela metade, poderíamos economizar 11 horas por mês\./);
  assert.match(m, /gratuitamente por 14 dias\.\n\nhttps:\/\/docpede\.com\.br\/\?utm_source=secretaria/);
  const m25 = mensagemDoResultado({ pedidos: 20, minutos: 3, dias: 22, reducao: 25 }, "secretaria", link);
  assert.match(m25, /reduzir esse tempo em 25%, poderíamos economizar 5 horas e 30 minutos por mês\./);
  const zero = mensagemDoResultado({ pedidos: 0, minutos: 3, dias: 22, reducao: 50 }, "secretaria", link);
  assert.doesNotMatch(zero, /economizar/);
  const geral = mensagemDoResultado({ pedidos: 20, minutos: 3, dias: 22, reducao: 50 }, "geral", "https://docpede.com.br/#calculadora");
  assert.match(geral, /cerca de 22 horas por mês, ou 264 horas por ano\./);
  assert.equal(fraseDaReducao(50), "pela metade");
  assert.equal(fraseDaReducao(75), "em 75%");
});

test("mensagem e link da calculadora das clínicas", () => {
  const link = linkComOrigem({ fonte: "calculadora", meio: "compartilhar", campanha: "calculadora_clinicas", caminho: "para-clinicas/", ancora: "#calculadora" });
  assert.equal(link, "https://docpede.com.br/para-clinicas/?utm_source=calculadora&utm_medium=compartilhar&utm_campaign=calculadora_clinicas#calculadora");
  const m = mensagemDoResultado({ pedidos: 60, minutos: 3, dias: 22, reducao: 50 }, "clinica", link);
  assert.match(m, /^Fiz uma simulação do tempo que a recepção da clínica dedica/);
  assert.match(m, /60 pedidos por dia, somando todos os médicos, 3 minutos para organizar cada um e 22 dias de trabalho no mês, são cerca de 66 horas por mês, ou 792 horas por ano\./);
  assert.match(m, /É uma estimativa\. Faça a sua simulação: https:\/\/docpede\.com\.br\/para-clinicas\//);
});

test("duração por extenso (mensagens)", () => {
  assert.equal(duracaoPorExtenso(22), "22 horas");
  assert.equal(duracaoPorExtenso(5.5), "5 horas e 30 minutos");
  assert.equal(duracaoPorExtenso(1 + 1 / 60), "1 hora e 1 minuto");
  assert.equal(duracaoPorExtenso(0.75), "45 minutos");
  assert.equal(duracaoPorExtenso(0), "0 horas");
  assert.equal(duracaoPorExtenso(1237.5), "1.237 horas e 30 minutos");
});
