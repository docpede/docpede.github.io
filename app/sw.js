// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "5b172af5d5cf";
const ARQUIVOS = ["assets/AreaDaEquipe-OfHsuNsj.js","assets/Avatar-D7tghB7M.js","assets/Baloes-ya_eWRSs.js","assets/BioDoMedico-BUXjibJj.js","assets/BlocoConferir-DOHSGW46.js","assets/Campo-rOBmQVrU.js","assets/CampoRemedio-C1ny8LQu.js","assets/CartaoDeAvisos-BwMYMJY4.js","assets/Contador-6rAW7WZ_.js","assets/Etapas-BeGfYZz9.js","assets/FaixaDaSemana-CLdiyDzk.js","assets/FichaDoPedido-B8kvBTRr.js","assets/Folha-DD6NvR6-.js","assets/FormularioDaAnamnese-QBeVCTL9.js","assets/InicioDoConsultorio-jTUvA_Fx.js","assets/Interruptor-DTzfqSAg.js","assets/MolduraComFoto-CJmJ764z.js","assets/MolduraPainel-BnqpZtB0.js","assets/PaginaAcompanhar-CNyMD3c3.js","assets/PaginaAgenda-D6x44Qz1.js","assets/PaginaAmostra-CyuXGtUO.js","assets/PaginaAnamnese-DLMrt7tK.js","assets/PaginaAnamneseGeral-Doks57kR.js","assets/PaginaBio-CUUIAVpp.js","assets/PaginaCadastro-gTuN_Cc-.js","assets/PaginaConfiguracoes-BPuT9OVF.js","assets/PaginaConvite-BD1lH3E3.js","assets/PaginaCriarConta-COUB831f.js","assets/PaginaDoMemed-Ce-RopJv.js","assets/PaginaEntrar-CNk_b43Z.js","assets/PaginaEquipe-BwSyIHza.js","assets/PaginaEsqueciSenha-Dasc2H9B.js","assets/PaginaExcluirConta-D1DnD9GB.js","assets/PaginaHoje-DY5GCFTX.js","assets/PaginaImprimirFicha-JeUPwpaz.js","assets/PaginaInicio-DnZPkTgy.js","assets/PaginaInstalar-CJ1y2wK7.js","assets/PaginaMarca-DUSLgO1D.js","assets/PaginaMeuCadastro-Czpw30bD.js","assets/PaginaMeusPedidos-BOpN95EY.js","assets/PaginaModeloAnamnese-DUvw5QeA.js","assets/PaginaNovaEvolucao-4lt3Syun.js","assets/PaginaNovaSenha-BhUv6QkC.js","assets/PaginaNovoPedido-Br6uj_q7.js","assets/PaginaPaciente-CEI7kCEL.js","assets/PaginaPacientes-BzLIE2q3.js","assets/PaginaPedido-CNHZ4Z3t.js","assets/PaginaPlano-CD89c8g9.js","assets/PaginaPrimeiroAcesso-BibtHTeZ.js","assets/PaginaQuadro-DoZvQrku.js","assets/PaginaRecebimentos-B2AxC0o_.js","assets/PaginaRespostas-Dk5poVaz.js","assets/Pix-C5XkLDQ8.js","assets/PrecoDoRemedio-CjzdFpdo.js","assets/Recorte-qbNCbHqJ.js","assets/SeletorDeArquivos-DyFrBtOy.js","assets/SeletorDeTema-DJJi5sg4.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CsmJ7fOH.js","assets/arrow-right-Bs5l9MXm.js","assets/arrow-up-DspWDlTa.js","assets/bell-ring-C49ZOZMC.js","assets/busca-CzWvEB_K.js","assets/cadeado-Cb7eaONq.js","assets/calendar-days-6B95yQ8Y.js","assets/check-Cj1mpldE.js","assets/chevron-down-CNqZvx4g.js","assets/chevron-right-CcwHltX-.js","assets/clipboard-list-BJcZABLx.js","assets/clock-DcTZdIAX.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BEdNm_A7.js","assets/consultorio-D6CHzb3I.js","assets/copy-C3L-Hr6j.js","assets/credit-card-Ba4yNYwr.js","assets/dados-B6gThPb3.js","assets/dados-D1u6lilK.js","assets/dados-DnznMc5h.js","assets/dados-DozpqVis.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-CcEacJ8u.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DPevyPEn.js","assets/erros-BbF-xp0Y.js","assets/external-link-BtB8SDwB.js","assets/faceId-BXx73mvX.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D0yxB8ik.js","assets/file-text-RD2EW_pe.js","assets/flask-conical-rRbBZy-2.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-B7ogPcGZ.js","assets/imagem-Cw0ri5E6.js","assets/inbox-88g1eZUY.js","assets/index-CTlCg-JL.js","assets/index-D06JvK5i.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DEF39FDU.js","assets/linkDoPaciente-BNx_PxvX.js","assets/lock-keyhole-CTLtzXu0.js","assets/map-pin-BQtNHliF.js","assets/message-circle-CtrrJRH6.js","assets/minus-Tn2nHJuv.js","assets/modulo-BiBk2U_Q.js","assets/pecas-BFp8HBjh.js","assets/pen-line-DFp7D4-P.js","assets/perguntas-Bic1ukDq.js","assets/phone-CdSvLrMm.js","assets/pill-CNRNrkRF.js","assets/planos-DlD7JrO1.js","assets/plus-mfuEQExs.js","assets/rascunho-B0sNOaPt.js","assets/regras-CA54reYL.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-BHGd13DX.js","assets/saude-B8R4Hwlp.js","assets/search-BAwD5uBN.js","assets/search-x-CzBcz1EU.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CdmJcSLZ.js","assets/servidor-DzGdVHJy.js","assets/sessao-CQsgYKqu.js","assets/share-2-B14kYU5b.js","assets/share-C-l_ToIO.js","assets/shield-check-CTvR2tvp.js","assets/situacao-Duh8mrzp.js","assets/src-jlAqskxM.js","assets/tipos-BjnhuzXN.js","assets/transicao-Bmqynu3J.js","assets/trash-BztiZSHs.js","assets/ufs-CNOcWzD_.js","assets/user-plus-C10-kVjT.js","assets/user-round-kndcFmHk.js","assets/users-round-CBMcXQny.js","assets/x-CKNb3yE5.js"];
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
