// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e1038f369448";
const ARQUIVOS = ["assets/AreaDaEquipe-BJ8od2QS.js","assets/BioDoMedico-BsWNz9Ho.js","assets/Campo-Co8ycAW7.js","assets/CampoRemedio-Hw6ehOVi.js","assets/CartaoDeAvisos-BmafniRh.js","assets/Codigo-C4TS9Lsl.js","assets/Contador-BUSqinDK.js","assets/Etapas-CxsFQpWz.js","assets/FichaDoPedido-D_YbhDuy.js","assets/Folha-CT19FCmV.js","assets/FormularioDaAnamnese-CpiaW2Xn.js","assets/InicioDoConsultorio-DYPtpMnV.js","assets/Interruptor-CaXXqj28.js","assets/LinhaDeImagem-NpkcfbrE.js","assets/MolduraComFoto-CTNW20rN.js","assets/MolduraPainel-B5OkSteR.js","assets/PaginaAcompanhar-Cu9j_9Sy.js","assets/PaginaAmostra-BXB7cAow.js","assets/PaginaAnamnese-XkZaovB3.js","assets/PaginaAnamneseGeral-DRXR9v1H.js","assets/PaginaBio-BqTRapL1.js","assets/PaginaConfiguracoes-B25ru0oU.js","assets/PaginaConvite-Casqjn9D.js","assets/PaginaCriarConta-CK-4H85N.js","assets/PaginaEntrar-DGfqNcL7.js","assets/PaginaEquipe-IEFGpWBu.js","assets/PaginaEsqueciSenha-Cqv7C6Zj.js","assets/PaginaExcluirConta-Be0id_Pr.js","assets/PaginaHoje-Cgw_AkFq.js","assets/PaginaImprimirFicha-CesCInmL.js","assets/PaginaInicio-fCqL7WtC.js","assets/PaginaInstalar-B-XoISXG.js","assets/PaginaMarca-CkVNXVUn.js","assets/PaginaMeuCadastro-Bvd2eP8X.js","assets/PaginaMeusPedidos-BapCoaAr.js","assets/PaginaModeloAnamnese-BiTaIFtM.js","assets/PaginaNovaSenha-C5M3MYwR.js","assets/PaginaNovoPedido-DmqwpUys.js","assets/PaginaPaciente-Dlrv-3HM.js","assets/PaginaPacientes-DRgHTyUf.js","assets/PaginaPedido-gMb_Ukvc.js","assets/PaginaPlano-DAlBQmzc.js","assets/PaginaPrimeiroAcesso-CBr3mySO.js","assets/PaginaQuadro-DrwGuxew.js","assets/PaginaRespostas-D_r-iPbx.js","assets/SeletorDeArquivos-DYdN6E7C.js","assets/SeletorDeTema-D05ZklBu.js","assets/arrow-left-CEnh9VHs.js","assets/arrow-right-DWJ4L3fz.js","assets/arrow-up-FeCpPjZr.js","assets/bell-ring-CdzJ1rTa.js","assets/cadeado-DgZjUHxK.js","assets/check-C4iCdX-h.js","assets/chevron-down-CbZ6Y3eh.js","assets/chevron-right-CnYUxapv.js","assets/clipboard-list-DWbIAPMi.js","assets/consultas-neemXDQL.js","assets/consultorio-BS0117gm.js","assets/consultorio-D2jP6c8L.js","assets/copy-DUDkX6KC.js","assets/credit-card-DBnoeN7K.js","assets/dados-BmxJErEA.js","assets/dados-D3DgMK0w.js","assets/dados-Se_nqa0a.js","assets/datas-DG_PvKHU.js","assets/download-BikNGE2i.js","assets/entrarCom-DkaMVf3B.js","assets/erros-CDhn4sB2.js","assets/external-link-BOiqjXDC.js","assets/faceId-B19ZSPYb.js","assets/ficha-Bj9wSwLZ.js","assets/file-text-BmTnxQH8.js","assets/flask-conical-BgpAB__D.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Cf2En6Kc.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-BCVws0p7.js","assets/index-CgVMd83y.js","assets/index-D2qznI3b.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-VVAm8jF_.js","assets/lock-keyhole-CHEiGtkY.js","assets/message-circle-CV4X2tga.js","assets/minus-BXiAxIv8.js","assets/modulo-pZZJBKnK.js","assets/pecas-ZWxKnnbP.js","assets/pen-line-BRTp0bDs.js","assets/perguntas-BvukxdVv.js","assets/phone-C7kAO0pT.js","assets/pill-yJ64SKbC.js","assets/plus-BUdO3OOV.js","assets/regras-B9oqf29Q.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-DX8ux0Es.js","assets/saude-D-F4Kn0S.js","assets/search-BbN003SI.js","assets/search-x-fkuCsCPX.js","assets/servidor-D4hONNIY.js","assets/servidor-toVwDC89.js","assets/sessao-DaSyBGX0.js","assets/share-2-BuVFTotc.js","assets/share-BFfvLYQi.js","assets/shield-check-BWi7VY3D.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-CU03iTAc.js","assets/trash-2bmKNBsq.js","assets/ufs-CNOcWzD_.js","assets/user-round-s9f0bvOf.js","assets/users-round-EMxPPEed.js","assets/x-DFodPbGl.js"];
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
