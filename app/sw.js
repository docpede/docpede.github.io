// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "778ae7de3701";
const ARQUIVOS = ["assets/AreaDaEquipe-B8CO4Wrw.js","assets/Avatar-BBPtZUn7.js","assets/AvisoDeAtraso-BGHdavMe.js","assets/AvisoDeMensagem-DZA4hDeP.js","assets/BioDoMedico-SuC5eGSj.js","assets/BlocoConferir-BYnUpbpr.js","assets/CaixaDePresente-DLvCQRaQ.js","assets/Campo-BIlnrfPi.js","assets/CartaoDeAvisos-DzOovbcx.js","assets/CartaoVisual-CAmouufu.js","assets/Contador-D7vdMtpx.js","assets/EditorDeDias-YvDLTA4p.js","assets/EquipeDaClinica-DxDGznP2.js","assets/Etapas-Dpo0-sWc.js","assets/FaixaDaSemana-_aWTuSpy.js","assets/FichaDoPedido-MGXqW0ty.js","assets/Folha-ABgcGXyL.js","assets/FolhaDoGoogle-BqgFm8Yp.js","assets/FolhaDocumento-CcbP_fjL.js","assets/FormularioDaAnamnese-BMElAzWw.js","assets/Graficos-BXnblLzp.js","assets/IconesDoMenu-CtT5MI2w.js","assets/InicioDoConsultorio-DvERpI5A.js","assets/Interruptor-rf54a0Zd.js","assets/IrParaOPainel-uCwnAaht.js","assets/JanelaDaAjuda-DH1lcKF6.js","assets/LinkDireto-C2Og_gNB.js","assets/MarcaPassoAPasso-DX5Aegyg.js","assets/MolduraDeEntrada-B-DI_IFO.js","assets/MolduraDoPasso-DTCxmt_0.js","assets/MolduraIphone-1OilA1eF.js","assets/MolduraPainel-Df4xQntA.js","assets/PaginaAcompanhamento-DK_aIGTw.js","assets/PaginaAcompanhar-CgWWzrF2.js","assets/PaginaAgenda-DjhZbXpu.js","assets/PaginaAjuda-D0lMhgmA.js","assets/PaginaAmostra-BUa7ru1P.js","assets/PaginaAnamnese-CIbweGln.js","assets/PaginaAnamneseGeral-CzlSrB-r.js","assets/PaginaAssinar-CXF1ICEC.js","assets/PaginaBio-Dna9TR9M.js","assets/PaginaCadastro-KpxYNHMG.js","assets/PaginaCalculadoras-Dr5wb_ey.js","assets/PaginaCodigo-B3XxtyAX.js","assets/PaginaCompartilhados-nwf3avWi.js","assets/PaginaConfiguracoes-5J2YZ1uz.js","assets/PaginaConvite-BjcEXLeZ.js","assets/PaginaCriarConta-D56Ug_39.js","assets/PaginaDoMemed-C-ubAvEB.js","assets/PaginaEntrar-DptjnYgW.js","assets/PaginaEquipe-BOSrOFO7.js","assets/PaginaEsqueciSenha-BJxLJsEw.js","assets/PaginaExcluirConta-mLGwLS3D.js","assets/PaginaFarmacia-CuNTzT9n.js","assets/PaginaHoje-D_N2_p60.js","assets/PaginaImprimirFicha-Blt2CiAK.js","assets/PaginaImprimirRelatorio-DGalel2X.js","assets/PaginaInicio-D3rmmvOG.js","assets/PaginaInstalar-CGqBavHW.js","assets/PaginaLocais-D0rEm94D.js","assets/PaginaMarca-D41_8ORO.js","assets/PaginaMeuCadastro-BUUZBe5Z.js","assets/PaginaMeusPedidos-BExRaQ4R.js","assets/PaginaModeloAnamnese-BRkNzbLu.js","assets/PaginaNatal-DAFIXDTX.js","assets/PaginaNovaClinica-BT1PXtUm.js","assets/PaginaNovaEvolucao-CC9jN2Fn.js","assets/PaginaNovaSenha-BzM7Noe5.js","assets/PaginaNovoPedido-wcbr4SO5.js","assets/PaginaPaciente-D8-q1mIA.js","assets/PaginaPacientes-vJScjNgC.js","assets/PaginaPedido-De76tlJP.js","assets/PaginaPlano-D6uH9SX_.js","assets/PaginaPrimeiroAcesso-DVOhFvni.js","assets/PaginaQuadro-CLReCMUT.js","assets/PaginaRecebimentos-BO5-YRDg.js","assets/PaginaRelatorios-bJJwfvWO.js","assets/PaginaRespostas-B6h51axq.js","assets/PaginaTestarGratis-Dzp5mitP.js","assets/PaginaVisaoDaClinica-CpjZmyLH.js","assets/PassoDoCodigo-BulWupa2.js","assets/PedidoDeTeste-tZo44bMO.js","assets/Pix-D0ofiUO9.js","assets/PlanoDaClinica-BtdGJJoU.js","assets/PrecoDoRemedio-B9Mqpqo4.js","assets/Recorte-DPFZOfgM.js","assets/Renovacoes-CH6DhWvk.js","assets/ResultadoDaEscala-fgRDfZ7B.js","assets/SeletorDeArquivos-D_xbdI59.js","assets/SeletorDeTema-CkBxHqws.js","assets/_virtual_textos-da-tela-BQKir3EP.js","assets/acesso-vJi_xwuP.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-ev32MsKm.js","assets/arrow-left-DPGOrfHw.js","assets/arrow-right-CVS05Ulb.js","assets/arrow-up-CvhxKztE.js","assets/arrow-up-right-DsJz20wj.js","assets/at-sign-Zk-R29W2.js","assets/badge-check-LsYXeTN2.js","assets/bell-Cr7fbj-C.js","assets/bell-ring-ENs2drPD.js","assets/browser-Dj0MFofn.js","assets/building-complex-2XSXuXiN.js","assets/busca-DlY6yim3.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CrXtWhyy.js","assets/cadeado-CG_syDum.js","assets/calendar-check-2-YBF9nqHG.js","assets/calendar-plus-nO5eTiAs.js","assets/caminhoNeutro-TKQZoDZg.js","assets/check-DZKR66OO.js","assets/check-check-CaVgywb7.js","assets/chevron-right-Cn6a2dZU.js","assets/clipboard-list-DAOInQRU.js","assets/clock-Cyqi7OUf.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-iZAJj-O_.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BclCNs9u.js","assets/consultorio-BlzJ-onK.js","assets/convite-arfVEk1c.js","assets/copy-B8lmS4GX.js","assets/cores-sugeridas-2ASzRZIu.js","assets/credit-card-Dkm8i6od.js","assets/dados-B59CGwT4.js","assets/dados-B5mpMmf_.js","assets/dados-Bb91mzEU.js","assets/dados-C5aG6hx0.js","assets/dados-C9CifBuC.js","assets/dados-CpBFkM-S.js","assets/dados-Dw2OF_aM.js","assets/dados-ON4TwRCn.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BV4AMDc2.js","assets/documentosDoAparelho-Dcx4go1j.js","assets/download-CaBy5rtM.js","assets/duasEtapas-CWj_hfpQ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CSeznY5N.js","assets/escalas-u5i24vjB.js","assets/exportar-DRcIvQdc.js","assets/exportar-DpiSeBrm.js","assets/external-link-C3qVq6c5.js","assets/eye-yacEJpvW.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-22vb6pfY.js","assets/file-spreadsheet-DmL37Ryk.js","assets/file-text-DFDSBW-h.js","assets/flask-conical-B_H531l0.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Bkm1UU2Z.js","assets/gift-BKOK98DB.js","assets/guardas-D6QpJ0V-.js","assets/headphones-B22P1y-0.js","assets/hoje-o2UoSMqb.js","assets/image-WndWbj93.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-ONHXLZs6.js","assets/index--4DLKaLR.css","assets/index-eDI2uQjY.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-mnv9D0yc.js","assets/liberado-QjQu5Jq7.js","assets/licenca-CJnkS8pK.js","assets/link-1DoEinYw.js","assets/link-horizontal-Br5YUn9a.js","assets/linkDoPaciente-BeW3sNbZ.js","assets/list-checks-BykSnsDd.js","assets/lock-BsgoujyI.js","assets/lock-keyhole-BU-MSust.js","assets/map-pin-Bn6wNU7V.js","assets/marcaNoPainel-B5fnW69I.js","assets/memedAtivo-1yvQHjs8.js","assets/message-circle-Dk52nhfM.js","assets/message-square-text-UPzLpOEj.js","assets/minus-C9mdoWFp.js","assets/modulo-CT3qqqZ-.js","assets/notebook-pen-Cb3qLDQk.js","assets/origem-LY1LeSy4.js","assets/party-popper-DE8slvZ9.js","assets/passos-U4wg9Rrx.js","assets/pecas-D-V0Yhmg.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CY8_kE7z.js","assets/pencil-CJUlJylG.js","assets/perguntas-Bic1ukDq.js","assets/phone-BrDKXszP.js","assets/pill-NqTXg7cy.js","assets/planos-CYwG7Yzd.js","assets/plus-qSLaYgKf.js","assets/precos-DasnqQ4p.js","assets/presente-Bz2ohpvr.js","assets/printer-BtvhgEIw.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-1HAA_tAN.js","assets/regras-BQky4Rxt.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-DKPZpH0Q.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-C3EiCOmY.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-BUqbdBQv.js","assets/search-x-C04-L1_O.js","assets/send-8p6sUTKj.js","assets/servidor-BAtL171y.js","assets/servidor-BOYKzyKa.js","assets/servidor-BlWcNE17.js","assets/servidor-BurjH7x3.js","assets/servidor-DArr-D8L.js","assets/sessao-Cl6YthOd.js","assets/share-2-CmnXS_iL.js","assets/share-eSbJRTAz.js","assets/shield-check-B2IsH4IG.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BB_0o7_a.js","assets/smartphone-ZjRCApsz.js","assets/square-DhxQHRWR.js","assets/src-1Grol6Vu.js","assets/star-te_oT1HE.js","assets/stethoscope-W8XD3L_U.js","assets/store-BIrpJvmP.js","assets/supabase-CbZLGV3Y.js","assets/tag-BGRenO6p.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CauOUmxt.js","assets/trash-nhHPa0zt.js","assets/ufs-CNOcWzD_.js","assets/upload-B_CTbF2R.js","assets/useDigitando-CKKJjyTP.js","assets/useLocais-jI9MMaVy.js","assets/user-plus-DOWD_amz.js","assets/x-D-26qpA4.js","assets/xlsx-Cq9cFSVh.js"];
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
