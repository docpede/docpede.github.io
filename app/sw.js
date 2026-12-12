// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "44af5af695fa";
const ARQUIVOS = ["assets/AreaDaEquipe-BHVYV1Xb.js","assets/Avatar-UZ_fNFTz.js","assets/Baloes-DZtsFK3k.js","assets/BioDoMedico-kDRrkkBD.js","assets/BlocoConferir-DbWaxAwR.js","assets/CaixaDePresente-DCQzT0Yh.js","assets/Campo-BOpR-UJO.js","assets/CampoRemedio-BdMwvJYn.js","assets/CartaoDeAvisos-D_nLIqG6.js","assets/Contador-BlUJ7cJO.js","assets/Etapas-DTYhCWjr.js","assets/FaixaDaSemana-BJ2lCnP-.js","assets/FichaDoPedido-7uQMA9Cz.js","assets/Folha-DvDof-FW.js","assets/FormularioDaAnamnese-BewPiAPI.js","assets/InicioDoConsultorio-DelUrmTH.js","assets/Interruptor-rMojH_Qy.js","assets/MolduraComFoto-B9X4-mYB.js","assets/MolduraPainel-Dm-M792r.js","assets/PaginaAcompanhamento-me7eyl_s.js","assets/PaginaAcompanhar-BDaopIVb.js","assets/PaginaAgenda-D2SGi2fa.js","assets/PaginaAmostra-C4nYpG3K.js","assets/PaginaAnamnese-hOAOZydM.js","assets/PaginaAnamneseGeral-CSf8qg6F.js","assets/PaginaBio-L1V-uNLf.js","assets/PaginaCadastro-BsEh4J89.js","assets/PaginaConfiguracoes-DZG5B5b2.js","assets/PaginaConvite-Dv4T5NjP.js","assets/PaginaCriarConta-BEkyUw9J.js","assets/PaginaDoMemed-BJUY16l8.js","assets/PaginaDocpede-CAIACnLc.js","assets/PaginaEntrar-56Aj0k_9.js","assets/PaginaEquipe-CG2y61YO.js","assets/PaginaEsqueciSenha-DRI0-9-M.js","assets/PaginaExcluirConta-G97yohfx.js","assets/PaginaHoje-BspvqMtA.js","assets/PaginaImprimirFicha-96X6WGRl.js","assets/PaginaInicio-BV3tGcdC.js","assets/PaginaInstalar-C8AmTw_n.js","assets/PaginaMarca-D02BYHoT.js","assets/PaginaMeuCadastro-CDIFPU3L.js","assets/PaginaMeusPedidos-DJBSw-R3.js","assets/PaginaModeloAnamnese-BLgizwMi.js","assets/PaginaNatal-B5F1Prq2.js","assets/PaginaNovaEvolucao-BylWdqUb.js","assets/PaginaNovaSenha-D7OE6Seo.js","assets/PaginaNovoPedido-DOp4hPSx.js","assets/PaginaPaciente-Cxwhjf4f.js","assets/PaginaPacientes-ClhhRSOT.js","assets/PaginaPedido-vwDxEIbx.js","assets/PaginaPlano-DDpyFEKT.js","assets/PaginaPrimeiroAcesso-DGlm1mxu.js","assets/PaginaQuadro-Bvo-47rw.js","assets/PaginaRecebimentos-Dy-B_7bm.js","assets/PaginaRespostas-BgAts-2u.js","assets/Pix-B4aNLEgI.js","assets/PrecoDoRemedio-CxPHmxus.js","assets/Recorte-4R9d8WtV.js","assets/Renovacoes-C5ChKbyl.js","assets/SeletorDeArquivos-BDR1MxGJ.js","assets/SeletorDeTema-DgSn9_KM.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-COeSM83B.js","assets/arrow-right-CFHpP_AH.js","assets/arrow-up-Jp5NWj9e.js","assets/badge-check-BiE7qMAd.js","assets/bell-ring-BpXu7B5W.js","assets/busca-zN-vKKH0.js","assets/cadeado-CJRQzMkt.js","assets/calendar-check-2-DzOUfvmQ.js","assets/calendar-days-CmiP_Nzm.js","assets/calendar-plus-BMBsBTDo.js","assets/calendar-sync-B0wmxDZu.js","assets/check-xYrZUH0r.js","assets/chevron-down-Ao40GMNC.js","assets/chevron-right-x5abnQIL.js","assets/clipboard-list-BBeunX0n.js","assets/clock-BKJFM5UM.js","assets/consultas-D3MdAQJp.js","assets/consultorio-9fedusKl.js","assets/consultorio-BExTD7h6.js","assets/copy-D97kgXRU.js","assets/credit-card-CcaW48gA.js","assets/cupom-CKUAUf-_.js","assets/dados-BGpCgL8l.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-D_rB1oD2.js","assets/datas-Cn6aF_NZ.js","assets/datas-DG_PvKHU.js","assets/doSite-DKfT3MWG.js","assets/download-Bta_jJQH.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DHdBOWUT.js","assets/erros-BbF-xp0Y.js","assets/external-link-c_Vhidiw.js","assets/faceId-DEYj2W0t.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-DhF7pLNP.js","assets/flask-conical-D-6BlLON.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BuZ-pIAu.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BKxk608j.js","assets/index-AMD4gdbh.css","assets/index-CBkv0GPT.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dx2TMbtF.js","assets/linkDoPaciente-Vj9LSI5L.js","assets/lock-keyhole-BC39e1n7.js","assets/mail-BfHfs370.js","assets/map-pin-BNkaPZjf.js","assets/message-circle-CLuqh_Zc.js","assets/minus-DH-nmOi6.js","assets/modulo-BptW3qDj.js","assets/origem-CCMYHOYg.js","assets/pecas-RpgY0-mi.js","assets/pen-line-DvxXFaqO.js","assets/perguntas-Bic1ukDq.js","assets/phone-BUCipYWX.js","assets/pill-CUvPhaMp.js","assets/planos-mfBR-RoT.js","assets/play-2pCS7jlP.js","assets/plus-DkcVNL5P.js","assets/precos-DasnqQ4p.js","assets/presente-U95pSSUX.js","assets/rascunho-D3fwMau-.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CBFPkB_d.js","assets/saude-BagenA2I.js","assets/search-ButrOjJz.js","assets/search-x-DMMqbZCt.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BytjrlTO.js","assets/servidor-RlePkSH1.js","assets/sessao-B8WF3c0n.js","assets/share-2-Dl6qpCzM.js","assets/share-BJLi78KA.js","assets/shield-check-Yumt6L6e.js","assets/situacao-Duh8mrzp.js","assets/src-DtPpe1_T.js","assets/ticket-percent-C95zSvUL.js","assets/tipos-BjnhuzXN.js","assets/transicao-B2wEstcv.js","assets/trash-DeYV3l5K.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DgWYlId1.js","assets/user-round-C8FCBapQ.js","assets/users-round-DWZUqsvm.js","assets/wallet-Df_0cQ1E.js","assets/x-0ziF2SOs.js"];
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
