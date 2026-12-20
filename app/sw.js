// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "69301b49c045";
const ARQUIVOS = ["assets/AreaDaEquipe-BF5QCY1v.js","assets/Avatar-CPlYmiSX.js","assets/AvisoDeAtraso-CcscjU_m.js","assets/AvisoDeMensagem-DmwMxjUw.js","assets/BioDoMedico-vuqE3R8l.js","assets/BlocoConferir-iPdnDL93.js","assets/CaixaDePresente-BgiSPYzS.js","assets/Campo-CiZrmEEa.js","assets/CartaoDeAvisos-Dn0eCIjx.js","assets/CartaoVisual-DiwixLOY.js","assets/Contador-B3GeoHDy.js","assets/EditorDeDias-CNNFFYP0.js","assets/EquipeDaClinica-Cn7hLJlU.js","assets/Etapas-Ce62IqGE.js","assets/FaixaDaSemana-DoHUSlCW.js","assets/FichaDoPedido-Dont8phs.js","assets/Folha-Coox4K8b.js","assets/FolhaDoGoogle-B5yHfH22.js","assets/FolhaDocumento-CuT2F8kg.js","assets/FormularioDaAnamnese-DFM2GkTH.js","assets/Graficos-C7owS3xx.js","assets/IconesDoMenu-dyw5R4Ez.js","assets/InicioDoConsultorio-BfJUY3fP.js","assets/Interruptor-B79eAZaz.js","assets/IrParaOPainel-C4RgWTWN.js","assets/JanelaDaAjuda-bNGMn1mn.js","assets/LinkDireto-Gt4hJ3AV.js","assets/MarcaPassoAPasso-xH9C0GDv.js","assets/MolduraDeEntrada-DGJ1Px46.js","assets/MolduraDoPasso-CWdlHGi7.js","assets/MolduraIphone-BYVyiAWn.js","assets/MolduraPainel-DgPIuExL.js","assets/PaginaAcompanhamento-Br9In1hv.js","assets/PaginaAcompanhar-DOa3wO-T.js","assets/PaginaAgenda-DDQKL2Xo.js","assets/PaginaAjuda-Bco-XtmL.js","assets/PaginaAmostra-Dwa8t4Lm.js","assets/PaginaAnamnese-D8BIfK4D.js","assets/PaginaAnamneseGeral-BAlQ86vY.js","assets/PaginaAssinar-0pgZ-F3f.js","assets/PaginaBio-DrGgfXyR.js","assets/PaginaCadastro-naYofZ8g.js","assets/PaginaCalculadoras-CY3xjrFP.js","assets/PaginaCodigo-B-i-Qsyx.js","assets/PaginaCompartilhados-BUXdP8Gh.js","assets/PaginaConfiguracoes-3BjP-TWn.js","assets/PaginaConvite-B3RCCv_Z.js","assets/PaginaCriarConta-Ej10MGVg.js","assets/PaginaDoMemed-tyiq1VXY.js","assets/PaginaEntrar-x31MhMu2.js","assets/PaginaEquipe-ByOj9i30.js","assets/PaginaEsqueciSenha-P2FnOc1q.js","assets/PaginaExcluirConta-O7BDbnkr.js","assets/PaginaFarmacia-Wduze47K.js","assets/PaginaHoje-qLdZ6IN4.js","assets/PaginaImprimirFicha-Oa19YDTF.js","assets/PaginaImprimirRelatorio-BXdttYky.js","assets/PaginaInicio-bZ_sRsfQ.js","assets/PaginaInstalar-CII6DMkP.js","assets/PaginaLocais-CUCfZr_s.js","assets/PaginaMarca-C_yXEEUH.js","assets/PaginaMeuCadastro-DXeTx8eh.js","assets/PaginaMeusPedidos-B5sePEcQ.js","assets/PaginaModeloAnamnese-z-mxpd0x.js","assets/PaginaNatal-DwMbB_Wh.js","assets/PaginaNovaClinica-Ci0gJfLZ.js","assets/PaginaNovaEvolucao-CvVsbPi4.js","assets/PaginaNovaSenha-AMYReRNV.js","assets/PaginaNovoPedido-BLlpp9_K.js","assets/PaginaPaciente-BYdyUXsZ.js","assets/PaginaPacientes-DxCsQhtl.js","assets/PaginaPedido-CRBF3w_v.js","assets/PaginaPlano-CC1fcRAY.js","assets/PaginaPrimeiroAcesso-BXPYeu2l.js","assets/PaginaQuadro-RuUUE9gU.js","assets/PaginaRecebimentos-CvYovOuk.js","assets/PaginaRelatorios-DVVcWi-w.js","assets/PaginaRespostas-D9CeIrG_.js","assets/PaginaTestarGratis-dvcOcyUX.js","assets/PaginaVisaoDaClinica-azKmJJLb.js","assets/PassoDoCodigo-B7MxBtSq.js","assets/PedidoDeTeste-Cybb421E.js","assets/Pix-DEDVe47C.js","assets/PlanoDaClinica-D88l8X0R.js","assets/PrecoDoRemedio-2bHiTwBS.js","assets/Recorte-T_HPwj1H.js","assets/Renovacoes-pG9it4rU.js","assets/ResultadoDaEscala-DI6uDhtq.js","assets/SeletorDeArquivos-n64drOB1.js","assets/SeletorDeTema-BWUcRX-P.js","assets/acesso-DzDkAK5N.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-lJpB_wbm.js","assets/arrow-left-DV5rJFud.js","assets/arrow-right-anPYyknj.js","assets/arrow-up-BJHBa9S7.js","assets/arrow-up-right-JaOKidsN.js","assets/at-sign-U6NQJEoD.js","assets/badge-check-B_hHAdWm.js","assets/bell-DvTP-Lyt.js","assets/bell-ring-q4DsQ3Lv.js","assets/browser-Dj0MFofn.js","assets/building-complex-DlVPU9hV.js","assets/busca-ltt0KIQ3.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DsQuDPP_.js","assets/cadeado-Du1torUy.js","assets/calendar-check-2-DGfJkCUa.js","assets/calendar-plus-DSq0nHUD.js","assets/caminhoNeutro-BK0a2BMK.js","assets/check-BQfmSqKI.js","assets/check-check-DTJoHcqf.js","assets/chevron-right-B4DETxpi.js","assets/clipboard-list-fOVsCuns.js","assets/clock-BuJ8l-QF.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DSDEG8cT.js","assets/consultas-CM3uI3_t.js","assets/consultorio-B1TuKFP3.js","assets/consultorio-BvMe8uRA.js","assets/convite-DE5ri8ho.js","assets/copy-C6U-V0yN.js","assets/cores-sugeridas-CXfdPMpb.js","assets/credit-card-C-UUDeD1.js","assets/dados-C26ZRIsR.js","assets/dados-C2OE4Hjm.js","assets/dados-ClC31ThA.js","assets/dados-DJAGAQtL.js","assets/dados-DL5NQk9C.js","assets/dados-GwHNrWrS.js","assets/dados-kMDyq_VQ.js","assets/dados-s4D45RSi.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CKa8pv_2.js","assets/documentosDoAparelho-BxrZonn-.js","assets/download-Od8eKyF2.js","assets/duasEtapas-BfEQpI4_.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B9Sr9ORg.js","assets/escalas-u5i24vjB.js","assets/exportar-DcJQ1_dR.js","assets/exportar-WrLuBOxw.js","assets/external-link-SrqYmzRG.js","assets/eye-tjsKXOc8.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-BM3yOWSj.js","assets/file-spreadsheet-BGnnmyqN.js","assets/file-text-BHefHiKI.js","assets/flask-conical-Cnq0iBnr.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Ez2oWlYg.js","assets/gift-CcGgJkbZ.js","assets/guardas-CoHxKTVj.js","assets/headphones-BrRL8XNK.js","assets/hoje-o2UoSMqb.js","assets/image-7cKf12lu.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-Chi4rGlN.js","assets/index-BDiyw_tX.css","assets/index-C0HKVZrz.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Sig0-fwN.js","assets/liberado-C1RmhndI.js","assets/licenca-CmQcoEiQ.js","assets/link-1DoEinYw.js","assets/link-horizontal-DwlJApRW.js","assets/linkDoPaciente-CA5cXvy0.js","assets/list-checks-7cpushWg.js","assets/lock-CPF1XQv1.js","assets/lock-keyhole-BrMcOTZJ.js","assets/map-pin-Dyq-Sj0B.js","assets/marcaNoPainel-CSP8Izi6.js","assets/memedAtivo-7B5zkZLC.js","assets/message-circle-KlQ7CZku.js","assets/message-square-text-BxLGn008.js","assets/minus-DeBj2vpb.js","assets/modulo-BHAPPCp7.js","assets/notebook-pen-CwratO7w.js","assets/origem-LY1LeSy4.js","assets/party-popper-BEIwACdR.js","assets/passos-U4wg9Rrx.js","assets/pecas-5zN_E06Q.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-DnamYHAb.js","assets/pencil-BR5lmwPt.js","assets/perguntas-Bic1ukDq.js","assets/phone-DomdkSj6.js","assets/pill-CTCVlswW.js","assets/planos-CYwG7Yzd.js","assets/plus-BEws7kBg.js","assets/precos-DasnqQ4p.js","assets/presente-C5K5oa10.js","assets/printer-CmxwgLRZ.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-PFTOcCLR.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-DxhygmS_.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-DpYX-TNI.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BDvg0RFM.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-fMgU7TtK.js","assets/search-x-Du9SkfOl.js","assets/send-ChyQiRgU.js","assets/servidor-CGJcpj0j.js","assets/servidor-DCJxqNmo.js","assets/servidor-DaDkG17n.js","assets/servidor-DeiFpeyH.js","assets/servidor-dgnZUPGw.js","assets/sessao-BbK55-1h.js","assets/share-2-BAYuIaAN.js","assets/share-CmBTCTKH.js","assets/shield-check-K0LllGKK.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BVxLd9xh.js","assets/smartphone-CYrjR4ys.js","assets/square-BvwV-hdL.js","assets/src-DJas2-gS.js","assets/star-C_y_MIBD.js","assets/stethoscope-CF3HT76G.js","assets/store-DAR6j0FE.js","assets/supabase-CvExNMmX.js","assets/tag-D8GM2tJh.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DY_qkx80.js","assets/trash-BLXjaxQO.js","assets/ufs-CNOcWzD_.js","assets/upload-z8Sa6PKG.js","assets/useDigitando-DCnzte0I.js","assets/useLocais-B0z3nqHc.js","assets/user-plus-CJDvZN3P.js","assets/x-AXpPCd2d.js","assets/xlsx-Cq9cFSVh.js"];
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
