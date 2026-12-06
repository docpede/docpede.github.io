// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "53c3f155b93d";
const ARQUIVOS = ["assets/AreaDaEquipe-p0RYt8U6.js","assets/BioDoMedico-CWZL6NOT.js","assets/Campo-CjEdQ75a.js","assets/CampoRemedio-BGySWttO.js","assets/CartaoDeAvisos-DFCYTfcI.js","assets/Codigo-DP_qvP0I.js","assets/Contador-BSLLO8T9.js","assets/Etapas-DE22cXVQ.js","assets/FichaDoPedido-D-sAI12W.js","assets/Folha-BtGSjaXO.js","assets/FormularioDaAnamnese-rEQCYZeM.js","assets/InicioDoConsultorio-CB1gLxEe.js","assets/Interruptor-C81H16LM.js","assets/LinhaDeImagem-U_pRrtvN.js","assets/MolduraComFoto-CinwOhaF.js","assets/MolduraPainel-B8iDzbIQ.js","assets/PaginaAcompanhar-Z8UqmH99.js","assets/PaginaAmostra-B17rnGZk.js","assets/PaginaAnamnese-DHln0zqZ.js","assets/PaginaAnamneseGeral-DXlQBOyl.js","assets/PaginaBio-BM7J7wLk.js","assets/PaginaConfiguracoes-BBi8wQMS.js","assets/PaginaConvite-Kex_wWxu.js","assets/PaginaCriarConta-DVD2sp0O.js","assets/PaginaEntrar-CuxjlNhz.js","assets/PaginaEquipe-CGC6kqK6.js","assets/PaginaEsqueciSenha-t5p2woe3.js","assets/PaginaExcluirConta-B6RQ4vlv.js","assets/PaginaHoje-DEs20fnS.js","assets/PaginaImprimirFicha-AjqoPgj5.js","assets/PaginaInicio-DihqHY-L.js","assets/PaginaInstalar-CSy1X_6Y.js","assets/PaginaMarca-CAGEhJ_H.js","assets/PaginaMeuCadastro-E5vkmqI5.js","assets/PaginaMeusPedidos-CdpK07Dy.js","assets/PaginaModeloAnamnese-uo1NWXBs.js","assets/PaginaNovaSenha-Dhlg_jlb.js","assets/PaginaNovoPedido-C11AT3lU.js","assets/PaginaPaciente-CYh984cq.js","assets/PaginaPacientes-bJazDI1l.js","assets/PaginaPedido-CRjMnv0s.js","assets/PaginaPlano-Cu31CdnE.js","assets/PaginaPrimeiroAcesso-B9ERB0r9.js","assets/PaginaQuadro-S0vxpC-Y.js","assets/PaginaRespostas-BRqgNEi1.js","assets/SeletorDeArquivos-DJzLTrYc.js","assets/SeletorDeTema-7eJWGOFY.js","assets/arrow-left-CtAWyOdD.js","assets/arrow-right-4E2fkO4k.js","assets/arrow-up-Uut56dyJ.js","assets/bell-ring-GXrUTT-8.js","assets/cadeado-6tF0XtDZ.js","assets/check-6nhikWqb.js","assets/chevron-down-V2n-pNJP.js","assets/chevron-right-DzbgOpC7.js","assets/clipboard-list-esAAzwfe.js","assets/consultas-neemXDQL.js","assets/consultorio-BHCg5tD3.js","assets/consultorio-eSUjQMGI.js","assets/copy-bPy6GQwt.js","assets/credit-card-BnaveNZ9.js","assets/dados-BCP6pLkU.js","assets/dados-D-2qxas2.js","assets/dados-DIQV891H.js","assets/datas-DG_PvKHU.js","assets/download-57aYIfBZ.js","assets/entrarCom-Bz4M-zkN.js","assets/erros-CDhn4sB2.js","assets/external-link-Bw2FSLgi.js","assets/faceId-D_AUP3PT.js","assets/ficha-BA6LKAjZ.js","assets/file-text-D3dEiYdL.js","assets/flask-conical-NF7tuq-r.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-YVFeqWcX.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-CTUQCU7c.js","assets/index-6VrCg0S1.css","assets/index-BaotIbVh.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-TTwNPvKt.js","assets/lock-keyhole--5U0_7bP.js","assets/message-circle-BnLMtGur.js","assets/minus-Cvhyv-xQ.js","assets/modulo-CqeyI4vD.js","assets/pecas-B9qSDlSZ.js","assets/pen-line-D_y3IGNW.js","assets/perguntas-BvukxdVv.js","assets/phone-Ca9ya5Dj.js","assets/pill-w7FXUjdN.js","assets/plus-Dz5rsgvN.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-xUqxoF86.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-I_bgBnMR.js","assets/saude-C7s51yY7.js","assets/search-IpfdycUs.js","assets/search-x-Dv4Bv3m0.js","assets/servidor-D4hONNIY.js","assets/servidor-DjCt_yfx.js","assets/sessao-BBrFODFQ.js","assets/share-2-BBwXAf_0.js","assets/share-DKCmC9n5.js","assets/shield-check-LizwvOx2.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-B1-eag8t.js","assets/trash-Bc5JuRyA.js","assets/ufs-CNOcWzD_.js","assets/user-round-D7EayyuS.js","assets/users-round-C7t-i4Dq.js","assets/x-hEpLbNiP.js"];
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
