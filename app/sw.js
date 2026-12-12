// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "6bef6dd959a1";
const ARQUIVOS = ["assets/AreaDaEquipe-BSmAoDkh.js","assets/Avatar-DU7DzFv8.js","assets/Baloes-CVlY07bB.js","assets/BioDoMedico-DD_xS93P.js","assets/BlocoConferir-DkpPp2vM.js","assets/Campo-R5U0zh2R.js","assets/CampoRemedio-BwZv31ck.js","assets/CartaoDeAvisos-DizUMJgm.js","assets/Contador-BHz_EvSb.js","assets/Etapas-CDteJnCw.js","assets/FaixaDaSemana-DmsFWy_8.js","assets/FichaDoPedido-mxiLQMPI.js","assets/Folha-iZaRyWMa.js","assets/FormularioDaAnamnese-tWtqHsEi.js","assets/InicioDoConsultorio-Dgwq1iG6.js","assets/Interruptor-D4DpITic.js","assets/MolduraComFoto-wGyBLA0b.js","assets/MolduraPainel-CTfHwym_.js","assets/PaginaAcompanhamento-C7OgpAn6.js","assets/PaginaAcompanhar-DovbVscT.js","assets/PaginaAgenda-BKFurd--.js","assets/PaginaAmostra-ChKg7k96.js","assets/PaginaAnamnese-B9AVvtZc.js","assets/PaginaAnamneseGeral-Bs5uVVu0.js","assets/PaginaBio-9HQBrA2R.js","assets/PaginaCadastro-BrvZNV63.js","assets/PaginaConfiguracoes-B3Bt0TBA.js","assets/PaginaConvite-D3TV509i.js","assets/PaginaCriarConta-pU7BAeY0.js","assets/PaginaDoMemed-BtIopbpX.js","assets/PaginaDocpede-Mrx3mPkQ.js","assets/PaginaEntrar-9ZkbGs8E.js","assets/PaginaEquipe-DvN6RwjB.js","assets/PaginaEsqueciSenha-Db518bqU.js","assets/PaginaExcluirConta-DfX5G5QW.js","assets/PaginaHoje-BFx1DBjV.js","assets/PaginaImprimirFicha-DOWsDvRs.js","assets/PaginaInicio-pxiYBa9n.js","assets/PaginaInstalar-BgfqgSOh.js","assets/PaginaMarca-DhE6TOYo.js","assets/PaginaMeuCadastro-B3Qw6TNa.js","assets/PaginaMeusPedidos-7ZrNbYYr.js","assets/PaginaModeloAnamnese-DUUXjN1I.js","assets/PaginaNovaEvolucao-BANFwZ9c.js","assets/PaginaNovaSenha-D1Uzid5W.js","assets/PaginaNovoPedido-CYiLPNPM.js","assets/PaginaPaciente-CcMBiAuo.js","assets/PaginaPacientes-sUSJLtKm.js","assets/PaginaPedido-yTBdM_fC.js","assets/PaginaPlano-DU3VvIb_.js","assets/PaginaPrimeiroAcesso-C4Ba1mRm.js","assets/PaginaQuadro-BSYVQA3r.js","assets/PaginaRecebimentos-CWzE76VE.js","assets/PaginaRespostas-CT9-kEW-.js","assets/Pix-TexxWSHi.js","assets/PrecoDoRemedio-CvMH35Gr.js","assets/Recorte--fpsylFm.js","assets/Renovacoes-DujN164z.js","assets/SeletorDeArquivos-BRhVjpiD.js","assets/SeletorDeTema-CVVB9zLN.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-Bq8c29-z.js","assets/arrow-right-BgmrrUf2.js","assets/arrow-up-D8Lx6P2C.js","assets/badge-check-CTuAiihG.js","assets/bell-ring-BucH6g6L.js","assets/busca-DgSgTcrF.js","assets/cadeado-D4Cj7DRF.js","assets/calendar-check-2-Dkkmm1BV.js","assets/calendar-days-wMUVERWe.js","assets/calendar-plus-C-Yopryc.js","assets/calendar-sync-CniVHp4n.js","assets/check-Bs_ZGoAV.js","assets/chevron-down-DphchTwF.js","assets/chevron-right-chf9jdOq.js","assets/clipboard-list-BI-NsPwW.js","assets/clock-BS42cvcO.js","assets/consultas-D3MdAQJp.js","assets/consultorio-C5z0JWr7.js","assets/consultorio-CJKDUtu_.js","assets/copy-DoqFLYkb.js","assets/credit-card-KnAA2pmz.js","assets/cupom-BNqmkwRz.js","assets/dados-BrKCCoKb.js","assets/dados-CQx87jyB.js","assets/dados-CcOnCE7G.js","assets/dados-CkVB0IUh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-DZMcRDWv.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BhIVGVcM.js","assets/erros-BbF-xp0Y.js","assets/external-link-DaxdW4XO.js","assets/faceId-DQTwA5rt.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-srcrYFlw.js","assets/flask-conical-Bp4Gt0Xu.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-D7wIOlDn.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BEbVYdV1.js","assets/index-B9VYQgPT.js","assets/index-CRzy-W9a.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dc6aBJJX.js","assets/linkDoPaciente-DOLpHdVY.js","assets/lock-keyhole-C7Zry7oE.js","assets/mail-B7MqWTgW.js","assets/map-pin-0c1dFzFp.js","assets/message-circle-BiVxicKl.js","assets/minus-BEf8LMvb.js","assets/modulo-byzWdvFG.js","assets/origem-DjewOOJf.js","assets/pecas-t-JGJwsI.js","assets/pen-line-CM6plEKk.js","assets/perguntas-Bic1ukDq.js","assets/phone-Cj9kGwd6.js","assets/pill-DWIzXWeY.js","assets/planos-mfBR-RoT.js","assets/play--34_rS1X.js","assets/plus-APdxIga4.js","assets/precos-DasnqQ4p.js","assets/rascunho-B2AsdkQq.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-BMgKLkJU.js","assets/saude-BagenA2I.js","assets/search-cFYTRhSw.js","assets/search-x-DSr9867M.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-JIZyXNyG.js","assets/servidor-TnfMtWFy.js","assets/sessao-8h4BV4zU.js","assets/share-2-CQaEd5kV.js","assets/share-BIZ2uBo5.js","assets/shield-check-CKZIpWle.js","assets/situacao-Duh8mrzp.js","assets/src-gFXZF61T.js","assets/ticket-percent-BZeaa-5Q.js","assets/tipos-BjnhuzXN.js","assets/transicao-DzapcHPP.js","assets/trash-CovsuOKq.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DSt0eWpJ.js","assets/user-round-BTSRW5IG.js","assets/users-round-C2VkFd0L.js","assets/x-BQXTDwfY.js"];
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
