// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a14eb3788bb0";
const ARQUIVOS = ["assets/AreaDaEquipe-CIJ-3Me7.js","assets/Avatar-aLAkQSWE.js","assets/Baloes-4zens8j7.js","assets/BioDoMedico-B4qwBCJV.js","assets/BlocoConferir-BI-N9piv.js","assets/Campo-Dv0DI9eS.js","assets/CampoRemedio-DK2Aaq0G.js","assets/CartaoDeAvisos-C9GoOtSW.js","assets/Contador-BdS8OKpn.js","assets/Etapas-BhmRbVip.js","assets/FaixaDaSemana-CQgy9tFQ.js","assets/FichaDoPedido-DDOrn52i.js","assets/Folha-BmkLLPyo.js","assets/FormularioDaAnamnese-BiINpLa4.js","assets/InicioDoConsultorio-DOZvq3cQ.js","assets/Interruptor-C2orZG70.js","assets/MolduraComFoto-c23kvzo4.js","assets/MolduraPainel-CTxyRUi8.js","assets/PaginaAcompanhar-D-xYZPB2.js","assets/PaginaAgenda-CttlRKrg.js","assets/PaginaAmostra-JTOupLid.js","assets/PaginaAnamnese-Uzg_MJ53.js","assets/PaginaAnamneseGeral-CJdMsVU5.js","assets/PaginaBio-DrO9uMw4.js","assets/PaginaCadastro-Bh_rfu2_.js","assets/PaginaConfiguracoes-pwUOld8j.js","assets/PaginaConvite-D3OsoJln.js","assets/PaginaCriarConta-7YxaParD.js","assets/PaginaDoMemed-CztE0vtW.js","assets/PaginaDocpede-lyfYYXq2.js","assets/PaginaEntrar-UxWJEp3M.js","assets/PaginaEquipe-tyaI7wzn.js","assets/PaginaEsqueciSenha-2v5fIILV.js","assets/PaginaExcluirConta-CnNXzUqK.js","assets/PaginaHoje-B4zbFd8a.js","assets/PaginaImprimirFicha-B9hua-gl.js","assets/PaginaInicio-BOnh2fm0.js","assets/PaginaInstalar-FBcyG2cy.js","assets/PaginaMarca-D8RSXGXZ.js","assets/PaginaMeuCadastro-DF6gWgWW.js","assets/PaginaMeusPedidos-px6xTLvH.js","assets/PaginaModeloAnamnese-BQ6zOrDr.js","assets/PaginaNovaEvolucao-C4QLVNB5.js","assets/PaginaNovaSenha-Bkq1xf7C.js","assets/PaginaNovoPedido-Dyue4f8j.js","assets/PaginaPaciente-ZmDQP9cg.js","assets/PaginaPacientes-CjhY8q_W.js","assets/PaginaPedido-BiWBNDG9.js","assets/PaginaPlano-C2v3zq5M.js","assets/PaginaPrimeiroAcesso-BJWu2kYb.js","assets/PaginaQuadro-DiJZkqMy.js","assets/PaginaRecebimentos-DLSk1J7x.js","assets/PaginaRespostas-BqMkS6dK.js","assets/Pix-DiAe2xAx.js","assets/PrecoDoRemedio-CbT-ahPu.js","assets/Recorte-CNMKFlck.js","assets/Renovacoes-BWiD21pt.js","assets/SeletorDeArquivos-CvTwJMMk.js","assets/SeletorDeTema-Dpdh25Qg.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CvLz2JAN.js","assets/arrow-right-Cm6pCT6S.js","assets/arrow-up-ZTKIXkv6.js","assets/badge-check-BrQYERxo.js","assets/bell-ring-kCMLnait.js","assets/busca-B_u5_ZnQ.js","assets/cadeado-DRQ-S1g_.js","assets/calendar-check-2-Cwu8y0jb.js","assets/calendar-days-DYS1x7cH.js","assets/calendar-plus-nBtD2grr.js","assets/check-CFCQxc74.js","assets/chevron-down-wQ0cCRwa.js","assets/chevron-right-BP3ESPsT.js","assets/clipboard-list-Cp4ZojVT.js","assets/clock-C3p_vZ2l.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Dwf8uDA4.js","assets/consultorio-EZudrPYY.js","assets/copy-BOWySbjJ.js","assets/credit-card-DwsI8gBX.js","assets/cupom-BNqmkwRz.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/dados-DmsEyB5e.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-X2FnBX7l.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CDsSngxy.js","assets/erros-BbF-xp0Y.js","assets/external-link-DZympMWn.js","assets/faceId-C3Dy1QCm.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C-__oi5f.js","assets/file-text-CaYP1FTg.js","assets/flask-conical-VrFs84IG.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DpW6oge5.js","assets/imagem-Cw0ri5E6.js","assets/inbox-xvCl8VXy.js","assets/index-D-jIL5A5.css","assets/index-DLc5w9g4.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-zLBSwl9j.js","assets/linkDoPaciente-DLtDelzB.js","assets/lock-keyhole-a1MYKXMg.js","assets/mail-D40N20zE.js","assets/map-pin-DHBWygP7.js","assets/message-circle-DhhoVxnV.js","assets/minus-YICvuahK.js","assets/modulo-Bq0tkKml.js","assets/origem-DjewOOJf.js","assets/pecas-ByXCgcO0.js","assets/pen-line-CcRbHWLa.js","assets/perguntas-Bic1ukDq.js","assets/phone-D9AUk1oU.js","assets/pill-CPs6WE3r.js","assets/planos-mfBR-RoT.js","assets/play-CBfUKcTn.js","assets/plus-6fG6pvrM.js","assets/precos-DasnqQ4p.js","assets/rascunho-CZbfScd9.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-Cp6Nxf-J.js","assets/saude-BJ5sHXNq.js","assets/search-CNDBGe67.js","assets/search-x-CozkyOa4.js","assets/servidor-BJ2n-fyQ.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CHZyL0nJ.js","assets/sessao-Cf-rBcdM.js","assets/share-2-BIf5A8H-.js","assets/share-Zk4NgYfZ.js","assets/shield-check-BpK0aIuo.js","assets/situacao-Duh8mrzp.js","assets/src-eQoxf3oj.js","assets/ticket-percent-BdXaHkLQ.js","assets/tipos-BjnhuzXN.js","assets/transicao-STERIV5u.js","assets/trash-DuYWdkpy.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DK8u5gnq.js","assets/user-round-DDeBjT3w.js","assets/users-round-DYBHVKQS.js","assets/x-CWXkyAKA.js"];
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
