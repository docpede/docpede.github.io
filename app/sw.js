// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "1adf44f890f1";
const ARQUIVOS = ["assets/AreaDaEquipe-CXMapQBP.js","assets/Avatar-DXnO49Li.js","assets/Baloes-CFQz8NQe.js","assets/BioDoMedico-B0Bb8B9n.js","assets/BlocoConferir-BdeFte-H.js","assets/CaixaDePresente-CNl7tXs7.js","assets/Campo-XQNuKslF.js","assets/CampoRemedio-Cckbu26U.js","assets/CartaoDeAvisos-DfK9TFuU.js","assets/Contador-Bg9Wa2_u.js","assets/Etapas-H9G6ZTjo.js","assets/FaixaDaSemana-DLU8wVXL.js","assets/FichaDoPedido-CmPBB_sl.js","assets/Folha-BVDG5rsB.js","assets/FormularioDaAnamnese-DXQg0Yt5.js","assets/InicioDoConsultorio-9BD2zzXZ.js","assets/Interruptor-BR0P7LKZ.js","assets/MolduraComFoto-D6uGTT6v.js","assets/MolduraPainel-CDRzy2Hk.js","assets/PaginaAcompanhamento-C2Q7kAmg.js","assets/PaginaAcompanhar-CdYI00p9.js","assets/PaginaAgenda-CLtJl4D3.js","assets/PaginaAmostra-B3EYX4i-.js","assets/PaginaAnamnese-rkMNB9Lb.js","assets/PaginaAnamneseGeral-D0SZRZK_.js","assets/PaginaBio-Cf7Nwhtq.js","assets/PaginaCadastro-iogCvlil.js","assets/PaginaConfiguracoes-Bjrx4j-2.js","assets/PaginaConvite-B3qhr4I9.js","assets/PaginaCriarConta-B2EqcbTW.js","assets/PaginaDoMemed-BPRKniG5.js","assets/PaginaDocpede-Bd60dUL-.js","assets/PaginaEntrar-DV9q5d4r.js","assets/PaginaEquipe-CfW43LVb.js","assets/PaginaEsqueciSenha-D9EbN8mq.js","assets/PaginaExcluirConta-BAg_dT0-.js","assets/PaginaHoje-pPc0KGvu.js","assets/PaginaImprimirFicha-CbdrLjex.js","assets/PaginaInicio-D9OXk54i.js","assets/PaginaInstalar-VDE98h-5.js","assets/PaginaMarca-CoARcSGl.js","assets/PaginaMeuCadastro-DLCPOGx2.js","assets/PaginaMeusPedidos-jglJr55G.js","assets/PaginaModeloAnamnese-BuELClFe.js","assets/PaginaNovaEvolucao-p4SmOhHx.js","assets/PaginaNovaSenha-ComQJb-6.js","assets/PaginaNovoPedido-Bjgp70V9.js","assets/PaginaPaciente-Ba7ebPwQ.js","assets/PaginaPacientes-C5imhvqB.js","assets/PaginaPedido-NKhgKvxW.js","assets/PaginaPlano-BqUU2wGd.js","assets/PaginaPrimeiroAcesso-CXCT3nwZ.js","assets/PaginaQuadro-CZbTYEDH.js","assets/PaginaRecebimentos-BO05GFI9.js","assets/PaginaRespostas-B1ggGoxL.js","assets/Pix-Ckm-BytN.js","assets/PrecoDoRemedio-CvxwGQ0Z.js","assets/Recorte-DGfGyUG9.js","assets/Renovacoes-BUYsbMoG.js","assets/SeletorDeArquivos-D1sy2bFt.js","assets/SeletorDeTema-DynRx1fG.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DhePn3ZC.js","assets/arrow-right-Bl3ofVlI.js","assets/arrow-up-CdbCXZop.js","assets/badge-check-CCWczUU5.js","assets/bell-ring-C8dp7xIR.js","assets/busca-_DvDhvtr.js","assets/cadeado-DIna79Sk.js","assets/calendar-check-2-Buqovy8g.js","assets/calendar-days-CCWODz44.js","assets/calendar-plus-Oh2QY0p-.js","assets/calendar-sync-CsBvgR-7.js","assets/check-B1UnI9Ux.js","assets/chevron-down-BIBw1BEr.js","assets/chevron-right-ihp5AGa5.js","assets/clipboard-list-BYiwzZxt.js","assets/clock-DRAbxKfW.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BYYuBo8r.js","assets/consultorio-DryPLSCP.js","assets/copy-CeiJaEhD.js","assets/credit-card-BKptAw7j.js","assets/cupom-CKUAUf-_.js","assets/dados-BH5cEao6.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DDaHxHU2.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/datas-CdvJpPfV.js","assets/datas-DG_PvKHU.js","assets/doSite-DKfT3MWG.js","assets/download-DwlFWp_x.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BPl-AJCC.js","assets/erros-BbF-xp0Y.js","assets/external-link-BgVTFBnj.js","assets/faceId-BTf14qM6.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-ByEYUW4A.js","assets/flask-conical-B8ZOq8b5.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CPO_nk4a.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BAM7c-yf.js","assets/index-CfEc_ZlK.css","assets/index-CwWiO5eu.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DdO4MmSv.js","assets/linkDoPaciente-BTryCQfW.js","assets/lock-keyhole-DXSX7Teg.js","assets/mail-KxWxTRf5.js","assets/map-pin-Dg_UCizO.js","assets/message-circle-C7WVSLHw.js","assets/minus-wdqH-Fnx.js","assets/modulo-Di-IqgUu.js","assets/origem-CCMYHOYg.js","assets/pecas-By1wXHrO.js","assets/pen-line-DjMqp35r.js","assets/perguntas-Bic1ukDq.js","assets/phone-T8IDxJl5.js","assets/pill-CC5WXmnp.js","assets/planos-mfBR-RoT.js","assets/play-CAY4UWO8.js","assets/plus-pswLHaU8.js","assets/precos-DasnqQ4p.js","assets/rascunho-BiVUWG2g.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-88pZBXg4.js","assets/saude-BagenA2I.js","assets/search-Cd1iYr3I.js","assets/search-x-cI5N9MA0.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CcfQw1p8.js","assets/servidor-_relGFOl.js","assets/sessao-CbQDPJ6n.js","assets/share-2-ED996pnv.js","assets/share-BiGLO8Zv.js","assets/shield-check-DDiTOIb9.js","assets/situacao-Duh8mrzp.js","assets/src-D16iHsPi.js","assets/ticket-percent-KGYqdYiE.js","assets/tipos-BjnhuzXN.js","assets/transicao-4HOrYh_x.js","assets/trash-WdwDbKZO.js","assets/ufs-CNOcWzD_.js","assets/user-plus-CEfCbn-1.js","assets/user-round-DWxNkE5F.js","assets/users-round-DJfFPdXc.js","assets/wallet-NSIu7321.js","assets/x-BBRRNder.js"];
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
