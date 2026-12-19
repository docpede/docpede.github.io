// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "3656fa38a40a";
const ARQUIVOS = ["assets/AreaDaEquipe-CtX8N6CG.js","assets/Avatar-BXoni2c6.js","assets/AvisoDeAtraso-DNZbK4mi.js","assets/AvisoDeMensagem-BpLTABdy.js","assets/BioDoMedico-CpPklLv_.js","assets/BlocoConferir-noAzvyuA.js","assets/CaixaDePresente-CVhNkQSJ.js","assets/Campo-2pIP0phz.js","assets/CartaoDeAvisos-SJEEa6xO.js","assets/CartaoVisual-BEYiDyTi.js","assets/Contador-DMx8iK2U.js","assets/EditorDeDias-Cgh9Vqj4.js","assets/EquipeDaClinica-DkF344xN.js","assets/Etapas-BvJXUmte.js","assets/FaixaDaSemana-CMyPWEHS.js","assets/FichaDoPedido-BIEj5Kmk.js","assets/Folha-CwdWAt-8.js","assets/FolhaDoGoogle-BHfHWM3e.js","assets/FolhaDocumento-BRuUPqQQ.js","assets/FormularioDaAnamnese-BUpDjYg-.js","assets/Graficos-Bqq0d4U6.js","assets/IconesDoMenu-Bue-jGRl.js","assets/InicioDoConsultorio-CNA0NsGl.js","assets/Interruptor-WCfv5dmT.js","assets/IrParaOPainel-Du1Yww2h.js","assets/JanelaDaAjuda-DANYTGKY.js","assets/LinkDireto-BE85AHFZ.js","assets/MarcaPassoAPasso-BU92xh4N.js","assets/MolduraDeEntrada-BofVl3QI.js","assets/MolduraDoPasso-UD7N4K9g.js","assets/MolduraIphone-DxAaEYpH.js","assets/MolduraPainel-DVrQxCnZ.js","assets/PaginaAcompanhamento-CHV85ZIr.js","assets/PaginaAcompanhar-DoUsVFEe.js","assets/PaginaAgenda-D5GrXlpT.js","assets/PaginaAjuda-DRGleR9j.js","assets/PaginaAmostra-DOPfyZ78.js","assets/PaginaAnamnese-BfilIDOL.js","assets/PaginaAnamneseGeral-ChwTMsUC.js","assets/PaginaAssinar-Bk62DF-A.js","assets/PaginaBio-BLNMYuG-.js","assets/PaginaCadastro-M7cV8ruV.js","assets/PaginaCalculadoras-DVrbpAKA.js","assets/PaginaCodigo-DDyjXGFT.js","assets/PaginaCompartilhados-CofXaP64.js","assets/PaginaConfiguracoes-DqefWTUu.js","assets/PaginaConvite-BXqWoNxf.js","assets/PaginaCriarConta-ZvLL3bje.js","assets/PaginaDoMemed-7-dCSE4x.js","assets/PaginaEntrar-r3VgO8me.js","assets/PaginaEquipe-Chch6Uq_.js","assets/PaginaEsqueciSenha-DZsetDWM.js","assets/PaginaExcluirConta-DTiW4TaM.js","assets/PaginaFarmacia-BqsevlnK.js","assets/PaginaHoje-BUQHhPU7.js","assets/PaginaImprimirFicha-3KLPepbB.js","assets/PaginaImprimirRelatorio-4vTf5Ov3.js","assets/PaginaInicio-C-xQm1ZB.js","assets/PaginaInstalar-DiRDbfxb.js","assets/PaginaLocais-DKmQf7KR.js","assets/PaginaMarca-qt7XWv2q.js","assets/PaginaMeuCadastro-DBIN78is.js","assets/PaginaMeusPedidos-sxIGAqkK.js","assets/PaginaModeloAnamnese-Vt16J6vg.js","assets/PaginaNatal-BS5wfpGA.js","assets/PaginaNovaClinica-Dth7k7nX.js","assets/PaginaNovaEvolucao-Bb-_mrt4.js","assets/PaginaNovaSenha-MFOuCUVc.js","assets/PaginaNovoPedido-BZmjjGHO.js","assets/PaginaPaciente-DyY9wKOy.js","assets/PaginaPacientes-CZOdzxmY.js","assets/PaginaPedido-zr-JWrOp.js","assets/PaginaPlano-qmNApVya.js","assets/PaginaPrimeiroAcesso-CvJZnlX6.js","assets/PaginaQuadro-B5zf0Hvx.js","assets/PaginaRecebimentos-CmG9_sit.js","assets/PaginaRelatorios-Bk3y1MG7.js","assets/PaginaRespostas-cAh_xjqv.js","assets/PaginaTestarGratis-DaCt06V5.js","assets/PaginaVisaoDaClinica-DZyhXBJF.js","assets/PassoDoCodigo-C9krQctP.js","assets/PedidoDeTeste-DE4UWSxF.js","assets/Pix-uiz5kztC.js","assets/PlanoDaClinica-Cgv-7cnN.js","assets/PrecoDoRemedio-CMMTDoWQ.js","assets/Recorte-DvK3IExL.js","assets/Renovacoes-BMVIy7YW.js","assets/ResultadoDaEscala-Cu_xR-GH.js","assets/SeletorDeArquivos-CSt3SrPF.js","assets/SeletorDeTema-BdA4cZ6R.js","assets/acesso-BU-2KVF9.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DWVkqXI8.js","assets/arrow-left-qGmi6C5U.js","assets/arrow-right-Ce4PjM4I.js","assets/arrow-up-DJvJ1-ta.js","assets/arrow-up-right-C6enOhIP.js","assets/badge-check-CJq_OUjM.js","assets/bell-DBMKekV3.js","assets/bell-ring-C949xnnc.js","assets/browser-Dj0MFofn.js","assets/building-complex-DulQ7dtZ.js","assets/busca-DTI6EDAm.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CQVm6Kq_.js","assets/cadeado-DdrSfVSu.js","assets/calendar-check-2-C2Q4C4P0.js","assets/calendar-plus-K5Tp76Dz.js","assets/caminhoNeutro-CK_g0pwP.js","assets/check-BT8A0CRE.js","assets/check-check-RV9E_mMt.js","assets/chevron-right-ZVzRrDpp.js","assets/clipboard-list-C0tTCkDQ.js","assets/clock-DQk4AAnl.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Ba9_KfVa.js","assets/consultas-BvcqOrZT.js","assets/consultorio-D58TgfGQ.js","assets/consultorio-DCZKOd_o.js","assets/convite-CZAmtM4R.js","assets/copy-Bukjevo0.js","assets/cores-sugeridas-BZtu9czw.js","assets/credit-card-DrvhdA_C.js","assets/dados-B2SNKm14.js","assets/dados-CPGHXxoz.js","assets/dados-DE3LeIIx.js","assets/dados-DbNzjrG-.js","assets/dados-Dl1Si2P0.js","assets/dados-MpD2H6dA.js","assets/dados-ae-xReej.js","assets/dados-pqB1QPGT.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-9GpociaE.js","assets/documentosDoAparelho-Dr4yte2W.js","assets/download-BDdpRDy_.js","assets/duasEtapas-DFBJTTDx.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BHYSKATd.js","assets/escalas-u5i24vjB.js","assets/exportar-Bcr7xgul.js","assets/exportar-CfLBQ-4o.js","assets/external-link-CphynVjV.js","assets/eye-off-Bfg2rRer.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-DdQWzTPq.js","assets/file-text-Dp_zCbqD.js","assets/flask-conical-CKQmdjmz.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Co0sY_r4.js","assets/gift-CZuYygsS.js","assets/guardas-BaxyIOnN.js","assets/headphones-CmVrUUWU.js","assets/hoje-o2UoSMqb.js","assets/image-DcBLeLfY.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-BIKAbsm-.js","assets/index-BHgyTlHM.css","assets/index-NoFY4tUZ.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Bca7tuIN.js","assets/liberado-6yTmeeMO.js","assets/licenca-DDa2yOmn.js","assets/link-1DoEinYw.js","assets/link-horizontal-Be-XN7P3.js","assets/linkDoPaciente-BZRCpe8o.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-CIGEO9Nd.js","assets/lock-keyhole-QfiPd0VO.js","assets/map-pin-CyikCOPO.js","assets/marcaNoPainel-BfBCDf2n.js","assets/message-circle-Dxsomu1z.js","assets/message-square-text-DhVmZp1v.js","assets/minus-CncrgKjs.js","assets/modulo-1Dxt8azA.js","assets/notebook-pen-Bm_nI0Q8.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-CvdTF8zs.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-rrgcatTl.js","assets/pencil-U8FHt1Ab.js","assets/perguntas-Bic1ukDq.js","assets/phone-BRbMZc9I.js","assets/pill-DVhkDIWO.js","assets/planos-CYwG7Yzd.js","assets/plus-C9QZxYUR.js","assets/precos-DasnqQ4p.js","assets/presente-D03uamcK.js","assets/printer-CnD9Ld6M.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Bd4k5XdV.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DVByGAv5.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CH4A859s.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-D9QZyda9.js","assets/search-x-DcrUb5SB.js","assets/send-kSvvmw9y.js","assets/servidor-B20keLAA.js","assets/servidor-BurjH7x3.js","assets/servidor-DwtvvdXL.js","assets/servidor-NPYq3T4g.js","assets/sessao-DkRtWpda.js","assets/share-2-BQzIstXy.js","assets/share-DWzzvBYn.js","assets/shield-check-_0_0pd0F.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Bc3Kvnzq.js","assets/smartphone-CQ6Vcrue.js","assets/square-BuBQjUmq.js","assets/src-Ceqkwesr.js","assets/star-BlanDW0f.js","assets/stethoscope-krj3DrYr.js","assets/store-DjWCNBVq.js","assets/supabase-CbZLGV3Y.js","assets/tag-CqQN9bru.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-hT99nqQ0.js","assets/trash-C71b4cLH.js","assets/ufs-CNOcWzD_.js","assets/upload-D93ytsDT.js","assets/useDigitando-DEglsXr7.js","assets/useLocais-D-xdBjap.js","assets/user-plus-CkXkLzB3.js","assets/x-CHTms1VT.js","assets/xlsx-Cq9cFSVh.js"];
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
