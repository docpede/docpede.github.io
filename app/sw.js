// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "ba69b3233f83";
const ARQUIVOS = ["assets/AreaDaEquipe-BlC_Eopo.js","assets/Avatar-DS08b7o5.js","assets/Baloes-l3tYGtVy.js","assets/BioDoMedico-BRMvEQCs.js","assets/BlocoConferir-CUo7o-AE.js","assets/Campo-RGgzcfAO.js","assets/CampoRemedio-BWYlt-hJ.js","assets/CartaoDeAvisos-By-oDNCY.js","assets/Contador-Bvgjp3Mi.js","assets/Etapas-H6-ojzcB.js","assets/FaixaDaSemana-BK4sDg10.js","assets/FichaDoPedido-CKSRHRlI.js","assets/Folha-R2T-3fbO.js","assets/FormularioDaAnamnese-b20an7X4.js","assets/InicioDoConsultorio-B6kaOKT0.js","assets/Interruptor-BlXWNvQp.js","assets/MolduraComFoto-DFBNsVLL.js","assets/MolduraPainel-BLsnE6Lx.js","assets/PaginaAcompanhar-D4e-BtHw.js","assets/PaginaAgenda-Dtp8EAqs.js","assets/PaginaAmostra-CG3FDHCs.js","assets/PaginaAnamnese-I-3KNZOk.js","assets/PaginaAnamneseGeral-B8O26P_d.js","assets/PaginaBio-B5y2sHl0.js","assets/PaginaCadastro-COgju88Z.js","assets/PaginaConfiguracoes-Bj2e37Qb.js","assets/PaginaConvite-Ca4DjTxc.js","assets/PaginaCriarConta-DLqcwu2Y.js","assets/PaginaDoMemed-BKHbq_1q.js","assets/PaginaEntrar-CBNYTnk7.js","assets/PaginaEquipe-C6poaQuP.js","assets/PaginaEsqueciSenha-ByCYWqet.js","assets/PaginaExcluirConta-CzbuOJYf.js","assets/PaginaHoje-BqnF-qGs.js","assets/PaginaImprimirFicha-B1jXPQWF.js","assets/PaginaInicio-yZeDKf-o.js","assets/PaginaInstalar-DdVnW_u2.js","assets/PaginaMarca-lKdqU44D.js","assets/PaginaMeuCadastro-DRwRZ6dR.js","assets/PaginaMeusPedidos-BNcY_nsl.js","assets/PaginaModeloAnamnese-Q3wCXYD-.js","assets/PaginaNovaEvolucao-j6NLVtPQ.js","assets/PaginaNovaSenha-BABj_WTh.js","assets/PaginaNovoPedido-CnpL6TZG.js","assets/PaginaPaciente-NsjIt08N.js","assets/PaginaPacientes-m2s6TEMp.js","assets/PaginaPedido-6bNPKmX6.js","assets/PaginaPlano-0JX-nj9a.js","assets/PaginaPrimeiroAcesso-BxT5kIVI.js","assets/PaginaQuadro-CG8a8NxS.js","assets/PaginaRecebimentos-CG-LGyem.js","assets/PaginaRespostas-CmVgvJRh.js","assets/Pix-QpqOn88_.js","assets/PrecoDoRemedio-CjUC9nQ7.js","assets/Recorte-C5WfgTvM.js","assets/SeletorDeArquivos-Dp4oVEa5.js","assets/SeletorDeTema-BKU_vVGa.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-B2SZt5J0.js","assets/arrow-right-IYfTZhkZ.js","assets/arrow-up-D8mbJyue.js","assets/bell-ring-CR4ZfYMO.js","assets/busca-e_gWp7NF.js","assets/cadeado-BS_Cq6k4.js","assets/calendar-days-Dc4mLXQ-.js","assets/check-BGM-6ygW.js","assets/chevron-down-Bobtkx_F.js","assets/chevron-right-C9RVmoSm.js","assets/clipboard-list-DOxU7lib.js","assets/clock-BxFsvR7M.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BrNmu8lQ.js","assets/consultorio-D7gEgcSO.js","assets/copy-Bal1a5BD.js","assets/credit-card-C5pbtqvu.js","assets/dados-B6gThPb3.js","assets/dados-D1u6lilK.js","assets/dados-DQQqz1u9.js","assets/dados-DozpqVis.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-vHDV4r9U.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-27Vrv5HI.js","assets/erros-BbF-xp0Y.js","assets/external-link-B97MmUI6.js","assets/faceId-C6eobt4Y.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D0yxB8ik.js","assets/file-text-CC9PoEQG.js","assets/flask-conical-DpRJK9T2.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DVsm2rV6.js","assets/imagem-Cw0ri5E6.js","assets/inbox-I1LqdYXV.js","assets/index-C_dTzw4g.js","assets/index-D06JvK5i.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DqVFYuPI.js","assets/linkDoPaciente-C4SRO86u.js","assets/lock-keyhole-HSWL7fFR.js","assets/map-pin-BWsUsopq.js","assets/message-circle-h1MYPpaW.js","assets/minus-B-btc1bI.js","assets/modulo-D4qaN7g6.js","assets/pecas-D--GGiUu.js","assets/pen-line-DBOi9ncN.js","assets/perguntas-Bic1ukDq.js","assets/phone-EHv9IZJX.js","assets/pill-Cv1xvagl.js","assets/planos-DlD7JrO1.js","assets/plus-Db_74jmo.js","assets/rascunho-CGkUaI_q.js","assets/regras-CA54reYL.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-Bpo2Rw2G.js","assets/saude-B8R4Hwlp.js","assets/search--DmTuoEg.js","assets/search-x-CJNvjafd.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CZr5mb1I.js","assets/servidor-Cvi2pVM0.js","assets/sessao-BpYsrw8x.js","assets/share-2-CPyZ5Kcq.js","assets/share-2E8txqyX.js","assets/shield-check-DtvXZhjn.js","assets/situacao-Duh8mrzp.js","assets/src-RBetl3UX.js","assets/tipos-BjnhuzXN.js","assets/transicao-C8xDNwVo.js","assets/trash-DdpTF3PL.js","assets/ufs-CNOcWzD_.js","assets/user-plus-3VbXi4Oo.js","assets/user-round-Lw-xGvYu.js","assets/users-round-DKJSD-c-.js","assets/x-CmOTIXCs.js"];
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
