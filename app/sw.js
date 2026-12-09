// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "f3a75a1bbc97";
const ARQUIVOS = ["assets/AreaDaEquipe-BxK33hgs.js","assets/Avatar-B_xzrkw1.js","assets/Baloes-BfVuPtIQ.js","assets/BioDoMedico-CRlGAhjv.js","assets/BlocoConferir-on-A6KVd.js","assets/Campo-BAV7GGW1.js","assets/CampoRemedio-CLZJ5LN7.js","assets/CartaoDeAvisos-JcFjJQ5R.js","assets/Contador-ChwMs_K-.js","assets/Etapas-b37CX7f0.js","assets/FaixaDaSemana-wPOhk2aW.js","assets/FichaDoPedido-GAOrvvl0.js","assets/Folha-vfg_4s3E.js","assets/FormularioDaAnamnese-CVFi-r2Y.js","assets/InicioDoConsultorio-jkfRBYg4.js","assets/Interruptor-BbKTSunt.js","assets/MolduraComFoto-B46Ga5IY.js","assets/MolduraPainel-Cem3otZ_.js","assets/PaginaAcompanhar-D2mxuWm-.js","assets/PaginaAgenda-o880QwI_.js","assets/PaginaAmostra-ChKE3MEK.js","assets/PaginaAnamnese-DyEGT35z.js","assets/PaginaAnamneseGeral-Uu77CuiY.js","assets/PaginaBio-X13c-lkC.js","assets/PaginaCadastro-CeaXzHoA.js","assets/PaginaConfiguracoes-BIK8HnWi.js","assets/PaginaConvite-BOxk8jUk.js","assets/PaginaCriarConta-BS7zcvVQ.js","assets/PaginaDoMemed-BndZOOtV.js","assets/PaginaDocpede-Q--tnddO.js","assets/PaginaEntrar-CEO3bNfS.js","assets/PaginaEquipe-DPelHecd.js","assets/PaginaEsqueciSenha-BJhCk7UQ.js","assets/PaginaExcluirConta-Cuf9399r.js","assets/PaginaHoje-BtV8QDoL.js","assets/PaginaImprimirFicha-CA-zg5_l.js","assets/PaginaInicio-C9vyfRWX.js","assets/PaginaInstalar-DO9VQ5Iu.js","assets/PaginaMarca-CdOHdOvc.js","assets/PaginaMeuCadastro-Dpol2xdC.js","assets/PaginaMeusPedidos-CK6rlbbT.js","assets/PaginaModeloAnamnese-kwrnnpuf.js","assets/PaginaNovaEvolucao-NABmXvQV.js","assets/PaginaNovaSenha-B9eN16Kz.js","assets/PaginaNovoPedido-cJ-Bg6wN.js","assets/PaginaPaciente-9P3UtWd4.js","assets/PaginaPacientes-vkhGfwXt.js","assets/PaginaPedido-BK_t4A2j.js","assets/PaginaPlano-BfUKGVqf.js","assets/PaginaPrimeiroAcesso-EL9C2Xfu.js","assets/PaginaQuadro-2O4R1Xk-.js","assets/PaginaRecebimentos-w1URMFVS.js","assets/PaginaRespostas-BLOuB-Uh.js","assets/Pix-D4lsdQxz.js","assets/PrecoDoRemedio-DKPcrBYA.js","assets/Recorte-DAyDKF3O.js","assets/Renovacoes-D1kBv6bW.js","assets/SeletorDeArquivos-Dg1Aikv2.js","assets/SeletorDeTema-Dyrt0Z0W.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CxmwPHtR.js","assets/arrow-right-hWff4Wfk.js","assets/arrow-up-CXGpYZ32.js","assets/badge-check-7Z0ZrdzB.js","assets/bell-ring-wu56oOZ0.js","assets/busca-C3KFsSQp.js","assets/cadeado-DZCdeNIA.js","assets/calendar-check-2-D8Cby97I.js","assets/calendar-days-DTFlmDNR.js","assets/calendar-plus-Bl9ylG2E.js","assets/check-OMl-9WaF.js","assets/chevron-down-DSfmb4F6.js","assets/chevron-right-cv7qDiqS.js","assets/clipboard-list-DrM8OLm7.js","assets/clock-DS2Uss_F.js","assets/consultas-D3MdAQJp.js","assets/consultorio-DIgsQoQ-.js","assets/consultorio-woMapXGO.js","assets/copy-DVzNfQ7Q.js","assets/credit-card-CcxqVrLO.js","assets/cupom-CuROrmN-.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/dados-PsE59Sq7.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-BCjU6WIz.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DW_xpNkZ.js","assets/erros-BbF-xp0Y.js","assets/external-link-DZ2voK8h.js","assets/faceId-C5_N_6BF.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C-__oi5f.js","assets/file-text-DoPv6qtP.js","assets/flask-conical-JrnA7uzO.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CeyXq73K.js","assets/imagem-Cw0ri5E6.js","assets/inbox-AoULKnOe.js","assets/index-D-jIL5A5.css","assets/index-thXuGnh1.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-CIYmxTsm.js","assets/linkDoPaciente-DYRXSvll.js","assets/lock-keyhole-DFHQbsVm.js","assets/mail-CPblSiiC.js","assets/map-pin-CusRcGP4.js","assets/message-circle-Dpkr7-fo.js","assets/minus-D6HpYl1J.js","assets/modulo-Ba1ye-m6.js","assets/origem-DBU1ACP2.js","assets/pecas-BWVNHuRo.js","assets/pen-line-CDSNu89P.js","assets/perguntas-Bic1ukDq.js","assets/phone-BxmGONW2.js","assets/pill-zPm9pEIX.js","assets/planos-mfBR-RoT.js","assets/play-CmxQSSK-.js","assets/plus-CqYRLK-b.js","assets/precos-DasnqQ4p.js","assets/rascunho-DmJB40Jy.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-DhH4sR8D.js","assets/saude-BJ5sHXNq.js","assets/search-82LF5a_p.js","assets/search-x-7WOM-j5C.js","assets/servidor-B8jUhj8u.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DVXRo0rc.js","assets/sessao-DBixQHhx.js","assets/share-2-BHzPVhRm.js","assets/share-BibdHSWI.js","assets/shield-check-hN0EBaw-.js","assets/situacao-Duh8mrzp.js","assets/src-DJ76GgYZ.js","assets/ticket-percent-DGOkKzsX.js","assets/tipos-BjnhuzXN.js","assets/transicao-BrVjoWpQ.js","assets/trash-DLc69YqF.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Aakmo_Ph.js","assets/user-round-DL_D02JN.js","assets/users-round-Jn4tjiVa.js","assets/x-CtDbex3k.js"];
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
