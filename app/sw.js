// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "ef06e9e65c27";
const ARQUIVOS = ["assets/AreaDaEquipe-3IERTfAI.js","assets/Avatar-BeZN-k-v.js","assets/Baloes-ButdHcRL.js","assets/BioDoMedico-D-aTejtR.js","assets/BlocoConferir-Bk4lJNcN.js","assets/Campo-C0zjaW8_.js","assets/CampoRemedio-b5E7CLFM.js","assets/CartaoDeAvisos-C1G1nJcS.js","assets/Contador-ByHXDvGy.js","assets/Etapas-BiNBCSi_.js","assets/FaixaDaSemana-CWFmSFXq.js","assets/FichaDoPedido-BGGNOJ3p.js","assets/Folha-DAN0_3hM.js","assets/FormularioDaAnamnese-BT6E5otL.js","assets/InicioDoConsultorio-CVNxoB2a.js","assets/Interruptor-lXUQk1iR.js","assets/MolduraComFoto-Ck1AQGE8.js","assets/MolduraPainel-iEqBwXUX.js","assets/PaginaAcompanhar-BkLNplPS.js","assets/PaginaAgenda-C4Xqo6am.js","assets/PaginaAmostra-BAii1Xy5.js","assets/PaginaAnamnese-DTxlrRnM.js","assets/PaginaAnamneseGeral-NO_6E-D5.js","assets/PaginaBio-CI-KtRpC.js","assets/PaginaCadastro-DYV7ZtKH.js","assets/PaginaConfiguracoes-BvQCAREN.js","assets/PaginaConvite-VJZYIGyi.js","assets/PaginaCriarConta-Bo2Kyrcn.js","assets/PaginaDoMemed-85AOHxEs.js","assets/PaginaDocpede-CmFlgMQY.js","assets/PaginaEntrar-B7FwV6FN.js","assets/PaginaEquipe-CQSpWLdS.js","assets/PaginaEsqueciSenha-Cj1VMtfx.js","assets/PaginaExcluirConta-BYo2K--o.js","assets/PaginaHoje-B5qj9K4v.js","assets/PaginaImprimirFicha-DEySvexD.js","assets/PaginaInicio-BfK1F-nT.js","assets/PaginaInstalar-3dHKlCHV.js","assets/PaginaMarca-ipqFMzN5.js","assets/PaginaMeuCadastro-DN8Ifr0t.js","assets/PaginaMeusPedidos-DXoxfgxk.js","assets/PaginaModeloAnamnese-CGNBXyws.js","assets/PaginaNovaEvolucao-DKnbWrOb.js","assets/PaginaNovaSenha-CuUJiJfs.js","assets/PaginaNovoPedido-Cuz_GFnb.js","assets/PaginaPaciente-Bbs1SqQQ.js","assets/PaginaPacientes-7GscV0Aa.js","assets/PaginaPedido-BV1yazYd.js","assets/PaginaPlano-DyTF5MNE.js","assets/PaginaPrimeiroAcesso-D0fcouPO.js","assets/PaginaQuadro-Bf_wjD3M.js","assets/PaginaRecebimentos-BarmBLMD.js","assets/PaginaRespostas-L6kmqbWH.js","assets/Pix-CeTfgSHk.js","assets/PrecoDoRemedio-By5ZZ5Di.js","assets/Recorte-Bops73hL.js","assets/Renovacoes-Ct3rbzLc.js","assets/SeletorDeArquivos-pNvxF6eL.js","assets/SeletorDeTema-ChxOXBhb.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-BYQxt74s.js","assets/arrow-right-CS7zl456.js","assets/arrow-up-C1YyjOCl.js","assets/badge-check-DWZWJVjx.js","assets/bell-ring-DzjirAUu.js","assets/busca-0VgLSFup.js","assets/cadeado-uCBtstUI.js","assets/calendar-days-nG4tbaqo.js","assets/calendar-plus-BQV90hKx.js","assets/check-BW8VxdKH.js","assets/chevron-down-DLEHtAx3.js","assets/chevron-right-9TIUTnwT.js","assets/clipboard-list-DphqFjt0.js","assets/clock-nPirrRZ9.js","assets/consultas-D3MdAQJp.js","assets/consultorio-CMLSL1uS.js","assets/consultorio-DuM_-0Hg.js","assets/copy-DYx-qD96.js","assets/credit-card-DMQ7M8gU.js","assets/dados-CZaK6NAh.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-BuN9ieQA.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-amkqodlM.js","assets/erros-BbF-xp0Y.js","assets/external-link-DVikQTCy.js","assets/faceId-B1bGPNJZ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-njhxJddf.js","assets/file-text-dLwAdeC8.js","assets/flask-conical-DavrN1Ki.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DYe1EQD1.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CisIguCT.js","assets/index-nydPRxN4.css","assets/index-sO8t6FTJ.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B8_czw2n.js","assets/linkDoPaciente-DtrAFVzF.js","assets/lock-keyhole-CJm9x8u8.js","assets/mail-N_KnDhnT.js","assets/map-pin-BMkSo1G4.js","assets/message-circle-DGFzwXuB.js","assets/minus-Ce0I0IwB.js","assets/modulo-D4O6Z2h2.js","assets/origem-C7LpN6_0.js","assets/pecas-BfhEj4RC.js","assets/pen-line-DF1L0m_4.js","assets/perguntas-Bic1ukDq.js","assets/phone-C97dTm1H.js","assets/pill-suximgE8.js","assets/planos-DlD7JrO1.js","assets/plus-CL0pIAp7.js","assets/precos-DasnqQ4p.js","assets/rascunho-WprDWSQr.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-DP5VP2y_.js","assets/saude-BJ5sHXNq.js","assets/search-B171FkkQ.js","assets/search-x-DIXqaWGo.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CGFe9U4M.js","assets/servidor-CcGp8Ue0.js","assets/sessao-7FJveEPe.js","assets/share-2-BUtTlTuV.js","assets/share-CunaMpKx.js","assets/shield-check-BLVWogfv.js","assets/situacao-Duh8mrzp.js","assets/src-Bs0ODccA.js","assets/tipos-BjnhuzXN.js","assets/transicao-BKBmgHYi.js","assets/trash-DjPhOS_8.js","assets/ufs-CNOcWzD_.js","assets/user-plus-f-nyapV2.js","assets/user-round-DZYHcFvM.js","assets/users-round-yJjjKvTK.js","assets/x-BBjceDD1.js"];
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
