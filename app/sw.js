// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "673209e58be4";
const ARQUIVOS = ["assets/AreaDaEquipe-C-rXBICI.js","assets/Avatar-Buqv44GH.js","assets/Baloes-Dxde-sVU.js","assets/BioDoMedico-CT5sPVdb.js","assets/BlocoConferir-CxGvqok4.js","assets/Campo-LtvhWFIG.js","assets/CampoRemedio-DGQIzhpA.js","assets/CartaoDeAvisos-BgCKKjir.js","assets/Contador-DfEE8j31.js","assets/Etapas-B23gDZ1N.js","assets/FaixaDaSemana-B-z3deOz.js","assets/FichaDoPedido-8zWOdSKW.js","assets/Folha-o3Ikehnn.js","assets/FormularioDaAnamnese-DdhWsdMs.js","assets/InicioDoConsultorio-NpZZWHFI.js","assets/Interruptor-ZKiBnmsw.js","assets/MolduraComFoto-B5qIli6b.js","assets/MolduraPainel-CCusnb_v.js","assets/PaginaAcompanhar-CEXdBKhY.js","assets/PaginaAgenda-CdAhKYoV.js","assets/PaginaAmostra-BMNRBHvW.js","assets/PaginaAnamnese-CbNzvFRW.js","assets/PaginaAnamneseGeral-BRJ-tY4S.js","assets/PaginaBio-DlNSSI__.js","assets/PaginaCadastro-B1TsLcCs.js","assets/PaginaConfiguracoes-mmYipD2-.js","assets/PaginaConvite-Cdg-L1Me.js","assets/PaginaCriarConta-DK45fM67.js","assets/PaginaDoMemed-DYg0FkN6.js","assets/PaginaDocpede-Be31JAiW.js","assets/PaginaEntrar-CgwNIGlk.js","assets/PaginaEquipe-Cda7tdwE.js","assets/PaginaEsqueciSenha-Bki9xAN_.js","assets/PaginaExcluirConta-pgCBCrfi.js","assets/PaginaHoje-CZII6ZOO.js","assets/PaginaImprimirFicha-BlW41weR.js","assets/PaginaInicio-D7yJGULF.js","assets/PaginaInstalar-CgxIXm2G.js","assets/PaginaMarca-C6iWJi78.js","assets/PaginaMeuCadastro-D2ukZQma.js","assets/PaginaMeusPedidos-BWem2RHn.js","assets/PaginaModeloAnamnese-B8qXLFTm.js","assets/PaginaNovaEvolucao-CU8pqrlt.js","assets/PaginaNovaSenha-DDgkwEMk.js","assets/PaginaNovoPedido-BWjFVL0l.js","assets/PaginaPaciente-B-bt7VXu.js","assets/PaginaPacientes-Dt44aURT.js","assets/PaginaPedido-rEBnsjyB.js","assets/PaginaPlano-Dbdkms4m.js","assets/PaginaPrimeiroAcesso-NbJwS-30.js","assets/PaginaQuadro-xZNUWcG8.js","assets/PaginaRecebimentos-CNeqsXFs.js","assets/PaginaRespostas-BKpQl9ye.js","assets/Pix-BsOlaYPZ.js","assets/PrecoDoRemedio-BYWVirGx.js","assets/Recorte-ITn77DP4.js","assets/Renovacoes-CnT-70yO.js","assets/SeletorDeArquivos-nX91kwNh.js","assets/SeletorDeTema-BSXp9pRB.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DRfp2azI.js","assets/arrow-right-CxsHF3-y.js","assets/arrow-up-D9IUDd4m.js","assets/badge-check-CFHLn3aH.js","assets/bell-ring-DDdwz4VR.js","assets/busca-CpHBvbFZ.js","assets/cadeado-CJQ5YfEP.js","assets/calendar-days-Cj487PR0.js","assets/calendar-plus-D51dliiO.js","assets/check-B9IrWXjY.js","assets/chevron-down-Cxb8Hf9W.js","assets/chevron-right-U0MRzf7a.js","assets/clipboard-list-CFvaily0.js","assets/clock-D8_vv9HY.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BZRjKB_x.js","assets/consultorio-DjRfoGpL.js","assets/copy-Dlthul2d.js","assets/credit-card-DzrDI2_8.js","assets/cupom-CuROrmN-.js","assets/dados-CkVB0IUh.js","assets/dados-D7-qzq7r.js","assets/dados-DV_5K-FH.js","assets/dados-HUkd3ejw.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-D-84e2fH.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DsaF_lf6.js","assets/erros-BbF-xp0Y.js","assets/external-link-ZJQxB_of.js","assets/faceId-YVSUjTOs.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-njhxJddf.js","assets/file-text-NAiwinzM.js","assets/flask-conical-C_dqDwJx.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BCf9F8CA.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CugfcNlu.js","assets/index-BNQAkYwc.js","assets/index-D-jIL5A5.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dhc2w21F.js","assets/linkDoPaciente-BYBStCtV.js","assets/lock-keyhole-Ntes0voj.js","assets/mail-BkQtOR2O.js","assets/map-pin-CFFiALbu.js","assets/message-circle-CUT0sHNR.js","assets/minus-D7DankSt.js","assets/modulo-B2lKl0mb.js","assets/origem-DBU1ACP2.js","assets/pecas-cBaoPg8r.js","assets/pen-line-BoOMs4M1.js","assets/perguntas-Bic1ukDq.js","assets/phone-n9_rpdhD.js","assets/pill-Carv5EIu.js","assets/planos-mfBR-RoT.js","assets/play-CkYxZZ9z.js","assets/plus-DcoBqu0d.js","assets/precos-DasnqQ4p.js","assets/rascunho-zcV8FWiK.js","assets/regras-UA2oPzaS.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-BdnvsD7g.js","assets/saude-BJ5sHXNq.js","assets/search-Dww7gGwp.js","assets/search-x-BS-Gcz2B.js","assets/servidor-B45zZLFu.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-Bz0ULaGo.js","assets/sessao-ClHZ6eq4.js","assets/share-2-s458UIz8.js","assets/share-Bzb71u0H.js","assets/shield-check-BKew4LH0.js","assets/situacao-Duh8mrzp.js","assets/src-DnvF6mWj.js","assets/ticket-percent-QdqLJXu5.js","assets/tipos-BjnhuzXN.js","assets/transicao-Bo59PoxT.js","assets/trash-CQcfgjnt.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BIOsc6R2.js","assets/user-round-CvkMfGYH.js","assets/users-round-eVThGRMd.js","assets/x-DHy056YO.js"];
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
