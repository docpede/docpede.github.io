// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "2681f263367d";
const ARQUIVOS = ["assets/AreaDaEquipe-D7pif-p7.js","assets/Avatar-Dtfi7d9Q.js","assets/BioDoMedico-B-Gl3mUy.js","assets/BlocoConferir-BAhM0W7i.js","assets/Campo-DT1MiOaA.js","assets/CampoRemedio-KPtLinvl.js","assets/CartaoDeAvisos-DK_P9_db.js","assets/Contador-6Y9KvKJE.js","assets/Etapas-DLKjMskZ.js","assets/FaixaDaSemana-CAqYtLJN.js","assets/FichaDoPedido-DqItrsGY.js","assets/Folha-dYZxP-N7.js","assets/FormularioDaAnamnese-CCtcFFRP.js","assets/InicioDoConsultorio-BrOzy-Z_.js","assets/Interruptor-C0jcsaEj.js","assets/MolduraComFoto-DTKO6pmL.js","assets/MolduraPainel-D086ezWj.js","assets/PaginaAcompanhar-CX2trb3B.js","assets/PaginaAgenda-B6CwYdoB.js","assets/PaginaAmostra-CXTetX_v.js","assets/PaginaAnamnese-CyJoZ6qG.js","assets/PaginaAnamneseGeral-CgAfJZLF.js","assets/PaginaBio-DCtJspRp.js","assets/PaginaCadastro-yRZEbWZs.js","assets/PaginaConfiguracoes-CeZSRzaa.js","assets/PaginaConvite-CSXY1d2e.js","assets/PaginaCriarConta-ChNwzSdh.js","assets/PaginaEntrar-DoFzSm0v.js","assets/PaginaEquipe-DlxioDLP.js","assets/PaginaEsqueciSenha-D5-DDAg7.js","assets/PaginaExcluirConta-Bb3xkjWw.js","assets/PaginaHoje-DOVaB8xu.js","assets/PaginaImprimirFicha-DYszahsB.js","assets/PaginaInicio-DOn2Ny0B.js","assets/PaginaInstalar-CdWW3NvL.js","assets/PaginaMarca-CldWPtAp.js","assets/PaginaMeuCadastro-Do4IAfSI.js","assets/PaginaMeusPedidos-CGEkWug4.js","assets/PaginaModeloAnamnese-xG0vrLM8.js","assets/PaginaNovaSenha-DCd-Ei3d.js","assets/PaginaNovoPedido-D1g4SbqN.js","assets/PaginaPaciente-8ZLEm24J.js","assets/PaginaPacientes-BMaLVQXP.js","assets/PaginaPedido-CizBmp0X.js","assets/PaginaPlano-BzK8nPKf.js","assets/PaginaPrimeiroAcesso-DNY9WJjo.js","assets/PaginaQuadro-CSqygxGw.js","assets/PaginaRespostas-B8z2Fp52.js","assets/Recorte-BuZ04hWZ.js","assets/SeletorDeArquivos-D4NkJo-q.js","assets/SeletorDeTema-CXsqOcaq.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-By9de4ax.js","assets/arrow-right-BJ7cQQDB.js","assets/arrow-up-CQVYyhcc.js","assets/bell-ring-K4-VQ3HM.js","assets/busca-DyJz9g_z.js","assets/cadeado-DLZ9gXBm.js","assets/calendar-days-CCnWlD2U.js","assets/check--v9kJGNJ.js","assets/chevron-down-L6ZQWrCM.js","assets/chevron-right-BpuUAcjA.js","assets/clipboard-list-D5I4sON_.js","assets/clock-g8R_i9XA.js","assets/consultas-Cg1xvrcf.js","assets/consultorio-Cm1L2adS.js","assets/consultorio-Cp0mBqhC.js","assets/copy-B9oeg526.js","assets/credit-card-D_6f8xU8.js","assets/dados-2uyxQIxb.js","assets/dados-Brzr5g6e.js","assets/dados-eYoC1muf.js","assets/datas-BLRQWKan.js","assets/datas-DG_PvKHU.js","assets/download-cN7GmMfJ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-v8rvXE5-.js","assets/erros-CwhUkoS1.js","assets/external-link-D6Ldxgvs.js","assets/faceId-PF7HLBMc.js","assets/ficha-Cs1nORik.js","assets/file-text-Bvk1iiuy.js","assets/flask-conical-CFOvR4bY.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-D4zMeKDt.js","assets/imagem-Cw0ri5E6.js","assets/inbox-x3pZA0oq.js","assets/index-CQcneGID.js","assets/index-DOKqYigx.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Bxn4zWY9.js","assets/lock-keyhole-CuO6SLwa.js","assets/message-circle-C-CeAP-a.js","assets/minus-XEHXXnmM.js","assets/modulo-DAmmWMvr.js","assets/pecas-D75qKg1l.js","assets/pen-line-3xjgKxXX.js","assets/perguntas-Bic1ukDq.js","assets/phone-ZomBMcPe.js","assets/pill-Dq4CjtnZ.js","assets/plus-CdljcC_F.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-z9RWDCW9.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-Db5VvHPZ.js","assets/saude-BeOs6lk1.js","assets/search-DpsGb0rC.js","assets/search-x-DyfTDM4q.js","assets/servidor-Bv1-zMo5.js","assets/servidor-CpHBpkKj.js","assets/servidor-D-twwAux.js","assets/sessao-Ccnv9CsV.js","assets/share-2-DG70oqyn.js","assets/share-CuTTKX1Z.js","assets/shield-check-DWFEpQga.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-Bl3XR9N5.js","assets/trash-C5cRLeRB.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BodkScw5.js","assets/user-round-nu21AThW.js","assets/users-round-DAdVioYM.js","assets/x-C3fqenMf.js"];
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
