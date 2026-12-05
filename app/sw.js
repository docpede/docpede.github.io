// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "af03f38d38e9";
const ARQUIVOS = ["assets/AreaDaEquipe-Byd_ddc6.js","assets/Campo-B5Lydi45.js","assets/CampoRemedio-CNCLKCbe.js","assets/Codigo-DhcJvRdz.js","assets/Contador-Z1D44C4a.js","assets/Etapas-DFttV7vx.js","assets/FichaDoPedido-BsSk8pfT.js","assets/Folha-C7r6gCoY.js","assets/FormularioDaAnamnese-CfGdwQe5.js","assets/InicioDoConsultorio-QXrf3PUr.js","assets/Interruptor-bE_IFkQ5.js","assets/LinhaDeImagem-CMo320h3.js","assets/MolduraComFoto-LbpLIBAN.js","assets/MolduraPainel-B6UISVI-.js","assets/PaginaAcompanhar-B4Cxyt9Z.js","assets/PaginaAmostra-wKce_I9J.js","assets/PaginaAnamnese-CdRH7yPe.js","assets/PaginaAnamneseGeral-QSsekkCX.js","assets/PaginaConfiguracoes-Bek5QXnn.js","assets/PaginaConvite-v3ohTcyD.js","assets/PaginaCriarConta-GN02zfM1.js","assets/PaginaEntrar-tOTKARZw.js","assets/PaginaEquipe-Bwwrl2YY.js","assets/PaginaEsqueciSenha-CrMX12UZ.js","assets/PaginaExcluirConta-wZFZ0XL-.js","assets/PaginaHoje-gMl9MUf5.js","assets/PaginaImprimirFicha-CLadf0Lg.js","assets/PaginaInicio-Ba4s65Oa.js","assets/PaginaInstalar-DSVOJlfQ.js","assets/PaginaMarca-IqsMbVDT.js","assets/PaginaMeuCadastro-BKR4kno4.js","assets/PaginaMeusPedidos-CGq5KUHk.js","assets/PaginaModeloAnamnese-nyNNHimP.js","assets/PaginaNovaSenha-DCm3aNSq.js","assets/PaginaNovoPedido-DPwVBOcT.js","assets/PaginaPaciente-DerjWt0o.js","assets/PaginaPacientes-B6ey3NHv.js","assets/PaginaPedido-BprnGCFo.js","assets/PaginaPrimeiroAcesso-Q0_uQ23W.js","assets/PaginaQuadro-CqDFLI_G.js","assets/PaginaRespostas-CAHhPRvy.js","assets/SeletorDeArquivos-Bo0fmpwL.js","assets/SeletorDeTema-lyFzsOwm.js","assets/arrow-left-7bPEHWX-.js","assets/arrow-right-D8FMnUT1.js","assets/bell-ring-7-aGLKsk.js","assets/check-ChvPX0Pw.js","assets/chevron-down-CL2Se-KQ.js","assets/chevron-right-BPWRjAHw.js","assets/clipboard-list-DoCVKaYt.js","assets/consultorio-C_OrKSC-.js","assets/consultorio-E2MBwzvp.js","assets/copy-DghEujPu.js","assets/dados-Bsdby22-.js","assets/dados-Dztcjd8B.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/destino-CBqyoru_.js","assets/download-DMQ4ctCO.js","assets/erros-CDhn4sB2.js","assets/ficha-BHzFjUFW.js","assets/file-text-BbfEGYE3.js","assets/flask-conical-GQkCFqDF.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DfvGW2As.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-B_CCBXHk.js","assets/index-BEo0QvRH.css","assets/index-DXfJpvnM.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-BuzUerAk.js","assets/message-circle-BypjU9R2.js","assets/modulo-C6j-oZtK.js","assets/pecas-Cg0vzjC7.js","assets/pen-line-CzOjsAE0.js","assets/perguntas-BvukxdVv.js","assets/phone-BRH5KbPC.js","assets/pill-B-vS9hes.js","assets/plus-1fukSKfF.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-COjhbwa3.js","assets/saude-BUXWoODT.js","assets/search-DbHWc54g.js","assets/search-x-BUwBwSNA.js","assets/servidor-D4hONNIY.js","assets/sessao-TC7JuG1B.js","assets/share-2-CFA5JSY3.js","assets/share-kBnyn8dk.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BFB-HCRg.js","assets/trash-B3DH_arM.js","assets/ufs-CNOcWzD_.js","assets/user-round-aOuDU5eb.js","assets/users-round-C3C9YrOh.js","assets/x-DE4HbXWE.js"];
const CASCA = "docpede-casca-" + VERSAO;
// o começo do endereço onde o app está ("/" ou "/app/", quando publicado dentro de outro site)
const RAIZ = new URL(self.registration.scope).pathname;
const ESSENCIAL = ["index.html", "manifesto.webmanifest", "icone.svg", "icone-180.png", "icone-192.png", "icone-512.png"].map((a) => RAIZ + a);

self.addEventListener("install", (e) => {
  // modo de economia de dados ligado: guarda só o essencial (o resto entra aos poucos, ao usar)
  const economia = Boolean(self.navigator.connection && self.navigator.connection.saveData);
  e.waitUntil(
    caches
      .open(CASCA)
      .then((c) =>
        c.addAll(ESSENCIAL).then(() =>
          // o código das telas: o que falhar (internet caiu no meio) entra depois, ao usar
          economia ? undefined : Promise.all(ARQUIVOS.map((a) => c.add(RAIZ + a).catch(() => undefined))),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CASCA).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const pedido = e.request;
  if (pedido.method !== "GET") return;
  const url = new URL(pedido.url);
  // outro endereço (Supabase, Memed...): nunca guarda
  if (url.origin !== self.location.origin) return;

  // abrir uma tela: tenta a internet; sem ela, a casca guardada (a tela mostra "sem internet")
  if (pedido.mode === "navigate") {
    e.respondWith(fetch(pedido).catch(() => caches.match(RAIZ + "index.html", { ignoreVary: true })));
    return;
  }

  // código das telas (o nome muda a cada versão) e ícones: do aparelho primeiro
  if (url.pathname.startsWith(RAIZ + "assets/") || ESSENCIAL.includes(url.pathname)) {
    // os arquivos nunca mudam depois de publicados (o nome muda a cada versão): pode ignorar o "Vary"
    e.respondWith(
      caches.match(pedido, { ignoreVary: true }).then(
        (guardado) =>
          guardado ||
          fetch(pedido).then((resposta) => {
            if (resposta.ok && resposta.type === "basic") {
              const copia = resposta.clone();
              caches.open(CASCA).then((c) => c.put(pedido, copia));
            }
            return resposta;
          }),
      ),
    );
  }
});
