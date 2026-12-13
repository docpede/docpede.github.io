// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "036e2e4deced";
const ARQUIVOS = ["assets/AreaDaEquipe-BFcJbM7L.js","assets/Avatar-CNwmZmP4.js","assets/Baloes-DojTyrVI.js","assets/BioDoMedico-Y6kZE2gV.js","assets/BlocoConferir-BA6iNfae.js","assets/CaixaDePresente-CFhIYpni.js","assets/Campo-B8hJ2J6U.js","assets/CampoRemedio-B2HDT29H.js","assets/CartaoDeAvisos-QXSGif2c.js","assets/Contador-C_2W3Zkb.js","assets/Etapas-DIRiZK-I.js","assets/FaixaDaSemana-CacwLxGe.js","assets/FichaDoPedido-Dqpbt9oH.js","assets/Folha-DXYGBEL1.js","assets/FormularioDaAnamnese-TWdOpkNh.js","assets/InicioDoConsultorio-DB001CTv.js","assets/Interruptor-C41rQ1jn.js","assets/IrParaOPainel-CQ_2ujAg.js","assets/MolduraComFoto-BnRf6tmE.js","assets/MolduraPainel-CU34QDgJ.js","assets/PaginaAcompanhamento-DmXdDxVN.js","assets/PaginaAcompanhar-V72TSZeN.js","assets/PaginaAgenda-HpVyMx2Q.js","assets/PaginaAmostra-CuQmfQd_.js","assets/PaginaAnamnese-BxHHOvEF.js","assets/PaginaAnamneseGeral-CRY5nRc4.js","assets/PaginaBio-EGKdPwy-.js","assets/PaginaCadastro-DFy159ez.js","assets/PaginaConfiguracoes-DyW7qMXE.js","assets/PaginaConvite-PwboRZkV.js","assets/PaginaCriarConta-BNyc1_pu.js","assets/PaginaDoMemed-CDRlzBIO.js","assets/PaginaEntrar-Crq7os3l.js","assets/PaginaEquipe-BSl-EPE1.js","assets/PaginaEsqueciSenha-CHGCcDYP.js","assets/PaginaExcluirConta-BpB-QHgF.js","assets/PaginaHoje-g9ugkupR.js","assets/PaginaImprimirFicha-Dg7zGi0R.js","assets/PaginaInicio-Deaqmjyi.js","assets/PaginaInstalar-B0J47mFE.js","assets/PaginaMarca-DFSm2_uS.js","assets/PaginaMeuCadastro-CguQztuN.js","assets/PaginaMeusPedidos-DumpqZC1.js","assets/PaginaModeloAnamnese-ko-yJREh.js","assets/PaginaNatal-Dz87wATA.js","assets/PaginaNovaEvolucao-B-PJRbRo.js","assets/PaginaNovaSenha-CTdqM4sX.js","assets/PaginaNovoPedido-BaSQ0mcA.js","assets/PaginaPaciente-CjELopp9.js","assets/PaginaPacientes-B4mwYsqx.js","assets/PaginaPedido-Dtdqpu-p.js","assets/PaginaPlano-DnO2j52H.js","assets/PaginaPrimeiroAcesso-C_KkGIgw.js","assets/PaginaQuadro-YCdSCEPq.js","assets/PaginaRecebimentos-AMn4l7st.js","assets/PaginaRespostas-ubJPf1ZU.js","assets/Pix-CpoTcBwm.js","assets/PrecoDoRemedio-DH_RbUjU.js","assets/Recorte-Bdk4p5eW.js","assets/Renovacoes-1JNdRPYo.js","assets/SeletorDeArquivos-DrAwzTGe.js","assets/SeletorDeTema-rwtvDbIK.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-CuCCfC93.js","assets/arrow-right-D7sOCXJk.js","assets/arrow-up-1G-3_NA_.js","assets/bell-ring-DUXUD_N0.js","assets/busca-9DLplWPK.js","assets/cadeado-DWhQ0OhZ.js","assets/calendar-check-2-BkzcRRfm.js","assets/calendar-days-B8TnWms7.js","assets/calendar-plus-DtmPbSQk.js","assets/calendar-sync-BNWbMvyM.js","assets/check-CnL2q0oB.js","assets/chevron-down-DiJDERTj.js","assets/chevron-right-ieAcwW2b.js","assets/clipboard-list-BQbYaDvV.js","assets/clock-CQ_I3pxP.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BcFTYcOP.js","assets/consultorio-Dyjs7lmq.js","assets/copy-D9dC8lBQ.js","assets/credit-card-COy8K2fm.js","assets/cupom-Dtd27EEb.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-D7WCsMc4.js","assets/dados-DCpoLQeU.js","assets/dados-gGUmX06y.js","assets/dados-vxOfwT6O.js","assets/datas-DG_PvKHU.js","assets/datas-Dd4Ls6y5.js","assets/doSite-D70lehZ9.js","assets/download-DB55ypHP.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Cp5UoSgK.js","assets/erros-BbF-xp0Y.js","assets/external-link-BiymC2dG.js","assets/faceId-BK83Go7n.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-CsJ7w0WR.js","assets/flask-conical-C5XDFRKe.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-GLi62Dj5.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BmndHyj5.js","assets/index-CWdE9Bsx.css","assets/index-e7iCHf3X.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-C78vyWvq.js","assets/linkDoPaciente-CelAkbb7.js","assets/lock-keyhole-CUVvzyKd.js","assets/map-pin-DB7vDant.js","assets/message-circle-D3-_q-ee.js","assets/minus-B7oxFbEt.js","assets/modulo-HlB-z_-r.js","assets/origem-Cz7CGTqC.js","assets/pecas-BPGEXHiD.js","assets/pen-line-CUxsUpqN.js","assets/perguntas-Bic1ukDq.js","assets/phone-D_VbskM9.js","assets/pill-D6GnTiCm.js","assets/planos-Ci2bNVZU.js","assets/plus-DdEysimb.js","assets/precos-DasnqQ4p.js","assets/presente-DCG0dT7J.js","assets/rascunho-DWAvEiir.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-BR7W8rNJ.js","assets/saude-DtCozBG5.js","assets/search-Bgkki6LX.js","assets/search-x-D6LKZDCb.js","assets/servidor-B3WKJm_M.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-JS5TF7PV.js","assets/sessao-DYsxLMVb.js","assets/share-2-1D7k02_-.js","assets/share-ChGILJXv.js","assets/shield-check-CiGVjEgL.js","assets/situacao-Duh8mrzp.js","assets/src-DvipagKl.js","assets/tipos-BjnhuzXN.js","assets/transicao-DgfQF1kK.js","assets/trash-BlSlWItr.js","assets/ufs-CNOcWzD_.js","assets/user-plus-KTmZU-e8.js","assets/user-round-DoS3P68O.js","assets/users-round-BwZrJ9El.js","assets/wallet-bXlvnAyv.js","assets/x-B0dTDoIF.js"];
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

// ── Avisos no celular (Web Push) ─────────────────────────────────────────────────
// Chegam cifrados do servidor (Edge Function "avisos"); só este aparelho lê. Aparecem também com
// a tela bloqueada e o app fechado. O texto é sempre neutro ("Seu pedido foi atualizado" e o
// protocolo): nunca remédio, documento, especialidade ou médico. Nada do aviso fica guardado.
self.addEventListener("push", (e) => {
  let aviso = {};
  try {
    aviso = e.data ? e.data.json() : {};
  } catch {
    aviso = {};
  }
  const titulo = typeof aviso.titulo === "string" ? aviso.titulo.slice(0, 80) : "Seu pedido foi atualizado";
  const caminho = typeof aviso.caminho === "string" && /^[a-z0-9/_-]*$/i.test(aviso.caminho) ? aviso.caminho : "";
  e.waitUntil(
    self.registration.showNotification(titulo, {
      body: typeof aviso.corpo === "string" ? aviso.corpo.slice(0, 120) : "",
      tag: typeof aviso.tag === "string" ? aviso.tag.slice(0, 80) : undefined,
      renotify: Boolean(aviso.tag),
      icon: RAIZ + "icone-192.png",
      badge: RAIZ + "icone-192.png",
      data: { url: RAIZ + caminho },
    }),
  );
});

// Tocou no aviso: abre a tela do pedido (aproveita o app já aberto, se tiver)
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const destino = new URL((e.notification.data && e.notification.data.url) || RAIZ, self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((janelas) => {
      for (const j of janelas) {
        if (new URL(j.url).pathname.startsWith(RAIZ) && "focus" in j) {
          return j.focus().then((f) => (f && "navigate" in f ? f.navigate(destino) : undefined));
        }
      }
      return self.clients.openWindow(destino);
    }),
  );
});
