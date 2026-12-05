// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "235c711785cf";
const ARQUIVOS = ["assets/AreaDaEquipe-D-JCmHFr.js","assets/Campo-Cq5lHVfd.js","assets/CampoRemedio-DEUpiL5f.js","assets/Codigo-Dx4QSk6y.js","assets/Contador-BcQS1bbv.js","assets/Etapas-qfFVgpFS.js","assets/FichaDoPedido-Dqi4Gb9p.js","assets/Folha-C0PexIqb.js","assets/FormularioDaAnamnese-SkScImPP.js","assets/InicioDoConsultorio-Ci3xX0dn.js","assets/Interruptor-DL_Mh97Y.js","assets/LinhaDeImagem-FINjvH4P.js","assets/MolduraComFoto-Brvy80jh.js","assets/MolduraPainel-0WJAOZWa.js","assets/PaginaAcompanhar-B8zr6kOP.js","assets/PaginaAmostra-B73cHV96.js","assets/PaginaAnamnese-CNziqg-i.js","assets/PaginaAnamneseGeral-CHgFPgP9.js","assets/PaginaConfiguracoes-Cs0UMkXU.js","assets/PaginaConvite-3JHT4_EI.js","assets/PaginaCriarConta-BWYjcf-m.js","assets/PaginaEntrar-CbCgqOp6.js","assets/PaginaEquipe-Uej6kqMH.js","assets/PaginaEsqueciSenha-DCR5A3rg.js","assets/PaginaExcluirConta-BahMdWwA.js","assets/PaginaHoje-6d0ft1HF.js","assets/PaginaImprimirFicha-CuPDt5vz.js","assets/PaginaInicio-CKTcoIur.js","assets/PaginaInstalar-rgJvhNAM.js","assets/PaginaMarca-DUgw_zzK.js","assets/PaginaMeuCadastro-BhOLbEVx.js","assets/PaginaMeusPedidos-avm636vm.js","assets/PaginaModeloAnamnese-VrtXXw08.js","assets/PaginaNovaSenha-CEQc9j7W.js","assets/PaginaNovoPedido-DG3hbAVW.js","assets/PaginaPaciente-Cv-ue-0w.js","assets/PaginaPacientes-CEhEO60j.js","assets/PaginaPedido-r5uJEopq.js","assets/PaginaPrimeiroAcesso-CJOHTOWo.js","assets/PaginaQuadro-DQN7YqJE.js","assets/PaginaRespostas-BZEP-j7a.js","assets/SeletorDeArquivos-JV1R31D0.js","assets/SeletorDeTema-CwJQR6bh.js","assets/arrow-left-DdLJRBsW.js","assets/arrow-right-BsO73Ido.js","assets/bell-ring-BQQM7-VF.js","assets/cadeado-BmYy6ScW.js","assets/check-CmNX0R__.js","assets/chevron-down-BxyKHDVY.js","assets/chevron-right-SmNpxXxq.js","assets/clipboard-list-B1Ipkdwp.js","assets/consultorio-CEYuWmMa.js","assets/consultorio-CintW_FL.js","assets/copy-eC_c0Jk2.js","assets/dados-Bsdby22-.js","assets/dados-DmtbJAAc.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/download-B1Q44RwH.js","assets/entrarCom-Dep2hvGe.js","assets/erros-CDhn4sB2.js","assets/faceId-BEXjhpOg.js","assets/ficha-BHzFjUFW.js","assets/file-text-DAireBWP.js","assets/flask-conical-ChsHbL9N.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-TeRtDnc1.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-XNHWcwaH.js","assets/index-BX4tGDGg.js","assets/index-DXdLj8uc.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Cabh8sxE.js","assets/message-circle-Dto2cNLD.js","assets/modulo-DKzPbbft.js","assets/pecas-I6KuuX2l.js","assets/pen-line-CPO6JcOF.js","assets/perguntas-BvukxdVv.js","assets/phone-BXm__mXx.js","assets/pill-_aOQMGj7.js","assets/plus-y0pjuyRX.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-Cz6MbAJj.js","assets/saude-BUXWoODT.js","assets/search-X0XOTQEj.js","assets/search-x-CTM3cAiF.js","assets/servidor-D4hONNIY.js","assets/sessao-CSqP4tSQ.js","assets/share-2-fwTNSutz.js","assets/share-B1jNMikt.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-CnE2JuUG.js","assets/trash-DzWxjQuj.js","assets/ufs-CNOcWzD_.js","assets/user-round-DC4j9X8m.js","assets/users-round-fNejkf1H.js","assets/x-BeMFlo7r.js"];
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
