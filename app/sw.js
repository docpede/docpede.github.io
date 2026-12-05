// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "aebf7798012a";
const ARQUIVOS = ["assets/AreaDaEquipe-DX3GgM1P.js","assets/Campo-vtcqhCnY.js","assets/CampoRemedio-m11uuYHJ.js","assets/Codigo-RcERjY4-.js","assets/Contador-DwfZlnwb.js","assets/Etapas-HFaRWuJX.js","assets/FichaDoPedido-BOrnglRq.js","assets/Folha-BDqC5A4d.js","assets/FormularioDaAnamnese-D27N35v_.js","assets/InicioDoConsultorio-DIlTdxzX.js","assets/Interruptor-DmIYVanm.js","assets/LinhaDeImagem-CEj4ythc.js","assets/MolduraComFoto-cf-yQ2hk.js","assets/MolduraPainel-DK7C45Sc.js","assets/PaginaAcompanhar-_TGh795Z.js","assets/PaginaAmostra-C5RYqKyo.js","assets/PaginaAnamnese-B69WG-Th.js","assets/PaginaAnamneseGeral-BVb-kYM8.js","assets/PaginaConfiguracoes-CAjhg1J7.js","assets/PaginaConvite-DSqfrOQ-.js","assets/PaginaCriarConta-BZWlVnTw.js","assets/PaginaEntrar-Bq0QqppR.js","assets/PaginaEquipe-whnOxZtP.js","assets/PaginaEsqueciSenha-4-q6NcxY.js","assets/PaginaExcluirConta-C5vPdUcm.js","assets/PaginaHoje-DwIy22Vf.js","assets/PaginaImprimirFicha-fdqT-Fx0.js","assets/PaginaInicio-hGLmck19.js","assets/PaginaInstalar-Djs3alzR.js","assets/PaginaMarca-Ca0BwbwN.js","assets/PaginaMeuCadastro-x2ljAt8w.js","assets/PaginaMeusPedidos-C9bZ706S.js","assets/PaginaModeloAnamnese-BekM-BwQ.js","assets/PaginaNovaSenha-B4kFWFPf.js","assets/PaginaNovoPedido-BoTTXtmH.js","assets/PaginaPaciente-C88xDQuG.js","assets/PaginaPacientes-D83st99p.js","assets/PaginaPedido-CKzDr79Z.js","assets/PaginaPrimeiroAcesso-CnOoh9yb.js","assets/PaginaQuadro-_xYNANzy.js","assets/PaginaRespostas-DEk1J5mQ.js","assets/SeletorDeArquivos-BSzywnKG.js","assets/SeletorDeTema-De5sCOkM.js","assets/arrow-left-C342QsZK.js","assets/arrow-right-DVPiEflQ.js","assets/bell-ring-BpKuY1X4.js","assets/check-DPORAOKT.js","assets/chevron-down-BWR04qVZ.js","assets/chevron-right-rXzg90ud.js","assets/clipboard-list-60yCsMeb.js","assets/consultorio-CY69ablL.js","assets/consultorio-DwU5-qS7.js","assets/copy-BigIEGJF.js","assets/dados-Bsdby22-.js","assets/dados-IQCvJasa.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/destino-CBqyoru_.js","assets/download-8w4FnE42.js","assets/erros-CDhn4sB2.js","assets/ficha-BHzFjUFW.js","assets/file-text-DVOjNz4J.js","assets/flask-conical-57gpQSth.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DyUKvDFJ.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-LgHwARS7.js","assets/index-CLBHJsWA.css","assets/index-am-o38rX.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-C-f8Mpi4.js","assets/message-circle-C5uLqeX6.js","assets/modulo-2aNUWYMn.js","assets/pecas-DfBLK-gd.js","assets/pen-line-D8z5fR3f.js","assets/perguntas-BvukxdVv.js","assets/phone-BxRi0bda.js","assets/pill-B6FHCXFd.js","assets/plus-CvX4K9C8.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-CA4u56SE.js","assets/saude-BUXWoODT.js","assets/search-BsdLkrl0.js","assets/search-x-CsOKid9-.js","assets/servidor-D4hONNIY.js","assets/sessao-DXN-w7-8.js","assets/share-2-Ccqi-y6Z.js","assets/share-Dq0-FhiB.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-DdqY3uRy.js","assets/trash-D95CPkOg.js","assets/ufs-CNOcWzD_.js","assets/user-round-_VbPLxX1.js","assets/users-round-D4eO9nua.js","assets/x-tf-Dbpe1.js"];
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
  // quem pediu "sem cache" (conferir se saiu versão nova): direto da internet
  if (pedido.cache === "no-store" || pedido.cache === "reload") return;

  // abrir uma tela: tenta a internet; sem ela, a casca guardada (a tela mostra "sem internet")
  if (pedido.mode === "navigate") {
    // "no-cache": confere com o site a cada abertura (o site guarda a página por 10 minutos), então a
    // versão nova chega na hora. Se o site redirecionar, segue o pedido original.
    e.respondWith(
      fetch(pedido.url, { cache: "no-cache", credentials: "same-origin" })
        .then((r) => (r.redirected ? fetch(pedido) : r))
        .catch(() => fetch(pedido))
        .catch(() => caches.match(RAIZ + "index.html", { ignoreVary: true })),
    );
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
