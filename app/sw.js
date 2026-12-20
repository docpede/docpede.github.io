// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "72b08d8f3f1d";
const ARQUIVOS = ["assets/AreaDaEquipe-jJwqFVVL.js","assets/Avatar-O8GX94cQ.js","assets/AvisoDeAtraso-XQrUilKz.js","assets/AvisoDeMensagem-DMggTZOs.js","assets/BioDoMedico-BWdi90Lu.js","assets/BlocoConferir-D-4Feeh4.js","assets/CaixaDePresente-C53nyjFU.js","assets/Campo-BU38zBoy.js","assets/CartaoDeAvisos-8BySr2-c.js","assets/CartaoVisual-CXHk2kfq.js","assets/Contador-D5TqJBJe.js","assets/EditorDeDias-BhpBeBa9.js","assets/EquipeDaClinica-B0t18PWy.js","assets/Etapas-BXfmHAF9.js","assets/FaixaDaSemana-iPPvPu9I.js","assets/FichaDoPedido-2YcRoTnY.js","assets/Folha-D0oDbHfm.js","assets/FolhaDoGoogle-jcuGS1hJ.js","assets/FolhaDocumento-CZWHj7Ea.js","assets/FormularioDaAnamnese-C-DeIFgl.js","assets/Graficos-Dg_2OApC.js","assets/IconesDoMenu-R0lGeyPe.js","assets/InicioDoConsultorio-DU475ddT.js","assets/Interruptor-D4dLeVC7.js","assets/IrParaOPainel-WWV2E6Jw.js","assets/JanelaDaAjuda-C7IafPMb.js","assets/LinkDireto-BY7zlaMW.js","assets/MarcaPassoAPasso-C4aPd4P4.js","assets/MolduraDeEntrada-ZO_fatp9.js","assets/MolduraDoPasso-CAVrgWtq.js","assets/MolduraIphone-BIz9LGhg.js","assets/MolduraPainel-DZZlP8Ba.js","assets/PaginaAcompanhamento-n85a9_L8.js","assets/PaginaAcompanhar-CnrMG_2W.js","assets/PaginaAgenda-Bfam054L.js","assets/PaginaAjuda-_NK845if.js","assets/PaginaAmostra-VaUlkGTD.js","assets/PaginaAnamnese-D5brMBrx.js","assets/PaginaAnamneseGeral-Ba3Z2mKE.js","assets/PaginaAssinar-v53Pu-tb.js","assets/PaginaBio-zRjVBUlm.js","assets/PaginaCadastro-C7HJxSM_.js","assets/PaginaCalculadoras-DAfN_Dyr.js","assets/PaginaCodigo-BDFx9x0O.js","assets/PaginaCompartilhados-Db0IT2MY.js","assets/PaginaConfiguracoes-h35jNlq2.js","assets/PaginaConvite-BZp6GvMh.js","assets/PaginaCriarConta-DHP5kq9b.js","assets/PaginaDoMemed-yTg3jrfA.js","assets/PaginaEntrar-7BmGqzzD.js","assets/PaginaEquipe-DCUJy_cS.js","assets/PaginaEsqueciSenha-CrHB5zl9.js","assets/PaginaExcluirConta-Cg_9XK0C.js","assets/PaginaFarmacia-Bp87xUSX.js","assets/PaginaHoje-YbJTwTy6.js","assets/PaginaImprimirFicha-CY0afRxH.js","assets/PaginaImprimirRelatorio-Dt-2HWgS.js","assets/PaginaInicio-gJq32V9G.js","assets/PaginaInstalar-D9gAeYeU.js","assets/PaginaLocais-FrONTYze.js","assets/PaginaMarca-DV9LPrIS.js","assets/PaginaMeuCadastro-aWhVXhjR.js","assets/PaginaMeusPedidos-ipFqlygP.js","assets/PaginaModeloAnamnese-CGZKDWqu.js","assets/PaginaNatal-mS3hltfA.js","assets/PaginaNovaClinica-DSeqNCzP.js","assets/PaginaNovaEvolucao-CgV3p4-z.js","assets/PaginaNovaSenha-CNkQekSr.js","assets/PaginaNovoPedido-BfIbRGyA.js","assets/PaginaPaciente-Chcveo7L.js","assets/PaginaPacientes-maaJQSBV.js","assets/PaginaPedido-M9GUfpZ0.js","assets/PaginaPlano-BRsrTYHg.js","assets/PaginaPrimeiroAcesso-DzKosbR2.js","assets/PaginaQuadro-BIWwGylK.js","assets/PaginaRecebimentos--YbaQs5t.js","assets/PaginaRelatorios-Dt1Bs6OP.js","assets/PaginaRespostas-Mai6rUbX.js","assets/PaginaTestarGratis-D8MWhirU.js","assets/PaginaVisaoDaClinica-BYJXTstI.js","assets/PassoDoCodigo-B4AwQQqn.js","assets/PedidoDeTeste-DcSXxuDo.js","assets/Pix-P9CMUfit.js","assets/PlanoDaClinica-Dh8wTCSy.js","assets/PrecoDoRemedio-CsWrHnw7.js","assets/Recorte-Br2JwrlP.js","assets/Renovacoes-DMzZD46F.js","assets/ResultadoDaEscala-EpJwXmKB.js","assets/SeletorDeArquivos-CiZf6Epz.js","assets/SeletorDeTema-CmqfETUB.js","assets/acesso-DAQo_vgO.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BrUcOb4r.js","assets/arrow-left-CFAubqDT.js","assets/arrow-right-QS28ixNz.js","assets/arrow-up-COVsqNga.js","assets/arrow-up-right-BiaibITD.js","assets/badge-check-DB4VILtr.js","assets/bell-CXOMdw01.js","assets/bell-ring-m1GKV6ZC.js","assets/browser-Dj0MFofn.js","assets/building-complex-CfRvjJzM.js","assets/busca-DUz3xaI9.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DtVPyVLx.js","assets/cadeado-BgcHKkT0.js","assets/calendar-check-2-DS2hITeb.js","assets/calendar-plus-DMjrIzda.js","assets/caminhoNeutro-C4_4Z2_b.js","assets/check-ArOXVpKK.js","assets/check-check-DObO7JuP.js","assets/chevron-right-6pIVnths.js","assets/clipboard-list-DUx6LGWL.js","assets/clock-CeNEqvyh.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CeuMz5Oa.js","assets/consultas-CM3uI3_t.js","assets/consultorio-BIkAATdg.js","assets/consultorio-Bo5YT4Hh.js","assets/convite-BrBNUbq1.js","assets/copy-C3UoKrIb.js","assets/cores-sugeridas-42Rklr0a.js","assets/credit-card-B61sAv1_.js","assets/dados-B20Ke96C.js","assets/dados-CrtZI_nZ.js","assets/dados-DMpF6-7a.js","assets/dados-DRhk1L_P.js","assets/dados-DczmozJ1.js","assets/dados-DgEtzd1y.js","assets/dados-Dw-PHgAA.js","assets/dados-lVdiF-GN.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-gt2DRKma.js","assets/documentosDoAparelho-Ce3J6AoQ.js","assets/download-BjOUOLZh.js","assets/duasEtapas-sRr5Zc_n.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C8dZX_qx.js","assets/escalas-u5i24vjB.js","assets/exportar-KBitIIzy.js","assets/exportar-_Vltt7Ni.js","assets/external-link-Rd8F1c5D.js","assets/eye-CRS2fWj6.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-DeuGuLrS.js","assets/file-text-DsJUYfh7.js","assets/flask-conical-k8p6z3jE.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-O7b4kcNV.js","assets/gift-Btub_haK.js","assets/guardas-Cla7IQWO.js","assets/headphones-Dq_oS5mN.js","assets/hoje-o2UoSMqb.js","assets/image-CQgHlZjF.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-DluoWCwa.js","assets/index-BDiyw_tX.css","assets/index-DfKSA8w7.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C-57GNBW.js","assets/liberado-CXaOteDh.js","assets/licenca-DFRgsq8T.js","assets/link-1DoEinYw.js","assets/link-horizontal-DnV5Bw_r.js","assets/linkDoPaciente-_DqgsYxt.js","assets/list-checks-YhpgfaSV.js","assets/lock-C7NyrL2a.js","assets/lock-keyhole-siCU2hv9.js","assets/map-pin-CPoBB7Ji.js","assets/marcaNoPainel-B91GgpZ4.js","assets/memedAtivo-DjpfT2b0.js","assets/message-circle-BCHnZSmZ.js","assets/message-square-text-TIoKprGJ.js","assets/minus-GViODd2d.js","assets/modulo-DMTfPjlI.js","assets/notebook-pen-ClV3b9ac.js","assets/origem-LY1LeSy4.js","assets/party-popper-RvAPjydX.js","assets/passos-OkIAC74B.js","assets/pecas-DXbONClu.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-Bl5-PLHr.js","assets/pencil-BW029lQS.js","assets/perguntas-Bic1ukDq.js","assets/phone-C94jj63j.js","assets/pill-Rlje4R2d.js","assets/planos-CYwG7Yzd.js","assets/plus-DgAvgfnm.js","assets/precos-DasnqQ4p.js","assets/presente-BzsAm51Y.js","assets/printer-BYcEuhz6.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CV8MD_jg.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-Rxl0wSh0.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-10NH1hsy.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-0Ybd5gVX.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-CamWbyia.js","assets/search-x-CSEYqZbk.js","assets/send-BTBDHJx8.js","assets/servidor-CZx4lSfC.js","assets/servidor-CjXCwVDV.js","assets/servidor-CuHSBLMj.js","assets/servidor-CxQvu5tG.js","assets/servidor-DaDkG17n.js","assets/sessao-XuYXQSd5.js","assets/share-2-DSg2h38s.js","assets/share-D_rbkFJE.js","assets/shield-check-DQirev3p.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Cf-I4D0P.js","assets/smartphone-Bty2Oqoq.js","assets/square-ctMykRcm.js","assets/src-BwGzDTxn.js","assets/star-DdPXW4uw.js","assets/stethoscope-BQX2qy9C.js","assets/store-BnDK5F2O.js","assets/supabase-CvExNMmX.js","assets/tag-DEJ0zuZo.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-3om8qU8y.js","assets/trash-WIiAx9xN.js","assets/ufs-CNOcWzD_.js","assets/upload-Y1w5HekP.js","assets/useDigitando-DreGAaZR.js","assets/useLocais-CFeLPBh2.js","assets/user-plus-DKYDtukr.js","assets/x-BeS2aXJC.js","assets/xlsx-Cq9cFSVh.js"];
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
