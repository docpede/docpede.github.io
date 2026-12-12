// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "08d2c516b495";
const ARQUIVOS = ["assets/AreaDaEquipe-iXWFrKbf.js","assets/Avatar-D9_o5lZS.js","assets/Baloes-BIzvLZpc.js","assets/BioDoMedico-DJAdbXy-.js","assets/BlocoConferir-Dtq2FhhL.js","assets/Campo-CtaX_YhG.js","assets/CampoRemedio-CbC9WTP6.js","assets/CartaoDeAvisos-Fi1ro7hK.js","assets/Contador-Ba4Ys-tv.js","assets/Etapas-BRiLOKiS.js","assets/FaixaDaSemana-DB1ednDn.js","assets/FichaDoPedido-cLjbkWiV.js","assets/Folha-BQWR3wVL.js","assets/FormularioDaAnamnese-B8LFrN-G.js","assets/InicioDoConsultorio-DhbSmaq-.js","assets/Interruptor-BPBiIkGQ.js","assets/MolduraComFoto-CXCQAJLv.js","assets/MolduraPainel-DfxFCt9p.js","assets/PaginaAcompanhamento-Cy3zzEH7.js","assets/PaginaAcompanhar-XV0-0X11.js","assets/PaginaAgenda-Dk8g0fIs.js","assets/PaginaAmostra-CK6v9iVH.js","assets/PaginaAnamnese-UZWnrplR.js","assets/PaginaAnamneseGeral-D7hUa5wR.js","assets/PaginaBio-CIPvXTpA.js","assets/PaginaCadastro-mwuuDLi8.js","assets/PaginaConfiguracoes-CLoo5NTv.js","assets/PaginaConvite-DCln0hbK.js","assets/PaginaCriarConta-CSD8-kA5.js","assets/PaginaDoMemed-B68pWlHK.js","assets/PaginaDocpede-CFKdPBVF.js","assets/PaginaEntrar-wsRRIFK3.js","assets/PaginaEquipe-DlPlzikR.js","assets/PaginaEsqueciSenha-B4O1F-m8.js","assets/PaginaExcluirConta-BSjMRoeV.js","assets/PaginaHoje-C0hSIgHD.js","assets/PaginaImprimirFicha-BYAli786.js","assets/PaginaInicio-BOnN3364.js","assets/PaginaInstalar-COkKlvRU.js","assets/PaginaMarca-B2IVQoRm.js","assets/PaginaMeuCadastro-Ct-l1XAy.js","assets/PaginaMeusPedidos-e39uDsRm.js","assets/PaginaModeloAnamnese-DoQf8Ll3.js","assets/PaginaNovaEvolucao-dhxgLsOW.js","assets/PaginaNovaSenha-C3ACoEGJ.js","assets/PaginaNovoPedido-D8S3ZGIR.js","assets/PaginaPaciente-CBJ7E09O.js","assets/PaginaPacientes-CcKXFPbQ.js","assets/PaginaPedido-Bg-Wq3tS.js","assets/PaginaPlano-D-oilzSO.js","assets/PaginaPrimeiroAcesso-DHzG1hJY.js","assets/PaginaQuadro-C3Qs7-55.js","assets/PaginaRecebimentos-DWu19A1z.js","assets/PaginaRespostas-Cv_XEBbx.js","assets/Pix-DhudfCUG.js","assets/PrecoDoRemedio-kVVDWgsg.js","assets/Recorte-Dh2OjYLc.js","assets/Renovacoes-D2MBKv-v.js","assets/SeletorDeArquivos-Duat8CEE.js","assets/SeletorDeTema-DMbwJxJ3.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-BzyRD6FY.js","assets/arrow-right-RcdwrgYp.js","assets/arrow-up-DB5CYRoG.js","assets/badge-check-6zFsS5uG.js","assets/bell-ring-Cgw6M2VL.js","assets/busca-DSQxnMHo.js","assets/cadeado-D4NnBJce.js","assets/calendar-check-2-axfRI0V1.js","assets/calendar-days-DY97_88i.js","assets/calendar-plus-vz0L3wmI.js","assets/calendar-sync-CXgRWgj3.js","assets/check-BeZ-ZK1_.js","assets/chevron-down-kolr2F22.js","assets/chevron-right-CWnTKm6w.js","assets/clipboard-list-CRwbyVlz.js","assets/clock-YMS2Om7H.js","assets/consultas-D3MdAQJp.js","assets/consultorio--6yj9FlK.js","assets/consultorio-5aTE_FyP.js","assets/copy-DvqsvF5F.js","assets/credit-card-CRLaotY3.js","assets/cupom-BNqmkwRz.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DNr0mf6s.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-WIAKYwiP.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-nXnxiSG7.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B_tvGE25.js","assets/erros-BbF-xp0Y.js","assets/external-link-CgkCPs5Q.js","assets/faceId-CnwSHejf.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-sun--2bo.js","assets/flask-conical-CxhiisTY.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BNcFuXcn.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DxYP9O00.js","assets/index-CRzy-W9a.css","assets/index-DU4N-Ew5.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-D04wMbmu.js","assets/linkDoPaciente-BKDwkxgF.js","assets/lock-keyhole-CatjhM3-.js","assets/mail-Bw0lvvqN.js","assets/map-pin-ByPVSnU9.js","assets/message-circle-BGgeXfvz.js","assets/minus-DNgPRxsy.js","assets/modulo-DYoh_M-D.js","assets/origem-DjewOOJf.js","assets/pecas-B94GlZ28.js","assets/pen-line-B15M5jKR.js","assets/perguntas-Bic1ukDq.js","assets/phone-37ZZpVa9.js","assets/pill-Bkmygbg4.js","assets/planos-mfBR-RoT.js","assets/play-y6cbfnyS.js","assets/plus-DyB8eMgM.js","assets/precos-DasnqQ4p.js","assets/rascunho-DsUTaWM2.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CWVOOR_H.js","assets/saude-BagenA2I.js","assets/search-CD9kKcXt.js","assets/search-x-D6MqMC-f.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DNjOp6-l.js","assets/servidor-S9oQl5Eo.js","assets/sessao-skOzlXGH.js","assets/share-2-DHtSMxDu.js","assets/share-BRAHZPq1.js","assets/shield-check-DqYaOrN5.js","assets/situacao-Duh8mrzp.js","assets/src-5iRayiqI.js","assets/ticket-percent-DFL5a0yk.js","assets/tipos-BjnhuzXN.js","assets/transicao-B2rbLTW4.js","assets/trash-C3kx2_P3.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BD-HmBco.js","assets/user-round-iDXTYXsM.js","assets/users-round-DUT_BJ9V.js","assets/x-9nz8QuLQ.js"];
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
