// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "39c560728f89";
const ARQUIVOS = ["assets/AreaDaEquipe-kI8KvIf4.js","assets/Avatar-5RcA8pru.js","assets/BioDoMedico-By0gTSPV.js","assets/BlocoConferir-DH-gI5I5.js","assets/Campo-BxXngq-5.js","assets/CampoRemedio-DNsi4qTP.js","assets/CartaoDeAvisos-DoW-prWe.js","assets/Contador-CrDCt3sV.js","assets/Etapas-B9XyNaRU.js","assets/FaixaDaSemana-Bx5NoXyR.js","assets/FichaDoPedido-Cb1vLE0-.js","assets/Folha-BM99gfLP.js","assets/FormularioDaAnamnese-BAGgdxTW.js","assets/InicioDoConsultorio-BAFQOA-N.js","assets/Interruptor-BukF5yJR.js","assets/MolduraComFoto-BRFXRDB2.js","assets/MolduraPainel-BE0yba3E.js","assets/PaginaAcompanhar-gObeQUC6.js","assets/PaginaAgenda-C-BIUGLM.js","assets/PaginaAmostra-DCmdsvSC.js","assets/PaginaAnamnese-BER8DJWm.js","assets/PaginaAnamneseGeral-CMAXHdMY.js","assets/PaginaBio-C7Ivj5ym.js","assets/PaginaCadastro-CN-uMBkL.js","assets/PaginaConfiguracoes-HpKG5GvF.js","assets/PaginaConvite-CuC3bh53.js","assets/PaginaCriarConta-CIgFjlzd.js","assets/PaginaDoMemed-qxv1wffc.js","assets/PaginaEntrar-CrGQPPDB.js","assets/PaginaEquipe-CxClYShD.js","assets/PaginaEsqueciSenha-BVyMEYOt.js","assets/PaginaExcluirConta-AfTHxzEy.js","assets/PaginaHoje-CqeqrqeN.js","assets/PaginaImprimirFicha-CdM9we5e.js","assets/PaginaInicio-B01Kuoq_.js","assets/PaginaInstalar-CNeKhRVU.js","assets/PaginaMarca-qM0EBq6C.js","assets/PaginaMeuCadastro-Bplwgpn4.js","assets/PaginaMeusPedidos-BkkF33vI.js","assets/PaginaModeloAnamnese-BSpShZOC.js","assets/PaginaNovaEvolucao-Bb5fxcVT.js","assets/PaginaNovaSenha-BgEFF3Sn.js","assets/PaginaNovoPedido-Bi5bXQV1.js","assets/PaginaPaciente-B1h0upMN.js","assets/PaginaPacientes-B2V745TJ.js","assets/PaginaPedido-DxxL1kyt.js","assets/PaginaPlano-C8gZ-uQk.js","assets/PaginaPrimeiroAcesso-DLErh5Ab.js","assets/PaginaQuadro-mN4hY_03.js","assets/PaginaRecebimentos-Cz5kZjUf.js","assets/PaginaRespostas-BSfFq1AQ.js","assets/Pix-DQgbeby6.js","assets/Recorte-CadDxJx8.js","assets/SeletorDeArquivos-24GcN_xk.js","assets/SeletorDeTema-vMa7qTen.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CmyQ1xKC.js","assets/arrow-right-m5ksAk3r.js","assets/arrow-up-Cputv3Ut.js","assets/bell-ring-BBXt4RSv.js","assets/busca-eB_sSm2H.js","assets/cadeado-DTb9_bhC.js","assets/calendar-days-r5dSIZgE.js","assets/check-DNJlaFs8.js","assets/chevron-down-BUn-o4aZ.js","assets/chevron-right-v23N4fWw.js","assets/clipboard-list-BzS91hO1.js","assets/clock-BqgN41Gj.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BEVezd1T.js","assets/consultorio-DxbZiAMl.js","assets/copy-DhYA38JZ.js","assets/credit-card-SnB2gWx3.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/dados-QoL9a0Py.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-rg98My82.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-82Ajmpum.js","assets/erros-BbF-xp0Y.js","assets/external-link-BVzEs-vG.js","assets/faceId-C_cFwcr8.js","assets/ficha-DIapF-tW.js","assets/file-text-DiEmlnNS.js","assets/flask-conical-DGy-CAWF.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BKvQa4Kz.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BaG-laxR.js","assets/index-1XsZ9VFc.js","assets/index-sUfik3Vu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Avs4TE6h.js","assets/linkDoPaciente-r3Wu8w07.js","assets/lock-keyhole-YbhYkmyH.js","assets/message-circle-B4xlIaz2.js","assets/minus-DGiBqXxO.js","assets/modulo-t6GX1xyb.js","assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","assets/pecas-IxMdmPs1.js","assets/pen-line-D-S61-Lr.js","assets/perguntas-Bic1ukDq.js","assets/phone-BmyKq3kA.js","assets/pill-BnXNQ_9N.js","assets/planos-DlD7JrO1.js","assets/plus-BgR-__Lh.js","assets/regras-DfGgYIg6.js","assets/regras-Dtkp0m0S.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-BrazgVdl.js","assets/saude-eip0VQNf.js","assets/search-BrYeAt86.js","assets/search-x-CHXDD7DF.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-C7skn3jQ.js","assets/servidor-DLJMrQFL.js","assets/sessao-BcvcVRUQ.js","assets/share-2-BmE4u8Ez.js","assets/share-Szmy7FkA.js","assets/shield-check-C3etHTUE.js","assets/situacao-Duh8mrzp.js","assets/src-e6XMIBkI.js","assets/tipos-BjnhuzXN.js","assets/transicao-BZusPDt3.js","assets/trash-BUKGWqyI.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Cgv363EF.js","assets/user-round-Dqt-Wu6O.js","assets/users-round-Cd8m7yoW.js","assets/x-BByRN5aY.js"];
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
