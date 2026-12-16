// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "035dc84f5bea";
const ARQUIVOS = ["assets/AreaDaEquipe-D1SWa9_i.js","assets/Avatar-wdRksMn8.js","assets/AvisoDeAtraso-BGmrE9_F.js","assets/BioDoMedico-CCV49oeZ.js","assets/BlocoConferir-X5L0e4fE.js","assets/CaixaDePresente-CSWJeqmi.js","assets/Campo-CuUOk_3h.js","assets/CartaoDeAvisos-B7f8wpgx.js","assets/CartaoVisual-8c3mbpH7.js","assets/Contador-C-_OFILy.js","assets/EditorDeDias-DFL4em2b.js","assets/EquipeDaClinica-DPCdZvzr.js","assets/Etapas-CBbuG1dB.js","assets/FaixaDaSemana-DVwv9BFs.js","assets/FichaDoPedido-cv-I6Fs5.js","assets/Folha-CrrY6yt7.js","assets/FolhaDoGoogle-DPpsK15e.js","assets/FolhaDocumento-C-J-qrzI.js","assets/FormularioDaAnamnese-D4PlNHMk.js","assets/Graficos-BsPadSof.js","assets/IconesDoMenu-DxsOCQcj.js","assets/InicioDoConsultorio-DrQRmXBC.js","assets/Interruptor-B6IOnu9y.js","assets/IrParaOPainel-DBTbePDt.js","assets/LinkDireto-gLN-V3qs.js","assets/MolduraComFoto-Czs8r6QU.js","assets/MolduraPainel-PtFK_iby.js","assets/PaginaAcompanhamento-0PDt8qSe.js","assets/PaginaAcompanhar-CkY61qbh.js","assets/PaginaAgenda--tbpx8d2.js","assets/PaginaAmostra-Dntqjr2x.js","assets/PaginaAnamnese-DlzVSdlY.js","assets/PaginaAnamneseGeral-1G1f7zVp.js","assets/PaginaAssinar-CRQt5Nn9.js","assets/PaginaBio-B-iITVxY.js","assets/PaginaCadastro-43JVsk4T.js","assets/PaginaCalculadoras-CStQXPO8.js","assets/PaginaCodigo-hmybpSRd.js","assets/PaginaCompartilhados-CYIhPn7P.js","assets/PaginaConfiguracoes-CKcP4sdb.js","assets/PaginaConvite-CVYYbfvr.js","assets/PaginaCriarConta-5PrXNSxb.js","assets/PaginaDoMemed-CV5ImW5S.js","assets/PaginaEntrar-j_aFl4-o.js","assets/PaginaEquipe-DQFFIohh.js","assets/PaginaEsqueciSenha-BQy4Tm5R.js","assets/PaginaExcluirConta-B9GvSsXe.js","assets/PaginaFarmacia-BDpRHpQb.js","assets/PaginaHoje-CtK1BUGL.js","assets/PaginaImprimirFicha-DnIgV_2L.js","assets/PaginaImprimirRelatorio-C4C5BiSN.js","assets/PaginaInicio-Dh6AVkSo.js","assets/PaginaInstalar-BD4njG9X.js","assets/PaginaLocais-DJxaDPcr.js","assets/PaginaMarca-BIUCNJFZ.js","assets/PaginaMeuCadastro-BFCbFf-E.js","assets/PaginaMeusPedidos-b-ds9fzW.js","assets/PaginaModeloAnamnese-CMIxrLJv.js","assets/PaginaNatal-DMeWbinx.js","assets/PaginaNovaClinica-CU61-Oty.js","assets/PaginaNovaEvolucao-C9LQLtvd.js","assets/PaginaNovaSenha-C0yAGo99.js","assets/PaginaNovoPedido-DuS1QDI_.js","assets/PaginaPaciente-DrazIHp4.js","assets/PaginaPacientes-DMA7imwV.js","assets/PaginaPedido-U32XQtJF.js","assets/PaginaPlano-CiKYynBO.js","assets/PaginaPrimeiroAcesso-DeQiH-iB.js","assets/PaginaQuadro-BlxCqW09.js","assets/PaginaRecebimentos-CNnCaJPW.js","assets/PaginaRelatorios-CMF7eYQJ.js","assets/PaginaRespostas-D-VdYtmq.js","assets/PaginaVisaoDaClinica-bhEXMDko.js","assets/Pix-CUYKDIT3.js","assets/PlanoDaClinica-0eP48Be2.js","assets/PrecoDoRemedio-D6Plzgcs.js","assets/Recorte-CRh8BIOs.js","assets/Renovacoes-DZZe9VqY.js","assets/ResultadoDaEscala-DeCyu1M4.js","assets/SeletorDeArquivos-BJ_xt0on.js","assets/SeletorDeTema-DMilonqG.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-Buo4oTAc.js","assets/arrow-right-ByTqckiq.js","assets/arrow-up-LYCDdNiG.js","assets/arrow-up-right-D_K_BIaS.js","assets/badge-check-Dy-Satok.js","assets/bell-ring-DB136AeN.js","assets/browser-Dj0MFofn.js","assets/building-complex-BhJsAgZg.js","assets/busca-B51_fp15.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BIES22UO.js","assets/cadeado-h3ZQKLA8.js","assets/calendar-check-2-JD5yesEe.js","assets/calendar-plus-D7zmdW6V.js","assets/caminhoNeutro-BOgFBo_0.js","assets/check-C60G7Yx4.js","assets/chevron-right-BzV7eey3.js","assets/clipboard-list-CvOMm3_q.js","assets/clock-CaAp7wta.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DNeWFhvY.js","assets/consultas-CUwU4mwm.js","assets/consultorio-BsMOv2-c.js","assets/consultorio-CrPLywLO.js","assets/convite-B7Sspis6.js","assets/copy-DLmsZxrX.js","assets/cores-sugeridas-COAM2qv-.js","assets/credit-card-BO-ZGDyZ.js","assets/dados-18AJM7CE.js","assets/dados-B6aKB00c.js","assets/dados-BKhxXDOB.js","assets/dados-BPmhTHU7.js","assets/dados-C6rlqO7d.js","assets/dados-DK4Yn__J.js","assets/dados-eRZ9hoE_.js","assets/dados-wBfCB6wd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CGPCETy_.js","assets/documentosDoAparelho-BoWlZiF4.js","assets/download-C5aMygzq.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-i1oLfUgm.js","assets/erros-Ah1e8R4L.js","assets/escalas-u5i24vjB.js","assets/exportar-B6wk2q5n.js","assets/exportar-BKvE99Vj.js","assets/external-link-C_TVZeRt.js","assets/eye-off-mHyfe2OZ.js","assets/faceId-DZ-zD57X.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-SNTHzC_0.js","assets/file-text-Dp5mjU_o.js","assets/flask-conical-BQXJkAR0.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-CSYeAF-x.js","assets/guardas-BqWk5mao.js","assets/hoje-o2UoSMqb.js","assets/image-B7CXyZgL.js","assets/imagem-Cw0ri5E6.js","assets/imagens-MMuypVpR.js","assets/inbox-BT50TUqG.js","assets/index-CHh-d-tx.js","assets/index-CkJlDYkz.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-COOnA_pz.js","assets/licenca-CRCyIfBn.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-Ep2FMhM0.js","assets/linkDoPaciente-ChxLGmoC.js","assets/lock-Du4-Vvzw.js","assets/lock-keyhole-C95eSlcx.js","assets/map-pin-zvQmxnUM.js","assets/marcaNoPainel-PswK-hnT.js","assets/message-circle-Dr0CKL8U.js","assets/minus-02i5M9in.js","assets/modulo-NRy4dEcs.js","assets/notebook-pen-DaH9OZaN.js","assets/origem-B2q1Y_YV.js","assets/pecas-BMW_NSWq.js","assets/pedirConferenciaDeCpf-GsqTbC5_.js","assets/pen-line-CQ2c3qjH.js","assets/pencil-DvhkaHbk.js","assets/perguntas-Bic1ukDq.js","assets/phone-CEEBe-1H.js","assets/pill-FNGMZxVn.js","assets/planos-CYwG7Yzd.js","assets/plus-BU6yqVNH.js","assets/precos-DasnqQ4p.js","assets/presente-CqWQr3DW.js","assets/printer-BiEH8KGY.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BJQhH9EG.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CuHwO8eu.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DDvyQYYX.js","assets/saude-7r0syGUH.js","assets/search-DzO_WKug.js","assets/search-x-DFiU9o11.js","assets/servidor-CYotjfOE.js","assets/servidor-CyIDVEFX.js","assets/servidor-DrTXQmoc.js","assets/sessao-CJTu36jo.js","assets/share-2-CNz418Xt.js","assets/share-C2bBkEBb.js","assets/shield-check-D46OCYxT.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DW0BOB-d.js","assets/smartphone-Bcw5bQCO.js","assets/src-BffSw5wY.js","assets/star-COwXSmLz.js","assets/stethoscope-DpNMps5A.js","assets/store-Ce6tPIhr.js","assets/tag-B7nFxxmJ.js","assets/tipos-BjnhuzXN.js","assets/transicao-Ciu98UXM.js","assets/trash-BTSn_mlY.js","assets/ufs-CNOcWzD_.js","assets/upload-CypSRP50.js","assets/useLocais-MlRu0huC.js","assets/user-plus-CUUWvTXj.js","assets/x-B6xvXCTh.js","assets/xlsx-Cq9cFSVh.js"];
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
