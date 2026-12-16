/*
  Medição do site (Google Analytics 4) com consentimento.
  - Nada do Google é carregado nem gravado antes do "Aceitar".
  - "Recusar" guarda só a escolha neste navegador e não carrega nada.
  - Sem dados clínicos ou pessoais: só páginas vistas e cliques de intenção (teste, planos, clínicas).
  - A escolha vale por 12 meses e pode ser trocada em /privacidade/#cookies.
*/
(function () {
  "use strict";
  var ID = "G-2M2GNW5CG2";
  var CHAVE = "docpede_medicao";
  var VALIDADE = 365 * 24 * 60 * 60 * 1000;

  function ler() {
    try {
      var v = JSON.parse(localStorage.getItem(CHAVE) || "null");
      if (v && (v.r === "sim" || v.r === "nao") && Date.now() - v.t < VALIDADE) return v.r;
    } catch (e) {}
    return null;
  }
  function gravar(r) {
    try { localStorage.setItem(CHAVE, JSON.stringify({ r: r, t: Date.now() })); } catch (e) {}
  }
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
      if (nome.indexOf("_ga") !== 0) return;
      dominios.forEach(function (d) {
        document.cookie = nome + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }
  function escolher(r) {
    gravar(r);
    fechar();
    if (r === "sim") carregar(); else apagarCookies();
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
      '<p>Podemos medir como o site é usado (Google Analytics) para melhorá-lo? Sem dados de saúde e sem anúncios. ' +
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
  else if (r === null) {
    var abrir = function () { window.setTimeout(mostrar, 1200); };
    if (document.readyState === "complete") abrir();
    else window.addEventListener("load", abrir);
  }
})();
