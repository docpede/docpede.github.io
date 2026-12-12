// Natal no site (até 31/01/2027): mostra o cartão do presente e abre a caixa.
// Quem chega pelo link de um vale (?cupom=NATAL-...) vê o cartão no topo, com o convite do colega.
(function () {
  var secao = document.getElementById("natal");
  if (!secao || Date.now() >= Date.parse("2027-02-01T00:00:00-03:00")) return;
  var caixa = secao.querySelector(".ft-gift-reveal");
  var botaoCaixa = caixa.querySelector(".gr-button");
  var conteudo = caixa.querySelector(".gr-content");
  var abrir = document.getElementById("natal-abrir");
  var seguir = document.getElementById("natal-criar");
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var escrever = function (id, texto) { document.getElementById(id).textContent = texto; };

  var vale = "";
  try { vale = (new URL(location.href).searchParams.get("cupom") || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 30); } catch (e) {}
  if (vale.indexOf("NATAL-") === 0) {
    escrever("natal-titulo", "Um colega te deu um presente.");
    escrever("natal-lead", "São 30 dias de Docpede grátis, sem cartão. Abra a caixa e crie sua conta.");
    escrever("natal-vale-titulo", "30 dias grátis");
    escrever("natal-vale-texto", "Seu vale: " + vale);
    escrever("natal-nota", "Vale para quem ainda não tem conta. Um uso. Até 31/01/2027.");
    seguir.textContent = "Criar conta com 30 dias grátis";
    seguir.href = "/app/criar-conta?cupom=" + encodeURIComponent(vale);
    var principal = document.getElementById("conteudo");
    principal.insertBefore(secao, principal.firstElementChild);
  }

  // quem pediu menos movimento vê só a troca suave
  if (calmo) {
    var tempos = {"--gr-o-anticipate-delay":"0ms","--gr-o-anticipate-dur":"300ms","--gr-o-untie-delay":"0ms","--gr-o-untie-dur":"300ms","--gr-o-lid-delay":"0ms","--gr-o-lid-dur":"300ms","--gr-o-burst-delay":"0ms","--gr-o-burst-dur":"300ms","--gr-o-reveal-delay":"0ms","--gr-o-reveal-dur":"300ms","--gr-o-total":"300ms","--gr-c-anticipate-delay":"0ms","--gr-c-anticipate-dur":"300ms","--gr-c-untie-delay":"0ms","--gr-c-untie-dur":"300ms","--gr-c-lid-delay":"0ms","--gr-c-lid-dur":"300ms","--gr-c-burst-delay":"0ms","--gr-c-burst-dur":"300ms","--gr-c-reveal-delay":"0ms","--gr-c-reveal-dur":"300ms","--gr-c-total":"300ms"};
    for (var nome in tempos) caixa.style.setProperty(nome, tempos[nome]);
    caixa.setAttribute("data-motion", "reduced");
  }

  function destampar() {
    if (caixa.hasAttribute("data-open")) return;
    caixa.setAttribute("data-animate", "");
    caixa.setAttribute("data-open", "");
    botaoCaixa.setAttribute("aria-expanded", "true");
    botaoCaixa.setAttribute("aria-disabled", "true");
    conteudo.removeAttribute("aria-hidden");
    conteudo.removeAttribute("inert");
    abrir.disabled = true;
    setTimeout(function () {
      var tinhaFoco = document.activeElement === abrir || document.activeElement === document.body;
      abrir.hidden = true;
      seguir.hidden = false;
      if (tinhaFoco) seguir.focus({ preventScroll: true });
    }, calmo ? 300 : 2100);
  }
  botaoCaixa.addEventListener("click", destampar);
  abrir.addEventListener("click", destampar);
  secao.hidden = false;
})();
