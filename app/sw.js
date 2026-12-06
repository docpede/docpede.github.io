// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "aa0b05eb806f";
const ARQUIVOS = ["assets/AreaDaEquipe-BAd6Wken.js","assets/BioDoMedico-DGXk-N-C.js","assets/BlocoConferir-DO5SWCk9.js","assets/Campo-BYW3TzX2.js","assets/CampoRemedio-Cp9biytE.js","assets/CartaoDeAvisos-YYhXy-pg.js","assets/Contador-Dc5O4Zsu.js","assets/Etapas-CRUk5KV2.js","assets/FaixaDaSemana-CmOrtpo6.js","assets/FichaDoPedido-CDRp5VAd.js","assets/Folha-CAjZaAXt.js","assets/FormularioDaAnamnese-Bf5y8k1O.js","assets/InicioDoConsultorio-BLLTVgb1.js","assets/Interruptor-DR01tozw.js","assets/LinhaDeImagem-D0MSusoq.js","assets/MolduraComFoto-CHkfNriB.js","assets/MolduraPainel-CHuHKZ5A.js","assets/PaginaAcompanhar-nq6KhSES.js","assets/PaginaAgenda-CC7bowIo.js","assets/PaginaAmostra-B01XE885.js","assets/PaginaAnamnese-CqwR9Xo0.js","assets/PaginaAnamneseGeral-BPcX7ShQ.js","assets/PaginaBio-BWqTS28t.js","assets/PaginaCadastro-D2FUYTG6.js","assets/PaginaConfiguracoes-CXoO4NJ7.js","assets/PaginaConvite-xXeqRpqa.js","assets/PaginaCriarConta-BujMQB-s.js","assets/PaginaEntrar-YVKyleCK.js","assets/PaginaEquipe-BdueoKFS.js","assets/PaginaEsqueciSenha-BbzOzkZc.js","assets/PaginaExcluirConta-DPTcH57w.js","assets/PaginaHoje-Cl3hi48N.js","assets/PaginaImprimirFicha-Da_kmhdE.js","assets/PaginaInicio-CdN3M7u_.js","assets/PaginaInstalar-BtNoNyWu.js","assets/PaginaMarca-CSEeqCH0.js","assets/PaginaMeuCadastro-CovDIkae.js","assets/PaginaMeusPedidos-Clz67NZs.js","assets/PaginaModeloAnamnese-DhYOvT8U.js","assets/PaginaNovaSenha-C1iUGKte.js","assets/PaginaNovoPedido-CMo10XdB.js","assets/PaginaPaciente-CPVsaIWG.js","assets/PaginaPacientes-CROPx3z1.js","assets/PaginaPedido-DKLica7J.js","assets/PaginaPlano-CgfkQBnA.js","assets/PaginaPrimeiroAcesso-CWWOMNmQ.js","assets/PaginaQuadro-BNP2uGPf.js","assets/PaginaRespostas-BKRTfMfA.js","assets/SeletorDeArquivos-CU_xhiI0.js","assets/SeletorDeTema-CA-k4J8w.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CDNvh_Vb.js","assets/arrow-right-DQe8UMRA.js","assets/arrow-up-XGfUF81b.js","assets/bell-ring-Bb2QjmJp.js","assets/cadeado-DzOp-eIP.js","assets/calendar-days-C0sO49dC.js","assets/check-CUDULx4m.js","assets/chevron-down-B3N1Wv1k.js","assets/chevron-right-BkjLlrch.js","assets/clipboard-list-DaT5JnPr.js","assets/clock-B9k10nN0.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BebTrNgW.js","assets/consultorio-DyFqDMdQ.js","assets/copy-BPnaAwyo.js","assets/credit-card-fN5mCqUl.js","assets/dados-Bxb6pZ0S.js","assets/dados-CR1-kiGA.js","assets/dados-pI3fGjYP.js","assets/datas-DG_PvKHU.js","assets/download-DNQh6X2W.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CDhR164k.js","assets/erros-BbF-xp0Y.js","assets/external-link-Frf-t2Xa.js","assets/faceId-BquM5_9x.js","assets/ficha-C6RgWkM_.js","assets/file-text-yywjyMeM.js","assets/flask-conical-D8lR1XM8.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-SAYBuBJG.js","assets/imagem-Cw0ri5E6.js","assets/imagens-yP7ieozE.js","assets/inbox-yucCmXsr.js","assets/index-CUdozxvA.js","assets/index-DP1a8-9D.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BQJxaxMI.js","assets/linkDoPaciente-BV2B2aEP.js","assets/lock-keyhole-lATyDJR2.js","assets/message-circle-LIHzaNwr.js","assets/minus-C1igPkp7.js","assets/modulo--1aqNC3i.js","assets/pecas-Cq4CkR-s.js","assets/pen-line-CCE68uPf.js","assets/perguntas-Bic1ukDq.js","assets/phone-C6ImSIyC.js","assets/pill-BpCElwk3.js","assets/plus-BEbBwFz3.js","assets/regras-CBBd_9g7.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-DVUNK-b7.js","assets/saude-DH3-5Lcf.js","assets/search-6bJzCTY1.js","assets/search-x-DqTJZukZ.js","assets/servidor-3erWkEMR.js","assets/servidor-Dg2Ouy2Z.js","assets/sessao-C5odYohr.js","assets/share-2-CvfndYuj.js","assets/share-AgQVjyME.js","assets/shield-check-ToOI6HfM.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-RW8M_3am.js","assets/trash-DmXcCjPz.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Bt3gY7lw.js","assets/user-round-y2-ZQyOk.js","assets/users-round-C69Nt3uT.js","assets/x-6Wj7B1nv.js"];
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
