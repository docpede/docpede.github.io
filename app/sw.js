// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e550136ab3e9";
const ARQUIVOS = ["assets/AreaDaEquipe-DCAo77Aa.js","assets/Campo-CCTsKD9z.js","assets/CampoRemedio-D0IiwL7Y.js","assets/Codigo-CDh0juN1.js","assets/Contador-CaCJkmzT.js","assets/Etapas-C4yHbsoD.js","assets/FichaDoPedido-CPHX7wXc.js","assets/Folha-D712DeGZ.js","assets/FormularioDaAnamnese-Bi1aoz0b.js","assets/InicioDoConsultorio-CmY1unwQ.js","assets/Interruptor-D-cdoG1G.js","assets/LinhaDeImagem-D0SchEt_.js","assets/MolduraComFoto-DswdHu66.js","assets/MolduraPainel-DxyHKjfT.js","assets/PaginaAcompanhar-BnVM5LIC.js","assets/PaginaAmostra-BgsLaa1Q.js","assets/PaginaAnamnese-Bw9ovUpm.js","assets/PaginaAnamneseGeral-C7Iz2zlF.js","assets/PaginaConfiguracoes-xMd2MLfE.js","assets/PaginaConvite-FC8lqxLR.js","assets/PaginaCriarConta-BB1BD1v8.js","assets/PaginaEntrar-XzBK0VR2.js","assets/PaginaEquipe-B8EwJpFp.js","assets/PaginaEsqueciSenha-RKuxjHfc.js","assets/PaginaExcluirConta-C3hAlo5V.js","assets/PaginaHoje-q-W3Ihng.js","assets/PaginaImprimirFicha-ovgMnols.js","assets/PaginaInicio-CXJ1Evb5.js","assets/PaginaInstalar-gId8QuGp.js","assets/PaginaMarca-Dc-Hjttn.js","assets/PaginaMeuCadastro-BuB3V-6T.js","assets/PaginaMeusPedidos-J6jI1EHy.js","assets/PaginaModeloAnamnese-Ch3Yf0Xn.js","assets/PaginaNovaSenha-BUJ6mnm0.js","assets/PaginaNovoPedido-B_KLHtpB.js","assets/PaginaPaciente-oDW6V_ZN.js","assets/PaginaPacientes-C6ZJCHgC.js","assets/PaginaPedido-CSSC1FJs.js","assets/PaginaPrimeiroAcesso-Clqd_wgI.js","assets/PaginaQuadro-Ch6wKhtv.js","assets/PaginaRespostas-D1aM6SO5.js","assets/SeletorDeArquivos-BDPBuJmZ.js","assets/SeletorDeTema-Cjw4i4V5.js","assets/arrow-left-DS6jwp0D.js","assets/arrow-right-CQzFE_as.js","assets/bell-ring-COArDVFl.js","assets/check-DoT3fMhH.js","assets/chevron-down-Bv8RXq3o.js","assets/chevron-right-ty04_p3a.js","assets/clipboard-list-B0ll3huE.js","assets/consultorio-BVNASwME.js","assets/consultorio-C21urEly.js","assets/copy-CYEZSGqL.js","assets/dados-Bsdby22-.js","assets/dados-Dc6siEZQ.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/destino-CBqyoru_.js","assets/download-DFPYGny9.js","assets/entrarCom-D5YseTHg.js","assets/erros-CDhn4sB2.js","assets/faceId-Dyn4sy1x.js","assets/ficha-BHzFjUFW.js","assets/file-text-k4FqQgSe.js","assets/flask-conical-BaFivajK.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-yNhg5Rs1.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-DVCJplFf.js","assets/index-CmqJE9A-.js","assets/index-DjeI10Zs.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Cb7d2rVv.js","assets/message-circle-Bz7G5N4O.js","assets/modulo-BViOh_WH.js","assets/pecas-CmDC3muJ.js","assets/pen-line-D3Yd2S4T.js","assets/perguntas-BvukxdVv.js","assets/phone-BpqbP8il.js","assets/pill-BQ7k8dso.js","assets/plus-B0Owa24D.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-Cvi3C-bY.js","assets/saude-BUXWoODT.js","assets/search-DNKPetCD.js","assets/search-x-BiKkEhGy.js","assets/servidor-D4hONNIY.js","assets/sessao-DJbAsZ50.js","assets/share-2-Do-_iiXm.js","assets/share-BmqmS1ui.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BgzIHGgr.js","assets/trash-jgonz-ZP.js","assets/ufs-CNOcWzD_.js","assets/user-round-BvD7C082.js","assets/users-round-Gx3COkJs.js","assets/x-iyhXHiZZ.js"];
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
