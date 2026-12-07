// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "851ee52e9072";
const ARQUIVOS = ["assets/AreaDaEquipe-DfCCjF-G.js","assets/Avatar-DpjlEj_Z.js","assets/BioDoMedico-ok3uT2b3.js","assets/BlocoConferir-BI5wX1vd.js","assets/Campo-BrRGdakk.js","assets/CampoRemedio-DJ-koVgW.js","assets/CartaoDeAvisos-waIkjqA7.js","assets/Contador-DFKNEJge.js","assets/Etapas-ByR-en_5.js","assets/FaixaDaSemana-Ca4sN5LR.js","assets/FichaDoPedido-C-qbOR_z.js","assets/Folha-aFhUZ241.js","assets/FormularioDaAnamnese-FAbiCD6J.js","assets/InicioDoConsultorio-BF-p_x6j.js","assets/Interruptor-D93Pcye_.js","assets/MolduraComFoto-BLE-kdA9.js","assets/MolduraPainel-BR-n-Y13.js","assets/PaginaAcompanhar-DKjOh6gO.js","assets/PaginaAgenda-DMlMjTy3.js","assets/PaginaAmostra-CUe1sjTk.js","assets/PaginaAnamnese-Brzpyugi.js","assets/PaginaAnamneseGeral-Cl9RMnOY.js","assets/PaginaBio-HcaTQ-ap.js","assets/PaginaCadastro-DYp6y6L5.js","assets/PaginaConfiguracoes-BEaubSSq.js","assets/PaginaConvite-CdxU6rDD.js","assets/PaginaCriarConta-BG5Cunjb.js","assets/PaginaEntrar-CiOc3sKW.js","assets/PaginaEquipe-DymTdsBf.js","assets/PaginaEsqueciSenha-DkEZPA-6.js","assets/PaginaExcluirConta-CeF-NBGR.js","assets/PaginaHoje-D-LRZk2R.js","assets/PaginaImprimirFicha-fZwsDJVt.js","assets/PaginaInicio-hZGdLbPx.js","assets/PaginaInstalar-DhaLj8rH.js","assets/PaginaMarca-DX7JYSgw.js","assets/PaginaMeuCadastro-xYaIlld5.js","assets/PaginaMeusPedidos-DAN7htCt.js","assets/PaginaModeloAnamnese-Mgzf979U.js","assets/PaginaNovaSenha-B6fLnUFu.js","assets/PaginaNovoPedido-CUgYRZUs.js","assets/PaginaPaciente-CaPnHvcN.js","assets/PaginaPacientes-P5CQL1hM.js","assets/PaginaPedido-Bs8pGqsn.js","assets/PaginaPlano-C7Uhl5vi.js","assets/PaginaPrimeiroAcesso-CNSdog9R.js","assets/PaginaQuadro-CbPdpOje.js","assets/PaginaRespostas-DuY02Mtq.js","assets/Recorte-39j1N9pF.js","assets/SeletorDeArquivos-DY89ZA_0.js","assets/SeletorDeTema-CpK4fwfQ.js","assets/anamnese-DcJodR5s.js","assets/aparelho-DyXlkMBj.js","assets/arrow-left-qQdjNaFL.js","assets/arrow-right-BH3REUKA.js","assets/arrow-up-DGnRrzfS.js","assets/bell-ring-D7mlTMMM.js","assets/busca-mvbfHQNC.js","assets/cadeado-BBbjVub8.js","assets/calendar-days-BJAExaB2.js","assets/check-C_GxihS-.js","assets/chevron-down-D--Ee4_q.js","assets/chevron-right-BPStzlrs.js","assets/clipboard-list-C1pYF3XV.js","assets/clock-BI9nepfp.js","assets/consultas-D1mwGKD8.js","assets/consultorio-7KJfgKNo.js","assets/consultorio-lt40hJRQ.js","assets/copy-ivNccyB8.js","assets/credit-card-DN19fyzq.js","assets/dados-2p9Uc9Jr.js","assets/dados-BK78Uh3U.js","assets/dados-DoGy4Tu4.js","assets/datas-BLRQWKan.js","assets/datas-DG_PvKHU.js","assets/download-at5AsZ43.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B6eWlVsq.js","assets/erros-4IqpVRaC.js","assets/external-link-jYe8wVBI.js","assets/faceId-rVRHFFBN.js","assets/ficha-BOh5ckzM.js","assets/file-text-IzlyX7Z3.js","assets/flask-conical-CUztSqAj.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BgOtbCPn.js","assets/imagem-Cw0ri5E6.js","assets/inbox-D95I_kiX.js","assets/index-B1zSktls.js","assets/index-CmkmI-kV.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-DkoXWbhV.js","assets/lock-keyhole-C3TU3nda.js","assets/message-circle-DFSgc4hq.js","assets/minus-Bv6Uh5PK.js","assets/modulo-_cp4vk9L.js","assets/pecas-BRfP7Bix.js","assets/pen-line-DnXyApqp.js","assets/perguntas-Bic1ukDq.js","assets/phone-CFb7gfIF.js","assets/pill-CQT6FSkD.js","assets/plus-CQahVaos.js","assets/regras-CcUqLLez.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-C4Yma0IB.js","assets/saude-BoGoZw00.js","assets/search-D3YxZ4FE.js","assets/search-x-SKwImVHR.js","assets/servidor-Be6-M4ud.js","assets/servidor-Cy5EA4Oi.js","assets/sessao-BRSuJNVt.js","assets/share-2-BguVtYfX.js","assets/share-DqRib66h.js","assets/shield-check-CFn2C37Q.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-DPP6Q_Uq.js","assets/trash-CtWoHKTf.js","assets/ufs-CNOcWzD_.js","assets/user-plus-O2hSakIF.js","assets/user-round-C54plKcp.js","assets/users-round-CqPJQ6Dd.js","assets/x-CfuRYB3n.js"];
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
