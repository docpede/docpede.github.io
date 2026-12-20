// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "44fe8f7a014e";
const ARQUIVOS = ["assets/AreaDaEquipe-Cn3V6U1n.js","assets/Avatar-BtHbsJRP.js","assets/AvisoDeAtraso-CXTz5SaW.js","assets/AvisoDeMensagem-BLTWSSym.js","assets/BioDoMedico-9KS4SukC.js","assets/BlocoConferir-86Lfiqaz.js","assets/CaixaDePresente-C8BOjNZH.js","assets/Campo-C622oia3.js","assets/CartaoDeAvisos-X-1OJRQk.js","assets/CartaoVisual-Cny_2vMV.js","assets/Contador-CPj2jK8O.js","assets/EditorDeDias-Clg71O5P.js","assets/EquipeDaClinica-Db5J0Snm.js","assets/Etapas-Du5I3Xa2.js","assets/FaixaDaSemana-DCHZg19x.js","assets/FichaDoPedido-BWuz6iQz.js","assets/Folha-CM_2K-dE.js","assets/FolhaDoGoogle-rkrQz99F.js","assets/FolhaDocumento-caixHA8G.js","assets/FormularioDaAnamnese-DxYqH3Ja.js","assets/Graficos-DrlL1Rkb.js","assets/IconesDoMenu-DOpSJEak.js","assets/InicioDoConsultorio-DOHDKMqJ.js","assets/Interruptor-Bh23pEmT.js","assets/IrParaOPainel-DFiJ8i3I.js","assets/JanelaDaAjuda-diHt1730.js","assets/LinkDireto-DppY01hY.js","assets/MarcaPassoAPasso-DzmRTrPd.js","assets/MolduraDeEntrada-DoRHUp4O.js","assets/MolduraDoPasso-BYh56e55.js","assets/MolduraIphone-4ZyLffTN.js","assets/MolduraPainel-BI1cwRwm.js","assets/PaginaAcompanhamento-DsGQq3aW.js","assets/PaginaAcompanhar-DXCO9DI9.js","assets/PaginaAgenda-CIfB4_EQ.js","assets/PaginaAjuda--67D4q9F.js","assets/PaginaAmostra-DpKtyAyw.js","assets/PaginaAnamnese-6s95tult.js","assets/PaginaAnamneseGeral-TeNvtqDG.js","assets/PaginaAssinar-Ck5B11rR.js","assets/PaginaBio-CHHU6UHG.js","assets/PaginaCadastro-CO-Fqa1n.js","assets/PaginaCalculadoras-CuzVuId7.js","assets/PaginaCodigo-jirJedLV.js","assets/PaginaCompartilhados-CfgJz7jI.js","assets/PaginaConfiguracoes-BACb0zaZ.js","assets/PaginaConvite-CiIDSq1F.js","assets/PaginaCriarConta-BOUXTiWA.js","assets/PaginaDoMemed-7ld0PQlv.js","assets/PaginaEntrar-AMkJ63sv.js","assets/PaginaEquipe-DY1tRSUj.js","assets/PaginaEsqueciSenha-CihLb25M.js","assets/PaginaExcluirConta-CNV593Mn.js","assets/PaginaFarmacia-DWW_qV9S.js","assets/PaginaHoje-Dm9chaDf.js","assets/PaginaImprimirFicha-DXTf5URw.js","assets/PaginaImprimirRelatorio-8sakLCWL.js","assets/PaginaInicio-DXu0FHEg.js","assets/PaginaInstalar-hTK7ZXxo.js","assets/PaginaLocais-C32sARvz.js","assets/PaginaMarca-CBk_kWpu.js","assets/PaginaMeuCadastro-DpNFQc-N.js","assets/PaginaMeusPedidos-BXad6Tv9.js","assets/PaginaModeloAnamnese-D4s3MKtY.js","assets/PaginaNatal-DgcUZH67.js","assets/PaginaNovaClinica-a1WuFoGR.js","assets/PaginaNovaEvolucao-wdRhMbUO.js","assets/PaginaNovaSenha-By_09U4T.js","assets/PaginaNovoPedido-l2iqLR3D.js","assets/PaginaPaciente-DuEgN0Mz.js","assets/PaginaPacientes-C-_ZLHDK.js","assets/PaginaPedido-DnfxZvza.js","assets/PaginaPlano-De1NWG4x.js","assets/PaginaPrimeiroAcesso-DrLkT4G4.js","assets/PaginaQuadro-DwbP8RiP.js","assets/PaginaRecebimentos-B5wFFV1e.js","assets/PaginaRelatorios-BEDvwrK_.js","assets/PaginaRespostas-BLgobqpM.js","assets/PaginaTestarGratis-DdyQ3Q9y.js","assets/PaginaVisaoDaClinica-CbkK39_Y.js","assets/PassoDoCodigo-CNGVDFHs.js","assets/PedidoDeTeste-DFg__Ssk.js","assets/Pix-bLs6_ZuV.js","assets/PlanoDaClinica-DeIukC_i.js","assets/PrecoDoRemedio-DjFhecBy.js","assets/Recorte-DhuuNTPQ.js","assets/Renovacoes-BPTdCDH7.js","assets/ResultadoDaEscala-C2hVG8rb.js","assets/SeletorDeArquivos-CnvZT15m.js","assets/SeletorDeTema-B3ud5ux_.js","assets/acesso-B1v3-RB2.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-obLkrtAT.js","assets/arrow-left-g687kZhp.js","assets/arrow-right-BIoPkIy0.js","assets/arrow-up-H3_LBK7s.js","assets/arrow-up-right-C2pm4ui2.js","assets/badge-check-DfTeztEx.js","assets/bell-BjJKhYVz.js","assets/bell-ring-AX2_EeOa.js","assets/browser-Dj0MFofn.js","assets/building-complex-NyTWFRL4.js","assets/busca-D9eR6fKa.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-B-1x5WZq.js","assets/cadeado-G-7isUg9.js","assets/calendar-check-2-B_HzFwq5.js","assets/calendar-plus-vgtLV7XD.js","assets/caminhoNeutro-CRiyDBxF.js","assets/check-check-Cpd0g6lV.js","assets/check-fmJFlIxO.js","assets/chevron-right-DA2U22k0.js","assets/clipboard-list-ZI369zI0.js","assets/clock-Dl9zcsn4.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DbC5Efr8.js","assets/consultas-CM3uI3_t.js","assets/consultorio-CdBb-fXM.js","assets/consultorio-D6kq_Ebo.js","assets/convite-CMyr_uOY.js","assets/copy-D0KWG3ez.js","assets/cores-sugeridas-CuFQEQ0x.js","assets/credit-card-BVZPCWaW.js","assets/dados-B6hZV2SV.js","assets/dados-C0OFgdQs.js","assets/dados-CAT9K6Ac.js","assets/dados-ClE77jMw.js","assets/dados-DBFcCqif.js","assets/dados-Des3VnPN.js","assets/dados-hrj7SU-4.js","assets/dados-rB6LjsUW.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DVG9r2SM.js","assets/documentosDoAparelho-DOS2h9aq.js","assets/download-BDA0kf87.js","assets/duasEtapas-DiH6X8EI.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-cNLM_FDJ.js","assets/escalas-u5i24vjB.js","assets/exportar-C4jbLsQl.js","assets/exportar-kbXLK_wQ.js","assets/external-link-BiW13fsc.js","assets/eye-Da5qNPn0.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-D2a7k4D4.js","assets/file-text-ylGjQ5Cj.js","assets/flask-conical-MV50qdQK.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BnZ5hHwd.js","assets/gift-B2idV8eF.js","assets/guardas-CELG9YhG.js","assets/headphones-Yv9aQSXs.js","assets/hoje-o2UoSMqb.js","assets/image-DZEoQA0u.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-BcUOby2e.js","assets/index-BDiyw_tX.css","assets/index-CY8rA_fN.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-6XTE6E0X.js","assets/liberado-CwJbHfwK.js","assets/licenca-e9nDy-2t.js","assets/link-1DoEinYw.js","assets/link-horizontal-D9YdI247.js","assets/linkDoPaciente-CPqS9C-q.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-De9ZfR2b.js","assets/lock-keyhole-BHzLhgi3.js","assets/map-pin-BRmDcJF2.js","assets/marcaNoPainel-CP1XPPys.js","assets/memedAtivo-DiU7OTWi.js","assets/message-circle-DonRcaiD.js","assets/message-square-text-B-5_7LW7.js","assets/minus-EhN04h8k.js","assets/modulo-DI38z7Xl.js","assets/notebook-pen-BBBhQv-N.js","assets/origem-LY1LeSy4.js","assets/party-popper-CcT0DRdw.js","assets/passos-OkIAC74B.js","assets/pecas-Cd_tOp5x.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-OqCuWK0b.js","assets/pencil-D_mfLiTW.js","assets/perguntas-Bic1ukDq.js","assets/phone-CTIuXEUm.js","assets/pill-3KZTC00Q.js","assets/planos-CYwG7Yzd.js","assets/plus-DpiYrCXW.js","assets/precos-DasnqQ4p.js","assets/presente-Bqpd7RIk.js","assets/printer-ypcjN-DY.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Dqi1bIpY.js","assets/regras-BRksOzGQ.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DOMFj9G_.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-BSgy9DCt.js","assets/search-x-DuN2kvyf.js","assets/send-B3uyZLR9.js","assets/servidor-B2DnpZuf.js","assets/servidor-BN9dRl5L.js","assets/servidor-DaDkG17n.js","assets/servidor-Key62moA.js","assets/servidor-_e-zW7KB.js","assets/sessao-AMzY98VS.js","assets/share-2-DiCj4u-4.js","assets/share-CLlvamC8.js","assets/shield-check-tsOZC01o.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-O0EpULEs.js","assets/smartphone-DroRwhXW.js","assets/square-CLkqgjNS.js","assets/src-Du2brO4s.js","assets/star-CXJh_QKn.js","assets/stethoscope-B-Jh6SzU.js","assets/store-E3Vbnst8.js","assets/supabase-CvExNMmX.js","assets/tag-DNgOoCr0.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-y288XH0m.js","assets/trash-DsUA19Ly.js","assets/ufs-CNOcWzD_.js","assets/upload-dYjcgKB6.js","assets/useDigitando-D5t4TNEn.js","assets/useLocais-eIPJ146O.js","assets/user-plus-2YtYkNq8.js","assets/x-Dfu9Ljmz.js","assets/xlsx-Cq9cFSVh.js"];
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
