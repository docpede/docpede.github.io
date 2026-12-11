// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "aa08d346ce09";
const ARQUIVOS = ["assets/AreaDaEquipe-B-UJrMoF.js","assets/Avatar-Ca2dfh2-.js","assets/Baloes-YNLqVaa6.js","assets/BioDoMedico-_SUwPuHF.js","assets/BlocoConferir-CqUfOMlN.js","assets/Campo-CMeVJXga.js","assets/CampoRemedio-CgDPFeh0.js","assets/CartaoDeAvisos-K-Ua3IJj.js","assets/Contador-CexweNCl.js","assets/Etapas-Bjsl9vom.js","assets/FaixaDaSemana-Bp8-UBse.js","assets/FichaDoPedido-DGjgNo5M.js","assets/Folha-Om-MgH5b.js","assets/FormularioDaAnamnese-cuW0BNmy.js","assets/InicioDoConsultorio-BY-Sb5Q0.js","assets/Interruptor-BhiFemgM.js","assets/MolduraComFoto-mEwVWvAQ.js","assets/MolduraPainel-Bx6aFFbm.js","assets/PaginaAcompanhar-CHQMkzPA.js","assets/PaginaAgenda-DAQUWC3e.js","assets/PaginaAmostra-Dy-gHYeY.js","assets/PaginaAnamnese-GsVBx3j6.js","assets/PaginaAnamneseGeral-Bxvd3m9O.js","assets/PaginaBio-DsjwfXXW.js","assets/PaginaCadastro-C72vqnvy.js","assets/PaginaConfiguracoes-C0r5FuP9.js","assets/PaginaConvite-xY0ePI7P.js","assets/PaginaCriarConta-ZRx8SElg.js","assets/PaginaDoMemed-C8LervXG.js","assets/PaginaDocpede-B7_QbjDd.js","assets/PaginaEntrar-BGgYm8Y-.js","assets/PaginaEquipe-DwMCzEej.js","assets/PaginaEsqueciSenha-DvtK4y_v.js","assets/PaginaExcluirConta-CKUsfU9z.js","assets/PaginaHoje-BZ-h3uUs.js","assets/PaginaImprimirFicha-yhpMT816.js","assets/PaginaInicio-CO9u1BJO.js","assets/PaginaInstalar-B4EJzQfA.js","assets/PaginaMarca-C2aLUaqt.js","assets/PaginaMeuCadastro-BmgLSir8.js","assets/PaginaMeusPedidos-D0HEKuKu.js","assets/PaginaModeloAnamnese-CIHFH0ED.js","assets/PaginaNovaEvolucao-DI_HS4ij.js","assets/PaginaNovaSenha-Mh1QG81x.js","assets/PaginaNovoPedido-CTyxP5RV.js","assets/PaginaPaciente-BRkQwzG2.js","assets/PaginaPacientes-Y_o4Ddhb.js","assets/PaginaPedido-DjciJSB9.js","assets/PaginaPlano-uwPGsdmy.js","assets/PaginaPrimeiroAcesso-BqWb8G3_.js","assets/PaginaQuadro-CmR-BnuN.js","assets/PaginaRecebimentos-BgKV66-l.js","assets/PaginaRespostas-DGQQGGOc.js","assets/Pix-CULkOZ7b.js","assets/PrecoDoRemedio-C9in29CW.js","assets/Recorte-DTwv-sHn.js","assets/Renovacoes-CKlyRkeu.js","assets/SeletorDeArquivos-GCHmYPrm.js","assets/SeletorDeTema-DVKYsEmP.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DowgiXNH.js","assets/arrow-right-B_p_LUnl.js","assets/arrow-up-CAJ_9fcj.js","assets/badge-check-wcy5m9Ev.js","assets/bell-ring-BSLozFhu.js","assets/busca-Coo6sGsE.js","assets/cadeado-CzT9plZX.js","assets/calendar-check-2-DDesY5H5.js","assets/calendar-days-_w4IAhYO.js","assets/calendar-plus-pI7mvBej.js","assets/check-7eHUvJgW.js","assets/chevron-down-BXXWKprG.js","assets/chevron-right-ITnyB2SM.js","assets/clipboard-list-D8VXFENk.js","assets/clock-BB1zsej-.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BHl7QU9H.js","assets/consultorio-BPaFSBmD.js","assets/copy-DTVoJd-5.js","assets/credit-card-BgSjJOVc.js","assets/cupom-BNqmkwRz.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/dados-MZk44Ve0.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-u0qL2laj.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DLueuu5b.js","assets/erros-BbF-xp0Y.js","assets/external-link-7gXyz3kW.js","assets/faceId-BklsUoCK.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C-__oi5f.js","assets/file-text-AjF7fnFJ.js","assets/flask-conical-BeTOOS1L.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Bw6ZxlSP.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DzO45j06.js","assets/index-BC2LOrVl.js","assets/index-D-jIL5A5.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BE3XAOoD.js","assets/linkDoPaciente-DBXwtKPF.js","assets/lock-keyhole-HhflalI-.js","assets/mail-V1SXS_b8.js","assets/map-pin-B8AlxWLD.js","assets/message-circle-CmTnA9v2.js","assets/minus-DbTKns_S.js","assets/modulo-CnfcpMf5.js","assets/origem-DjewOOJf.js","assets/pecas-CuzMLVs1.js","assets/pen-line-Bcz3Ql3L.js","assets/perguntas-Bic1ukDq.js","assets/phone-BTj9MaBV.js","assets/pill-Cxi2ZcYX.js","assets/planos-mfBR-RoT.js","assets/play-DC8n38Bm.js","assets/plus-OYirbNGr.js","assets/precos-DasnqQ4p.js","assets/rascunho-CDP2RhAJ.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-B8jeJqVI.js","assets/saude-BJ5sHXNq.js","assets/search-Du1Emj3O.js","assets/search-x-BEkFJRqs.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BfcVo9LI.js","assets/servidor-zdR2_XFM.js","assets/sessao-B615aG4N.js","assets/share-2-CU0l0yZz.js","assets/share-Om8RCfw5.js","assets/shield-check-DFbPzk36.js","assets/situacao-Duh8mrzp.js","assets/src-B5Y2cqnQ.js","assets/ticket-percent-BbS04qns.js","assets/tipos-BjnhuzXN.js","assets/transicao-BfjzF9Fq.js","assets/trash-DQisGIMX.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BXS5qWt7.js","assets/user-round-BrIifkte.js","assets/users-round-DFVMUTgp.js","assets/x-Cx4m-w45.js"];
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
