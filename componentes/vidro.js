// Vidro líquido: a borda do elemento entorta o que está atrás dele, como uma lente.
// Ideia do GlassSurface (React Bits), escrita do zero sem React e só com o necessário para o site.
//
// Uso: <a data-vidro>…</a>  (opcional: data-vidro-fosco="8" para desfocar o miolo, em px;
//       data-vidro-forca="-180" para a força da lente; data-vidro-claro para fundo claro).
// Também: window.docpedeVidro(elemento) para quem nasce depois (ex.: o aviso de medição).
//
// No Chrome e no Edge a lente é um filtro SVG no backdrop-filter. No Safari e no Firefox, que não
// rodam esse filtro, o vidro fica fosco (desfoque + brilho na borda). Com "economia de dados" também.
(function () {
  "use strict";
  if (window.docpedeVidro) return;

  var ua = navigator.userAgent;
  var safari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);
  var firefox = /Firefox\//.test(ua);
  var lente = false;
  if (!safari && !firefox) {
    var teste = document.createElement("div");
    teste.style.backdropFilter = "url(#x)";
    lente = teste.style.backdropFilter !== "";
  }
  var economia = navigator.connection && navigator.connection.saveData;
  var NS = "http://www.w3.org/2000/svg";
  var conta = 0;
  var caixa = null;

  function caixaDeFiltros() {
    if (caixa) return caixa;
    caixa = document.createElementNS(NS, "svg");
    caixa.setAttribute("aria-hidden", "true");
    caixa.setAttribute("width", "0");
    caixa.setAttribute("height", "0");
    caixa.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    caixa.appendChild(document.createElementNS(NS, "defs"));
    document.body.appendChild(caixa);
    return caixa;
  }

  // Mapa de deslocamento: vermelho anda na horizontal, azul na vertical; o miolo fica parado.
  function mapa(w, h, raio, borda, suave, id) {
    var beira = Math.min(w, h) * borda * 0.5;
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' +
      "<defs>" +
      '<linearGradient id="v' + id + 'r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>' +
      '<linearGradient id="v' + id + 'b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>' +
      '<filter id="v' + id + 's" filterUnits="userSpaceOnUse" x="0" y="0" width="' + w + '" height="' + h + '" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="' + suave + '"/></filter>' +
      "</defs>" +
      '<rect width="' + w + '" height="' + h + '" fill="black"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + raio + '" fill="url(#v' + id + 'r)"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + raio + '" fill="url(#v' + id + 'b)" style="mix-blend-mode:difference"/>' +
      '<rect x="' + beira + '" y="' + beira + '" width="' + Math.max(0, w - beira * 2) + '" height="' + Math.max(0, h - beira * 2) + '" rx="' + raio + '" fill="hsl(0 0% 50% / .93)" filter="url(#v' + id + 's)"/>' +
      "</svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function no(tag, attrs, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (pai) pai.appendChild(e);
    return e;
  }

  function montar(el) {
    if (!el || el.__vidro) return;
    el.__vidro = true;
    el.classList.add("vidro");
    if (el.hasAttribute("data-vidro-claro")) el.classList.add("vidro--claro");
    if (!lente || economia) {
      el.classList.add("vidro--fosco");
      return;
    }
    var id = ++conta;
    var forca = parseFloat(el.getAttribute("data-vidro-forca") || "-180");
    var fosco = parseFloat(el.getAttribute("data-vidro-fosco") || "0.7");
    var defs = caixaDeFiltros().firstChild;
    var f = no("filter", { id: "vidro-" + id, "color-interpolation-filters": "sRGB", x: "0%", y: "0%", width: "100%", height: "100%" }, defs);
    var img = no("feImage", { x: "0", y: "0", width: "100%", height: "100%", preserveAspectRatio: "none", result: "mapa" }, f);
    // cada cor entorta um pouco diferente: a borda ganha um leve arco-íris, como vidro de verdade
    [["r", 0, "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"], ["g", 10, "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"], ["b", 20, "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"]].forEach(function (c) {
      no("feDisplacementMap", { in: "SourceGraphic", in2: "mapa", scale: String(forca + c[1]), xChannelSelector: "R", yChannelSelector: "G", result: "d" + c[0] }, f);
      no("feColorMatrix", { in: "d" + c[0], type: "matrix", values: c[2], result: c[0] }, f);
    });
    no("feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" }, f);
    no("feBlend", { in: "rg", in2: "b", mode: "screen", result: "luz" }, f);
    no("feGaussianBlur", { in: "luz", stdDeviation: String(fosco) }, f);
    el.classList.add("vidro--lente");
    el.style.setProperty("--vidro-filtro", "url(#vidro-" + id + ")");

    var ultimo = "";
    function medir() {
      var w = el.offsetWidth, h = el.offsetHeight;
      if (!w || !h) return;
      var raio = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      var chave = w + "x" + h + "x" + raio;
      if (chave === ultimo) return;
      ultimo = chave;
      img.setAttribute("href", mapa(w, h, raio, 0.07, 11, id));
    }
    medir();
    if ("ResizeObserver" in window) new ResizeObserver(medir).observe(el);
  }

  window.docpedeVidro = montar;
  function tudo() { document.querySelectorAll("[data-vidro]").forEach(montar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tudo);
  else tudo();
})();
