// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "96a483e0f4f5";
const ARQUIVOS = ["assets/AreaDaEquipe-pCf5uotT.js","assets/Avatar-bIflAH4g.js","assets/Baloes-Cd4Eb09B.js","assets/BioDoMedico-CTmogvTO.js","assets/BlocoConferir-BIddaVz8.js","assets/Campo-CBIMiMiz.js","assets/CampoRemedio-ByIbtgXY.js","assets/CartaoDeAvisos-NJFQq2dY.js","assets/Contador-BAagugan.js","assets/Etapas-BG1kdN_5.js","assets/FaixaDaSemana-1ISmjZR-.js","assets/FichaDoPedido-B4sF7c9m.js","assets/Folha-B-PkZtcS.js","assets/FormularioDaAnamnese-CY2K8yJ2.js","assets/InicioDoConsultorio-CQeNEZDv.js","assets/Interruptor-DfV57HDI.js","assets/MolduraComFoto-CIQrVzr9.js","assets/MolduraPainel-BxE67N1O.js","assets/PaginaAcompanhar-D2AdbV9P.js","assets/PaginaAgenda-K8NoirWv.js","assets/PaginaAmostra-DOQl0dTs.js","assets/PaginaAnamnese-btpxiW30.js","assets/PaginaAnamneseGeral-BCjwzfcD.js","assets/PaginaBio-D1riyx4m.js","assets/PaginaCadastro-DM3pXuAy.js","assets/PaginaConfiguracoes-3-_q42xJ.js","assets/PaginaConvite-ktMK_2La.js","assets/PaginaCriarConta-Cyr8Rauo.js","assets/PaginaDoMemed-0K9YKI-J.js","assets/PaginaDocpede-DAZXpzL_.js","assets/PaginaEntrar-CHr5fsgM.js","assets/PaginaEquipe-Cs1Xibj5.js","assets/PaginaEsqueciSenha-DUGA-qAi.js","assets/PaginaExcluirConta-f4N_UXqt.js","assets/PaginaHoje-xryLdBi3.js","assets/PaginaImprimirFicha-YwfxTEYq.js","assets/PaginaInicio-ChykMl0U.js","assets/PaginaInstalar-DEShj7F8.js","assets/PaginaMarca-BOFLxBnJ.js","assets/PaginaMeuCadastro-3qNboaZn.js","assets/PaginaMeusPedidos-Bm5uHLDf.js","assets/PaginaModeloAnamnese-BiIW3nWe.js","assets/PaginaNovaEvolucao-sGxPKRqq.js","assets/PaginaNovaSenha-4V5Fs6Sf.js","assets/PaginaNovoPedido-CJOADoJp.js","assets/PaginaPaciente-fE41riw9.js","assets/PaginaPacientes-BwHmgq6R.js","assets/PaginaPedido-BwYYRddU.js","assets/PaginaPlano-ePVI5N8v.js","assets/PaginaPrimeiroAcesso-B6vfit4n.js","assets/PaginaQuadro-CADkTv-A.js","assets/PaginaRecebimentos-CoTiX7AI.js","assets/PaginaRespostas-Dc4_HroL.js","assets/Pix-CPZMY-GD.js","assets/PrecoDoRemedio-BDOKVWOL.js","assets/Recorte-VImBy8Zl.js","assets/Renovacoes-BoRxtbaf.js","assets/SeletorDeArquivos-B_IE-5V2.js","assets/SeletorDeTema-e6EKJowq.js","assets/anamnese-DcJodR5s.js","assets/aparelho-DyXlkMBj.js","assets/arrow-left-w4-R-3uk.js","assets/arrow-right-Cyn_ez1v.js","assets/arrow-up-Dfe5UYe-.js","assets/badge-check-BpsCU_8w.js","assets/bell-ring-BUmL9lnI.js","assets/busca-DyXzu7gy.js","assets/cadeado-BeJJxafW.js","assets/calendar-check-2-CwDLt5rt.js","assets/calendar-days-BsUsp1bd.js","assets/calendar-plus-Dq6WQ4Ak.js","assets/check-DM-S_37a.js","assets/chevron-down-C_xP4ztG.js","assets/chevron-right-DQAOoe6-.js","assets/clipboard-list-D1e-dWXu.js","assets/clock-DxjyWDBs.js","assets/consultas-D1mwGKD8.js","assets/consultorio-C8zPTJL7.js","assets/consultorio-D-GSYEuA.js","assets/copy-BKZGVD-P.js","assets/credit-card-BLCO4yTD.js","assets/cupom-BNqmkwRz.js","assets/dados-DB2w6IiN.js","assets/dados-o1kXFYlQ.js","assets/dados-oq_Wutnj.js","assets/dados-xXAsdBsd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-xY_Vk7Vt.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-kyoRndyR.js","assets/erros-4IqpVRaC.js","assets/external-link-BLd9G648.js","assets/faceId-C15Kv8zB.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Duvr8xgK.js","assets/file-text-COuzmuTL.js","assets/flask-conical-dqaowLi_.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DObZEyFs.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Cfohy6b_.js","assets/index-C7ugciA5.js","assets/index-D-jIL5A5.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-uhCSpTrG.js","assets/linkDoPaciente-RJhn0HXP.js","assets/lock-keyhole-D2E7j7m1.js","assets/mail-BSjTziy3.js","assets/map-pin-0VAjJPFU.js","assets/message-circle-BxV2PLzM.js","assets/minus-Bjg6bse6.js","assets/modulo-D5uGvT-4.js","assets/origem-DjewOOJf.js","assets/pecas-Cg1QAtkS.js","assets/pen-line-DuvotYb9.js","assets/perguntas-Bic1ukDq.js","assets/phone-CAqKamE2.js","assets/pill-DooZnsNH.js","assets/planos-mfBR-RoT.js","assets/play-CgizL5wy.js","assets/plus-B46TAulC.js","assets/precos-DasnqQ4p.js","assets/rascunho-CI8OZNXE.js","assets/regras-BdjMJEgx.js","assets/regras-Dxt7MHSY.js","assets/regras-do-pedido-BEsREczf.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-BCY5DM6B.js","assets/saude-DasbRJgk.js","assets/search-TUoEnO-O.js","assets/search-x-BLcS8Fpj.js","assets/servidor-BqxtpIbK.js","assets/servidor-CkKyJDW4.js","assets/servidor-DMxSyAeu.js","assets/sessao-Bh53-srj.js","assets/share-2-Cd2en3fq.js","assets/share-CrJpXbHn.js","assets/shield-check-BDDJpBfT.js","assets/situacao-Duh8mrzp.js","assets/src-7EvCXacR.js","assets/ticket-percent-Cu-k472f.js","assets/tipos-BjnhuzXN.js","assets/transicao-D9pbMs0O.js","assets/trash-KK13PR7d.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DdO5Wotl.js","assets/user-round-DN7vnBEV.js","assets/users-round-BwbE-xj7.js","assets/x-Ag5GP16x.js"];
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
