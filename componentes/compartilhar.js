// Folha de compartilhar do site: mostra a mensagem, deixa editar e a pessoa escolhe como enviar
// (WhatsApp, WhatsApp Web, o compartilhar do celular ou copiar). Nada é enviado sozinho: não pede
// contatos, não guarda telefone e não manda o texto a lugar nenhum. Só anota no dataLayer que a pessoa
// abriu, tocou ou copiou (sem o texto da mensagem).

/** Anota um evento de intenção no dataLayer (mesmo padrão da página inicial). Nada de dado pessoal. */
export function medir(evento, dados = {}) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: evento }, dados));
  } catch (e) { /* sem dataLayer, segue */ }
}

const celular = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

/** Troca o "meio" da campanha no link do Docpede dentro do texto (whatsapp, copia, compartilhar). */
export function comMeio(texto, meio) {
  return texto.replace(/(https:\/\/docpede\.com\.br\/\S*?[?&]utm_medium=)[a-z_]+/g, `$1${meio}`);
}

export function linkDoWhatsapp(texto, web) {
  const t = encodeURIComponent(texto);
  return web ? `https://web.whatsapp.com/send?text=${t}` : `https://wa.me/?text=${t}`;
}

async function copiarTexto(texto, campo) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(texto); return true; }
  } catch (e) { /* tenta do jeito antigo */ }
  try {
    const antes = campo.value;
    campo.value = texto; campo.select(); campo.setSelectionRange(0, texto.length);
    const ok = document.execCommand("copy");
    campo.value = antes;
    return ok;
  } catch (e) { return false; }
}

let folha = null;

function montarFolha() {
  const d = document.createElement("dialog");
  d.className = "folha";
  d.setAttribute("aria-labelledby", "folha-titulo");
  d.setAttribute("aria-describedby", "folha-ajuda");
  d.innerHTML = `
    <div class="folha-caixa">
      <div class="folha-alca" aria-hidden="true"></div>
      <div class="folha-topo">
        <h2 id="folha-titulo">Mensagem para o médico</h2>
        <button type="button" class="folha-fechar" data-acao="fechar" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
      </div>
      <p class="folha-ajuda" id="folha-ajuda">Leia, ajuste do seu jeito e escolha como enviar. Nada sai daqui sem você tocar em enviar.</p>
      <label class="folha-rotulo" for="folha-texto">Mensagem <span>(pode editar)</span></label>
      <textarea id="folha-texto" class="folha-texto" rows="9" spellcheck="true" autocapitalize="sentences"></textarea>
      <div class="folha-acoes">
        <button type="button" class="btn largo" data-acao="whatsapp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.2 20.8l4.3-1.1A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.6c.2-.4.5-.4.8-.4.2 0 .4.1.5.4l.6 1.3c.1.3 0 .5-.2.7l-.4.5c.7 1.3 1.6 2.1 2.9 2.7l.5-.6c.2-.2.4-.3.7-.2l1.3.6c.3.1.4.3.4.5 0 .9-.8 1.6-1.7 1.6-3 0-5.5-2.5-5.5-5.4 0-.5.2-1 .6-1.6z" fill="currentColor"/></svg>Enviar pelo WhatsApp</button>
        <div class="folha-outras">
          <button type="button" class="btn claro" data-acao="web" hidden>WhatsApp Web</button>
          <button type="button" class="btn claro" data-acao="nativo" hidden>Mais opções</button>
          <button type="button" class="btn claro" data-acao="copiar">Copiar mensagem</button>
        </div>
      </div>
      <p class="folha-status" role="status" aria-live="polite"></p>
      <p class="folha-nota">Você escolhe o contato no seu WhatsApp. O Docpede não vê nem guarda o número.</p>
    </div>`;
  document.body.appendChild(d);
  const campo = d.querySelector(".folha-texto"), status = d.querySelector(".folha-status");
  const web = d.querySelector('[data-acao="web"]'), nativo = d.querySelector('[data-acao="nativo"]');
  web.hidden = celular();
  nativo.hidden = !navigator.share;
  let atual = null, aviso = 0;
  const avisar = (texto, erro) => {
    window.clearTimeout(aviso);
    status.textContent = texto;
    status.classList.toggle("erro", !!erro);
    aviso = window.setTimeout(() => { status.textContent = ""; }, 6000);
  };
  const fechar = () => { if (d.open) d.close(); };
  d.addEventListener("close", () => {
    document.documentElement.classList.remove("folha-aberta");
    if (atual && atual.voltar && atual.voltar.focus) atual.voltar.focus();
  });
  // tocar fora da caixa fecha
  d.addEventListener("click", (e) => { if (e.target === d) fechar(); });
  d.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest("[data-acao]");
    if (!b || !atual) return;
    const acao = b.getAttribute("data-acao"), ev = atual.eventos || {};
    if (acao === "fechar") return fechar();
    const texto = campo.value.trim();
    if (!texto) { avisar("Escreva a mensagem antes de enviar.", true); campo.focus(); return; }
    if (acao === "whatsapp" || acao === "web") {
      const final = comMeio(texto, "whatsapp");
      medir(ev.whatsapp || "compartilhar_whatsapp", { origem: atual.origem, canal: acao === "web" ? "whatsapp_web" : "whatsapp" });
      const url = linkDoWhatsapp(final, acao === "web");
      // no celular o link abre o app do WhatsApp; no computador, numa aba nova
      if (celular()) window.location.href = url;
      else {
        const janela = window.open(url, "_blank");
        if (janela) { try { janela.opener = null; } catch (erro) { /* segue */ } } else window.location.href = url;
      }
      avisar("Abrimos o WhatsApp. Escolha o médico na sua lista e toque em enviar.");
    } else if (acao === "copiar") {
      const ok = await copiarTexto(comMeio(texto, "copia"), campo);
      if (ok) { medir(ev.copiar || "compartilhar_copiar", { origem: atual.origem }); avisar("Mensagem copiada. Agora é só colar na conversa com o médico."); }
      else { avisar("Não deu para copiar sozinho. Toque e segure no texto para copiar.", true); campo.focus(); campo.select(); }
    } else if (acao === "nativo") {
      medir(ev.nativo || "compartilhar_nativo", { origem: atual.origem });
      try {
        await navigator.share({ text: comMeio(texto, "compartilhar") });
        medir(ev.concluido || "compartilhar_concluido", { origem: atual.origem, canal: "nativo" });
        avisar("Pronto, compartilhado.");
      } catch (erro) {
        if (erro && erro.name !== "AbortError") avisar("Não deu para abrir as opções. Use o WhatsApp ou copie a mensagem.", true);
      }
    }
  });
  return { d, campo, avisar, definir: (o) => { atual = o; } };
}

/**
 * Abre a folha com uma mensagem pronta.
 * opcoes: { titulo, ajuda, texto, origem, eventos: { abrir, whatsapp, copiar, nativo, concluido }, voltar }
 */
const AJUDA_PADRAO = "Leia, ajuste do seu jeito e escolha como enviar. Nada sai daqui sem você tocar em enviar.";

export function abrirCompartilhar(opcoes) {
  if (!folha) folha = montarFolha();
  const { d, campo } = folha;
  folha.definir(Object.assign({ voltar: document.activeElement }, opcoes));
  d.querySelector("#folha-titulo").textContent = opcoes.titulo || "Mensagem para o médico";
  d.querySelector(".folha-ajuda").textContent = opcoes.ajuda || AJUDA_PADRAO;
  campo.value = opcoes.texto || "";
  d.querySelector(".folha-status").textContent = "";
  document.documentElement.classList.add("folha-aberta");
  if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  // no computador o cursor já fica na mensagem; no celular não, para o teclado não cobrir tudo
  if (!celular()) { campo.focus(); campo.setSelectionRange(0, 0); campo.scrollTop = 0; }
  medir((opcoes.eventos && opcoes.eventos.abrir) || "compartilhar_abrir", { origem: opcoes.origem });
}

/** Copia sem abrir a folha (botão "Copiar mensagem" da página). Devolve true se copiou. */
export async function copiarDireto(texto) {
  const apoio = document.createElement("textarea");
  apoio.setAttribute("readonly", ""); apoio.style.position = "fixed"; apoio.style.opacity = "0"; apoio.style.top = "0";
  document.body.appendChild(apoio);
  const ok = await copiarTexto(comMeio(texto, "copia"), apoio);
  apoio.remove();
  return ok;
}
