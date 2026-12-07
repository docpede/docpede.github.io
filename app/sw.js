// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a40e5a7bd347";
const ARQUIVOS = ["assets/AreaDaEquipe-CI9CCtD1.js","assets/Avatar-ByCNefBc.js","assets/BioDoMedico-BeCkscCm.js","assets/BlocoConferir-C9Fj99OX.js","assets/Campo-85rdyIJD.js","assets/CampoRemedio-WJDInTar.js","assets/CartaoDeAvisos-DbUEDr-g.js","assets/Contador-uVZGzLiK.js","assets/Etapas-bEoatkML.js","assets/FaixaDaSemana-BLjBj4K5.js","assets/FichaDoPedido-C4WgZWJp.js","assets/Folha-CsFEMFio.js","assets/FormularioDaAnamnese-CeCLMbmG.js","assets/InicioDoConsultorio-yTu7f4c5.js","assets/Interruptor-BTSfN7sB.js","assets/MolduraComFoto-DIxIn--c.js","assets/MolduraPainel-xeDLrquT.js","assets/PaginaAcompanhar-CeORJw7m.js","assets/PaginaAgenda-h5wyT9vh.js","assets/PaginaAmostra-3xfeBl6f.js","assets/PaginaAnamnese-CU7SVlXA.js","assets/PaginaAnamneseGeral-OIIEOiHO.js","assets/PaginaBio-n2SEZGlT.js","assets/PaginaCadastro-DP9562T2.js","assets/PaginaConfiguracoes-CpEG687A.js","assets/PaginaConvite-BdGLzW6J.js","assets/PaginaCriarConta-1hG9uCK4.js","assets/PaginaDoMemed-C7FJSqKL.js","assets/PaginaEntrar-D6oRDKf3.js","assets/PaginaEquipe-CygDbbmP.js","assets/PaginaEsqueciSenha-Ber3JC2d.js","assets/PaginaExcluirConta-gYkpfgW1.js","assets/PaginaHoje-Chs-O9Vn.js","assets/PaginaImprimirFicha-BLS0YzOF.js","assets/PaginaInicio-Co4KYxyR.js","assets/PaginaInstalar-DWa_bdFu.js","assets/PaginaMarca-CodoBbG5.js","assets/PaginaMeuCadastro-B35jhuiD.js","assets/PaginaMeusPedidos-DYTu-g81.js","assets/PaginaModeloAnamnese-Dw6MlUVx.js","assets/PaginaNovaEvolucao-BLNIobmX.js","assets/PaginaNovaSenha-DYptLhDK.js","assets/PaginaNovoPedido-B8qTHqHL.js","assets/PaginaPaciente-BwrK6-DH.js","assets/PaginaPacientes-DBR1kG8e.js","assets/PaginaPedido-NHoGlWN3.js","assets/PaginaPlano-CXLd3Wdl.js","assets/PaginaPrimeiroAcesso-FFxIfYD9.js","assets/PaginaQuadro-uUTC7RpE.js","assets/PaginaRecebimentos-s-KcFo3W.js","assets/PaginaRespostas-CCyQs-pX.js","assets/Pix-CWioC7RZ.js","assets/Recorte-B5cJZnaV.js","assets/SeletorDeArquivos-TMPGOs4g.js","assets/SeletorDeTema-1hQ1E9uX.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-NT3PJNRX.js","assets/arrow-right-D3KCWGFQ.js","assets/arrow-up-CKghlQ9N.js","assets/bell-ring-BWce5RW7.js","assets/busca-XFGnoPeU.js","assets/cadeado-D8CbKwlp.js","assets/calendar-days-CDmZQwPg.js","assets/check-Ew0nDs_P.js","assets/chevron-down-BzEiKLSe.js","assets/chevron-right-DL8SOSWi.js","assets/clipboard-list-sBB_1T0U.js","assets/clock-Bmr2sg8C.js","assets/consultas-D3MdAQJp.js","assets/consultorio-HsYt_P6Z.js","assets/consultorio-qrjDbyLI.js","assets/copy-CB-9dIqq.js","assets/credit-card-DAYbs1n8.js","assets/dados-BExNe6gS.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-DNO5CQI6.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BuG9AzJO.js","assets/erros-BbF-xp0Y.js","assets/external-link-Cpdjm8Rq.js","assets/faceId-Bzx0867w.js","assets/ficha-DIapF-tW.js","assets/file-text-CUimlHAQ.js","assets/flask-conical-CxXrrg2O.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BMY2FuaY.js","assets/imagem-Cw0ri5E6.js","assets/inbox-J51NOrEr.js","assets/index-COfiyu1b.js","assets/index-_SDrspYW.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Bn91UteP.js","assets/linkDoPaciente-Cy31xmtE.js","assets/lock-keyhole-BD5Z4wbK.js","assets/message-circle-BA3BoatY.js","assets/minus-D4RRVS7B.js","assets/modulo-CwloEfch.js","assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","assets/pecas-BDgR8yVk.js","assets/pen-line-CdQ7CBGj.js","assets/perguntas-Bic1ukDq.js","assets/phone-Cu0dRxdd.js","assets/pill-DfJ9xFpd.js","assets/planos-DlD7JrO1.js","assets/plus-BHRGhD1a.js","assets/regras-DfGgYIg6.js","assets/regras-Dtkp0m0S.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-BlludZhU.js","assets/saude-eip0VQNf.js","assets/search-BnNf_B5P.js","assets/search-x-GfvmrQmi.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-D_JWmBZq.js","assets/servidor-DrjE1fbE.js","assets/sessao-WNLFxuvO.js","assets/share-2-CloJRzzD.js","assets/share-BVAUJTiC.js","assets/shield-check-B3oJaF6N.js","assets/situacao-Duh8mrzp.js","assets/src-CwiKHDW_.js","assets/tipos-BjnhuzXN.js","assets/transicao-TA_GKh0w.js","assets/trash-CwWzi6UL.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BN0t5v-p.js","assets/user-round-BDiOJ1JW.js","assets/users-round-C4LzQ6xd.js","assets/x-Cy9-bkEL.js"];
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
