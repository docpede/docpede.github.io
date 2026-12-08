// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "cff04451bafe";
const ARQUIVOS = ["assets/AreaDaEquipe-yzTXzpHX.js","assets/Avatar-BN4MxZ0I.js","assets/Baloes-DVwNTM0p.js","assets/BioDoMedico-Ckj5cqjA.js","assets/BlocoConferir-FPEZOWWh.js","assets/Campo-CMRTcAnF.js","assets/CampoRemedio-BtuW6jNN.js","assets/CartaoDeAvisos-o2LWjjn9.js","assets/Contador-ZuYlfKms.js","assets/Etapas-Dbzh0xOU.js","assets/FaixaDaSemana-CTVbjGUo.js","assets/FichaDoPedido-D4LnAyMU.js","assets/Folha-WzEFb40C.js","assets/FormularioDaAnamnese-CDdy7lEr.js","assets/InicioDoConsultorio-DN1QrCbd.js","assets/Interruptor-BqhJxSr6.js","assets/MolduraComFoto-D6n7fb2T.js","assets/MolduraPainel-CoDgZ4qE.js","assets/PaginaAcompanhar-BMzyT2d8.js","assets/PaginaAgenda-CkBIVXu9.js","assets/PaginaAmostra-C-WtM41F.js","assets/PaginaAnamnese-CnbADUhT.js","assets/PaginaAnamneseGeral-Io24AGzn.js","assets/PaginaBio-BM3PBM2J.js","assets/PaginaCadastro-D85Y2w_4.js","assets/PaginaConfiguracoes-C4tUAw31.js","assets/PaginaConvite-CYiBNWFk.js","assets/PaginaCriarConta-B9TqsTN7.js","assets/PaginaDoMemed-Cflzhhm_.js","assets/PaginaEntrar-BKebP72v.js","assets/PaginaEquipe-BGUSNKTk.js","assets/PaginaEsqueciSenha-DmCpeH8b.js","assets/PaginaExcluirConta-DoU8OCcP.js","assets/PaginaHoje-0tJf755M.js","assets/PaginaImprimirFicha-CXWw6hIH.js","assets/PaginaInicio-r5gAz5kX.js","assets/PaginaInstalar-D2r9kgKw.js","assets/PaginaMarca-BPHSmciH.js","assets/PaginaMeuCadastro-BHyBCZ0P.js","assets/PaginaMeusPedidos-B8A5Uj3O.js","assets/PaginaModeloAnamnese-Btupoqyk.js","assets/PaginaNovaEvolucao-DaEbchYk.js","assets/PaginaNovaSenha-Cuk3rUnn.js","assets/PaginaNovoPedido-Crs8-XUo.js","assets/PaginaPaciente-CrnqX6Z-.js","assets/PaginaPacientes-C1WTO_j-.js","assets/PaginaPedido-BsdT62ON.js","assets/PaginaPlano-B3VEWtGs.js","assets/PaginaPrimeiroAcesso-ctAULe4h.js","assets/PaginaQuadro-CB_Irx5-.js","assets/PaginaRecebimentos-D9Qb72Fe.js","assets/PaginaRespostas-BUPAXTpz.js","assets/Pix-BGYYb7bI.js","assets/PrecoDoRemedio-XMqrWs1p.js","assets/Recorte-DezBajOZ.js","assets/Renovacoes-BVvbPYaU.js","assets/SeletorDeArquivos-Du_uQd8L.js","assets/SeletorDeTema-jWvQ7CQ3.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DEKmp2-S.js","assets/arrow-right-DqnqN0B3.js","assets/arrow-up-lotdk4xg.js","assets/bell-ring-C4kt0iNX.js","assets/busca-DDCJinDe.js","assets/cadeado-C__pYT5C.js","assets/calendar-days-BESrnf2B.js","assets/calendar-plus-RBOe_HZQ.js","assets/check-DMNkjmeG.js","assets/chevron-down-CCXup8-A.js","assets/chevron-right-DGM0mkSM.js","assets/clipboard-list-CXKDwmyx.js","assets/clock-CpwJJvip.js","assets/consultas-D3MdAQJp.js","assets/consultorio-D0UpPr1w.js","assets/consultorio-mpMtmz1u.js","assets/copy-C9WkhFo0.js","assets/credit-card-BlmwDblZ.js","assets/dados-D1u6lilK.js","assets/dados-D7-qzq7r.js","assets/dados-DS33j3vU.js","assets/dados-DV_5K-FH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-UOpZUouE.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BPa0KpN4.js","assets/erros-BbF-xp0Y.js","assets/external-link-C986o1Rs.js","assets/faceId-DuFoMMem.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-njhxJddf.js","assets/file-text-CR1HGMrs.js","assets/flask-conical-DOMZLC66.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DkhQ8ffn.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BXUzfEN1.js","assets/index-CPnBDCTk.js","assets/index-CYJqe21I.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BRocxVzI.js","assets/linkDoPaciente-Ezlf6v1S.js","assets/lock-keyhole-Cg4Cljkh.js","assets/map-pin-Dh1GQj1n.js","assets/message-circle-Xka8R5xt.js","assets/minus-CX9JqVmZ.js","assets/modulo-BTzRedRD.js","assets/pecas-CzlVz2aT.js","assets/pen-line-NrhKTE5P.js","assets/perguntas-Bic1ukDq.js","assets/phone-BGiAaRBL.js","assets/pill-XLpaqChL.js","assets/planos-DlD7JrO1.js","assets/plus-xMknYTBp.js","assets/precos-DasnqQ4p.js","assets/rascunho-BVtN3x1o.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-CiX6CsBD.js","assets/saude-BJ5sHXNq.js","assets/search-CyaxrVqy.js","assets/search-x-C3NiTntp.js","assets/servidor-BOpKGRzL.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DazYzp0K.js","assets/sessao-DiXPT1sM.js","assets/share-2-CbzUv2qh.js","assets/share-DnDpnK5r.js","assets/shield-check-DwD9bklm.js","assets/situacao-Duh8mrzp.js","assets/src-2imz3m3E.js","assets/tipos-BjnhuzXN.js","assets/transicao-C4bo-goT.js","assets/trash-DNRPUj0W.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BU-NDBCr.js","assets/user-round-WOWuzdoS.js","assets/users-round-Cdz39V6h.js","assets/x-DJFxJ0Ju.js"];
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
