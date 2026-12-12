// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7fdc15c663c6";
const ARQUIVOS = ["assets/AreaDaEquipe-CYPOF8TM.js","assets/Avatar-Dy2c-YwD.js","assets/Baloes-C-ngEg1W.js","assets/BioDoMedico-0r-6ZNlD.js","assets/BlocoConferir-x11O81hf.js","assets/Campo-B9Q1z2wq.js","assets/CampoRemedio-BuPgYHgI.js","assets/CartaoDeAvisos-DLoPCJow.js","assets/Contador-CPTov8ol.js","assets/Etapas-Dnp17LcM.js","assets/FaixaDaSemana-BeYYmFVa.js","assets/FichaDoPedido-BrMjiRON.js","assets/Folha-D977FOP3.js","assets/FormularioDaAnamnese-bgAaV05Z.js","assets/InicioDoConsultorio-DSlsYsj3.js","assets/Interruptor-B9ON31D1.js","assets/MolduraComFoto-C3oqLx4X.js","assets/MolduraPainel-BwPdMl44.js","assets/PaginaAcompanhamento-CYqPh0p6.js","assets/PaginaAcompanhar-BhHCTOuB.js","assets/PaginaAgenda-BQNcP9e3.js","assets/PaginaAmostra-zuKjbG7Z.js","assets/PaginaAnamnese-D_Nr9EFs.js","assets/PaginaAnamneseGeral-Dx8-djhp.js","assets/PaginaBio-C4OLN2l2.js","assets/PaginaCadastro-DYjAdTe4.js","assets/PaginaConfiguracoes-Clwb14tk.js","assets/PaginaConvite-BjkD38ru.js","assets/PaginaCriarConta-1d5pjuoa.js","assets/PaginaDoMemed-4t72A0Xs.js","assets/PaginaDocpede-B4tZOfug.js","assets/PaginaEntrar-ub-dGk6u.js","assets/PaginaEquipe-C6NqsqJi.js","assets/PaginaEsqueciSenha-C8iJrtga.js","assets/PaginaExcluirConta-BbceJblq.js","assets/PaginaHoje-DkHVpLNG.js","assets/PaginaImprimirFicha-C-mIuyyN.js","assets/PaginaInicio-CmTIJCe2.js","assets/PaginaInstalar-BXT-CsNG.js","assets/PaginaMarca-VOStQX52.js","assets/PaginaMeuCadastro-BYTqI_dW.js","assets/PaginaMeusPedidos-1xlVK7HW.js","assets/PaginaModeloAnamnese-BCj38KUJ.js","assets/PaginaNovaEvolucao-D0joMFbz.js","assets/PaginaNovaSenha-D9MAX5bA.js","assets/PaginaNovoPedido-eBa0T6Cq.js","assets/PaginaPaciente-B1Ii0k2a.js","assets/PaginaPacientes-CQb07Ue4.js","assets/PaginaPedido-Dt8Qg3mT.js","assets/PaginaPlano-BDhk1uir.js","assets/PaginaPrimeiroAcesso-4YHehdpm.js","assets/PaginaQuadro-CSsXYCr-.js","assets/PaginaRecebimentos-BDdunSp2.js","assets/PaginaRespostas-2VVV8wxp.js","assets/Pix-xjk-mcJW.js","assets/PrecoDoRemedio-DxOD-fzC.js","assets/Recorte-BrpgmXxj.js","assets/Renovacoes-Bhawo0Ro.js","assets/SeletorDeArquivos-Dx9bD_-8.js","assets/SeletorDeTema-BfIPBc1l.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-f2MleDiW.js","assets/arrow-right-aXSqHK43.js","assets/arrow-up-_dOYAqA7.js","assets/badge-check-DlSOTn9V.js","assets/bell-ring-BvHuQTu0.js","assets/busca-DBgEd9Nr.js","assets/cadeado-DMwmiM6c.js","assets/calendar-check-2-D7nTz36I.js","assets/calendar-days-BszcAk45.js","assets/calendar-plus-7Zjh4Beu.js","assets/calendar-sync-C8tokmxI.js","assets/check-4A2Uz4rJ.js","assets/chevron-down-Di57KDjD.js","assets/chevron-right-Cnw7KoVo.js","assets/clipboard-list-OIL3TX_C.js","assets/clock-BOUtlstc.js","assets/consultas-D3MdAQJp.js","assets/consultorio-FLX2iU2T.js","assets/consultorio-np34l7wi.js","assets/copy-MgZ1dHmh.js","assets/credit-card-BPx5b8dt.js","assets/cupom-BNqmkwRz.js","assets/dados-5PbpZo9T.js","assets/dados-BSevu0kk.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/datas-BvUkPzip.js","assets/datas-DG_PvKHU.js","assets/doSite-DKfT3MWG.js","assets/download-CyrEJWlK.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Cw84v8qI.js","assets/erros-BbF-xp0Y.js","assets/external-link-BSELdtBA.js","assets/faceId-ovl7O_gq.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-DxnGwwgv.js","assets/flask-conical-C77dE3eq.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BhR6WMWT.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Cxx8E76Y.js","assets/index-CyCrG8ZD.css","assets/index-ENkLyiZx.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Cqj-KQtd.js","assets/linkDoPaciente-Be9eLlfj.js","assets/lock-keyhole-BnSAw2db.js","assets/mail-DqutPcDD.js","assets/map-pin-C1bUYPKr.js","assets/message-circle-mRhnKn7N.js","assets/minus-Dxxzs4tt.js","assets/modulo-DDdFV_WD.js","assets/origem-DjewOOJf.js","assets/pecas-Mu6q10Pg.js","assets/pen-line-BdcdjpMx.js","assets/perguntas-Bic1ukDq.js","assets/phone-CR1VMtoa.js","assets/pill-0lnM7Hcx.js","assets/planos-mfBR-RoT.js","assets/play-CcO5A1wX.js","assets/plus-DeYb49pl.js","assets/precos-DasnqQ4p.js","assets/rascunho-BgyzYNPx.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-Dbne1Hnp.js","assets/saude-BagenA2I.js","assets/search-DFCn6QpK.js","assets/search-x-CpvOiC5I.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-Be5w69hD.js","assets/servidor-CKkUOb-X.js","assets/sessao-Dd5gjH01.js","assets/share-2-jjRje4Gv.js","assets/share-BjXrLrCl.js","assets/shield-check-CUT9tfSL.js","assets/situacao-Duh8mrzp.js","assets/src-u6DPktIt.js","assets/ticket-percent-Dqo8Vphu.js","assets/tipos-BjnhuzXN.js","assets/transicao-28PWdoc5.js","assets/trash-Bej1Ic5b.js","assets/ufs-CNOcWzD_.js","assets/user-plus-B8OPHViW.js","assets/user-round-Yjm98Kbg.js","assets/users-round-BGyyWi3y.js","assets/x-BBKpKnsd.js"];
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
