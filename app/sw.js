// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "2467cdab017a";
const ARQUIVOS = ["assets/AreaDaEquipe-C9s1fFd6.js","assets/BioDoMedico-DYyp2QJo.js","assets/Campo-C3WbFh_9.js","assets/CampoRemedio-BSC8GtOG.js","assets/CartaoDeAvisos-CUUvoWTD.js","assets/Codigo-C9Bvtt7C.js","assets/Contador-lc1qVg2K.js","assets/Etapas-B3r1kXDX.js","assets/FichaDoPedido-C9up1Nsv.js","assets/Folha-CyZ_HlSk.js","assets/FormularioDaAnamnese-CD4kgtdD.js","assets/InicioDoConsultorio-C1naJX-7.js","assets/Interruptor-BDJ4awvO.js","assets/LinhaDeImagem-C0QTjeKQ.js","assets/MolduraComFoto-BhqLWPKJ.js","assets/MolduraPainel-DGE144Xj.js","assets/PaginaAcompanhar-BHf1qF_S.js","assets/PaginaAmostra-CLwNfT68.js","assets/PaginaAnamnese-rW7mkHTs.js","assets/PaginaAnamneseGeral-Bs4e7rwI.js","assets/PaginaBio-CS9eH2yK.js","assets/PaginaConfiguracoes-C4H11fSf.js","assets/PaginaConvite-DcTsZwEJ.js","assets/PaginaCriarConta-Df6iLGjj.js","assets/PaginaEntrar-Bdhrp_U-.js","assets/PaginaEquipe-hzMviOws.js","assets/PaginaEsqueciSenha-BNhbD-98.js","assets/PaginaExcluirConta-DZMp8WT8.js","assets/PaginaHoje-vcTUyaNs.js","assets/PaginaImprimirFicha-DYM2ogzk.js","assets/PaginaInicio-Iq7yejQb.js","assets/PaginaInstalar-4yWKCr3a.js","assets/PaginaMarca-j6zXwSoQ.js","assets/PaginaMeuCadastro-DwCAZA7o.js","assets/PaginaMeusPedidos-BXdI2jL_.js","assets/PaginaModeloAnamnese-XRf3EeJi.js","assets/PaginaNovaSenha-D4Qhfzi-.js","assets/PaginaNovoPedido-TeO3vivG.js","assets/PaginaPaciente-MtQCNuDH.js","assets/PaginaPacientes-QV2Z0jsc.js","assets/PaginaPedido-Bn6cxdCX.js","assets/PaginaPlano-BI0k2fJb.js","assets/PaginaPrimeiroAcesso-CWN-NfaN.js","assets/PaginaQuadro-Rz1Yphbl.js","assets/PaginaRespostas-DFZIWv5E.js","assets/SeletorDeArquivos-DuFy0HXY.js","assets/SeletorDeTema-C8UZPCPK.js","assets/arrow-left-i5L-DJSa.js","assets/arrow-right-CC2zNern.js","assets/arrow-up-CczDCBH4.js","assets/bell-ring-tN0-DuX8.js","assets/cadeado-D8NAGzTv.js","assets/check-D_Csnlwh.js","assets/chevron-down-DSMnBkDq.js","assets/chevron-right-DEggBF0O.js","assets/clipboard-list-C48xdc3X.js","assets/consultas-neemXDQL.js","assets/consultorio-CMWt49RW.js","assets/consultorio-DBQV9CVL.js","assets/copy-qh33sufG.js","assets/credit-card-OWkrEmiS.js","assets/dados-8GNsaZfX.js","assets/dados-D-2qxas2.js","assets/dados-DIQV891H.js","assets/datas-DG_PvKHU.js","assets/download-CoheMCus.js","assets/entrarCom-CaKD7Jhs.js","assets/erros-CDhn4sB2.js","assets/external-link-DOAshNFc.js","assets/faceId--fd-AE2I.js","assets/ficha-BA6LKAjZ.js","assets/file-text-EqLeIB_Z.js","assets/flask-conical-9h6umZvL.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-C8ob6scv.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-BzirqFC4.js","assets/index-BcFbiXAV.js","assets/index-CTStGakZ.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-DY8T9wxN.js","assets/lock-keyhole-C_Nchr6u.js","assets/message-circle-ClCP2VoD.js","assets/minus-ScZgNM44.js","assets/modulo-Cc85cv_C.js","assets/pecas-BOMFKjr9.js","assets/pen-line-CV8tEOVH.js","assets/perguntas-BvukxdVv.js","assets/phone-Dxm4bKZI.js","assets/pill-B4WwIp8c.js","assets/plus-BcdVAr3Q.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-xUqxoF86.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-wdetKUKv.js","assets/saude-C7s51yY7.js","assets/search-B5IWGhTx.js","assets/search-x-C1qSxH0t.js","assets/servidor-1JrEQ4Og.js","assets/servidor-D4hONNIY.js","assets/sessao-DX65SIr1.js","assets/share-2-M87Y7FKb.js","assets/share-CoZgAskY.js","assets/shield-check-DzWU_YVe.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-B_EeYpvp.js","assets/trash-BVGTHhrB.js","assets/ufs-CNOcWzD_.js","assets/user-round-CA7ygoR3.js","assets/users-round-CqzrwIWj.js","assets/x-tE9B3pWy.js"];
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
