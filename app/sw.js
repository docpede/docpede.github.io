// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "57fd5c981bab";
const ARQUIVOS = ["assets/AreaDaEquipe-BBDcpIFW.js","assets/BioDoMedico-CPe3zyRc.js","assets/Campo-B-JPpGA_.js","assets/CampoRemedio-Xb2RPjwF.js","assets/CartaoDeAvisos-D9PgSHJx.js","assets/Codigo-DyhI-LXS.js","assets/Contador-Cx9nQD0q.js","assets/Etapas-BuIlKpm5.js","assets/FichaDoPedido-BDSyvoI8.js","assets/Folha-Bnee113l.js","assets/FormularioDaAnamnese-BaC-3Ldz.js","assets/InicioDoConsultorio-CTKNGWEt.js","assets/Interruptor-B7bWQsme.js","assets/LinhaDeImagem-D6ZzjXev.js","assets/MolduraComFoto-AWc9uYOP.js","assets/MolduraPainel-ZBGcpNx5.js","assets/PaginaAcompanhar-tzMThWYq.js","assets/PaginaAmostra-0vXXvjaE.js","assets/PaginaAnamnese-DiSIGEu_.js","assets/PaginaAnamneseGeral-un8PJB7o.js","assets/PaginaBio-_MT1X4rD.js","assets/PaginaConfiguracoes-WB4GQvZ3.js","assets/PaginaConvite-CeNudovR.js","assets/PaginaCriarConta-BW8t1CSE.js","assets/PaginaEntrar-DPElqxvP.js","assets/PaginaEquipe-CkVC3mHS.js","assets/PaginaEsqueciSenha-COARfhs9.js","assets/PaginaExcluirConta-BQh9GKYL.js","assets/PaginaHoje-DxX4Q8-C.js","assets/PaginaImprimirFicha-DE-yQavr.js","assets/PaginaInicio-ull_FwZn.js","assets/PaginaInstalar-CONga4pO.js","assets/PaginaMarca-BgaX2whe.js","assets/PaginaMeuCadastro-BSnITkyY.js","assets/PaginaMeusPedidos-CrcoiFP1.js","assets/PaginaModeloAnamnese-DgFPKZY2.js","assets/PaginaNovaSenha-ykrncE1L.js","assets/PaginaNovoPedido-Bxeas5fg.js","assets/PaginaPaciente-z6det_iR.js","assets/PaginaPacientes-NwpCV0sx.js","assets/PaginaPedido-Sxbo7HaB.js","assets/PaginaPrimeiroAcesso-DQ74Lbef.js","assets/PaginaQuadro-CaGLt5Mj.js","assets/PaginaRespostas-rwuONZhE.js","assets/SeletorDeArquivos-CN0hnQAn.js","assets/SeletorDeTema-BOtJrYWw.js","assets/arrow-left-BcDGNokd.js","assets/arrow-right-Cw3dHEZY.js","assets/arrow-up-CKPXk8Rd.js","assets/bell-ring-6bkunHBa.js","assets/cadeado-W3sWgq91.js","assets/check-CCTezHn0.js","assets/chevron-down-CmAYIER8.js","assets/chevron-right-m5CQa1S-.js","assets/clipboard-list-D4fUDpNF.js","assets/consultorio-Cr0LOvS3.js","assets/consultorio-DWKBzaai.js","assets/copy-BKxsF82Y.js","assets/dados-BCX87vaB.js","assets/dados-Bsdby22-.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/download-IrDsXcQZ.js","assets/entrarCom-qtzcdmTY.js","assets/erros-CDhn4sB2.js","assets/faceId-jrK1H8FS.js","assets/ficha-BHzFjUFW.js","assets/file-text-FFJehUEC.js","assets/flask-conical-B_pcmWMR.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-raopyDrs.js","assets/imagem-_eSprcM-.js","assets/imagens-XKYMvfEN.js","assets/inbox-m_K6n72R.js","assets/index-ByxCy7tb.css","assets/index-DsL5Rl6E.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Ooeg-fbT.js","assets/message-circle-ZXBunQFa.js","assets/modulo-BSoMHyiD.js","assets/pecas--dNb1IJ8.js","assets/pen-line-BfbQMQQa.js","assets/perguntas-BvukxdVv.js","assets/phone-DZ0IGaxV.js","assets/pill-DlMx04jR.js","assets/plus-zfcEotDZ.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-C5D15w1Z.js","assets/saude-BUXWoODT.js","assets/search-DMCttXAr.js","assets/search-x-CmgJfWHn.js","assets/servidor-D4hONNIY.js","assets/servidor-DX2fYziX.js","assets/sessao-fv4pEu7Z.js","assets/share-2-Bq32iAAA.js","assets/share-DP_87Wqm.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-xfx19-az.js","assets/trash-D0gFbJFx.js","assets/ufs-CNOcWzD_.js","assets/user-round-DxcqiGVS.js","assets/users-round-_dctcNoc.js","assets/x-BIXXCS-0.js"];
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
