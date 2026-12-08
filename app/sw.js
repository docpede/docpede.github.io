// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7a19b68b6185";
const ARQUIVOS = ["assets/AreaDaEquipe-Dax-JnZd.js","assets/Avatar-rAWz1eNo.js","assets/BioDoMedico-CJOtXSf5.js","assets/BlocoConferir-Be3f0ELy.js","assets/Campo-CTEdrfPm.js","assets/CampoRemedio-J8UfJlC_.js","assets/CartaoDeAvisos-DasLrO0g.js","assets/Contador-DltiHxVR.js","assets/Etapas-Dp2yMWve.js","assets/FaixaDaSemana-CE8e-rf0.js","assets/FichaDoPedido-VWaDQadW.js","assets/Folha-Dra5Q3Nv.js","assets/FormularioDaAnamnese-kq0jYOwl.js","assets/InicioDoConsultorio-5MetZ5uh.js","assets/Interruptor-DJ6qgLmy.js","assets/MolduraComFoto-BvpYMeiH.js","assets/MolduraPainel-B-vz6024.js","assets/PaginaAcompanhar-BKckjJMJ.js","assets/PaginaAgenda-2_qeL4cE.js","assets/PaginaAmostra-CdEbVUNC.js","assets/PaginaAnamnese-Bq7y8jI8.js","assets/PaginaAnamneseGeral-voTvoDos.js","assets/PaginaBio-lU1m8Xti.js","assets/PaginaCadastro-CNT3ir5P.js","assets/PaginaConfiguracoes-mg1Kb04i.js","assets/PaginaConvite-Cl4INmdY.js","assets/PaginaCriarConta-CtxZHERE.js","assets/PaginaDoMemed-RRWR5isb.js","assets/PaginaEntrar-BMKyTI7R.js","assets/PaginaEquipe-DDlxP441.js","assets/PaginaEsqueciSenha-CDxBa8BQ.js","assets/PaginaExcluirConta-Cdc2pPdm.js","assets/PaginaHoje-CZpS19Eb.js","assets/PaginaImprimirFicha-JxKg79ce.js","assets/PaginaInicio-DO6dfYp7.js","assets/PaginaInstalar-Da93Qhgy.js","assets/PaginaMarca-CcciJ-t5.js","assets/PaginaMeuCadastro-WkDSuG50.js","assets/PaginaMeusPedidos-FJiAIbrs.js","assets/PaginaModeloAnamnese-DkRfjFZf.js","assets/PaginaNovaEvolucao-DwsE8bWK.js","assets/PaginaNovaSenha-DKcaOphH.js","assets/PaginaNovoPedido-CPDIDQ_9.js","assets/PaginaPaciente-ByF8qhLe.js","assets/PaginaPacientes-Bjpw4yeX.js","assets/PaginaPedido-v6ChrDEE.js","assets/PaginaPlano-0sgf89MI.js","assets/PaginaPrimeiroAcesso-V-1MEoem.js","assets/PaginaQuadro-BF3ax7M6.js","assets/PaginaRecebimentos-BA_1ioBW.js","assets/PaginaRespostas-8mRc1mJt.js","assets/Pix-CPy4Wyae.js","assets/Recorte-CBmI3H2r.js","assets/SeletorDeArquivos-BwSxFJOR.js","assets/SeletorDeTema-IH0AjIaR.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DaL82Tc3.js","assets/arrow-right-BOqelOX-.js","assets/arrow-up-CV9v7s1a.js","assets/bell-ring-CoqQ15Xi.js","assets/busca-B1DuuaRG.js","assets/cadeado-tGGMPQMA.js","assets/calendar-days-DOWokM1A.js","assets/check-Q7V70Mt-.js","assets/chevron-down-B0WODa69.js","assets/chevron-right-CgAqp6oM.js","assets/clipboard-list-BhMGJR99.js","assets/clock-DeaNbqBp.js","assets/consultas-D3MdAQJp.js","assets/consultorio-0tB6S9YG.js","assets/consultorio-B61XLNey.js","assets/copy-Buc4aiGr.js","assets/credit-card-B81W-XUh.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/dados-DMBpNqkO.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-DRNaXPi1.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BgqQUAWv.js","assets/erros-BbF-xp0Y.js","assets/external-link-DMjob1z4.js","assets/faceId-BB-bdoqL.js","assets/ficha-CkwLMyJO.js","assets/file-text-ByZnZf7S.js","assets/flask-conical-Z48UNHur.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Dj75Ej8K.js","assets/imagem-Cw0ri5E6.js","assets/inbox-D49XTpc5.js","assets/index-JVpraRJI.js","assets/index-sUfik3Vu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BadpNlJT.js","assets/linkDoPaciente-BTn40FYM.js","assets/lock-keyhole-B9f6j-XO.js","assets/map-pin-BdLH8NiW.js","assets/message-circle-UhQxCJ1X.js","assets/minus-Up03wT50.js","assets/modulo-BmzUFKsD.js","assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","assets/pecas-DCTVJcRX.js","assets/pen-line-B9eBuM5X.js","assets/perguntas-Bic1ukDq.js","assets/phone-CC57pH8y.js","assets/pill-BjWBOXex.js","assets/planos-DlD7JrO1.js","assets/plus-6-Kl0DP5.js","assets/regras-DfGgYIg6.js","assets/regras-Dtkp0m0S.js","assets/regras-do-pedido-BEsREczf.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-D5VKQpRn.js","assets/saude-eip0VQNf.js","assets/search-Bx8bH7bP.js","assets/search-x-Cg0sMDVT.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-Clq6HD51.js","assets/servidor-DTlb0UZj.js","assets/sessao-BpTOT8LL.js","assets/share-2-CXCOSEHh.js","assets/share-LESSkWWy.js","assets/shield-check-bAx2W9zO.js","assets/situacao-Duh8mrzp.js","assets/src-CFfA8c69.js","assets/tipos-BjnhuzXN.js","assets/transicao-QJeH6kSh.js","assets/trash-BKrunXjK.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BmAyAJtA.js","assets/user-round-BjnKsNSX.js","assets/users-round-C66V2eLl.js","assets/x-BwKZQjaX.js"];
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
