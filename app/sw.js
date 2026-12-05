// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "baccd0504d71";
const ARQUIVOS = ["assets/AreaDaEquipe-C5wMeG1a.js","assets/Campo-9wXy6qh4.js","assets/CampoRemedio-Cm2kPKMq.js","assets/Codigo-BvTe6DQc.js","assets/Contador-CqD18z3g.js","assets/Etapas-CY0KlY0M.js","assets/FichaDoPedido-CHTKAVJZ.js","assets/Folha-CjZpnJFm.js","assets/FormularioDaAnamnese-CroVZPnE.js","assets/InicioDoConsultorio-D4fljoS-.js","assets/Interruptor-CgOhia9T.js","assets/LinhaDeImagem-b5C09OEH.js","assets/MolduraComFoto-DKXcrPQo.js","assets/MolduraPainel-DRRkkt7n.js","assets/PaginaAcompanhar-DaQQX52M.js","assets/PaginaAmostra-cq1A0H6f.js","assets/PaginaAnamnese-DYmM-Y7G.js","assets/PaginaAnamneseGeral-GiotJYJ5.js","assets/PaginaConfiguracoes-rfUCDlaR.js","assets/PaginaConvite-Dh0ALepJ.js","assets/PaginaCriarConta-CneSww0V.js","assets/PaginaEntrar-BcqDQe5N.js","assets/PaginaEquipe-YPWrf0KX.js","assets/PaginaEsqueciSenha-CoXk837g.js","assets/PaginaExcluirConta-DOUqGMgr.js","assets/PaginaHoje-BOynwtVo.js","assets/PaginaImprimirFicha-BZapnj8q.js","assets/PaginaInicio-BdSiWm6-.js","assets/PaginaInstalar-D_ggaz6K.js","assets/PaginaMarca-0xSuoTSJ.js","assets/PaginaMeuCadastro-MCjweaQr.js","assets/PaginaMeusPedidos-CIChqz9d.js","assets/PaginaModeloAnamnese-BjMubUU8.js","assets/PaginaNovaSenha-BxK5GcHP.js","assets/PaginaNovoPedido-DTHE-1zb.js","assets/PaginaPaciente-COpQZT3_.js","assets/PaginaPacientes-Db3aitar.js","assets/PaginaPedido-DK1D2hlS.js","assets/PaginaPrimeiroAcesso-BgoMhD3A.js","assets/PaginaQuadro-DZjER7vz.js","assets/PaginaRespostas-mCZs-Asy.js","assets/SeletorDeArquivos-xiTGibRm.js","assets/SeletorDeTema-DPUtH8Sv.js","assets/arrow-left-Crwq4Fm3.js","assets/arrow-right-Ccv7l8HP.js","assets/bell-ring-B4FkTc4N.js","assets/check-BMf8wNll.js","assets/chevron-down-ChQ_-Hn6.js","assets/chevron-right-7URipMyR.js","assets/clipboard-list-CwtkkNXx.js","assets/consultorio--6S2Irfg.js","assets/consultorio-DrysXVlB.js","assets/copy-DLdaThLv.js","assets/dados-Bsdby22-.js","assets/dados-DJNoJIZI.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/destino-CBqyoru_.js","assets/download-Dm2pXtVI.js","assets/erros-CDhn4sB2.js","assets/ficha-BHzFjUFW.js","assets/file-text-CyvLgaJu.js","assets/flask-conical-Bnr4vFug.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BN3QpHdQ.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-Dxy9853_.js","assets/index-5J6WiQ-y.js","assets/index-BEo0QvRH.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-CWNOdF-k.js","assets/message-circle-BOxa3Gav.js","assets/modulo-C4r3210n.js","assets/pecas-C6OBNdCe.js","assets/pen-line-D7mTvCNx.js","assets/perguntas-BvukxdVv.js","assets/phone-C08z3wfI.js","assets/pill-CcSc37Qm.js","assets/plus-LH2vjggM.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-BdS-TY5_.js","assets/saude-BUXWoODT.js","assets/search-BVmAPPSH.js","assets/search-x-BLKhsV9y.js","assets/servidor-D4hONNIY.js","assets/sessao-DiuoXCUc.js","assets/share-2-D3D3MxEg.js","assets/share-BcpDl4SS.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BuvSELDF.js","assets/trash-DC73bDek.js","assets/ufs-CNOcWzD_.js","assets/user-round-C2NQs2XR.js","assets/users-round-BvCY6u7j.js","assets/x-DioDCGRl.js"];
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
