// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "6ab6fabbf50e";
const ARQUIVOS = ["assets/AreaDaEquipe-cdPft4I6.js","assets/Avatar-BDQzmeGA.js","assets/Baloes-Drn6ltmb.js","assets/BioDoMedico-DAsVlymN.js","assets/BlocoConferir-DcgvOkLa.js","assets/CaixaDePresente-CXD_t8jZ.js","assets/Campo-Drb4u_vx.js","assets/CampoRemedio-BgMV9-Ph.js","assets/CartaoDeAvisos-BQmT4zfI.js","assets/Contador-QDEv6pbU.js","assets/Etapas-BLxFIZcY.js","assets/FaixaDaSemana-OjqW-rsG.js","assets/FichaDoPedido-uiFFUEXR.js","assets/Folha-9JTfpaFD.js","assets/FormularioDaAnamnese-H3NwyyXd.js","assets/InicioDoConsultorio-dFs5KPj1.js","assets/Interruptor-rs51pCvt.js","assets/MolduraComFoto-BX2DXrvD.js","assets/MolduraPainel-yI43qdTC.js","assets/PaginaAcompanhamento-DuKEi7Uf.js","assets/PaginaAcompanhar-CyKY3ZA7.js","assets/PaginaAgenda-CwrSjC0G.js","assets/PaginaAmostra-COXBJzzN.js","assets/PaginaAnamnese-CZvMk32E.js","assets/PaginaAnamneseGeral-CdyhEQQv.js","assets/PaginaBio-CXYYnfDl.js","assets/PaginaCadastro-wsAwUk2o.js","assets/PaginaConfiguracoes-C24do7pK.js","assets/PaginaConvite-DKKBrK3j.js","assets/PaginaCriarConta-DZDjkp1A.js","assets/PaginaDoMemed-DZ2O4vZh.js","assets/PaginaDocpede-ueFGFqjX.js","assets/PaginaEntrar-BI8gGO9j.js","assets/PaginaEquipe-DeKZLc3r.js","assets/PaginaEsqueciSenha-DNhnqUkL.js","assets/PaginaExcluirConta-ceUKjXWk.js","assets/PaginaHoje-mYg2HDxR.js","assets/PaginaImprimirFicha-Chq6Ibk4.js","assets/PaginaInicio-Cs4GnCW3.js","assets/PaginaInstalar-BRzq7Vav.js","assets/PaginaMarca-DQR6VpYL.js","assets/PaginaMeuCadastro-2yXMDFl9.js","assets/PaginaMeusPedidos-ChGkAoIm.js","assets/PaginaModeloAnamnese-CUV7X6w3.js","assets/PaginaNovaEvolucao-BJWVswyG.js","assets/PaginaNovaSenha-knQmmQN7.js","assets/PaginaNovoPedido-B-8i3B4A.js","assets/PaginaPaciente-DuZm5dIb.js","assets/PaginaPacientes-BZAcKhaR.js","assets/PaginaPedido-BqElCaHB.js","assets/PaginaPlano-Dp0tiWsD.js","assets/PaginaPrimeiroAcesso-BQ8emDlC.js","assets/PaginaQuadro-DHUMwNTR.js","assets/PaginaRecebimentos-CbX2Pymb.js","assets/PaginaRespostas-DO9IWs3D.js","assets/Pix-C4QBQcWX.js","assets/PrecoDoRemedio-DrWRKYmu.js","assets/Recorte-C5aJAMOS.js","assets/Renovacoes-Bdi5kCUF.js","assets/SeletorDeArquivos-BMyJFun5.js","assets/SeletorDeTema-HgandOxO.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-Dnpl-f4D.js","assets/arrow-right-csd2plbF.js","assets/arrow-up-Bl27shyI.js","assets/badge-check-B9heZ3A5.js","assets/bell-ring-vILISYGC.js","assets/busca-t6F-kA4c.js","assets/cadeado-DgLDiNz3.js","assets/calendar-check-2-8IqDIRBw.js","assets/calendar-days-BW8zCj2m.js","assets/calendar-plus-DEWSKBHm.js","assets/calendar-sync-D8m0FNXj.js","assets/check-Ca_XLOmk.js","assets/chevron-down-D5YdDrAY.js","assets/chevron-right-ixOm71uF.js","assets/clipboard-list-CnhnGe93.js","assets/clock-DtTfV8q5.js","assets/consultas-D3MdAQJp.js","assets/consultorio-8gDTnZjf.js","assets/consultorio-Bxsnp--2.js","assets/copy-VoqRY0DQ.js","assets/credit-card-gwCiFxGc.js","assets/cupom-CKUAUf-_.js","assets/dados-B5yeWBRg.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-D78Udo4C.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/datas-CRLQQUDP.js","assets/datas-DG_PvKHU.js","assets/doSite-DKfT3MWG.js","assets/download-YNnhRpOl.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DUL8MZUd.js","assets/erros-BbF-xp0Y.js","assets/external-link-CQSf-UWe.js","assets/faceId-CvstPGHb.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-BGTW8rNG.js","assets/flask-conical-DHUAL5ea.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-UIlag-31.js","assets/imagem-Cw0ri5E6.js","assets/inbox-6S2_E0h6.js","assets/index-BqtgSZ2s.css","assets/index-DDu7yetU.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-CoTx7apb.js","assets/linkDoPaciente-BjRtirP9.js","assets/lock-keyhole-BXyCsELy.js","assets/mail-BmPj5vH0.js","assets/map-pin-ljhGW2F7.js","assets/message-circle-qbtsJ9xY.js","assets/minus--PnkUPHd.js","assets/modulo-DTLcYw2r.js","assets/origem-CCMYHOYg.js","assets/pecas-CqiqU8Wm.js","assets/pen-line-B_pRN-zD.js","assets/perguntas-Bic1ukDq.js","assets/phone-DOuftcQo.js","assets/pill-wRExAiBN.js","assets/planos-mfBR-RoT.js","assets/play-BZT-ziPc.js","assets/plus-CQEEk_lo.js","assets/precos-DasnqQ4p.js","assets/rascunho-U8Us5uFY.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-DQnZhX21.js","assets/saude-BagenA2I.js","assets/search-CN7aSLn1.js","assets/search-x-DCMZzcUR.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BfqBV7rL.js","assets/servidor-DPiLvbZj.js","assets/sessao-CiIB72iF.js","assets/share-2-Ca9qLB27.js","assets/share-DGIBDCQc.js","assets/shield-check-CV1db7Nm.js","assets/situacao-Duh8mrzp.js","assets/src-CWN584fE.js","assets/ticket-percent-C6C3bXGF.js","assets/tipos-BjnhuzXN.js","assets/transicao-Rq9oIFvg.js","assets/trash-DPLoHG7E.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Dy-xOD66.js","assets/user-round-D-Hez6F1.js","assets/users-round-3mDPFaoN.js","assets/wallet-CtykUhq7.js","assets/x-CWOq6xqh.js"];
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
