// Calculadora de tempo: a tela. Um componente só para as três páginas.
//   <div data-calculadora="geral">      → página inicial (Quero meu tempo de volta, Ver como funciona)
//   <div data-calculadora="secretaria"> → /secretarias/ (Mostrar resultado ao médico, Conhecer o Docpede)
//   <div data-calculadora="clinica">    → /para-clinicas/ (Testar 14 dias grátis, Agendar demonstração)
// O que estiver dentro do <div> (o exemplo em texto) fica para quem não tem JavaScript e é trocado aqui.
// Só números: nenhum nome, telefone ou dado do consultório entra na calculadora.
import {
  CAMPOS, CENARIOS, calcular, lerNumero, numeroBr, plural, duracao, duracaoCurta, destaque,
  fraseDosDias, fraseDasJornadas, linkComOrigem, mensagemDoResultado,
} from "./calculo.js";
import { abrirCompartilhar, medir } from "./compartilhar.js";
import { linkDoTeste, linkDaDemonstracao } from "./precoClinica.js";

const calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const PERGUNTAS = {
  pedidos: { pergunta: "Quantos pedidos seu consultório recebe por dia?", um: "pedido", varios: "pedidos", mudar: "pedido por dia", casas: 0 },
  minutos: { pergunta: "Quanto tempo leva para organizar cada pedido?", ajuda: "Considere o tempo procurando mensagens, conferindo informações, encaminhando e respondendo.", um: "minuto", varios: "minutos", mudar: "meio minuto por pedido", casas: 1 },
  dias: { pergunta: "Quantos dias por mês o consultório funciona?", um: "dia", varios: "dias", mudar: "dia por mês", casas: 0 },
};
// Na página das clínicas, as perguntas falam da recepção e de todos os médicos juntos.
const PERGUNTAS_CLINICA = Object.assign({}, PERGUNTAS, {
  pedidos: Object.assign({}, PERGUNTAS.pedidos, { pergunta: "Quantos pedidos a clínica recebe por dia, somando todos os médicos?" }),
  dias: Object.assign({}, PERGUNTAS.dias, { pergunta: "Quantos dias por mês a recepção funciona?" }),
});

const icone = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

function campoHtml(id, nome, perguntas = PERGUNTAS) {
  const c = CAMPOS[nome], p = perguntas[nome];
  return `
    <div class="calc-campo" data-campo="${nome}">
      <label class="calc-pergunta" for="${id}-${nome}">${p.pergunta}</label>
      ${p.ajuda ? `<p class="calc-ajuda" id="${id}-${nome}-ajuda">${p.ajuda}</p>` : ""}
      <div class="calc-linha">
        <button type="button" class="calc-passo" data-passo="-1" aria-label="Menos ${p.mudar}" aria-controls="${id}-${nome}">${icone("M6 12h12")}</button>
        <div class="calc-valor">
          <input id="${id}-${nome}" class="calc-numero" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" spellcheck="false"
            ${p.ajuda ? `aria-describedby="${id}-${nome}-ajuda ${id}-${nome}-erro"` : `aria-describedby="${id}-${nome}-erro"`}>
          <span class="calc-unidade" aria-hidden="true"></span>
        </div>
        <button type="button" class="calc-passo" data-passo="1" aria-label="Mais ${p.mudar}" aria-controls="${id}-${nome}">${icone("M6 12h12M12 6v12")}</button>
      </div>
      <input class="calc-trilho" type="range" min="${c.min}" max="${c.max}" step="${c.passo}" aria-label="${p.pergunta}">
      <p class="calc-erro" id="${id}-${nome}-erro" aria-live="polite"></p>
    </div>`;
}

let contador = 0;

export function montarCalculadora(raiz) {
  const tipo = raiz.getAttribute("data-calculadora");
  const publico = tipo === "secretaria" || tipo === "clinica" ? tipo : "geral";
  const perguntas = publico === "clinica" ? PERGUNTAS_CLINICA : PERGUNTAS;
  const id = `calc${++contador}`;
  const prefixo = publico === "secretaria" ? "calculadora" : "calculadora";
  const valores = { pedidos: CAMPOS.pedidos.inicial, minutos: CAMPOS.minutos.inicial, dias: CAMPOS.dias.inicial, reducao: 50 };
  let personalizado = false;

  const conversao = publico === "clinica"
    ? `<p class="calc-chamada">Veja como o Docpede Clínicas organiza essa rotina para a recepção e para todos os médicos.</p>
       <div class="calc-acoes">
         <a class="btn" href="${linkDoTeste()}" data-calc="teste">Testar 14 dias grátis</a>
         <a class="btn claro" href="${linkDaDemonstracao()}" target="_blank" rel="noopener" data-calc="demonstracao">Agendar demonstração</a>
       </div>
       <button type="button" class="calc-link" data-calc="compartilhar">${icone("M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5")}Compartilhar o resultado</button>`
    : publico === "secretaria"
    ? `<p class="calc-chamada">Mostre esse número ao médico. A conversa fica mais fácil com ele na mão.</p>
       <div class="calc-acoes">
         <button type="button" class="btn" data-calc="compartilhar">Mostrar resultado ao médico</button>
         <a class="btn claro" href="/" data-calc="conhecer">Conhecer o Docpede</a>
       </div>`
    : `<p class="calc-chamada">Esse tempo pode voltar para você. Só o CRM e o WhatsApp, pronto em 2 minutos.</p>
       <div class="calc-acoes">
         <a class="btn" href="/app/criar-conta" data-calc="teste">Quero meu tempo de volta</a>
         <a class="btn claro" href="#como-funciona" data-calc="como">Ver como funciona</a>
       </div>
       <button type="button" class="calc-link" data-calc="compartilhar">${icone("M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5")}Compartilhar o resultado</button>`;

  raiz.innerHTML = `
    <div class="calc-painel">
      <div class="calc-controles">
        ${campoHtml(id, "pedidos", perguntas)}
        ${campoHtml(id, "minutos", perguntas)}
        ${campoHtml(id, "dias", perguntas)}
      </div>
      <div class="calc-resultado">
        <p class="calc-rotulo">Por mês</p>
        <p class="calc-grande" aria-hidden="true"><span class="calc-num">22</span><span class="calc-uni">horas</span></p>
        <p class="calc-texto">por mês dedicadas aos pedidos dos pacientes.</p>
        <p class="calc-dias"></p>
        <div class="calc-mes" aria-hidden="true"><div class="calc-quadros"></div><p class="calc-mes-legenda"></p></div>
        <div class="calc-ano">
          <p class="calc-rotulo">Em um ano, são</p>
          <p class="calc-medio" aria-hidden="true"></p>
          <p class="calc-texto calc-jornadas"></p>
        </div>
        <p class="calc-base"></p>
        <p class="sr calc-leitor" aria-live="polite"></p>
      </div>
    </div>
    <div class="calc-economia">
      <h3 class="calc-titulo-2">E se você pudesse recuperar parte desse tempo?</h3>
      <div class="calc-cenarios" role="radiogroup" aria-label="Redução simulada do tempo">
        ${CENARIOS.map((p) => `<button type="button" role="radio" aria-checked="${p === 50}" data-reducao="${p}">${p}%</button>`).join("")}
        <button type="button" role="radio" aria-checked="false" data-reducao="outro">Personalizado</button>
      </div>
      <div class="calc-personalizado" hidden>
        <label class="calc-pergunta" for="${id}-reducao">Quanto tempo a menos?</label>
        <div class="calc-linha">
          <button type="button" class="calc-passo" data-passo="-1" aria-label="Menos 1 ponto percentual" aria-controls="${id}-reducao">${icone("M6 12h12")}</button>
          <div class="calc-valor"><input id="${id}-reducao" class="calc-numero" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" aria-describedby="${id}-reducao-erro"><span class="calc-unidade" aria-hidden="true">%</span></div>
          <button type="button" class="calc-passo" data-passo="1" aria-label="Mais 1 ponto percentual" aria-controls="${id}-reducao">${icone("M6 12h12M12 6v12")}</button>
        </div>
        <input class="calc-trilho" type="range" min="0" max="100" step="1" aria-label="Quanto tempo a menos, em porcentagem">
        <p class="calc-erro" id="${id}-reducao-erro" aria-live="polite"></p>
      </div>
      <div class="calc-comparar">
        <div class="calc-barra">
          <p><span>Hoje</span><b class="calc-hoje"></b></p>
          <div class="calc-trilha-barra"><i class="calc-cheia"></i></div>
        </div>
        <div class="calc-barra">
          <p><span class="calc-com"></span><b class="calc-depois"></b></p>
          <div class="calc-trilha-barra"><i class="calc-cheia calc-reduzida"></i><i class="calc-livre"></i></div>
        </div>
      </div>
      <dl class="calc-ganho">
        <div><dt>Economia por mês</dt><dd class="calc-ganho-mes"></dd></div>
        <div><dt>Economia por ano</dt><dd class="calc-ganho-ano"></dd></div>
      </dl>
      <p class="calc-legal">Simulação baseada nas informações fornecidas. A economia real de tempo depende da rotina e da utilização do Docpede. Jornada de 8 horas.</p>
      <div class="calc-conversao">${conversao}</div>
    </div>`;

  const $ = (s) => raiz.querySelector(s);
  const campos = {};
  ["pedidos", "minutos", "dias"].forEach((nome) => { campos[nome] = raiz.querySelector(`[data-campo="${nome}"]`); });
  campos.reducao = $(".calc-personalizado");
  const p = Object.assign({}, perguntas, { reducao: { um: "%", varios: "%", casas: 0 } });

  // ---------- desenhar ----------
  let mostrado = null, anima = 0;
  function pintarNumero(horas) {
    const d = destaque(horas);
    $(".calc-num").textContent = d.numero;
    $(".calc-uni").textContent = d.unidade;
    $(".calc-grande").classList.toggle("sem-unidade", !d.unidade);
  }
  function animarPara(alvo) {
    window.cancelAnimationFrame(anima);
    if (calmo || mostrado === null) { mostrado = alvo; pintarNumero(alvo); return; }
    const de = mostrado, t0 = performance.now(), dur = 420;
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      mostrado = de + (alvo - de) * e;
      // durante a animação, mostra horas inteiras (ou minutos) para o número não piscar
      pintarNumero(k < 1 ? (mostrado >= 1 ? Math.round(mostrado) : mostrado) : alvo);
      if (k < 1) anima = window.requestAnimationFrame(passo); else mostrado = alvo;
    };
    anima = window.requestAnimationFrame(passo);
  }

  function pintarCampo(nome) {
    const el = campos[nome], c = CAMPOS[nome], v = valores[nome];
    const num = el.querySelector(".calc-numero"), trilho = el.querySelector(".calc-trilho");
    if (document.activeElement !== num) num.value = numeroBr(v, p[nome].casas);
    num.style.setProperty("--ch", Math.max(2, num.value.length) + "ch");
    if (nome !== "reducao") el.querySelector(".calc-unidade").textContent = (v !== 0 && v < 2) ? p[nome].um : p[nome].varios;
    trilho.value = String(v);
    trilho.style.setProperty("--p", (((v - c.min) / (c.max - c.min)) * 100).toFixed(2) + "%");
    trilho.setAttribute("aria-valuetext", nome === "reducao" ? `${numeroBr(v, 0)}%` : plural(v, p[nome].um, p[nome].varios, p[nome].casas));
    const [menos, mais] = el.querySelectorAll(".calc-passo");
    menos.disabled = v <= c.min; mais.disabled = v >= c.max;
  }

  let leitor = 0;
  function pintar() {
    const r = calcular(valores);
    ["pedidos", "minutos", "dias", "reducao"].forEach(pintarCampo);
    animarPara(r.horasMensais);
    $(".calc-dias").textContent = fraseDosDias(r.horasMensais);
    $(".calc-medio").textContent = duracao(r.horasAnuais);
    $(".calc-jornadas").textContent = fraseDasJornadas(r.jornadasAnuais);
    $(".calc-base").textContent = `${plural(r.pedidosMensais, "pedido", "pedidos", 0)} por mês · ${plural(r.minutosMensais, "minuto", "minutos", 1)}`;

    // o mês de trabalho: um quadradinho por dia; a parte verde é o tempo dos pedidos (jornadas de 8 horas)
    const quadros = $(".calc-quadros");
    if (quadros.children.length !== valores.dias) quadros.innerHTML = "<i></i>".repeat(valores.dias);
    const usados = Math.min(r.diasEquivalentes, valores.dias);
    Array.prototype.forEach.call(quadros.children, (q, i) => q.style.setProperty("--f", Math.max(0, Math.min(1, usados - i)).toFixed(3)));
    const legenda = r.horasMensais <= 0 ? "Nenhum dia do mês vai para os pedidos."
      : r.diasEquivalentes > valores.dias ? "Mais do que uma jornada inteira por dia só com os pedidos."
      : r.diasEquivalentes < 0.1 ? `Dos ${plural(valores.dias, "dia", "dias", 0)} de trabalho do mês, menos de um décimo de dia vai para os pedidos.`
      : `Dos ${plural(valores.dias, "dia", "dias", 0)} de trabalho do mês, ${numeroBr(r.diasEquivalentes, 2)} ${r.diasEquivalentes >= 2 ? "vão" : "vai"} para os pedidos.`;
    $(".calc-mes-legenda").textContent = legenda;

    // economia
    const hoje = r.horasMensais, depois = r.horasDepois;
    $(".calc-hoje").textContent = `${duracaoCurta(hoje)} por mês`;
    $(".calc-com").textContent = `Com ${numeroBr(valores.reducao, 0)}% menos`;
    $(".calc-depois").textContent = `${duracaoCurta(depois)} por mês`;
    const parte = hoje > 0 ? depois / hoje : 1;
    $(".calc-reduzida").style.setProperty("--w", (parte * 100).toFixed(2) + "%");
    $(".calc-livre").style.setProperty("--w", ((1 - parte) * 100).toFixed(2) + "%");
    $(".calc-ganho-mes").textContent = duracaoCurta(r.horasEconomizadas);
    $(".calc-ganho-ano").textContent = duracaoCurta(r.horasEconomizadasAno);

    window.clearTimeout(leitor);
    leitor = window.setTimeout(() => {
      $(".calc-leitor").textContent = `${duracao(hoje)} por mês, ${duracao(r.horasAnuais)} por ano. Com ${numeroBr(valores.reducao, 0)}% menos, a economia seria de ${duracao(r.horasEconomizadas)} por mês.`;
    }, 700);
  }

  // ---------- eventos de intenção (poucos: nada a cada movimento do controle) ----------
  let comecou = false, viuResultado = false, pausa = 0;
  const faixa = (n, cortes) => { for (const c of cortes) if (n <= c) return `ate_${c}`; return `mais_de_${cortes[cortes.length - 1]}`; };
  function mexeu() {
    if (!comecou) { comecou = true; medir(`${prefixo}_started`, { pagina: publico }); }
    window.clearTimeout(pausa);
    pausa = window.setTimeout(() => {
      if (viuResultado) return;
      viuResultado = true;
      const r = calcular(valores);
      medir(`${prefixo}_result_view`, { pagina: publico, faixa_horas_mes: faixa(r.horasMensais, [5, 10, 20, 40, 80]) });
    }, 1500);
  }

  // ---------- controles ----------
  function definir(nome, v, deQuem) {
    if (v === null || v === valores[nome]) { pintarCampo(nome); return; }
    valores[nome] = v;
    pintar();
    if (deQuem) mexeu();
  }
  Object.keys(campos).forEach((nome) => {
    const el = campos[nome], c = nome === "reducao" ? CAMPOS.reducao : CAMPOS[nome];
    const num = el.querySelector(".calc-numero"), trilho = el.querySelector(".calc-trilho"), erro = el.querySelector(".calc-erro");
    const aviso = (t) => { erro.textContent = t || ""; el.classList.toggle("com-erro", !!t); };
    trilho.addEventListener("input", () => { aviso(); definir(nome, lerNumero(trilho.value, c), true); });
    num.addEventListener("input", () => {
      const v = lerNumero(num.value, c);
      if (v === null) return aviso(num.value.trim() ? `Use um número entre ${numeroBr(c.min, 1)} e ${numeroBr(c.max, 1)}.` : "");
      aviso();
      definir(nome, v, true);
    });
    num.addEventListener("blur", () => {
      const v = lerNumero(num.value, c);
      if (v === null) aviso(`Use um número entre ${numeroBr(c.min, 1)} e ${numeroBr(c.max, 1)}. Voltamos para ${numeroBr(valores[nome], 1)}.`);
      else if (String(num.value).replace(",", ".").trim() !== String(v)) aviso(v === c.max || v === c.min ? `O limite é ${numeroBr(v, 1)}.` : "");
      pintarCampo(nome);
    });
    num.addEventListener("keydown", (e) => {
      const mudar = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
      if (e.key === "Enter") { num.blur(); return; }
      if (e.key === "Home") { e.preventDefault(); aviso(); return definir(nome, c.min, true); }
      if (e.key === "End") { e.preventDefault(); aviso(); return definir(nome, c.max, true); }
      if (!mudar) return;
      e.preventDefault(); aviso();
      definir(nome, lerNumero(valores[nome] + mudar * c.passo, c), true);
      num.value = numeroBr(valores[nome], p[nome].casas);
    });
    num.addEventListener("focus", () => { window.setTimeout(() => num.select(), 0); });
    el.querySelectorAll(".calc-passo").forEach((b) => {
      let repetir = 0, segura = 0;
      const um = () => { aviso(); definir(nome, lerNumero(valores[nome] + Number(b.dataset.passo) * c.passo, c), true); };
      const parar = () => { window.clearTimeout(segura); window.clearInterval(repetir); };
      b.addEventListener("click", (e) => { if (e.detail === 0 || !b.dataset.segurou) um(); delete b.dataset.segurou; });
      // segurar o botão continua somando
      b.addEventListener("pointerdown", () => {
        parar();
        segura = window.setTimeout(() => { b.dataset.segurou = "1"; um(); repetir = window.setInterval(um, 70); }, 420);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((n) => b.addEventListener(n, parar));
    });
  });

  // cenários
  const botoes = raiz.querySelectorAll("[data-reducao]");
  botoes.forEach((b) => b.addEventListener("click", () => {
    const qual = b.getAttribute("data-reducao");
    personalizado = qual === "outro";
    botoes.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    campos.reducao.hidden = !personalizado;
    if (!personalizado) valores.reducao = Number(qual);
    pintar();
    mexeu();
    medir(`${prefixo}_scenario_selected`, { pagina: publico, reducao: personalizado ? "personalizado" : Number(qual) });
    if (personalizado) campos.reducao.querySelector(".calc-numero").focus();
  }));
  // setas no grupo de cenários
  $(".calc-cenarios").addEventListener("keydown", (e) => {
    const lista = Array.prototype.slice.call(botoes), i = lista.indexOf(document.activeElement);
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (i < 0 || !d) return;
    e.preventDefault();
    const prox = lista[(i + d + lista.length) % lista.length];
    prox.focus(); prox.click();
  });

  // conversão
  raiz.addEventListener("click", (e) => {
    const alvo = e.target.closest && e.target.closest("[data-calc]");
    if (!alvo) return;
    const acao = alvo.getAttribute("data-calc");
    if (acao === "compartilhar") {
      medir(`${prefixo}_share_click`, { pagina: publico });
      const link = publico === "secretaria"
        ? linkComOrigem({ fonte: "secretaria", meio: "whatsapp", campanha: "calculadora" })
        : publico === "clinica"
        ? linkComOrigem({ fonte: "calculadora", meio: "compartilhar", campanha: "calculadora_clinicas", caminho: "para-clinicas/", ancora: "#calculadora" })
        : linkComOrigem({ fonte: "calculadora", meio: "compartilhar", campanha: "calculadora", ancora: "#calculadora" });
      abrirCompartilhar({
        titulo: publico === "secretaria" ? "Resultado para o médico" : "Compartilhar o resultado",
        ajuda: publico === "secretaria"
          ? "A mensagem já leva os números da sua simulação. Ajuste se quiser e escolha como enviar."
          : "A mensagem leva só os números da simulação. Ajuste se quiser e escolha como enviar.",
        texto: mensagemDoResultado(valores, publico, link),
        origem: "calculadora",
        eventos: publico === "secretaria"
          ? { abrir: "secretarias_share_open", whatsapp: "secretarias_whatsapp_click", copiar: "secretarias_copy_message", nativo: "secretarias_share_native", concluido: "secretarias_share_complete" }
          : { abrir: "calculadora_share_open", whatsapp: "calculadora_whatsapp_click", copiar: "calculadora_copy_message", nativo: "calculadora_share_native", concluido: "calculadora_share_complete" },
        voltar: alvo,
      });
    } else if (acao === "teste") medir(`${prefixo}_trial_click`, { pagina: publico });
    else if (acao === "demonstracao") medir("clinicas_cta_conversa", { local: "calculadora" });
    else if (acao === "conhecer") medir("secretarias_cta_click", { local: "calculadora", destino: "inicio" });
  });

  // visto na tela (uma vez)
  if ("IntersectionObserver" in window) {
    const olho = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      olho.disconnect();
      medir(`${prefixo}_view`, { pagina: publico });
    }, { threshold: 0.35 });
    olho.observe(raiz);
  }

  raiz.classList.add("pronta");
  pintar();
}

document.querySelectorAll("[data-calculadora]").forEach((r) => { if (!r.classList.contains("pronta")) montarCalculadora(r); });
