// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "00c071d32ad6";
const ARQUIVOS = ["assets/AreaDaEquipe-DHjRiY64.js","assets/BioDoMedico-BqQGzOqB.js","assets/Campo-D5oj1Npc.js","assets/CampoRemedio-BeD6BV-M.js","assets/CartaoDeAvisos-BgbUu0mY.js","assets/Codigo-DeLVkIkJ.js","assets/Contador-CumF9Kuy.js","assets/Etapas-DsWk5D2m.js","assets/FichaDoPedido-Bo4npW1W.js","assets/Folha-0hfTUzDE.js","assets/FormularioDaAnamnese-DR3W-9Ke.js","assets/InicioDoConsultorio-YLfBAxS2.js","assets/Interruptor-E7xkbqYm.js","assets/LinhaDeImagem-CEbbee1A.js","assets/MolduraComFoto-DDtX4ISx.js","assets/MolduraPainel-B29bN_sR.js","assets/PaginaAcompanhar-CIFfgBen.js","assets/PaginaAmostra-BNXh0XcJ.js","assets/PaginaAnamnese-4quLWaZh.js","assets/PaginaAnamneseGeral-CUMSPLfl.js","assets/PaginaBio-B6FE7QLB.js","assets/PaginaConfiguracoes-BGgxUjZ3.js","assets/PaginaConvite-DT1fZlfv.js","assets/PaginaCriarConta-BBdLsZaT.js","assets/PaginaEntrar-BbZblr9a.js","assets/PaginaEquipe-Dw78pgaR.js","assets/PaginaEsqueciSenha-DqbivtsR.js","assets/PaginaExcluirConta-CLpBgcqo.js","assets/PaginaHoje-Bdswxw8V.js","assets/PaginaImprimirFicha-CcMyrUjD.js","assets/PaginaInicio-DL98xzky.js","assets/PaginaInstalar-hw1ucJBd.js","assets/PaginaMarca-CXpYL-a6.js","assets/PaginaMeuCadastro-BoX01ryL.js","assets/PaginaMeusPedidos-BgUhS2Jx.js","assets/PaginaModeloAnamnese-Wqwzeujy.js","assets/PaginaNovaSenha-B-Qs1y9f.js","assets/PaginaNovoPedido-Dp9fN91V.js","assets/PaginaPaciente-BYG7iIS1.js","assets/PaginaPacientes-CQ8Nvpsl.js","assets/PaginaPedido-Dyqj-FZW.js","assets/PaginaPlano-CF5GEL3K.js","assets/PaginaPrimeiroAcesso-Dt9ApTGW.js","assets/PaginaQuadro-COycG838.js","assets/PaginaRespostas-CaUOI06C.js","assets/SeletorDeArquivos-r94N2ss4.js","assets/SeletorDeTema-DUiZ7qTk.js","assets/arrow-left-BZOhH6PO.js","assets/arrow-right-DMaLZlj6.js","assets/arrow-up-a-s7ZYib.js","assets/bell-ring-C4VRP-Eh.js","assets/cadeado-Bxx-gkQd.js","assets/check-D6k_5MHr.js","assets/chevron-down-UMowwhY6.js","assets/chevron-right-7zx8PGgr.js","assets/clipboard-list-BFibMMlR.js","assets/consultorio-DuGRRlN5.js","assets/consultorio-aYnhd7lw.js","assets/copy-C0yidAIU.js","assets/credit-card-C-Xr9kzn.js","assets/dados-D-2qxas2.js","assets/dados-DIQV891H.js","assets/dados-Diw_Imny.js","assets/datas-DG_PvKHU.js","assets/download-CCbPjY6k.js","assets/entrarCom-C_enxk6h.js","assets/erros-CDhn4sB2.js","assets/external-link-btvG-Xva.js","assets/faceId-DEg_MLWP.js","assets/ficha-CCApTp6h.js","assets/file-text-BbhY0qiQ.js","assets/flask-conical-C71yuP0S.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-B4YbC0IJ.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-zJfqmB6Z.js","assets/index-6VrCg0S1.css","assets/index-BnueuIaG.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-DmRzjXpI.js","assets/lock-keyhole-bkz4nTQZ.js","assets/message-circle-DahcF5Fg.js","assets/minus-BcUhpa-s.js","assets/modulo-CQzJeXkA.js","assets/pecas-BnQ7z1CQ.js","assets/pen-line-23Ema7ma.js","assets/perguntas-BvukxdVv.js","assets/phone-By3H6ZcB.js","assets/pill-D5_re6SY.js","assets/plus-Bnu09AJ2.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-xUqxoF86.js","assets/rotate-ccw-D1VqUvSB.js","assets/saude-C7s51yY7.js","assets/search-CQsjIWb8.js","assets/search-x-D07mNifJ.js","assets/servidor-D4YenPkx.js","assets/servidor-D4hONNIY.js","assets/sessao-CoCeNzbW.js","assets/share-2-C64TqlSr.js","assets/share-DyHgSWLS.js","assets/shield-check-CeynHdIn.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BFEUPXtL.js","assets/trash-Bsb2jJqY.js","assets/ufs-CNOcWzD_.js","assets/user-round-CIYq6ExK.js","assets/users-round-CuVt9wag.js","assets/x-BVqfwlmv.js"];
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
