// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "69f51de4a868";
const ARQUIVOS = ["assets/AreaDaEquipe-uHp9gKs0.js","assets/Avatar-Bh6I4X8V.js","assets/AvisoDeAtraso-C5UixGWK.js","assets/Baloes-D1WxFQE1.js","assets/BioDoMedico-SLHh7ysc.js","assets/BlocoConferir-CdWpqH9t.js","assets/CaixaDePresente-4HsQD53H.js","assets/Campo-CtoevruK.js","assets/CartaoDeAvisos-wjrIuQtW.js","assets/CartaoVisual-BCSZaoBP.js","assets/Contador-CCANRsIK.js","assets/EditorDeDias-CALbhR9y.js","assets/EquipeDaClinica-7XKDE6Bh.js","assets/Etapas-BZbPN2Xc.js","assets/FaixaDaSemana-DeJVmH97.js","assets/FichaDoPedido-KaZgv9S-.js","assets/Folha-BLksZTuq.js","assets/FolhaDocumento-BaGLvy3T.js","assets/FormularioDaAnamnese-D_sz3lDP.js","assets/Graficos-GVoqPgoh.js","assets/IconesDoMenu-DiQzv33-.js","assets/InicioDoConsultorio-DM0D4WFT.js","assets/Interruptor-DBE6f6b1.js","assets/IrParaOPainel-CxSUuQse.js","assets/LinkDireto-B352BYaC.js","assets/MolduraComFoto-CG3GioqH.js","assets/MolduraPainel-Cj3bWXtD.js","assets/PaginaAcompanhamento-BVBvSnUh.js","assets/PaginaAcompanhar-B_aCB0Cz.js","assets/PaginaAgenda-CHJgUEKZ.js","assets/PaginaAmostra-D7k1Oj3g.js","assets/PaginaAnamnese-DsKcCp59.js","assets/PaginaAnamneseGeral-DbE_kpOE.js","assets/PaginaAssinar-BuHNtmSs.js","assets/PaginaBio-CKKS3oIy.js","assets/PaginaCadastro-DYPyxvd8.js","assets/PaginaCodigo--8F0AliU.js","assets/PaginaCompartilhados-B23dRWaB.js","assets/PaginaConfiguracoes-CmB6j9kr.js","assets/PaginaConvite-CER0Kxrq.js","assets/PaginaCriarConta-X9aSaJat.js","assets/PaginaDoMemed-BRWU7wtB.js","assets/PaginaEntrar-gS-o3HC8.js","assets/PaginaEquipe-BLE9uXcs.js","assets/PaginaEsqueciSenha-BYYCnYC4.js","assets/PaginaExcluirConta-BsCUNCfn.js","assets/PaginaFarmacia-ot2Esc44.js","assets/PaginaHoje-6fgrVnMF.js","assets/PaginaImprimirFicha-CXqwakqe.js","assets/PaginaImprimirRelatorio-BrwGvVCa.js","assets/PaginaInicio-BJSlWeMQ.js","assets/PaginaInstalar-CkU-ubLc.js","assets/PaginaLocais-D4jthVki.js","assets/PaginaMarca-BJWVfqHA.js","assets/PaginaMeuCadastro-3S2DtSw1.js","assets/PaginaMeusPedidos-Cy3w-ISS.js","assets/PaginaModeloAnamnese-BclcA3ap.js","assets/PaginaNatal-BjOSR8Eg.js","assets/PaginaNovaClinica-CkAZRc4m.js","assets/PaginaNovaEvolucao-C_U3OfjR.js","assets/PaginaNovaSenha-CnQt-TGA.js","assets/PaginaNovoPedido-8DzgdmNC.js","assets/PaginaPaciente-CeWJhDP_.js","assets/PaginaPacientes-C4__6SJw.js","assets/PaginaPedido-DjJOy1Wn.js","assets/PaginaPlano-6phAtdbz.js","assets/PaginaPrimeiroAcesso-Be_1Iuwb.js","assets/PaginaQuadro-C1KpK8Z7.js","assets/PaginaRecebimentos-BL8Xj_xt.js","assets/PaginaRelatorios-CYKbCqJF.js","assets/PaginaRespostas-C1qHrH4B.js","assets/PaginaVisaoDaClinica-CEwV4Q4_.js","assets/Pix-BS3XzSmN.js","assets/PlanoDaClinica-BTVnf1oB.js","assets/PrecoDoRemedio-DRl3VzOn.js","assets/Recorte-e8CU5CmO.js","assets/Renovacoes-C5zP5y28.js","assets/SeletorDeArquivos-BSafpeA0.js","assets/SeletorDeTema-CMBORBbl.js","assets/anamnese-CRAiF1Cy.js","assets/arrow-left-DQTd3mCH.js","assets/arrow-right-C50UZjQ4.js","assets/arrow-up-BziGnwM6.js","assets/arrow-up-right-Cth0kFtK.js","assets/badge-check-CdObk4X8.js","assets/bell-ring-DhdiTUfY.js","assets/browser-Dj0MFofn.js","assets/building-complex-BHyGuzlG.js","assets/busca-CCYXUpPa.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BIES22UO.js","assets/cadeado-Dla4QBd2.js","assets/calendar-check-2-BFYv79Qp.js","assets/calendar-plus-cTokCMp_.js","assets/caminhoNeutro-Dews1HSW.js","assets/check-C7rVPxxt.js","assets/chevron-right-oeDo-njT.js","assets/clipboard-list-CnIq_t_T.js","assets/clock-2IUGWFPL.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DNeWFhvY.js","assets/consultas-CUwU4mwm.js","assets/consultorio-CAEoMkez.js","assets/consultorio-py5rFz68.js","assets/convite-C5P9cmHk.js","assets/copy-DLeYtrt_.js","assets/cores-sugeridas-6v1pYNjQ.js","assets/credit-card-MAxVOw3T.js","assets/dados-18AJM7CE.js","assets/dados-B6aKB00c.js","assets/dados-BKhxXDOB.js","assets/dados-C6rlqO7d.js","assets/dados-Dbkd41PS.js","assets/dados-Dlsu8aI8.js","assets/dados-eRZ9hoE_.js","assets/dados-wBfCB6wd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CGPCETy_.js","assets/documentosDoAparelho-VH6lR_cu.js","assets/download-CbxenfoY.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bp45mOta.js","assets/erros-Ah1e8R4L.js","assets/exportar-BLpHq5C-.js","assets/exportar-DPH8Qor7.js","assets/external-link-OYkYOxk_.js","assets/eye-off-_d32AwuZ.js","assets/faceId-DwwuFVxq.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-DZKvISAU.js","assets/file-text-BvxJIO9Y.js","assets/flask-conical-Ccn2gE6A.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-z0G0cP6g.js","assets/guardas-UDbaM9KF.js","assets/hoje-o2UoSMqb.js","assets/image-BZ1VvlwB.js","assets/imagem-Cw0ri5E6.js","assets/inbox-B83onOsi.js","assets/index-BsMH6qDJ.css","assets/index-vHMsboQZ.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CzKt0uJm.js","assets/licenca-C2OwKAzO.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-C_xp00p1.js","assets/linkDoPaciente-Bo085toF.js","assets/lock-Cwttygvt.js","assets/lock-keyhole-6IOIq5TW.js","assets/map-pin-DQgHhSzL.js","assets/message-circle-5bOXyJb4.js","assets/minus-BZW-IgxM.js","assets/modulo-VrtL-4ba.js","assets/origem-B2q1Y_YV.js","assets/pecas-ahDWliID.js","assets/pedirConferenciaDeCpf-GsqTbC5_.js","assets/pen-line-BKHE5REt.js","assets/pencil-Ch7QiGhF.js","assets/perguntas-Bic1ukDq.js","assets/phone-0uQB4Euw.js","assets/pill-sOpysjcY.js","assets/planos-CYwG7Yzd.js","assets/plus-BpGxhguD.js","assets/precos-DasnqQ4p.js","assets/presente-CY83aKNk.js","assets/printer-D4NdyiWi.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BwGcb0wD.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CuHwO8eu.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CEvj3PJW.js","assets/saude-7r0syGUH.js","assets/search-mVS8jb3l.js","assets/search-x-CDexyFJL.js","assets/servidor-CUOygebn.js","assets/servidor-CYotjfOE.js","assets/servidor-DKjyBrhf.js","assets/sessao-DWRBwPeD.js","assets/share-2-D3uSKBU4.js","assets/share-D3ndzI6P.js","assets/shield-check-NmlsHPJz.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BqjZmuH0.js","assets/smartphone-BIvHHiYv.js","assets/src-DGPZfNnv.js","assets/star-Dr4CCBoF.js","assets/stethoscope-NL0WkzBc.js","assets/store-DxdhyGqW.js","assets/tag-DU4yo7NI.js","assets/tipos-BjnhuzXN.js","assets/transicao-gHk8F_mq.js","assets/trash-BdObmkZN.js","assets/ufs-CNOcWzD_.js","assets/upload-ta-vMgj2.js","assets/useLocais-Bzryj5p_.js","assets/user-plus-v6Zkclcb.js","assets/x-CsWySc2q.js","assets/xlsx-Cq9cFSVh.js"];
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
