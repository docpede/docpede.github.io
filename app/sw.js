// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "8cd6d1e53d30";
const ARQUIVOS = ["assets/AreaDaEquipe-DmmYEGfa.js","assets/BioDoMedico-DQqv3oLb.js","assets/BlocoConferir-BUloNUth.js","assets/Campo-Dy25zNHM.js","assets/CampoRemedio-DNhvVUXM.js","assets/CartaoDeAvisos-ytgN8awL.js","assets/Contador-DGCDKS2y.js","assets/Etapas-DgaNK7zp.js","assets/FaixaDaSemana-CQ9g65pA.js","assets/FichaDoPedido-BiCq67cp.js","assets/Folha-ChySkfgO.js","assets/FormularioDaAnamnese-lQxRvoDg.js","assets/InicioDoConsultorio-BI3UA75W.js","assets/Interruptor-CeT2aHGh.js","assets/LinhaDeImagem-C2JK-ZkH.js","assets/MolduraComFoto-OO8DFq_W.js","assets/MolduraPainel-BsNzpSTW.js","assets/PaginaAcompanhar-BUFkX1ml.js","assets/PaginaAgenda-DFUFUqK2.js","assets/PaginaAmostra-Lz7S8p_r.js","assets/PaginaAnamnese-CYTbCw9B.js","assets/PaginaAnamneseGeral-wqKq8S6L.js","assets/PaginaBio-Bob1iTgY.js","assets/PaginaCadastro-ZGbj11Yi.js","assets/PaginaConfiguracoes-CGJGr9bb.js","assets/PaginaConvite-CiyF7AYt.js","assets/PaginaCriarConta-up3_fzb3.js","assets/PaginaEntrar-IH7z7m2O.js","assets/PaginaEquipe-z9LVqqUI.js","assets/PaginaEsqueciSenha-C-s0Fofc.js","assets/PaginaExcluirConta-BYz5oUqZ.js","assets/PaginaHoje-BWRIX73j.js","assets/PaginaImprimirFicha-CCiht0R7.js","assets/PaginaInicio-BIe0HWMc.js","assets/PaginaInstalar-CUpTwwAa.js","assets/PaginaMarca-BC1LfLFb.js","assets/PaginaMeuCadastro-BZrbUjDZ.js","assets/PaginaMeusPedidos-C95ur-CK.js","assets/PaginaModeloAnamnese-dZaKpGD0.js","assets/PaginaNovaSenha-wWMjyeHV.js","assets/PaginaNovoPedido-Dva5Ap3J.js","assets/PaginaPaciente-rShjPWP7.js","assets/PaginaPacientes-DYOFmp-k.js","assets/PaginaPedido-BmGyLuGU.js","assets/PaginaPlano-DQn8-3sG.js","assets/PaginaPrimeiroAcesso-nAObhrjE.js","assets/PaginaQuadro-BjPEBu96.js","assets/PaginaRespostas-CMZFZSHL.js","assets/SeletorDeArquivos-jjLCTL24.js","assets/SeletorDeTema-B0BswxMK.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-C4AdtgaN.js","assets/arrow-right-NMjlxmb_.js","assets/arrow-up-BJiDTR8N.js","assets/bell-ring-D6WMjMgr.js","assets/cadeado-B2z_6wQk.js","assets/calendar-days-Czy809oL.js","assets/check-BuOjhNxU.js","assets/chevron-down-D9uuEuad.js","assets/chevron-right-Bb0XFkD8.js","assets/clipboard-list-Dc57VTUn.js","assets/clock-DKHSBSYn.js","assets/consultas-C6hAR___.js","assets/consultorio-D-ekI9AE.js","assets/consultorio-Dzvic6ZP.js","assets/copy-jjh3rH7U.js","assets/credit-card-B8wTAScJ.js","assets/dados-B1CrPv_6.js","assets/dados-BJHSE7iG.js","assets/dados-b6iZvOW9.js","assets/datas-DG_PvKHU.js","assets/download-Fe4CHFow.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BL_PwXWa.js","assets/erros-BfOk7KqI.js","assets/external-link-D97zezp8.js","assets/faceId-Dw-hPQbv.js","assets/ficha-CWx4Zw5Y.js","assets/file-text-BJaMnfFi.js","assets/flask-conical-BzISn6sk.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CXWflnON.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DGm9trNZ.js","assets/inbox-ecPMpY1N.js","assets/index-BRKVCFwf.js","assets/index-DxOcwR5R.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DHcuJDP2.js","assets/linkDoPaciente-pRQPcYWK.js","assets/lock-keyhole-Df8uCDkY.js","assets/message-circle-CkRgwfsk.js","assets/minus-Cry25l1P.js","assets/modulo-Czbd8WTH.js","assets/pecas-BP-Mn17x.js","assets/pen-line-DZr7H9W5.js","assets/perguntas-Bic1ukDq.js","assets/phone-C6RBS7_O.js","assets/pill-CDlNUuYg.js","assets/plus-CbMM9oeh.js","assets/regras-BbW2PqHD.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-CQENraYm.js","assets/saude-Drkfk1iS.js","assets/search-tqXn5wrW.js","assets/search-x-jNV8bFEp.js","assets/servidor-CEKFRf99.js","assets/servidor-CXTs26-u.js","assets/sessao-DoyHwxXs.js","assets/share-2-Cp_Iad1X.js","assets/share-Cz5yxo_4.js","assets/shield-check-D6tBqeJn.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-CBUSi2nU.js","assets/trash-BNl24LKV.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DTjMjVRm.js","assets/user-round-DgjjyxWq.js","assets/users-round-Dp5OCYz_.js","assets/x-D_rkS4wg.js"];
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
