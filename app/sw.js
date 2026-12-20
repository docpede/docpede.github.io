// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "d76e67df9231";
const ARQUIVOS = ["assets/AreaDaEquipe-RBgtm04z.js","assets/Avatar-DvcJ8I5f.js","assets/AvisoDeAtraso-DTHv8WtU.js","assets/AvisoDeMensagem-BoNqQ59s.js","assets/BioDoMedico-CnmuKG0X.js","assets/BlocoConferir-DtjgmIG9.js","assets/CaixaDePresente-CXlPDqPI.js","assets/Campo-Dskdtjxt.js","assets/CartaoDeAvisos-W5nd42FM.js","assets/CartaoVisual-CxZlK7ku.js","assets/Contador-CErbc5wo.js","assets/EditorDeDias-BRdwFfxl.js","assets/EquipeDaClinica-B87ef86j.js","assets/Etapas-BkiwDS4f.js","assets/FaixaDaSemana-D8PZwVlk.js","assets/FichaDoPedido-B8z5XDps.js","assets/Folha-CpS21nVl.js","assets/FolhaDoGoogle-t6t8hLgl.js","assets/FolhaDocumento-zfG9toTX.js","assets/FormularioDaAnamnese-BRzPt9LO.js","assets/Graficos-DY7xfYyf.js","assets/IconesDoMenu-BMTakbLx.js","assets/InicioDoConsultorio-CNYYyTHK.js","assets/Interruptor-y0u7Gvwo.js","assets/IrParaOPainel-DzesJzvh.js","assets/JanelaDaAjuda-DGUAXnz1.js","assets/LinkDireto-D5IXNb63.js","assets/MarcaPassoAPasso-GNKutBv8.js","assets/MolduraDeEntrada-CssFGmE5.js","assets/MolduraDoPasso-CmXV9t87.js","assets/MolduraIphone-DEmcJol_.js","assets/MolduraPainel-C-6lnzU1.js","assets/PaginaAcompanhamento-DfxXOebB.js","assets/PaginaAcompanhar-DkarXfA7.js","assets/PaginaAgenda-Ew-i0mfS.js","assets/PaginaAjuda-C6YF0H_Y.js","assets/PaginaAmostra-D_gH8z02.js","assets/PaginaAnamnese-BHq9BMmq.js","assets/PaginaAnamneseGeral-CoNUL2Le.js","assets/PaginaAssinar-B6ty7ccY.js","assets/PaginaBio-BpUJZdzr.js","assets/PaginaCadastro-CV2j-fsV.js","assets/PaginaCalculadoras-JKPY8-qI.js","assets/PaginaCodigo-BhK-ng7W.js","assets/PaginaCompartilhados-eddN-sLt.js","assets/PaginaConfiguracoes-DhYW2jJQ.js","assets/PaginaConvite-Dpsp5kCs.js","assets/PaginaCriarConta-DbpPqPjZ.js","assets/PaginaDoMemed-DCj59Ow7.js","assets/PaginaEntrar-vET5u6Dc.js","assets/PaginaEquipe-Bfm35WIr.js","assets/PaginaEsqueciSenha-C2saWLdM.js","assets/PaginaExcluirConta-B58mz7tR.js","assets/PaginaFarmacia-D2sZ2eHP.js","assets/PaginaHoje-CUdiLGEZ.js","assets/PaginaImprimirFicha-DI95r_Lz.js","assets/PaginaImprimirRelatorio-DdjII4v6.js","assets/PaginaInicio-Bh6GobtL.js","assets/PaginaInstalar-CQ3Qu0I_.js","assets/PaginaLocais-CoZqlToF.js","assets/PaginaMarca-C9Rq4jVy.js","assets/PaginaMeuCadastro-CFj1feXn.js","assets/PaginaMeusPedidos-B3ToMJdv.js","assets/PaginaModeloAnamnese-CqdzsseQ.js","assets/PaginaNatal-iqzpFHyz.js","assets/PaginaNovaClinica-pwm6o0MJ.js","assets/PaginaNovaEvolucao-B5RJ-nNY.js","assets/PaginaNovaSenha-D1cYfq_q.js","assets/PaginaNovoPedido-B5_85yzq.js","assets/PaginaPaciente-CMFGgOiX.js","assets/PaginaPacientes-CONOLgYy.js","assets/PaginaPedido-sRnYh58_.js","assets/PaginaPlano-Cq6SfJYt.js","assets/PaginaPrimeiroAcesso-BiUVMfZV.js","assets/PaginaQuadro-NR4oCKca.js","assets/PaginaRecebimentos-CKPDeuxi.js","assets/PaginaRelatorios-D4WIBWxK.js","assets/PaginaRespostas-C_kWx1rz.js","assets/PaginaTestarGratis-Ch7Ye83O.js","assets/PaginaVisaoDaClinica-BCZiKx_t.js","assets/PassoDoCodigo-7YdvPok0.js","assets/PedidoDeTeste-leoSLoLU.js","assets/Pix-BBl7FjY5.js","assets/PlanoDaClinica-Cljqs45c.js","assets/PrecoDoRemedio-CNqleLmG.js","assets/Recorte-CCHRvXya.js","assets/Renovacoes-CMJQqM_l.js","assets/ResultadoDaEscala-DLc_aE0o.js","assets/SeletorDeArquivos-BhK0X0hH.js","assets/SeletorDeTema-DEw8fn1L.js","assets/acesso-Dcj8u0G3.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BaR6gxJO.js","assets/arrow-left-DMbYGeH3.js","assets/arrow-right-Dhl3HHL1.js","assets/arrow-up-dzjotfEl.js","assets/arrow-up-right-DJ-ZBA7Q.js","assets/badge-check-zN2UxY8A.js","assets/bell-BCwpfYSO.js","assets/bell-ring-Ctx51-H4.js","assets/browser-Dj0MFofn.js","assets/building-complex-DCKCcXPb.js","assets/busca-C4rfGR1q.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CkppRME8.js","assets/cadeado-XPHMduB0.js","assets/calendar-check-2-BvGFxt9B.js","assets/calendar-plus-BrZHjxTt.js","assets/caminhoNeutro-BXbXuDNC.js","assets/check-CgInQt8k.js","assets/check-check-2af9V8mE.js","assets/chevron-right-Rf3bIneO.js","assets/clipboard-list-2dS4iqyl.js","assets/clock-C9HKHNfP.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-ClkzImm6.js","assets/consultas-BvcqOrZT.js","assets/consultorio-CzcHefL1.js","assets/consultorio-Du6xE9eB.js","assets/convite-DPU2G6q2.js","assets/copy-DjK4pomg.js","assets/cores-sugeridas-KbZOeRqM.js","assets/credit-card-CusH68bv.js","assets/dados-BK8ZgkA8.js","assets/dados-C1NCzPi9.js","assets/dados-CM0G-oSK.js","assets/dados-CPjGNvg0.js","assets/dados-CnxVs8hh.js","assets/dados-DhKeD5rS.js","assets/dados-DzRPqNGS.js","assets/dados-wE5o5u5L.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-Cj7CjLb5.js","assets/documentosDoAparelho-WNbMrsmV.js","assets/download-C59j7MUd.js","assets/duasEtapas-HN0Z7aiZ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Dy1cVcDv.js","assets/escalas-u5i24vjB.js","assets/exportar-CwIfa-Pk.js","assets/exportar-R5aWysZB.js","assets/external-link-BQ72AnaI.js","assets/eye-off-CfIB1NYx.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-KoQHiW5i.js","assets/file-text-BOw5McBI.js","assets/flask-conical-C7s4MPcz.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CLtt1UKj.js","assets/gift-Bk8IPNH3.js","assets/guardas-CgRtExPu.js","assets/headphones-gLSQpQxs.js","assets/hoje-o2UoSMqb.js","assets/image-CZy7KKPT.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CZlXMpeM.js","assets/index-BHgyTlHM.css","assets/index-D3pic9Wg.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BnO99DLE.js","assets/liberado-CFgNztDL.js","assets/licenca-BQ_osApH.js","assets/link-1DoEinYw.js","assets/link-horizontal-DByWzEls.js","assets/linkDoPaciente-DmpOJhx7.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-C4_kUF0z.js","assets/lock-keyhole-_VAEv1uo.js","assets/map-pin-D47LvwUR.js","assets/marcaNoPainel-_WkYZosW.js","assets/memedAtivo-D3c2aKkx.js","assets/message-circle-b_bqOXls.js","assets/message-square-text-olTv9Rr3.js","assets/minus-DpvDECxM.js","assets/modulo-B-1IqXNp.js","assets/notebook-pen-CH51eipI.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-Dm6cITQG.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DVjZsAdR.js","assets/pencil-DDcL5jj7.js","assets/perguntas-Bic1ukDq.js","assets/phone-BT_PtUcd.js","assets/pill-BlqNd5qy.js","assets/planos-CYwG7Yzd.js","assets/plus-EWY1NidO.js","assets/precos-DasnqQ4p.js","assets/presente-CRszYXpZ.js","assets/printer-B254-WTk.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-fyZY-82R.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/regras-ytsuLPtG.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DPThNMwG.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DMI0KvHM.js","assets/search-x-D7NDxJiK.js","assets/send-kRGqH4NW.js","assets/servidor-BSh1ARpb.js","assets/servidor-BurjH7x3.js","assets/servidor-CAB9oia4.js","assets/servidor-DbP9gYFS.js","assets/sessao-DKRGML-G.js","assets/share-2-DrCIttd9.js","assets/share-BOJ-me3L.js","assets/shield-check-DuOJaOVh.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D_5OCGCO.js","assets/smartphone-B7WkaQq6.js","assets/square-Dow2cXSX.js","assets/src-CvAGDChy.js","assets/star-BdmoBnki.js","assets/stethoscope-BPOhIDdq.js","assets/store-ku7gWMDg.js","assets/supabase-CbZLGV3Y.js","assets/tag-BVY8YId_.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-D0NUX9eD.js","assets/trash-rxACTXqR.js","assets/ufs-CNOcWzD_.js","assets/upload-dmVas75G.js","assets/useDigitando-Bb5nCBm1.js","assets/useLocais-Dk2lI79W.js","assets/user-plus-BnE9L2zW.js","assets/x-jYBDhSs5.js","assets/xlsx-Cq9cFSVh.js"];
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
