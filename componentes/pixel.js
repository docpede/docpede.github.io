/*
  Pixel da Meta (Facebook/Instagram) do site de vendas.

  Regras (decididas pelo Fabrício em 16/12/2026):
  - Só nas páginas de vendas para médicos. Nunca no /app, /c ou /painel
    (telas do paciente e da equipe): por isso o script confere o endereço.
  - Só liga depois que a pessoa aceita no aviso de cookies (LGPD).
    A resposta fica no aparelho em "docpede:cookies" ("sim" ou "nao").
  - Conta a visita (PageView) e o clique em "Criar conta" (Lead).
    Nunca manda nome, e-mail, telefone ou qualquer dado digitado.
  - Para a pessoa mudar de ideia: qualquer link com data-cookies abre o aviso
    de novo (a política de privacidade tem um).
*/
(function () {
  var PIXEL_ID = "";
  var CHAVE = "docpede:cookies";

  if (/^\/(app|c|painel)(\/|$)/.test(location.pathname)) return;

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  var ligado = false;
  function ligar() {
    if (ligado || !/^\d{10,20}$/.test(PIXEL_ID)) return;
    ligado = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href*='/app/criar-conta']");
    if (a && ligado && window.fbq) window.fbq("track", "Lead");
  }, true);

  function aviso() {
    var velho = document.getElementById("aviso-cookies");
    if (velho) velho.remove();
    if (!document.getElementById("aviso-cookies-estilo")) {
      var css = document.createElement("style");
      css.id = "aviso-cookies-estilo";
      css.textContent =
        "#aviso-cookies{position:fixed;z-index:120;left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));max-width:440px;margin-left:auto;padding:20px;border:1px solid #E3ECE7;border-radius:28px;background:#fff;color:#0E1A14;font:15px/1.5 Manrope,ui-sans-serif,system-ui,sans-serif;box-shadow:0 8px 24px -12px rgba(14,26,20,.25)}" +
        "#aviso-cookies p{margin:0 0 14px}#aviso-cookies a{color:#05603A}" +
        "#aviso-cookies .botoes{display:flex;gap:10px}" +
        "#aviso-cookies button{flex:1;min-height:48px;border-radius:999px;font:700 15px/1 Manrope,ui-sans-serif,system-ui,sans-serif;cursor:pointer}" +
        "#aviso-cookies .sim{border:0;background:#0BA360;color:#fff}#aviso-cookies .sim:hover{background:#078A50}" +
        "#aviso-cookies .nao{border:1px solid #E3ECE7;background:#fff;color:#0E1A14}" +
        "@media (prefers-color-scheme:dark){#aviso-cookies{background:#242426;border-color:#323235;color:#F5F5F7}#aviso-cookies a{color:#75D6AA}#aviso-cookies .nao{background:#29292B;border-color:#323235;color:#F5F5F7}#aviso-cookies .sim{background:#08794A}}" +
        "@media print{#aviso-cookies{display:none}}";
      document.head.appendChild(css);
    }
    var caixa = document.createElement("div");
    caixa.id = "aviso-cookies";
    caixa.setAttribute("role", "dialog");
    caixa.setAttribute("aria-label", "Aviso de cookies");
    caixa.innerHTML =
      "<p>Usamos cookies da Meta para medir as visitas a este site e mostrar o Docpede a outros médicos. Nada disso acontece nas telas do paciente. <a href=\"/privacidade/#cookies\">Saiba mais</a></p>" +
      "<div class=\"botoes\"><button type=\"button\" class=\"nao\">Recusar</button><button type=\"button\" class=\"sim\">Aceitar</button></div>";
    caixa.querySelector(".sim").onclick = function () { gravar("sim"); caixa.remove(); ligar(); };
    caixa.querySelector(".nao").onclick = function () {
      var antes = ler(); gravar("nao"); caixa.remove();
      if (antes === "sim" && ligado) location.reload();
    };
    document.body.appendChild(caixa);
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-cookies]");
    if (a) { ev.preventDefault(); aviso(); }
  });

  function comecar() {
    if (!/^\d{10,20}$/.test(PIXEL_ID)) return;
    var r = ler();
    if (r === "sim") ligar();
    else if (r !== "nao") aviso();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", comecar);
  else comecar();
})();
