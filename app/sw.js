// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "928cc6cf143b";
const ARQUIVOS = ["assets/AreaDaEquipe-DoTsMGHv.js","assets/Avatar-CM3u5aJn.js","assets/Baloes-D7g8sdt8.js","assets/BioDoMedico-DCyOGGRN.js","assets/BlocoConferir-DkRXRkU5.js","assets/Campo-C1cY9qoC.js","assets/CampoRemedio-Bmy6FwJk.js","assets/CartaoDeAvisos-DjuYLnol.js","assets/Contador-BERjHt9f.js","assets/Etapas-0NEeSZjf.js","assets/FaixaDaSemana-BARJdlUq.js","assets/FichaDoPedido-DLd9Mk4V.js","assets/Folha-CaD89sCF.js","assets/FormularioDaAnamnese-DD2NmiPc.js","assets/InicioDoConsultorio-B_IcCFEt.js","assets/Interruptor-CGYoVUOC.js","assets/MolduraComFoto-G9O12FKw.js","assets/MolduraPainel-C4kXWKBJ.js","assets/PaginaAcompanhar-C8ZWhakI.js","assets/PaginaAgenda-6Q5PTn9a.js","assets/PaginaAmostra-CS-vXX4g.js","assets/PaginaAnamnese-BXfe6Yva.js","assets/PaginaAnamneseGeral-3uAw8V1M.js","assets/PaginaBio-CzUBm_tF.js","assets/PaginaCadastro-VbZYoEjX.js","assets/PaginaConfiguracoes-DoiPHVQo.js","assets/PaginaConvite-BgXO-AKW.js","assets/PaginaCriarConta-BNQfGvjG.js","assets/PaginaDoMemed-CWC7PFKN.js","assets/PaginaDocpede-Bxhjc_TV.js","assets/PaginaEntrar-BrA-ZTa3.js","assets/PaginaEquipe-DZJO77e4.js","assets/PaginaEsqueciSenha-X7SQHEUD.js","assets/PaginaExcluirConta-BJdOn0SC.js","assets/PaginaHoje-C-v-CEg7.js","assets/PaginaImprimirFicha-DclewwxL.js","assets/PaginaInicio-BCZBVCj2.js","assets/PaginaInstalar-DJfSCFQp.js","assets/PaginaMarca-CzZ1swLt.js","assets/PaginaMeuCadastro-TPQ64B4m.js","assets/PaginaMeusPedidos-B4PtGZ9Q.js","assets/PaginaModeloAnamnese-D6w18BcA.js","assets/PaginaNovaEvolucao-C0b2KG9X.js","assets/PaginaNovaSenha-DMMwx3C0.js","assets/PaginaNovoPedido-HP0q24Be.js","assets/PaginaPaciente-CR8xbsNx.js","assets/PaginaPacientes-Cj1Qywq8.js","assets/PaginaPedido-Cee5D2Zg.js","assets/PaginaPlano-CTdJb-bC.js","assets/PaginaPrimeiroAcesso-B3LkMbPk.js","assets/PaginaQuadro-ClALFmob.js","assets/PaginaRecebimentos-WjPBVWsF.js","assets/PaginaRespostas-7_SRCJXO.js","assets/Pix-BQrvjRtL.js","assets/PrecoDoRemedio-_XI5Oyxg.js","assets/Recorte-7Ikw2rMA.js","assets/Renovacoes-K27p-XhC.js","assets/SeletorDeArquivos-C4o1rnUl.js","assets/SeletorDeTema-B6VMQoUP.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-BtoUY8TB.js","assets/arrow-right-D_Fu_V_G.js","assets/arrow-up-CRjw9b2e.js","assets/badge-check-talBDhGx.js","assets/bell-ring-ZAUlQJ2Y.js","assets/busca-gMKhR6ar.js","assets/cadeado-d4pia4VL.js","assets/calendar-days-tQIAYWuJ.js","assets/calendar-plus-DvGh0vGu.js","assets/check-Bb0r9Pvw.js","assets/chevron-down-SDORTbdq.js","assets/chevron-right-DBOM45tv.js","assets/clipboard-list-By4AH1pk.js","assets/clock-IM8u_WX8.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Bkis5uyk.js","assets/consultorio-mwK5CSsO.js","assets/copy-fXgJ5MWB.js","assets/credit-card-Ckdys3_p.js","assets/cupom-BaXBoKok.js","assets/dados-CG--62OB.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D70lehZ9.js","assets/download-BAfTbHeu.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-MNjAm-hP.js","assets/erros-BbF-xp0Y.js","assets/external-link-mXs9TPrE.js","assets/faceId-mTBJa1AH.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-njhxJddf.js","assets/file-text-DFEslT0j.js","assets/flask-conical-9En-mOA7.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BrKGrZm9.js","assets/imagem-Cw0ri5E6.js","assets/inbox-D5eAFJSI.js","assets/index-B7qBx3ep.js","assets/index-DQbpBtV4.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dl4AY_J1.js","assets/linkDoPaciente-C-iNz-Nj.js","assets/lock-keyhole-eZwICGlV.js","assets/mail-D3A-IyFD.js","assets/map-pin-D1Qbq1ii.js","assets/message-circle-gHuiW2ZM.js","assets/minus-BdK7hoMH.js","assets/modulo-bA85fMcO.js","assets/origem-Ch4Xlv9z.js","assets/pecas-DCYrRZ9F.js","assets/pen-line-BP2MvFiH.js","assets/perguntas-Bic1ukDq.js","assets/phone-CPMMTUhR.js","assets/pill-Af3s4SCT.js","assets/planos-Ci2bNVZU.js","assets/play-hl80zz2G.js","assets/plus-BUhOMumn.js","assets/precos-DasnqQ4p.js","assets/rascunho-CLuA1Ztr.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-DJQqrCf1.js","assets/saude-BJ5sHXNq.js","assets/search-DLGnDIaD.js","assets/search-x-CrQ2WuTU.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CUCsKiir.js","assets/servidor-DMSd_ORw.js","assets/sessao-CcPC5ULG.js","assets/share-2-B2g8MIv2.js","assets/share-CqcG5cs7.js","assets/shield-check-cUVcz6nM.js","assets/situacao-Duh8mrzp.js","assets/src-D6tP96YG.js","assets/ticket-percent-BR6vJbVn.js","assets/tipos-BjnhuzXN.js","assets/transicao-chNIMMuv.js","assets/trash-Bz4eprp5.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DeaRXtUI.js","assets/user-round-B7JfBaPl.js","assets/users-round-DfocyqIR.js","assets/x-BwQ1iXDP.js"];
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
