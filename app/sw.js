// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "fe288b7c31af";
const ARQUIVOS = ["assets/AreaDaEquipe-BLu34VvQ.js","assets/Avatar-AEsnejwq.js","assets/BioDoMedico-DxwlZTZ5.js","assets/BlocoConferir-Cw-s7_7F.js","assets/Campo-bg_49kSu.js","assets/CampoRemedio-YHZTXjxp.js","assets/CartaoDeAvisos-BDRigJZg.js","assets/Contador-D7XCjDs_.js","assets/Etapas-lsxASnI4.js","assets/FaixaDaSemana-BfIYhUKI.js","assets/FichaDoPedido-CRo_fjSW.js","assets/Folha-CM6mMcoS.js","assets/FormularioDaAnamnese-CH-J9E7Y.js","assets/InicioDoConsultorio--JteIio7.js","assets/Interruptor-B3Sg_cqA.js","assets/MolduraComFoto-DcCqC0qa.js","assets/MolduraPainel-BqHIJUsq.js","assets/PaginaAcompanhar-CWI5-9Tj.js","assets/PaginaAgenda-8476Reoi.js","assets/PaginaAmostra-BcWsLi7P.js","assets/PaginaAnamnese-CQf3Z9_o.js","assets/PaginaAnamneseGeral-CIjj0VBX.js","assets/PaginaBio-HuWteOzZ.js","assets/PaginaCadastro-BdU_JtS7.js","assets/PaginaConfiguracoes-Cx5pBigP.js","assets/PaginaConvite-ZUcw7YXD.js","assets/PaginaCriarConta-CHp-DSSi.js","assets/PaginaEntrar-D7HP94b5.js","assets/PaginaEquipe-CmRsb1Sz.js","assets/PaginaEsqueciSenha-q60Xotk3.js","assets/PaginaExcluirConta-DFx4tMJO.js","assets/PaginaHoje-7drxS7aX.js","assets/PaginaImprimirFicha-Cevph3lA.js","assets/PaginaInicio-B6f8pUhw.js","assets/PaginaInstalar-6oLxSRB-.js","assets/PaginaMarca-BWdLhoJu.js","assets/PaginaMeuCadastro-BThy7w0K.js","assets/PaginaMeusPedidos-5_ctGEUc.js","assets/PaginaModeloAnamnese-aBssmKnT.js","assets/PaginaNovaSenha-CEtcyzKU.js","assets/PaginaNovoPedido-VxCw8IW3.js","assets/PaginaPaciente-B6qxElbD.js","assets/PaginaPacientes-BM8AsHFH.js","assets/PaginaPedido-Bao6zzun.js","assets/PaginaPlano-gWITRvwk.js","assets/PaginaPrimeiroAcesso-DC2B5av3.js","assets/PaginaQuadro-DUSGqv_B.js","assets/PaginaRecebimentos-C_F-lXDW.js","assets/PaginaRespostas-DTKwgeLt.js","assets/Pix-DkGoLXXj.js","assets/Recorte-BxprFH6a.js","assets/SeletorDeArquivos-CTc2DDP_.js","assets/SeletorDeTema-CqcuEs0x.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-93e1qXsf.js","assets/arrow-right-DM84WBj6.js","assets/arrow-up-C8S2yanW.js","assets/bell-ring-0tMFZUeb.js","assets/busca-BpxcsxYS.js","assets/cadeado-DDmtKUTu.js","assets/calendar-days-DjVk8cTe.js","assets/check-C7IzecAY.js","assets/chevron-down-CalYTzdO.js","assets/chevron-right-HS6thvVL.js","assets/clipboard-list-CE3HCQwb.js","assets/clock-DjXvY1Db.js","assets/consultas-D3MdAQJp.js","assets/consultorio-7nzjYuWv.js","assets/consultorio-CM3YcmPe.js","assets/copy-5VHR6aNf.js","assets/credit-card-DRvNkoi_.js","assets/dados-BmdGY2LH.js","assets/dados-DWYtXXgh.js","assets/dados-py8QrvFu.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/download-DTNeN2Hp.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DFN_bMU8.js","assets/erros-BbF-xp0Y.js","assets/external-link-BimljDW_.js","assets/faceId-29Jql2EY.js","assets/ficha-B3IMIyHT.js","assets/file-text-f-Evva9F.js","assets/flask-conical-B0SA6XLD.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Bs-WWcEa.js","assets/imagem-Cw0ri5E6.js","assets/inbox-_LplvkbO.js","assets/index-DYCKXy3j.css","assets/index-DYMaXMJX.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-R-B862A8.js","assets/lock-keyhole-COyd0XHR.js","assets/message-circle-K2Lo16ts.js","assets/minus-D_O8-uel.js","assets/modulo-5xG6DA3j.js","assets/pecas-BSVnim8b.js","assets/pen-line-BtXmeqE9.js","assets/perguntas-Bic1ukDq.js","assets/phone-CXYte32o.js","assets/pill-DDvcHcfJ.js","assets/planos-BTZhA36y.js","assets/plus-C1cxRu5L.js","assets/regras-BY3voj2l.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-CnfWgdO4.js","assets/saude-BuD3-jcO.js","assets/search-vN6EnusE.js","assets/search-x-BRVaGKm1.js","assets/servidor-3erWkEMR.js","assets/servidor-B7-LoBSZ.js","assets/servidor-BEmjrekW.js","assets/sessao-CiaDt6Nv.js","assets/share-2-eqd85SyO.js","assets/share-DAnFVbtr.js","assets/shield-check-CIl8e7lV.js","assets/situacao-Duh8mrzp.js","assets/src-C8CFLSC7.js","assets/tipos-BjnhuzXN.js","assets/transicao-wbCbApa-.js","assets/trash-eBZ-6Slb.js","assets/ufs-CNOcWzD_.js","assets/user-plus-urh3zSg-.js","assets/user-round-COdcA1l7.js","assets/users-round-Cn-7ZUp2.js","assets/x-CmGzKlgM.js"];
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
