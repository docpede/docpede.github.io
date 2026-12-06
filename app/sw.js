// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "1e5db346aa78";
const ARQUIVOS = ["assets/AreaDaEquipe-C_WNRrJ0.js","assets/Campo-CD4syfnz.js","assets/CampoRemedio-B67fOg2g.js","assets/CartaoDeAvisos-DOtYK-zo.js","assets/Codigo-DRTHvEV-.js","assets/Contador-C-cCpKg6.js","assets/Etapas-B_QnQuxN.js","assets/FichaDoPedido-CxoUNigM.js","assets/Folha-hjflMkHQ.js","assets/FormularioDaAnamnese-CE6rUgVo.js","assets/InicioDoConsultorio-B6t18jzv.js","assets/Interruptor-Df7DKCjg.js","assets/LinhaDeImagem-CKTLINkG.js","assets/MolduraComFoto-CGeSXmeG.js","assets/MolduraPainel-DOEFQYCu.js","assets/PaginaAcompanhar-dNC63w3k.js","assets/PaginaAmostra-CNXSxbOv.js","assets/PaginaAnamnese-CQbq5YxN.js","assets/PaginaAnamneseGeral-dpnycOrP.js","assets/PaginaConfiguracoes-DZwigsl2.js","assets/PaginaConvite-Ch73NFEP.js","assets/PaginaCriarConta-Btn8BDz6.js","assets/PaginaEntrar-DAl6Wt-b.js","assets/PaginaEquipe-C8t6IavO.js","assets/PaginaEsqueciSenha-DoCDLt67.js","assets/PaginaExcluirConta-Ck6uasPE.js","assets/PaginaHoje-BWAB7Hfx.js","assets/PaginaImprimirFicha-DXDCJPIX.js","assets/PaginaInicio-BfiQq2Kd.js","assets/PaginaInstalar-Bv6g-wAR.js","assets/PaginaMarca-DG0F2kiq.js","assets/PaginaMeuCadastro-YfbFMi0S.js","assets/PaginaMeusPedidos-CPGYR9jn.js","assets/PaginaModeloAnamnese-C2mXLuO3.js","assets/PaginaNovaSenha-DCsleHW2.js","assets/PaginaNovoPedido-CYexyKc3.js","assets/PaginaPaciente-CodD9Ct8.js","assets/PaginaPacientes-qTVRpdcH.js","assets/PaginaPedido-D-RjAunC.js","assets/PaginaPrimeiroAcesso-BviNQiMa.js","assets/PaginaQuadro-CueVFZIO.js","assets/PaginaRespostas-hy5-2Sdo.js","assets/SeletorDeArquivos-BFw_2evS.js","assets/SeletorDeTema-DV2UCbZN.js","assets/arrow-left-5hk8Y6tz.js","assets/arrow-right-BpKRy_ne.js","assets/bell-ring-Dxbky75Q.js","assets/cadeado-DNNkNQBw.js","assets/check-DuUtAMbs.js","assets/chevron-down-BQ5Q0n7n.js","assets/chevron-right-DF5SDFe3.js","assets/clipboard-list-DGtXsFeP.js","assets/consultorio-BJnyDHev.js","assets/consultorio-cQ-4bXG5.js","assets/copy-x9pDkPV4.js","assets/dados-Bsdby22-.js","assets/dados-Da6Cmd1W.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/download-BkwD7642.js","assets/entrarCom-CgQfocFS.js","assets/erros-CDhn4sB2.js","assets/faceId-DktbcLu2.js","assets/ficha-BHzFjUFW.js","assets/file-text-Cps0_g7E.js","assets/flask-conical-CQrTKMix.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DVs6cfMA.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-CvZcWtsO.js","assets/index-B_8kym6V.js","assets/index-DMLVs26H.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-DXNuey8Z.js","assets/message-circle-Si3fck2b.js","assets/modulo-W6tfXcQk.js","assets/pecas-BB2zvfyA.js","assets/pen-line-DOiCVt8D.js","assets/perguntas-BvukxdVv.js","assets/phone-C47vMJaE.js","assets/pill-DUol8E9z.js","assets/plus-DoWMOAKg.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-D2U-Zypx.js","assets/saude-BUXWoODT.js","assets/search-DJWCldUD.js","assets/search-x-eUMHA9UG.js","assets/servidor-D4hONNIY.js","assets/servidor-DCqUWzjl.js","assets/sessao-C5-G4qLr.js","assets/share-2-CBRjuLk3.js","assets/share-43TXcuh9.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-CaLHuXuX.js","assets/trash-DmNAPI2T.js","assets/ufs-CNOcWzD_.js","assets/user-round-BhNV9_F8.js","assets/users-round-CpFsgoi3.js","assets/x-_9X9LgI0.js"];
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
