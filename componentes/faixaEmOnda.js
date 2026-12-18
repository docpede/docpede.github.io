/*
  Faixa em onda: uma fita com texto que corre ao longo de uma curva (ideia do TextLoop do React Bits, MIT),
  reescrita em JavaScript simples para o site, sem React e sem gsap.

  Uso no HTML:
    <div class="faixa-onda" data-texto="Receita ✦ Atestado" data-cor="#0BA360" data-cruzada="#D3F2E3"></div>
  Atributos (todos opcionais):
    data-texto       frase repetida
    data-separador   sinal entre as repetições (padrão ✦)
    data-cor         cor da fita principal
    data-cor-texto   cor da letra da fita principal (padrão branco)
    data-cruzada     cor da segunda fita, que cruza em X e corre ao contrário (sem o atributo, uma fita só)
    data-texto-cruzada  frase da segunda fita (padrão: a mesma da primeira)
    data-velocidade  unidades por segundo (padrão 70)
    data-onda        altura da onda (padrão 30)
    data-angulo      ângulo entre as duas fitas (padrão 10)
    data-letra       tamanho da letra (padrão 40)
    data-largura     largura da fita (padrão 80)
  Respeita "reduzir movimento" (fica parada), para quando sai da tela e diminui ao passar o mouse.
*/
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var VW = 1200, VH = 520, CX = VW / 2, CY = VH / 2;
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(nome, attrs, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function onda(altura, espelho) {
    var a = altura * (espelho ? -1 : 1);
    return "M -320 " + CY + " Q -160 " + (CY - a) + " 0 " + CY + " T 320 " + CY + " T 640 " + CY + " T 960 " + CY + " T 1280 " + CY + " T " + (VW + 320) + " " + CY;
  }
  function letraSobre(cor) {
    var m = /^#?([\da-f]{6})$/i.exec(cor || "");
    if (!m) return "#ffffff";
    var v = [0, 2, 4].map(function (i) { var c = parseInt(m[1].slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] > 0.2 ? "#0E1A14" : "#ffffff";
  }

  function montar(raiz, n) {
    var d = raiz.dataset;
    var texto = (d.texto || "Docpede").toUpperCase();
    var sep = d.separador || "✦";
    var unidade = texto + " " + sep + " ";
    var unidadeB = (d.textoCruzada ? d.textoCruzada.toUpperCase() : texto) + " " + sep + " ";
    var cor = d.cor || "#0BA360", corTexto = d.corTexto || "#ffffff", cruz = d.cruzada || "";
    var vel = calmo ? 0 : +(d.velocidade || 70);
    var alt = +(d.onda || 30), ang = cruz ? +(d.angulo || 10) : 0;
    var tam = +(d.letra || 40), larg = +(d.largura || 80);
    var id = "faixa-onda-" + n;

    var svg = el("svg", { viewBox: "0 0 " + VW + " " + VH, preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", class: "faixa-onda-svg" }, raiz);
    var defs = el("defs", {}, svg);
    var estilo = "font-size:" + tam + "px;font-weight:800;letter-spacing:2px;font-family:Manrope,system-ui,sans-serif";
    function medidor(txt) { var m = el("text", { style: estilo + ";visibility:hidden" }, svg); m.textContent = txt; return m; }

    function fita(dCaminho, giro, corFita, corLetra, sufixo, txt) {
      var g = el("g", giro ? { transform: "rotate(" + giro + " " + CX + " " + CY + ")" } : {}, svg);
      var caminho = el("path", { id: id + sufixo, d: dCaminho, fill: "none", stroke: corFita, "stroke-width": larg, "stroke-linecap": "round" }, g);
      var textos = [0, 1].map(function () {
        var t = el("text", { style: estilo, fill: corLetra, "dominant-baseline": "central" }, g);
        var tp = el("textPath", { href: "#" + id + sufixo, startOffset: "0" }, t);
        return { t: t, tp: tp };
      });
      return { caminho: caminho, textos: textos, total: 0, unidade: txt, medida: medidor(txt) };
    }
    var fitas = [];
    if (cruz) {
      fitas.push(fita(onda(alt, true), -ang / 2, cruz, letraSobre(cruz), "-b", unidadeB));
      // sombra suave onde a fita de cima passa por cima da outra
      var f = el("filter", { id: id + "-sombra", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
      el("feGaussianBlur", { stdDeviation: Math.max(4, larg * 0.11) }, f);
      var gs = el("g", { filter: "url(#" + id + "-sombra)", transform: "translate(0 " + Math.max(4, larg * 0.08) + ")" }, svg);
      el("path", { d: onda(alt, false), fill: "none", stroke: "#000", "stroke-opacity": ".28", "stroke-width": larg, transform: "rotate(" + (ang / 2) + " " + CX + " " + CY + ")" }, gs);
    }
    fitas.push(fita(onda(alt, false), ang / 2, cor, corTexto, "-a", unidade));

    function medir() {
      fitas.forEach(function (ft) {
        var u = ft.medida.getComputedTextLength() || 1;
        var L = ft.caminho.getTotalLength();
        // texto natural (sem esticar): repete o bastante para cobrir a curva e mais uma volta
        var reps = Math.ceil(L / u) + 2;
        ft.u = u;
        ft.textos[0].tp.textContent = new Array(reps + 1).join(ft.unidade);
        ft.textos[1].t.style.display = "none";
      });
    }
    medir();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medir(); aplicar(); });

    var anda = 0, escala = 1, alvo = 1, ultimo = 0, rodando = false, quadro = 0;
    function aplicar() {
      fitas.forEach(function (ft, i) {
        if (!ft.u) return;
        var sentido = (cruz && i === 0) ? -1 : 1;
        // anda em volta de uma frase: o fim de uma repetição encaixa no começo da próxima
        var o = ((anda * sentido) % ft.u + ft.u) % ft.u;
        ft.textos[0].tp.setAttribute("startOffset", o - ft.u);
      });
    }
    function passo(t) {
      quadro = 0;
      if (!rodando) return;
      var dt = ultimo ? Math.min(0.05, (t - ultimo) / 1000) : 0;
      ultimo = t;
      escala += (alvo - escala) * (1 - Math.exp(-dt / 0.35));
      anda += vel * escala * dt;
      aplicar();
      quadro = requestAnimationFrame(passo);
    }
    aplicar();
    if (!vel) return;
    raiz.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") alvo = 0; });
    raiz.addEventListener("pointerleave", function () { alvo = 1; });
    new IntersectionObserver(function (es) {
      rodando = es[0].isIntersecting;
      ultimo = 0;
      if (rodando && !quadro) quadro = requestAnimationFrame(passo);
    }).observe(raiz);
  }

  document.querySelectorAll(".faixa-onda").forEach(montar);
})();
