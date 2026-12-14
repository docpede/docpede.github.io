// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "948b87f6f0c6";
const ARQUIVOS = ["assets/AreaDaEquipe-1rdH45-q.js","assets/Avatar-SS_JMquE.js","assets/Baloes-BbCjnnrj.js","assets/BioDoMedico-DV6S-tmC.js","assets/BlocoConferir-BMbtDLI-.js","assets/CaixaDePresente-BB6300aW.js","assets/Campo-0dITBiNN.js","assets/CartaoDeAvisos-B_xKTbwV.js","assets/CartaoVisual-CwlP_dFu.js","assets/Contador-CgCd8Kcj.js","assets/Etapas-DkpcGD01.js","assets/FaixaDaSemana-CN4d1PO7.js","assets/FichaDoPedido-ClYTDA8c.js","assets/Folha-BvkR9cLn.js","assets/FormularioDaAnamnese-BcFULYE7.js","assets/IconesDoMenu-CElchItw.js","assets/InicioDoConsultorio-YAenPICg.js","assets/Interruptor-DiY3fqgI.js","assets/IrParaOPainel-56882JYj.js","assets/MolduraComFoto-CCfTcmm2.js","assets/MolduraPainel-DyAW0Trw.js","assets/PaginaAcompanhamento-Ca9Mkcbx.js","assets/PaginaAcompanhar-Di9ph27s.js","assets/PaginaAgenda-BvQ-u2n7.js","assets/PaginaAmostra-CkHnf_rH.js","assets/PaginaAnamnese-DSJD1XzE.js","assets/PaginaAnamneseGeral-Dw10hQMP.js","assets/PaginaAssinar-DBdG846s.js","assets/PaginaBio-BKLiUp27.js","assets/PaginaCadastro-DOoZ7wi_.js","assets/PaginaConfiguracoes-D9HQlYc0.js","assets/PaginaConvite-CZHjYO17.js","assets/PaginaCriarConta-DENyHByN.js","assets/PaginaDoMemed-CUIJg0Ld.js","assets/PaginaEntrar-282wqSjB.js","assets/PaginaEquipe-XZ1X3es1.js","assets/PaginaEsqueciSenha-PrfiXctC.js","assets/PaginaExcluirConta-ytYxuAEF.js","assets/PaginaHoje-D9iV1RZ8.js","assets/PaginaImprimirFicha-DT5B0ff5.js","assets/PaginaInicio-hDPUdrA5.js","assets/PaginaInstalar-DfZcazKc.js","assets/PaginaMarca-B4gQG60J.js","assets/PaginaMeuCadastro-DtdDwfVX.js","assets/PaginaMeusPedidos-iR_VeFun.js","assets/PaginaModeloAnamnese-B3Bk55TG.js","assets/PaginaNatal-B_Wz2XqA.js","assets/PaginaNovaEvolucao-CzR4aHiY.js","assets/PaginaNovaSenha-B1JF2COP.js","assets/PaginaNovoPedido-BACJPTGh.js","assets/PaginaPaciente-Xkc1nsOJ.js","assets/PaginaPacientes-BRRsqXDe.js","assets/PaginaPedido-ByQCGxYu.js","assets/PaginaPlano-BOL1emOT.js","assets/PaginaPrimeiroAcesso-CJ7kVD7-.js","assets/PaginaQuadro-yhl9VW2m.js","assets/PaginaRecebimentos-XNI5HnA1.js","assets/PaginaRespostas-BGBxgEeG.js","assets/PrecoDoRemedio-C4aUoDCb.js","assets/Recorte-QAbZid2-.js","assets/Renovacoes-CAt3dJyE.js","assets/SeletorDeArquivos-D3jISC5N.js","assets/SeletorDeTema-DkRIFH6p.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-6cHE68qX.js","assets/arrow-right-CtsUSL--.js","assets/arrow-up-Dql7Uxhj.js","assets/bell-ring-D5ImJ1yP.js","assets/browser-Dj0MFofn.js","assets/busca-CNpazjlt.js","assets/cadeado-BZ7-HK7v.js","assets/calendar-check-2-t-xydg6M.js","assets/calendar-plus-DXxRX4f3.js","assets/check-CbYDMQho.js","assets/chevron-down-CH8mb6N2.js","assets/chevron-right-DDV13U1N.js","assets/clipboard-list-BYju2-8k.js","assets/clock-rjwjGWVE.js","assets/consultas-D3MdAQJp.js","assets/consultorio-DUIxPxbp.js","assets/consultorio-DfSu6767.js","assets/copy-Bwvzjp7J.js","assets/credit-card-D4OV3MuC.js","assets/dados-Atp2qP5g.js","assets/dados-BFz3d3DS.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-W_lhFXHD.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-C8NcPkvo.js","assets/documentos-DNrZb4V2.js","assets/download-CRCOBoDv.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BjprHFxL.js","assets/erros-BbF-xp0Y.js","assets/external-link-JEQhej-b.js","assets/eye-off-BFQPfSkk.js","assets/faceId-B5LgQ_cs.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-CGDdiTv3.js","assets/flask-conical-DDFtLjkY.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-SNpX9Saw.js","assets/guardas-DnhRLLiB.js","assets/hoje-o2UoSMqb.js","assets/image-DrknZB28.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DQmLZPR4.js","assets/index-DkMNJj_k.css","assets/index-DogibhB8.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-8ocQqK88.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-BYIRfWFV.js","assets/linkDoPaciente-B6MVXjO1.js","assets/lock-ByUn9vMN.js","assets/lock-keyhole-mqErKxwJ.js","assets/map-pin-Cr8tO61P.js","assets/message-circle-Yn4FExhQ.js","assets/minus-CyKmkmOT.js","assets/modulo-bPfBTDdF.js","assets/origem-B2q1Y_YV.js","assets/pecas-P-U4_-9i.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-P3-jvF3T.js","assets/perguntas-Bic1ukDq.js","assets/phone-DzOMhSOz.js","assets/pill-CcdwTr47.js","assets/planos-D7TXMdCM.js","assets/plus-CG44nSim.js","assets/precos-DasnqQ4p.js","assets/presente-E-VPg1Gb.js","assets/rascunho-DUmAEmg3.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-D2NALSTU.js","assets/rotate-ccw-N0SaFrLo.js","assets/saude-D2v3N4qT.js","assets/search-BvTCak-J.js","assets/search-x-0NZRoWZj.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CploEGqG.js","assets/servidor-DRA-uMAM.js","assets/sessao-DFg5o-4v.js","assets/share-2-76D2mRzF.js","assets/share-CtIEpjMw.js","assets/shield-check-CBHqSk-b.js","assets/situacao-Duh8mrzp.js","assets/smartphone-DwpZNj_h.js","assets/src-3-iLY5mx.js","assets/tag-BorVb2uw.js","assets/tipos-BjnhuzXN.js","assets/transicao-C9QrmP6X.js","assets/trash-Kw7nRFVm.js","assets/ufs-CNOcWzD_.js","assets/upload-D_4xfPje.js","assets/user-plus-ugGAIh2R.js","assets/x-COpFfNcq.js"];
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
