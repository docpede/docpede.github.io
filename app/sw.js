// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "c6e1493f0421";
const ARQUIVOS = ["assets/AreaDaEquipe-BXyImkVK.js","assets/Avatar-CO9S3ben.js","assets/Baloes-7G6EBtbe.js","assets/BioDoMedico-MwrRAQ7g.js","assets/BlocoConferir-CeUxrjjB.js","assets/Campo-xaUxakGd.js","assets/CampoRemedio-BGFo607D.js","assets/CartaoDeAvisos-CHlGA9xb.js","assets/Contador-c6kTVx_t.js","assets/Etapas-lEWqFBbv.js","assets/FaixaDaSemana-CPDKKhUp.js","assets/FichaDoPedido-1VKoQtqu.js","assets/Folha-Ct4LYUmY.js","assets/FormularioDaAnamnese-DImr_InF.js","assets/InicioDoConsultorio-Dxf3ZJGC.js","assets/Interruptor-DuEozy59.js","assets/MolduraComFoto-yn4526M5.js","assets/MolduraPainel-CdXZ7T7p.js","assets/PaginaAcompanhar-DgHXpV3_.js","assets/PaginaAgenda-CUfofRtj.js","assets/PaginaAmostra-eG2kX51q.js","assets/PaginaAnamnese-CqvcxLRj.js","assets/PaginaAnamneseGeral-DC3y1JSR.js","assets/PaginaBio-dKs3CLXG.js","assets/PaginaCadastro-Cw_Mjq-m.js","assets/PaginaConfiguracoes-BrOlppiM.js","assets/PaginaConvite-B3gLyFTP.js","assets/PaginaCriarConta-bvxqtdI9.js","assets/PaginaDoMemed-BIoGBv83.js","assets/PaginaDocpede-DKnY79y-.js","assets/PaginaEntrar-D2PSnxeM.js","assets/PaginaEquipe-B9N34D7w.js","assets/PaginaEsqueciSenha-BNC2bRva.js","assets/PaginaExcluirConta-nWgBf2o_.js","assets/PaginaHoje-Cqq8kx84.js","assets/PaginaImprimirFicha-2XEToqL4.js","assets/PaginaInicio-sjt-gd3D.js","assets/PaginaInstalar-BmuWg_C8.js","assets/PaginaMarca-B1TPtQF4.js","assets/PaginaMeuCadastro-DViURkOq.js","assets/PaginaMeusPedidos-DcEhyF2u.js","assets/PaginaModeloAnamnese-B3A00YrH.js","assets/PaginaNovaEvolucao-o6g83VDN.js","assets/PaginaNovaSenha-CaVxxiW7.js","assets/PaginaNovoPedido-DdC-dDt3.js","assets/PaginaPaciente-DU3FqNv4.js","assets/PaginaPacientes-CyCKSibb.js","assets/PaginaPedido-D0-VOyJH.js","assets/PaginaPlano-BWRAKwZG.js","assets/PaginaPrimeiroAcesso-C9HKjA4m.js","assets/PaginaQuadro-ClGa93cA.js","assets/PaginaRecebimentos-CfOv_Zl3.js","assets/PaginaRespostas-3AvBmJa1.js","assets/Pix-C3DQavwd.js","assets/PrecoDoRemedio-BBluAs7A.js","assets/Recorte-BUAkDQfF.js","assets/Renovacoes-BeKhmb7w.js","assets/SeletorDeArquivos-DpZFqg1c.js","assets/SeletorDeTema-CJCsU5if.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-BknDX3Mm.js","assets/arrow-right-BEHIADLc.js","assets/arrow-up-BpYOHupW.js","assets/badge-check-DiGZpjRK.js","assets/bell-ring-CjDXUyJi.js","assets/busca-BWlZB3nA.js","assets/cadeado-DPoJjndO.js","assets/calendar-days-C_-83mJZ.js","assets/calendar-plus-Cxh_IRro.js","assets/check-C7oU8klT.js","assets/chevron-down-DfC5RTYu.js","assets/chevron-right-DYF_Ay9N.js","assets/clipboard-list-DY6cgnV_.js","assets/clock-Hq2jJE2R.js","assets/consultas-D3MdAQJp.js","assets/consultorio-CZklg1vG.js","assets/consultorio-z5v9xiUO.js","assets/copy-D1imtQAM.js","assets/credit-card-DIrKit5R.js","assets/cupom-CuROrmN-.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/dados-DhZupmMP.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-6njLmW6U.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BndfDI9a.js","assets/erros-BbF-xp0Y.js","assets/external-link-BbvxdgOJ.js","assets/faceId-CmcUExRM.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-njhxJddf.js","assets/file-text-DJYw7hmX.js","assets/flask-conical-coxlGBOD.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas--bf_Xe6h.js","assets/imagem-Cw0ri5E6.js","assets/inbox-B-B5KYjp.js","assets/index-B8QG9Cv9.js","assets/index-D-jIL5A5.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DIy_Y6sF.js","assets/linkDoPaciente-_4tLNQXA.js","assets/lock-keyhole-CpjkDgtm.js","assets/mail-CcyBir9X.js","assets/map-pin-DTTPIlnI.js","assets/message-circle-B01ACL-U.js","assets/minus-CpwKY7N5.js","assets/modulo-Dj0NyTyo.js","assets/origem-DBU1ACP2.js","assets/pecas-CYVmxvK7.js","assets/pen-line-B3cHPjrT.js","assets/perguntas-Bic1ukDq.js","assets/phone-BOqfKs7e.js","assets/pill-Bt695eVG.js","assets/planos-mfBR-RoT.js","assets/play-BSyzgn4p.js","assets/plus-CzqfEoe7.js","assets/precos-DasnqQ4p.js","assets/rascunho-DLX2NZMO.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-9s-dkh1W.js","assets/saude-BJ5sHXNq.js","assets/search-BDVRHwOW.js","assets/search-x-Rj6Hfm3O.js","assets/servidor-0pi0gO7c.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DC588BF2.js","assets/sessao-YhCHc7Lm.js","assets/share-2-A3_-PID4.js","assets/share-4m1z0Tss.js","assets/shield-check-DEQ6W7ol.js","assets/situacao-Duh8mrzp.js","assets/src-DgqS0pCC.js","assets/ticket-percent-DM4aHuKF.js","assets/tipos-BjnhuzXN.js","assets/transicao-Cvg53v5t.js","assets/trash-DapEAMfZ.js","assets/ufs-CNOcWzD_.js","assets/user-plus-B3mU9kcK.js","assets/user-round-BQVnjSSE.js","assets/users-round-BOyoDaiX.js","assets/x-DIkMQ2Sf.js"];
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
