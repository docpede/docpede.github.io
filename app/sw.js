// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "b1722914d06a";
const ARQUIVOS = ["assets/AreaDaEquipe-ycOc-5GU.js","assets/Avatar-CsRDyxy4.js","assets/Baloes-bFDxty-V.js","assets/BioDoMedico-DO2PgEBk.js","assets/BlocoConferir-Czgw_3ao.js","assets/CaixaDePresente-aF2nGLaG.js","assets/Campo-DgzypvN9.js","assets/CartaoDeAvisos-D5yQNHYX.js","assets/Contador-BV_7jVT_.js","assets/Etapas-D4_ywMeu.js","assets/FaixaDaSemana-DxUEsMW7.js","assets/FichaDoPedido-DA7bAZQL.js","assets/Folha-DYcviryG.js","assets/FormularioDaAnamnese-CiEs0IyI.js","assets/InicioDoConsultorio-qhFA_QF8.js","assets/Interruptor-CitIZg8c.js","assets/IrParaOPainel-BbIl7_Y5.js","assets/MolduraComFoto-eLFFMwp2.js","assets/MolduraPainel-AhWz-dm4.js","assets/PaginaAcompanhamento-B2dogDR2.js","assets/PaginaAcompanhar-Bjef3tR9.js","assets/PaginaAgenda-CJNP-_ry.js","assets/PaginaAmostra-BoJmOU5-.js","assets/PaginaAnamnese-VaqUf4f9.js","assets/PaginaAnamneseGeral-CplliZIN.js","assets/PaginaAssinar-Dbh_73u1.js","assets/PaginaBio-DmMR3idE.js","assets/PaginaCadastro-DB3nANJ1.js","assets/PaginaConfiguracoes-BU-A4x87.js","assets/PaginaConvite-BWVfL6nz.js","assets/PaginaCriarConta-Cz_p-rIF.js","assets/PaginaDoMemed-DtV8wDS9.js","assets/PaginaEntrar-BVqD0Axv.js","assets/PaginaEquipe-4D7rCN6Q.js","assets/PaginaEsqueciSenha-BIhz52Eu.js","assets/PaginaExcluirConta-BrV2G1iB.js","assets/PaginaHoje-xfbunG1X.js","assets/PaginaImprimirFicha-DvUuradR.js","assets/PaginaInicio-BIKKVfdY.js","assets/PaginaInstalar-16b7Kemu.js","assets/PaginaMarca-B6iguhTL.js","assets/PaginaMeuCadastro-DQmHoLYG.js","assets/PaginaMeusPedidos-Pxrs4xVa.js","assets/PaginaModeloAnamnese-BS8lzX-Q.js","assets/PaginaNatal-CdQAJ6ty.js","assets/PaginaNovaEvolucao-CEMDvpya.js","assets/PaginaNovaSenha-CdRAOLta.js","assets/PaginaNovoPedido-CtaQztXg.js","assets/PaginaPaciente-CkWP8Chp.js","assets/PaginaPacientes-DT1A7Wte.js","assets/PaginaPedido-Jf7oWXsR.js","assets/PaginaPlano-DnmC2FVh.js","assets/PaginaPrimeiroAcesso-CIBrGc_Q.js","assets/PaginaQuadro-CGSnespC.js","assets/PaginaRecebimentos-BImGDWHu.js","assets/PaginaRespostas-CyyqZT3F.js","assets/Pix-CzcrWHL2.js","assets/PrecoDoRemedio-D4RSzw6k.js","assets/Recorte-CiuB9Oeu.js","assets/Renovacoes-Dh2n9HhF.js","assets/SeletorDeArquivos-CVIkD729.js","assets/SeletorDeTema-FMt2bWA0.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-ByX3WOPH.js","assets/arrow-right-Csl6qH9U.js","assets/arrow-up-DtTIMa0U.js","assets/bell-ring-Dg4vItIm.js","assets/browser-Dj0MFofn.js","assets/busca-CspbptGK.js","assets/cadeado-BSXeIHWI.js","assets/calendar-check-2-Jmz6k-aY.js","assets/calendar-plus-ClsrnQma.js","assets/check-Cp5lMb_n.js","assets/chevron-down-CoLeXVWN.js","assets/chevron-right-BCbUSlCr.js","assets/clipboard-list-S_nxusWX.js","assets/clock-DevvOQxj.js","assets/consultas-D3MdAQJp.js","assets/consultorio-DK9Oc0EC.js","assets/consultorio-jQC3okxj.js","assets/copy-BdXqUyxH.js","assets/credit-card-CWghg5WN.js","assets/dados-BFz3d3DS.js","assets/dados-By0BUKtO.js","assets/dados-CHx3mxc5.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-DkQVrtXU.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-C8NcPkvo.js","assets/documentos-DNrZb4V2.js","assets/download-CDrn6_J-.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CqZ-XZ-U.js","assets/erros-BbF-xp0Y.js","assets/external-link-H_DXT3Mu.js","assets/eye-off-Doj1ehW-.js","assets/faceId-D9OlJKtq.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-C-hLaqMq.js","assets/flask-conical-B0dwSSKA.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-DRP1C6rB.js","assets/guardas-APqxUyNg.js","assets/hoje-o2UoSMqb.js","assets/image-dwSFfehX.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BvN5MkAy.js","assets/index-BEGuy_CK.css","assets/index-Dwi8WVZj.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DJphP2Ym.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-DzdYHzwa.js","assets/linkDoPaciente-BZD0dXA1.js","assets/lock-keyhole-CqKG7fTy.js","assets/map-pin-DQPUt9lk.js","assets/message-circle-B_KMsKT1.js","assets/minus-BPXO1Uv2.js","assets/modulo-DWUJZDdv.js","assets/origem-B2q1Y_YV.js","assets/pecas-COxlzSQ9.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-BDBWipbs.js","assets/perguntas-Bic1ukDq.js","assets/phone-CG-ACPdi.js","assets/pill-DmmTHUvQ.js","assets/planos-D7TXMdCM.js","assets/plus-BAyMQ_pb.js","assets/precos-DasnqQ4p.js","assets/presente-tU8oZHG9.js","assets/rascunho-CAyB63DF.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-C3uFRgOS.js","assets/rotate-ccw-C-276qdZ.js","assets/saude-D2v3N4qT.js","assets/search-DLzIRIcN.js","assets/search-x-CKIOuvuO.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-Bcd6I6XA.js","assets/servidor-u4dKXzh3.js","assets/sessao-KS5O1H3d.js","assets/share-2-DimdqQDC.js","assets/share-BfdYKCPA.js","assets/shield-check-_cwPjr97.js","assets/situacao-Duh8mrzp.js","assets/smartphone-DMtN9WpF.js","assets/src-BA6CcYF1.js","assets/tag-DV9GvAp7.js","assets/tipos-BjnhuzXN.js","assets/transicao-B6arXWxw.js","assets/trash-C-oSRzaR.js","assets/ufs-CNOcWzD_.js","assets/upload-Tk8dlwSI.js","assets/user-plus-COBTPgi_.js","assets/x-uiToIed1.js"];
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
