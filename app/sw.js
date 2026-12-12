// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "2dd8c3f9f21e";
const ARQUIVOS = ["assets/AreaDaEquipe-CzzRlTQc.js","assets/Avatar-icI0uEpZ.js","assets/Baloes-wMMhS_1Y.js","assets/BioDoMedico-CSABd_0D.js","assets/BlocoConferir-BhA46CdG.js","assets/Campo-BEsXPAgF.js","assets/CampoRemedio-D-fm3xN1.js","assets/CartaoDeAvisos-DucK2Rs9.js","assets/Contador-BY2oZqXT.js","assets/Etapas-CBTueFKB.js","assets/FaixaDaSemana-3T_NWSPZ.js","assets/FichaDoPedido-Kl2JIDm0.js","assets/Folha-CS7IX6wz.js","assets/FormularioDaAnamnese-fAs_RiSQ.js","assets/InicioDoConsultorio-C3WF5lm_.js","assets/Interruptor-Ci5QpNdG.js","assets/MolduraComFoto-Du1mBZxf.js","assets/MolduraPainel-GOq6w8Rb.js","assets/PaginaAcompanhar-DjXl8brW.js","assets/PaginaAgenda-LDbjnUlD.js","assets/PaginaAmostra-DEgB3efr.js","assets/PaginaAnamnese-DSPYBxUQ.js","assets/PaginaAnamneseGeral-BOaLtoSN.js","assets/PaginaBio-BEgmwUgZ.js","assets/PaginaCadastro-N794UnqH.js","assets/PaginaConfiguracoes-DMGcdL8T.js","assets/PaginaConvite-DYT29gWR.js","assets/PaginaCriarConta-lXwzFNnA.js","assets/PaginaDoMemed-DfIcoIrC.js","assets/PaginaDocpede-Bky4L8RI.js","assets/PaginaEntrar-ObFTZrJ9.js","assets/PaginaEquipe-B8FfOk0i.js","assets/PaginaEsqueciSenha-BB7K5muG.js","assets/PaginaExcluirConta-DV8mB1_U.js","assets/PaginaHoje-DhGhuXmH.js","assets/PaginaImprimirFicha-8YLH1XL2.js","assets/PaginaInicio-CDGcYXxN.js","assets/PaginaInstalar-CtY-fRDJ.js","assets/PaginaMarca-BrWPEpHC.js","assets/PaginaMeuCadastro-0ft1Sgbc.js","assets/PaginaMeusPedidos-ixVS7mA5.js","assets/PaginaModeloAnamnese-D7AmICSy.js","assets/PaginaNovaEvolucao-C4HLV-BJ.js","assets/PaginaNovaSenha-aspx1Kd4.js","assets/PaginaNovoPedido-Cq_jXl66.js","assets/PaginaPaciente-4yKU9M30.js","assets/PaginaPacientes-BfnLr7ve.js","assets/PaginaPedido-C60OMlno.js","assets/PaginaPlano-Dx-ADIKG.js","assets/PaginaPrimeiroAcesso-c6FlM_3M.js","assets/PaginaQuadro-DdvmuxNu.js","assets/PaginaRecebimentos-Guui7eLh.js","assets/PaginaRespostas-Cqch5bHY.js","assets/Pix-0UhXCSBG.js","assets/PrecoDoRemedio-CVbx8Gl4.js","assets/Recorte-Btlv_lXi.js","assets/Renovacoes-GYtoMoE3.js","assets/SeletorDeArquivos-DUjLQ5dW.js","assets/SeletorDeTema-Cj7ALbIL.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CA4FHw5-.js","assets/arrow-right-CS-f7WNA.js","assets/arrow-up-BpfPhUza.js","assets/badge-check-BctM0w20.js","assets/bell-ring-Cc2Cldze.js","assets/busca-C8G81olz.js","assets/cadeado-CxyNWuE2.js","assets/calendar-check-2-BI3iaqi5.js","assets/calendar-days-CaHlj9ph.js","assets/calendar-plus-DoQ7RslN.js","assets/check-Bzs15r1z.js","assets/chevron-down-CTArCqtK.js","assets/chevron-right-CnDNVmt3.js","assets/clipboard-list-BOoT-bFu.js","assets/clock-C7daRXFU.js","assets/consultas-D3MdAQJp.js","assets/consultorio-PeZEISPl.js","assets/consultorio-a1DQc1DV.js","assets/copy-DdYVvzKq.js","assets/credit-card-CkCh3C6M.js","assets/cupom-BNqmkwRz.js","assets/dados-B7PWotbE.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-BSWQ32I_.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CdfOoOA3.js","assets/erros-BbF-xp0Y.js","assets/external-link-Yue6Gyu4.js","assets/faceId-QByibS9D.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BFQ-Pk_S.js","assets/file-text-DEQqHw_n.js","assets/flask-conical-CnuREh2i.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Bn_ubJ9Y.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DxxL7_sd.js","assets/index-CLYz1YAl.js","assets/index-D-jIL5A5.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-GDoUYTnA.js","assets/linkDoPaciente-DnZNEn7N.js","assets/lock-keyhole-DyZmxfyL.js","assets/mail-BQpA7It0.js","assets/map-pin-I5EXX9eE.js","assets/message-circle-DVOWhlUb.js","assets/minus-2FauHSxT.js","assets/modulo-DsNxLY7Q.js","assets/origem-DjewOOJf.js","assets/pecas-CgH53jsA.js","assets/pen-line-U2AW5R0q.js","assets/perguntas-Bic1ukDq.js","assets/phone-myPs2gYS.js","assets/pill-DWekaffe.js","assets/planos-mfBR-RoT.js","assets/play--2Mpv3vC.js","assets/plus-UWdC0OP0.js","assets/precos-DasnqQ4p.js","assets/rascunho-eqXbUZU9.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CJGrDUpK.js","assets/saude-BJ5sHXNq.js","assets/search-2EZYigr8.js","assets/search-x-DagUJDzV.js","assets/servidor-8zZ0N4ES.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BhgjNAmw.js","assets/sessao-DU7iFvgL.js","assets/share-2-BfK-o21w.js","assets/share-DJinNt8Y.js","assets/shield-check-nFmHybEB.js","assets/situacao-Duh8mrzp.js","assets/src-AIUuwXVT.js","assets/ticket-percent-2xMqjDue.js","assets/tipos-BjnhuzXN.js","assets/transicao-DuEi9q2l.js","assets/trash-DER8MqP5.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DZ2P_kuk.js","assets/user-round-CANIU0Wg.js","assets/users-round-rCtsV0IP.js","assets/x-BOcB97so.js"];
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
