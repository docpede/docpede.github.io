// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "767751992d96";
const ARQUIVOS = ["assets/AreaDaEquipe-Bze5cOgr.js","assets/Avatar-DEzo0c-B.js","assets/Baloes-h-e8LdEt.js","assets/BioDoMedico-wuDU9-Kz.js","assets/BlocoConferir-D0MTruLr.js","assets/Campo-CMNjF9AZ.js","assets/CampoRemedio-adwcDP_C.js","assets/CartaoDeAvisos-acXx0JnB.js","assets/Contador-DnblGIGD.js","assets/Etapas-DrEllcGW.js","assets/FaixaDaSemana-C93zKVPH.js","assets/FichaDoPedido-pXVKykFi.js","assets/Folha-DJ9tS9tD.js","assets/FormularioDaAnamnese-Co7qfdFI.js","assets/InicioDoConsultorio-ByKFDv64.js","assets/Interruptor-Deu3g-tn.js","assets/MolduraComFoto-BE3xWjIf.js","assets/MolduraPainel-OldcNi0Q.js","assets/PaginaAcompanhamento-DvhbY0Fi.js","assets/PaginaAcompanhar-CqkAD9Uk.js","assets/PaginaAgenda-Dvf8vgwc.js","assets/PaginaAmostra-DrPNCHuX.js","assets/PaginaAnamnese-kTnolN3h.js","assets/PaginaAnamneseGeral-CdjLt3CM.js","assets/PaginaBio-BrEMJ34W.js","assets/PaginaCadastro-BADERI1E.js","assets/PaginaConfiguracoes-COjq1TA9.js","assets/PaginaConvite-9-oy0YZw.js","assets/PaginaCriarConta-C-R2GETP.js","assets/PaginaDoMemed-BljAI0J2.js","assets/PaginaDocpede-D3ZDDZr4.js","assets/PaginaEntrar-fJvpEg3a.js","assets/PaginaEquipe-DgY3wAdj.js","assets/PaginaEsqueciSenha-BRM_zIxu.js","assets/PaginaExcluirConta-OYz9OL6F.js","assets/PaginaHoje-DEWunODM.js","assets/PaginaImprimirFicha-DtArSU6j.js","assets/PaginaInicio-LwoVdlZy.js","assets/PaginaInstalar-BhaYpMQl.js","assets/PaginaMarca-ILY1jQE8.js","assets/PaginaMeuCadastro-BI6s6E0O.js","assets/PaginaMeusPedidos-ByflygmM.js","assets/PaginaModeloAnamnese-BD-OiWuT.js","assets/PaginaNovaEvolucao-0qSh9vuQ.js","assets/PaginaNovaSenha-C1Ng3qRK.js","assets/PaginaNovoPedido-B0e3h1B6.js","assets/PaginaPaciente-CE0Cjocu.js","assets/PaginaPacientes-BysNFLs1.js","assets/PaginaPedido-B13XOzNa.js","assets/PaginaPlano-BdlX3Woq.js","assets/PaginaPrimeiroAcesso-DamPqdfH.js","assets/PaginaQuadro-BpE-otT4.js","assets/PaginaRecebimentos-CnBO8VLU.js","assets/PaginaRespostas-BuyXgl--.js","assets/Pix-CfrrNWYu.js","assets/PrecoDoRemedio-Cxnk2-bK.js","assets/Recorte-BeXksMq0.js","assets/Renovacoes-rBfhlBE7.js","assets/SeletorDeArquivos-BJEPMCsa.js","assets/SeletorDeTema-C11o3mwT.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CpGgmYG_.js","assets/arrow-right-CpfcXuya.js","assets/arrow-up-DujsnZTw.js","assets/badge-check-DGJjgIbK.js","assets/bell-ring-e1nGZnJ9.js","assets/busca-3LkhiTyM.js","assets/cadeado-O_oNFj2a.js","assets/calendar-check-2-BHzY9cos.js","assets/calendar-days-CfsDYRNX.js","assets/calendar-plus-Cu118YtP.js","assets/calendar-sync-jTdtmTsj.js","assets/check-DrFTmlqN.js","assets/chevron-down-5XMo5BaW.js","assets/chevron-right-ChRCLhuO.js","assets/clipboard-list-C7FA_RAi.js","assets/clock-u5ACxVu_.js","assets/consultas-D3MdAQJp.js","assets/consultorio-3oRz4-SZ.js","assets/consultorio-c2IbtY2C.js","assets/copy-D9rxQUb9.js","assets/credit-card-BkSLiaQz.js","assets/cupom-BNqmkwRz.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-CoRm4z0p.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-KQY2puqE.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-8P_U436S.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-tUjOscos.js","assets/erros-BbF-xp0Y.js","assets/external-link-f1F8mule.js","assets/faceId-DXGSizJ5.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-2jl3JVPN.js","assets/flask-conical-BUyEbMa1.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BydbNCFJ.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BuOtqeVE.js","assets/index-BXGxO03G.js","assets/index-CRzy-W9a.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-CdtYn70A.js","assets/linkDoPaciente-CE-JYqxw.js","assets/lock-keyhole-Cn7Gfplv.js","assets/mail-BtkTIw71.js","assets/map-pin-CEuxX_uf.js","assets/message-circle-DIFp3Y0-.js","assets/minus-DhzQ0JUr.js","assets/modulo-DSrTfoEv.js","assets/origem-DjewOOJf.js","assets/pecas-iSF5ZFGV.js","assets/pen-line-CxzwLotD.js","assets/perguntas-Bic1ukDq.js","assets/phone-Q-n0jpY2.js","assets/pill-D2mQmz_m.js","assets/planos-mfBR-RoT.js","assets/play-D6waUXja.js","assets/plus-C6gYoKC7.js","assets/precos-DasnqQ4p.js","assets/rascunho-2_irfCA9.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CYB2bsmx.js","assets/saude-BagenA2I.js","assets/search-YjUSCmKu.js","assets/search-x-Sx-xJ6LO.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CPvzvqyp.js","assets/servidor-DYRfnoNv.js","assets/sessao-SH6I04np.js","assets/share-2-Dc32pNFp.js","assets/share-CRecdmew.js","assets/shield-check-CN1dpAHm.js","assets/situacao-Duh8mrzp.js","assets/src-Br_G9gha.js","assets/ticket-percent-C5u0FXub.js","assets/tipos-BjnhuzXN.js","assets/transicao-CFPvGyT5.js","assets/trash-BpV63hER.js","assets/ufs-CNOcWzD_.js","assets/user-plus-AxQBW3gy.js","assets/user-round-Dc_LKbX3.js","assets/users-round-6GiwOnSy.js","assets/x-Dxran96Q.js"];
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
