// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "5eeba66a0d3d";
const ARQUIVOS = ["assets/AreaDaEquipe-CyDFNwJy.js","assets/Avatar-D-GyRFh6.js","assets/BioDoMedico-BpqDQkRc.js","assets/BlocoConferir-BfaqK_sQ.js","assets/Campo-BArYGCav.js","assets/CampoRemedio-Dw5qht2P.js","assets/CartaoDeAvisos-CxWYcKgt.js","assets/Contador-CpUvlbLx.js","assets/Etapas-CmfLyWKC.js","assets/FaixaDaSemana-BMegE8lR.js","assets/FichaDoPedido-DJQn0crA.js","assets/Folha-Ddzd9c85.js","assets/FormularioDaAnamnese-BhGpPFLy.js","assets/InicioDoConsultorio-DNYyJnBk.js","assets/Interruptor-DwPlzwYN.js","assets/MolduraComFoto-EA19rfAD.js","assets/MolduraPainel-CrnPOlAl.js","assets/PaginaAcompanhar-C2BboRqz.js","assets/PaginaAgenda-RFcz0KSA.js","assets/PaginaAmostra-C7fLkFhp.js","assets/PaginaAnamnese-CM4qb1yF.js","assets/PaginaAnamneseGeral-iNs7QWEU.js","assets/PaginaBio-CJ1uyUQb.js","assets/PaginaCadastro-UsHnUykf.js","assets/PaginaConfiguracoes-Dj1f1ysb.js","assets/PaginaConvite-DOcSKar3.js","assets/PaginaCriarConta-BDx1B5Rh.js","assets/PaginaEntrar-CYA3gam-.js","assets/PaginaEquipe-D0rQTtPk.js","assets/PaginaEsqueciSenha-BwOOmlCc.js","assets/PaginaExcluirConta-CkakS-Tp.js","assets/PaginaHoje-D_m5cPkH.js","assets/PaginaImprimirFicha-BA-brjMw.js","assets/PaginaInicio-BWDWE5G4.js","assets/PaginaInstalar-DNAnnlxs.js","assets/PaginaMarca-DC_RWtue.js","assets/PaginaMeuCadastro-DwgOmwds.js","assets/PaginaMeusPedidos-E98Phidv.js","assets/PaginaModeloAnamnese-CdAAS6HY.js","assets/PaginaNovaSenha-ZUUOZBYI.js","assets/PaginaNovoPedido-CiyzQIzq.js","assets/PaginaPaciente-iKwkMnzN.js","assets/PaginaPacientes-a30k8v_j.js","assets/PaginaPedido-CWgVpsD9.js","assets/PaginaPlano-CIyQQ1TA.js","assets/PaginaPrimeiroAcesso-FHKV1m9f.js","assets/PaginaQuadro-CpFEWEbr.js","assets/PaginaRecebimentos-hnY-tt4b.js","assets/PaginaRespostas-BLoeXth-.js","assets/Pix-ByJ9j3Qj.js","assets/Recorte-YRfLP4JD.js","assets/SeletorDeArquivos-BZlXTWT1.js","assets/SeletorDeTema-Cjbdo_xp.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-BxQZgfvr.js","assets/arrow-right-C32Wry2G.js","assets/arrow-up-7PNqITu_.js","assets/bell-ring-CgF3RZHP.js","assets/busca-BiSsMcO1.js","assets/cadeado-BXr2zEXt.js","assets/calendar-days-B6hah2z5.js","assets/check-Bx5i-bWQ.js","assets/chevron-down-MT_bFkVI.js","assets/chevron-right-BBGsuoFh.js","assets/clipboard-list-CrErsZyZ.js","assets/clock-Bb6cgiLR.js","assets/consultas-D3MdAQJp.js","assets/consultorio-B3rWChBM.js","assets/consultorio-DootkoLf.js","assets/copy-tRSBOqFN.js","assets/credit-card-CeNPbxB1.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-JIbOyi4P.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-CFL9GRzv.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BqJhFYSh.js","assets/erros-BbF-xp0Y.js","assets/external-link-jcRIAbv3.js","assets/faceId-BNkVZxfE.js","assets/ficha-DIapF-tW.js","assets/file-text-Cna9xBAX.js","assets/flask-conical-BXYJzFas.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Bm0lJV_1.js","assets/imagem-Cw0ri5E6.js","assets/inbox-C0uwJhnE.js","assets/index-1N6GlYNn.css","assets/index-DcFcjpN7.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-f4YDoRXn.js","assets/linkDoPaciente-DJQR-KTM.js","assets/lock-keyhole-C4FIgrSN.js","assets/message-circle-BucXQwWS.js","assets/minus-DTMPmz2X.js","assets/modulo-ByaXC-8D.js","assets/pecas-DWPNzXRi.js","assets/pen-line-Cx72isxb.js","assets/perguntas-Bic1ukDq.js","assets/phone-BwtR1ThI.js","assets/pill-DDhpKp3k.js","assets/planos-DlD7JrO1.js","assets/plus-adnR8GQ1.js","assets/regras-DfGgYIg6.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-BywJGVPi.js","assets/saude-BaqmvvTb.js","assets/search-BPUPJH9o.js","assets/search-x-C5vL3coj.js","assets/servidor-9df7XCtS.js","assets/servidor-DLfAhriv.js","assets/servidor-DVuqYf9K.js","assets/sessao-CqKNCy4d.js","assets/share-2-C4e5pMUA.js","assets/share-fiICYPsZ.js","assets/shield-check-BusqwWJR.js","assets/situacao-Duh8mrzp.js","assets/src-CIST2XRr.js","assets/tipos-BjnhuzXN.js","assets/transicao-BR8_9SyF.js","assets/trash-CZDdJdG8.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Q9f2Nm0Q.js","assets/user-round-B26z0EcB.js","assets/users-round-DXCz_27y.js","assets/x-D6uFHO2m.js"];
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
