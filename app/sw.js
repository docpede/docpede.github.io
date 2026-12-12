// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "844aab60ff28";
const ARQUIVOS = ["assets/AreaDaEquipe-D6pNJYEn.js","assets/Avatar-DZP-uMvz.js","assets/Baloes-DupPAO52.js","assets/BioDoMedico-DB-xj9jD.js","assets/BlocoConferir-DdlASY80.js","assets/Campo-D-PEc6CX.js","assets/CampoRemedio-Crr6BQLL.js","assets/CartaoDeAvisos-Bv0Szfof.js","assets/Contador-Bg9XQHaj.js","assets/Etapas-DrV-o-ha.js","assets/FaixaDaSemana-kXUgDWCe.js","assets/FichaDoPedido-D8PgGN3T.js","assets/Folha-D6Zcppp5.js","assets/FormularioDaAnamnese-kjwpapyk.js","assets/InicioDoConsultorio-DBUj4NsM.js","assets/Interruptor-DnN4kpPA.js","assets/MolduraComFoto-DM-OwDG0.js","assets/MolduraPainel-ziyAPlsy.js","assets/PaginaAcompanhamento-ymTzzmgT.js","assets/PaginaAcompanhar-CkID58kD.js","assets/PaginaAgenda-B46iJ6im.js","assets/PaginaAmostra-DJuUCUyV.js","assets/PaginaAnamnese-CfhcTdvr.js","assets/PaginaAnamneseGeral-BH8C-Yd0.js","assets/PaginaBio-DAl6KjFO.js","assets/PaginaCadastro-fcvJFBuz.js","assets/PaginaConfiguracoes-_CbucoVm.js","assets/PaginaConvite-DPwzfG90.js","assets/PaginaCriarConta-D6Gp9pcA.js","assets/PaginaDoMemed-CEEIMrRv.js","assets/PaginaDocpede-fZnMgEJc.js","assets/PaginaEntrar-LQltiU3R.js","assets/PaginaEquipe-BuivvwdD.js","assets/PaginaEsqueciSenha-CeAX0S_3.js","assets/PaginaExcluirConta-DbwYMcve.js","assets/PaginaHoje-Cf1gtK_M.js","assets/PaginaImprimirFicha-CaDZA6YR.js","assets/PaginaInicio-BdGEO1Bd.js","assets/PaginaInstalar-CiE__4AK.js","assets/PaginaMarca-DAE6sq9a.js","assets/PaginaMeuCadastro-BnWMa1Bo.js","assets/PaginaMeusPedidos-BlGmDtKM.js","assets/PaginaModeloAnamnese-BDBer1ZN.js","assets/PaginaNovaEvolucao-gVjVLugm.js","assets/PaginaNovaSenha-D57JbZTr.js","assets/PaginaNovoPedido-Co8KPmEp.js","assets/PaginaPaciente-BPRIuTLh.js","assets/PaginaPacientes-DcGYHMCx.js","assets/PaginaPedido-iQ6mUH9J.js","assets/PaginaPlano-DTRRmdBp.js","assets/PaginaPrimeiroAcesso-7cs1_Vir.js","assets/PaginaQuadro-CkvOWS3N.js","assets/PaginaRecebimentos-Bq29iiOn.js","assets/PaginaRespostas-CiIWQgpN.js","assets/Pix-DZpEslEM.js","assets/PrecoDoRemedio-DsQD8Pip.js","assets/Recorte-UhY1-Sn1.js","assets/Renovacoes-pZOQ1Wwf.js","assets/SeletorDeArquivos-CZutwL83.js","assets/SeletorDeTema-DdFkQnDh.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-17Hes4IL.js","assets/arrow-right-_PHVnEYt.js","assets/arrow-up-JZD8vGVy.js","assets/badge-check-CoXdcJAi.js","assets/bell-ring-CVj0G3pW.js","assets/busca-jS4qHQ3i.js","assets/cadeado-BqZKPe6M.js","assets/calendar-check-2-CQoiRTm1.js","assets/calendar-days-Cv8yZpCz.js","assets/calendar-plus-FNurjnp0.js","assets/calendar-sync-B8MLMChF.js","assets/check-BQaeVUB1.js","assets/chevron-down-BwqnEQjm.js","assets/chevron-right-B-KgA2XL.js","assets/clipboard-list-BsmoFnib.js","assets/clock-CT7lOnTm.js","assets/consultas-D3MdAQJp.js","assets/consultorio-CSNvlwjm.js","assets/consultorio-CaXy8laE.js","assets/copy-CGARz0Jf.js","assets/credit-card-v88iF9cK.js","assets/cupom-BNqmkwRz.js","assets/dados-BUtOxGQv.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-ZtFsH4vn.js","assets/datas-BVPs70AT.js","assets/datas-DG_PvKHU.js","assets/doSite-DKfT3MWG.js","assets/download-Dw-XbG1J.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Cfypo7P9.js","assets/erros-BbF-xp0Y.js","assets/external-link-BUZ9GQZv.js","assets/faceId-DtG6D2Zo.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-D20C9qFh.js","assets/flask-conical-BQvUKvzL.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CFo3ZdYl.js","assets/imagem-Cw0ri5E6.js","assets/inbox-C65-1np9.js","assets/index-6AQNKNOS.js","assets/index-B3nx-wIt.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Du9rZJUg.js","assets/linkDoPaciente-B5N15yw4.js","assets/lock-keyhole-DMDtgYWg.js","assets/mail-CHFDhbme.js","assets/map-pin-DL6KZ6m2.js","assets/message-circle-CquDSMgB.js","assets/minus-CpP79kpO.js","assets/modulo-B0rA_c6R.js","assets/origem-DjewOOJf.js","assets/pecas-59HjAsd6.js","assets/pen-line-Ci8Kln9G.js","assets/perguntas-Bic1ukDq.js","assets/phone-CBmEQzxR.js","assets/pill-C6M8UkqW.js","assets/planos-mfBR-RoT.js","assets/play-Dn7iQL-R.js","assets/plus-zETf3vGY.js","assets/precos-DasnqQ4p.js","assets/rascunho-DMUabYex.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CXtSRQNL.js","assets/saude-BagenA2I.js","assets/search-DHCilf88.js","assets/search-x-C83Xso4V.js","assets/servidor-BLP9RI-a.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-C8RsSUGU.js","assets/sessao-ESIK1TUA.js","assets/share-2-Dxe4u_Bb.js","assets/share-DKQSCsZv.js","assets/shield-check-zzxlr1Gr.js","assets/situacao-Duh8mrzp.js","assets/src-BRerdbPR.js","assets/ticket-percent-BE8_2oRo.js","assets/tipos-BjnhuzXN.js","assets/transicao-Df41O-x2.js","assets/trash-C7uN3HLC.js","assets/ufs-CNOcWzD_.js","assets/user-plus-D-kFf_1z.js","assets/user-round-Dc89929Z.js","assets/users-round-DJ8LaCWW.js","assets/x-A2pEGmP3.js"];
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
