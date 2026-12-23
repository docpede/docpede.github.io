/*
  Medição do site (Google Analytics 4) com consentimento.
  - Nada do Google é carregado nem gravado antes do "Aceitar".
  - "Recusar" guarda só a escolha neste navegador e não carrega nada.
  - Sem dados clínicos ou pessoais: só páginas vistas e cliques de intenção (teste, planos, clínicas).
  - A escolha vale por 12 meses e pode ser trocada em /privacidade/#cookies.
  Pixel da Meta (decisão do Fabrício em 16/12/2026):
  - Só liga com META preenchido e depois do mesmo "Aceitar", que então cita a Meta.
  - Quem aceitou antes, quando a faixa ainda não citava a Meta, vê a faixa de novo:
    o aceite antigo vale só para o Google (campo m da escolha).
  - Conta a visita (PageView), chegar na seção de planos (ViewContent), o clique em "Criar conta" (CriarContaClique) e,
    no chat, abrir (Contact). O Lead sai só do servidor, quando o médico confirma o CRM no Testar grátis. O pixel nunca recebe o que a pessoa digita: só o fato de o
    evento ter ocorrido. Conta criada, teste e assinatura saem pelo servidor (função meta-capi).
  - Este arquivo só está nas páginas de venda: nunca no /app, /c ou /painel.
  - A Meta só é carregada nas páginas de venda (home e secretárias). No blog e nas páginas por especialidade só roda o
    Google Analytics, para o endereço e o título dessas páginas não irem para a Meta (assunto clínico).
*/
// Indicação de parceiro (?parceiro=ANA): fica só neste aparelho, por 30 dias, até o médico entrar. Não é medição e não
// vai para o Google nem para a Meta. Mesma regra de src/vendas/indicacao.ts do sistema: vale o último link aberto, e o
// código digitado no cadastro não é trocado.
(function () {
  try {
    var c = (new URL(location.href).searchParams.get("parceiro") || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 20);
    if (c.length < 3) return;
    var g = null;
    try { g = JSON.parse(localStorage.getItem("docpede:parceiro") || "null"); } catch (e) {}
    if (g && g.por === "codigo" && Date.now() - g.t < 30 * 864e5) return;
    localStorage.setItem("docpede:parceiro", JSON.stringify({ codigo: c, por: "link", t: Date.now() }));
  } catch (e) {}
})();

(function () {
  "use strict";
  var ID = "G-2M2GNW5CG2";
  var CHAVE = "docpede_medicao";
  var VALIDADE = 365 * 24 * 60 * 60 * 1000;
  var META = "41012775158368096"; // número do pixel da Meta (Gerenciador de Eventos). Vazio = desligado.
  var paginaDeVenda = /^\/(index\.html|secretarias(\/.*)?)?$/.test(location.pathname);
  var comMeta = /^\d{10,20}$/.test(META) && paginaDeVenda && !/^\/(app|c|painel)(\/|$)/.test(location.pathname);

  function ler() {
    try {
      var v = JSON.parse(localStorage.getItem(CHAVE) || "null");
      if (v && (v.r === "sim" || v.r === "nao") && Date.now() - v.t < VALIDADE) return v.r;
    } catch (e) {}
    return null;
  }
  function aceitouMeta() {
    try { var v = JSON.parse(localStorage.getItem(CHAVE) || "null"); return !!(v && v.r === "sim" && v.m === 1); } catch (e) { return false; }
  }
  function gravar(r) {
    try { localStorage.setItem(CHAVE, JSON.stringify({ r: r, t: Date.now(), m: comMeta ? 1 : 0 })); } catch (e) {}
  }

  var metaLigada = false;
  function carregarMeta() {
    if (!comMeta || metaLigada) return;
    metaLigada = true;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    n("init", META);
    n("track", "PageView");
    medirPlanos();
  }
  // ViewContent: a pessoa chegou na seção de planos (interesse real). Só uma vez por visita e só onde a
  // seção existe. Não leva nada além do nome da seção.
  function medirPlanos() {
    var alvo = document.getElementById("planos");
    if (!alvo || !("IntersectionObserver" in window)) return;
    var olho = new IntersectionObserver(function (itens) {
      if (!itens.some(function (i) { return i.isIntersecting; })) return;
      olho.disconnect();
      if (window.fbq) window.fbq("track", "ViewContent", { content_name: "Planos" });
    }, { threshold: 0.35 });
    olho.observe(alvo);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/app/criar-conta"]');
    if (a && metaLigada && window.fbq) window.fbq("trackCustom", "CriarContaClique");
  }, true);
  // Para o chat: window.docpedeMeta("Contact", id) só dispara com a Meta ligada (aceite dado).
  // O id evita contar duas vezes o mesmo evento se ele também chegar pelo servidor.
  window.docpedeMeta = function (nome, id) {
    if (!metaLigada || !window.fbq || !/^Contact$/.test(nome)) return false;
    window.fbq("track", nome, {}, id ? { eventID: String(id) } : undefined);
    return true;
  };
  function limpar() {
    try { localStorage.removeItem(CHAVE); } catch (e) {}
  }

  var carregado = false;
  function carregar() {
    if (carregado) return;
    carregado = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

    // Os eventos de intenção do site entram no dataLayer como objetos simples ({ event: "..." }).
    // O gtag.js só entende comandos, então eles são repassados como eventos do GA4.
    function repassar(o) {
      if (!o || Object.prototype.toString.call(o) !== "[object Object]" || typeof o.event !== "string") return;
      if (o.event.indexOf("gtm.") === 0) return;
      var p = {};
      for (var k in o) if (k !== "event" && o[k] !== undefined) p[k] = o[k];
      gtag("event", o.event, p);
    }
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    s.onload = function () {
      var fila = window.dataLayer.slice();
      for (var i = 0; i < fila.length; i++) repassar(fila[i]);
      var original = window.dataLayer.push;
      window.dataLayer.push = function () {
        var r = original.apply(window.dataLayer, arguments);
        for (var j = 0; j < arguments.length; j++) repassar(arguments[j]);
        return r;
      };
    };
    document.head.appendChild(s);
  }

  var faixa = null;
  function fechar() { if (faixa && faixa.parentNode) faixa.parentNode.removeChild(faixa); faixa = null; }
  function apagarCookies() {
    var partes = location.hostname.split("."), dominios = ["", location.hostname, "." + location.hostname];
    if (partes.length > 2) dominios.push("." + partes.slice(-3).join("."));
    dominios.push("." + partes.slice(-2).join("."));
    document.cookie.split(";").forEach(function (c) {
      var nome = c.split("=")[0].replace(/^\s+/, "");
      if (nome.indexOf("_ga") !== 0 && nome.indexOf("_fb") !== 0) return;
      dominios.forEach(function (d) {
        document.cookie = nome + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }
  function escolher(r) {
    gravar(r);
    fechar();
    if (r === "sim") { carregar(); carregarMeta(); }
    else { apagarCookies(); if (metaLigada) location.reload(); }
  }

  function mostrar() {
    if (faixa || document.getElementById("docpede-medicao")) return;
    var css = document.createElement("style");
    css.textContent =
      "#docpede-medicao{position:fixed;z-index:2147483000;left:16px;bottom:16px;max-width:520px;box-sizing:border-box;" +
      "background:#fff;color:#0E1512;border:1px solid #E4E2DB;border-radius:18px;box-shadow:0 18px 50px rgba(3,38,26,.22);" +
      "padding:16px 18px;font:500 14px/1.5 Manrope,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}" +
      "#docpede-medicao p{margin:0 0 12px}" +
      "#docpede-medicao a{color:#05603A;text-decoration:underline}" +
      "#docpede-medicao .dm-bt{display:flex;gap:10px;flex-wrap:wrap}" +
      "#docpede-medicao button{font:700 14px/1 Manrope,system-ui,sans-serif;border-radius:999px;padding:12px 20px;cursor:pointer;min-height:44px}" +
      "#docpede-medicao .dm-sim{background:#0BA360;color:#fff;border:1px solid #08925A}" +
      "#docpede-medicao .dm-nao{background:#fff;color:#0E1512;border:1px solid #C9C6BC}" +
      "#docpede-medicao button:focus-visible{outline:3px solid #05603A;outline-offset:2px}" +
      "@media(max-width:560px){#docpede-medicao{left:10px;right:10px;bottom:10px;max-width:none}#docpede-medicao .dm-bt button{flex:1}}";
    faixa = document.createElement("div");
    faixa.id = "docpede-medicao";
    faixa.setAttribute("role", "dialog");
    faixa.setAttribute("aria-label", "Medição do site");
    faixa.innerHTML =
      (comMeta
        ? '<p>Podemos medir como o site é usado (Google Analytics) e as visitas que chegam pelo Instagram e pelo Facebook (pixel da Meta)? Sem dados de saúde e nada nas telas do paciente. '
        : '<p>Podemos medir como o site é usado (Google Analytics) para melhorá-lo? Sem dados de saúde e sem anúncios. ') +
      '<a href="/privacidade/#cookies">Saiba mais</a>.</p>' +
      '<div class="dm-bt"><button type="button" class="dm-sim">Aceitar</button><button type="button" class="dm-nao">Recusar</button></div>';
    faixa.appendChild(css);
    document.body.appendChild(faixa);
    faixa.querySelector(".dm-sim").addEventListener("click", function () { escolher("sim"); });
    faixa.querySelector(".dm-nao").addEventListener("click", function () { escolher("nao"); });
  }

  // Para a página de privacidade: trocar a escolha feita antes.
  window.docpedeMedicao = {
    estado: function () { return ler(); },
    trocar: function () { limpar(); mostrar(); }
  };

  var r = ler();
  if (r === "sim") carregar();
  if (r === "sim" && aceitouMeta()) carregarMeta();
  if (r === null || (r === "sim" && comMeta && !aceitouMeta())) {
    var abrir = function () { window.setTimeout(mostrar, 1200); };
    if (document.readyState === "complete") abrir();
    else window.addEventListener("load", abrir);
  }
})();
