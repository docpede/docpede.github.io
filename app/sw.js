// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a8c4cc2008ef";
const ARQUIVOS = ["assets/AreaDaEquipe-Cr0_yZQp.js","assets/BioDoMedico-DULXgdvh.js","assets/Campo-BEtq6-2s.js","assets/CampoRemedio-8Lo80Rc5.js","assets/CartaoDeAvisos-DwcN9A5Q.js","assets/Codigo-BQta5SNa.js","assets/Contador-HcRVdtth.js","assets/Etapas-PV3FzyO6.js","assets/FichaDoPedido-784zcEQx.js","assets/Folha-VQ4fGRJs.js","assets/FormularioDaAnamnese-iomZvHeS.js","assets/InicioDoConsultorio-BNRgiP_r.js","assets/Interruptor-CKxzRqYk.js","assets/LinhaDeImagem-Dhyq7Era.js","assets/MolduraComFoto-BScWYYKw.js","assets/MolduraPainel-BRcWqL-3.js","assets/PaginaAcompanhar-B0HcmvAO.js","assets/PaginaAmostra-HVXyy5LE.js","assets/PaginaAnamnese-DLklocpK.js","assets/PaginaAnamneseGeral-CDDEeqdy.js","assets/PaginaBio-DKxjshKN.js","assets/PaginaConfiguracoes-CfLBCh2Q.js","assets/PaginaConvite-CkAGXuDd.js","assets/PaginaCriarConta-BbInppHh.js","assets/PaginaEntrar-CusI1jWo.js","assets/PaginaEquipe-BLRZtYNA.js","assets/PaginaEsqueciSenha-g571Dpyl.js","assets/PaginaExcluirConta-Ddnqe8x6.js","assets/PaginaHoje-DE4Orrox.js","assets/PaginaImprimirFicha-CB2OOkdE.js","assets/PaginaInicio-BuEl98HK.js","assets/PaginaInstalar-C7HwdHFx.js","assets/PaginaMarca-DpJ3_1NL.js","assets/PaginaMeuCadastro-DDkj3fS5.js","assets/PaginaMeusPedidos-N5xADmtu.js","assets/PaginaModeloAnamnese-yP03Q59n.js","assets/PaginaNovaSenha-CBzblbDL.js","assets/PaginaNovoPedido-DbclBOuS.js","assets/PaginaPaciente-BSaNv4fN.js","assets/PaginaPacientes-BcSqkwLP.js","assets/PaginaPedido-CIUXgvTI.js","assets/PaginaPlano-DP1awVJt.js","assets/PaginaPrimeiroAcesso-CNksk0eJ.js","assets/PaginaQuadro-ICibsNQ7.js","assets/PaginaRespostas-DbpHt6m_.js","assets/SeletorDeArquivos-DfP_yTKk.js","assets/SeletorDeTema-DNsTpAKd.js","assets/arrow-left-Be4U9w9x.js","assets/arrow-right-DUTHAOpJ.js","assets/arrow-up-Wx1M5kX6.js","assets/bell-ring-B4GZ72sl.js","assets/cadeado-BdtpYQSE.js","assets/check-BK2-dqzR.js","assets/chevron-down-ZyXohbCX.js","assets/chevron-right-CkmpTA6d.js","assets/clipboard-list-CBNl9OQk.js","assets/consultas-neemXDQL.js","assets/consultorio-ChgKsh8U.js","assets/consultorio-c9cjgu1n.js","assets/copy-AWvaPwaa.js","assets/credit-card-Db7Tp6Op.js","assets/dados-BbD248wg.js","assets/dados-CuDjywgY.js","assets/dados-T5CJc5TQ.js","assets/datas-DG_PvKHU.js","assets/download-kUOBn4t-.js","assets/entrarCom-SA2fG5H1.js","assets/erros-CDhn4sB2.js","assets/external-link-CEfZ3H76.js","assets/faceId-DxaBchhQ.js","assets/ficha-Dh-RKovW.js","assets/file-text-liGSbnxH.js","assets/flask-conical-vWeFS8Ml.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DUSdhOXP.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-DW4AWNZN.js","assets/index-BY5LpxaE.js","assets/index-Bu-U1pzo.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-DEEQG45u.js","assets/lock-keyhole-Ciz7OBxh.js","assets/message-circle-D_L10AUg.js","assets/minus-DEkV3tR0.js","assets/modulo-ZUJAD6OM.js","assets/pecas-D5ImwX3o.js","assets/pen-line-WFueoCol.js","assets/perguntas-Bic1ukDq.js","assets/phone-CfCi2zT-.js","assets/pill-B-awZbN7.js","assets/plus-Bf3_V31d.js","assets/regras-CcnjI7O0.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-ZCEQWTV4.js","assets/saude-r9sTq2ZM.js","assets/search-O2uTMZtZ.js","assets/search-x-BAYVa9oT.js","assets/servidor-C2zojSl0.js","assets/servidor-D4hONNIY.js","assets/sessao-DgHJfoTR.js","assets/share-2-BDjQWARX.js","assets/share-B0IgYiCX.js","assets/shield-check-cnKfO7-w.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BMNVdvJI.js","assets/trash-BbGdaTWL.js","assets/ufs-CNOcWzD_.js","assets/user-round-D89acLen.js","assets/users-round-BwuIKPWe.js","assets/x-atLrnHm0.js"];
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
