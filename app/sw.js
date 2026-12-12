// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "394dde865838";
const ARQUIVOS = ["assets/AreaDaEquipe-BJ3owM06.js","assets/Avatar-0gtcEnfr.js","assets/Baloes-BjtRW55w.js","assets/BioDoMedico-CRgBrbnB.js","assets/BlocoConferir-D7BdHDYz.js","assets/Campo-BBooaqkH.js","assets/CampoRemedio-DBuf8_bJ.js","assets/CartaoDeAvisos-rRMG9YeW.js","assets/Contador-BsB7Ni-H.js","assets/Etapas-BHrSimYS.js","assets/FaixaDaSemana-DQLvlCj5.js","assets/FichaDoPedido-BMoKMSkw.js","assets/Folha-BqcQ-D5w.js","assets/FormularioDaAnamnese-Fnn4rJz2.js","assets/InicioDoConsultorio-B_sw7zEs.js","assets/Interruptor-CbbuHFRE.js","assets/MolduraComFoto-D6UJpbEP.js","assets/MolduraPainel-DlPk0BpM.js","assets/PaginaAcompanhamento-DPOJKNgu.js","assets/PaginaAcompanhar-wPOaJzym.js","assets/PaginaAgenda-DSSamSSO.js","assets/PaginaAmostra-akYuB3eb.js","assets/PaginaAnamnese-Bda-5iXB.js","assets/PaginaAnamneseGeral-B0d5XqBp.js","assets/PaginaBio-DxglmK7f.js","assets/PaginaCadastro-Don0RA16.js","assets/PaginaConfiguracoes-Ci7upQno.js","assets/PaginaConvite-BqkDJ6K2.js","assets/PaginaCriarConta-BcQFeazh.js","assets/PaginaDoMemed-TNIg07v-.js","assets/PaginaDocpede-B-_kZvTk.js","assets/PaginaEntrar-EGfSsoDp.js","assets/PaginaEquipe-DTp06E7u.js","assets/PaginaEsqueciSenha-ahCHYIQH.js","assets/PaginaExcluirConta-Bdx_U5Xs.js","assets/PaginaHoje-euvfA16C.js","assets/PaginaImprimirFicha-CxAe9TSy.js","assets/PaginaInicio-ByeAog8A.js","assets/PaginaInstalar-C-81kdpB.js","assets/PaginaMarca-BP4MZoJ5.js","assets/PaginaMeuCadastro-CHEw4GkF.js","assets/PaginaMeusPedidos-C82auJlC.js","assets/PaginaModeloAnamnese-CyR-gZRN.js","assets/PaginaNovaEvolucao-DOFcqQX6.js","assets/PaginaNovaSenha-CKDSxUpW.js","assets/PaginaNovoPedido-D5QFtNC1.js","assets/PaginaPaciente-BPO9DNym.js","assets/PaginaPacientes-d3mmyvUM.js","assets/PaginaPedido-C9v4ld52.js","assets/PaginaPlano-Bbtxds9v.js","assets/PaginaPrimeiroAcesso-DDf7EMhU.js","assets/PaginaQuadro-BhaB9sCX.js","assets/PaginaRecebimentos-W-NyeaJ4.js","assets/PaginaRespostas-BjjV1-Yl.js","assets/Pix-OK6XlR5-.js","assets/PrecoDoRemedio-sVAXWMx2.js","assets/Recorte-C4VBx95I.js","assets/Renovacoes-SPNyCUca.js","assets/SeletorDeArquivos-DvIveAPB.js","assets/SeletorDeTema-CQU2pdzA.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-0jPQDUlW.js","assets/arrow-right--yCIE7ZY.js","assets/arrow-up-BJVioya9.js","assets/badge-check-Cyy2_-pS.js","assets/bell-ring-ZB_re9AD.js","assets/busca-CCeLjgwQ.js","assets/cadeado-DpJtqqsV.js","assets/calendar-check-2-J7DIeBb7.js","assets/calendar-days-DoH1WhCi.js","assets/calendar-plus-D_LJAdMi.js","assets/calendar-sync-CK83ooY9.js","assets/check-_Z7hE_ry.js","assets/chevron-down-DqQUAPEc.js","assets/chevron-right-DwBhashg.js","assets/clipboard-list-CyYQQvba.js","assets/clock-D59KISWa.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BfwVbZhv.js","assets/consultorio-D83mKiAp.js","assets/copy-DDyiCK2x.js","assets/credit-card-Co7HP3-V.js","assets/cupom-BNqmkwRz.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-Cv3T03Jh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-DtA2HrU7.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-Cdzy_WPZ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-EEf58q9F.js","assets/erros-BbF-xp0Y.js","assets/external-link-DaS0vQFJ.js","assets/faceId-Cf6rBG1N.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-BZ_Ggxtc.js","assets/flask-conical-oefZh38m.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-COCS1gIi.js","assets/imagem-Cw0ri5E6.js","assets/inbox-hjzjFRI7.js","assets/index-CRzy-W9a.css","assets/index-CwM0sXzJ.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Cd7Y3XKh.js","assets/linkDoPaciente-D6FNR7MX.js","assets/lock-keyhole-C0ZHJwYV.js","assets/mail-88mvlDKo.js","assets/map-pin-DHkUi-J9.js","assets/message-circle-DEdsjcBQ.js","assets/minus-DQb1HEt7.js","assets/modulo-D7Bg2IKP.js","assets/origem-DjewOOJf.js","assets/pecas-D0zUjmYn.js","assets/pen-line-saN71t5f.js","assets/perguntas-Bic1ukDq.js","assets/phone-CtkNngbh.js","assets/pill-D2iD4Znu.js","assets/planos-mfBR-RoT.js","assets/play-DQi6JHVD.js","assets/plus-B5soRoJI.js","assets/precos-DasnqQ4p.js","assets/rascunho-M3zo_POG.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CEMbiGQe.js","assets/saude-BagenA2I.js","assets/search-HPxUW0a8.js","assets/search-x-4YXEY-le.js","assets/servidor-6JkKywkj.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-eJGLZk5Q.js","assets/sessao-D_ELmE_u.js","assets/share-2-CH9uLmjc.js","assets/share-p2JmzEgq.js","assets/shield-check-BtsJh21z.js","assets/situacao-Duh8mrzp.js","assets/src-B7xmeQic.js","assets/ticket-percent-Cqg69cah.js","assets/tipos-BjnhuzXN.js","assets/transicao-CqRJ_Nt-.js","assets/trash-C6ZpBVPS.js","assets/ufs-CNOcWzD_.js","assets/user-plus-D1I4JeK-.js","assets/user-round-Cdg3hVeu.js","assets/users-round-C9Akv57e.js","assets/x-BCdEFS1z.js"];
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
