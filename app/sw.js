// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7b0c6f83bb65";
const ARQUIVOS = ["assets/AreaDaEquipe-D7ouLCoQ.js","assets/Avatar-De2VWDFT.js","assets/AvisoDeAtraso-B8lT2txB.js","assets/AvisoDeMensagem-Fk2fHbrG.js","assets/BioDoMedico-CR88K2EP.js","assets/BlocoConferir-C2CZvesS.js","assets/CaixaDePresente-D41nwiKZ.js","assets/Campo-NEXjyAbE.js","assets/CartaoDeAvisos-DE6VY0Rs.js","assets/CartaoVisual-Y5PJuXRk.js","assets/Contador-DXCqbRz1.js","assets/EditorDeDias-BceqZWBV.js","assets/EquipeDaClinica-C3hh-EV6.js","assets/Etapas-BLMdGE-F.js","assets/FaixaDaSemana-BN8F5OYZ.js","assets/FichaDoPedido-DTIMJfIh.js","assets/Folha-cgackv2H.js","assets/FolhaDoGoogle-NDIizx5Q.js","assets/FolhaDocumento-BMx4hrre.js","assets/FormularioDaAnamnese-BE_4z7vo.js","assets/Graficos-DBl2C4w7.js","assets/IconesDoMenu-D1hnpnlT.js","assets/InicioDoConsultorio-DZ6Trefh.js","assets/Interruptor-q95owduO.js","assets/IrParaOPainel-Csiplsib.js","assets/JanelaDaAjuda-DxTcPzyV.js","assets/LinkDireto-DXH0ElzH.js","assets/MarcaPassoAPasso-BnmrYUhL.js","assets/MolduraDeEntrada-CGG08Gdf.js","assets/MolduraDoPasso-Dwf0SqQG.js","assets/MolduraIphone-BkH66KPW.js","assets/MolduraPainel-DvX4f8xi.js","assets/PaginaAcompanhamento-Dc2tI8i2.js","assets/PaginaAcompanhar-DD7NBlh4.js","assets/PaginaAgenda-CQ6CrfPe.js","assets/PaginaAjuda-VivTaX93.js","assets/PaginaAmostra-CQIZjPN1.js","assets/PaginaAnamnese-D_4lrMk6.js","assets/PaginaAnamneseGeral-Bloptd_z.js","assets/PaginaAssinar-Deup6J1x.js","assets/PaginaBio-GnROsUXu.js","assets/PaginaCadastro-B--1BLGI.js","assets/PaginaCalculadoras-bEGpdIgi.js","assets/PaginaCodigo-BQ-noWpe.js","assets/PaginaCompartilhados-D1x9HnPM.js","assets/PaginaConfiguracoes-CPzOu_0i.js","assets/PaginaConvite-CWrJz7vw.js","assets/PaginaCriarConta-SrRlKHc3.js","assets/PaginaDoMemed-CymOerYQ.js","assets/PaginaEntrar-D46FiM2C.js","assets/PaginaEquipe-osd31d4D.js","assets/PaginaEsqueciSenha-Dfo4ZDlY.js","assets/PaginaExcluirConta-D9MPglOd.js","assets/PaginaFarmacia-D3RdB0vn.js","assets/PaginaHoje-CGRrXDdE.js","assets/PaginaImprimirFicha-Boc1LUev.js","assets/PaginaImprimirRelatorio-ZBVYHSaI.js","assets/PaginaInicio-BzIlnpnk.js","assets/PaginaInstalar-DnbEsgP4.js","assets/PaginaLocais-B2pNGsAC.js","assets/PaginaMarca-DScdfvvb.js","assets/PaginaMeuCadastro-BI7MIJgR.js","assets/PaginaMeusPedidos-BX5tIf67.js","assets/PaginaModeloAnamnese-CjUv-0BO.js","assets/PaginaNatal-BE20wscU.js","assets/PaginaNovaClinica-BxAqxKWP.js","assets/PaginaNovaEvolucao-Bdb-QK9S.js","assets/PaginaNovaSenha-CNr5p5Rg.js","assets/PaginaNovoPedido-Q07hOwHV.js","assets/PaginaPaciente-BzmNEY03.js","assets/PaginaPacientes-CAWFNVau.js","assets/PaginaPedido-B4KUmbjm.js","assets/PaginaPlano-DfXFnwRi.js","assets/PaginaPrimeiroAcesso-BlgTp5dT.js","assets/PaginaQuadro-fSu3_24F.js","assets/PaginaRecebimentos-gVePYx33.js","assets/PaginaRelatorios-UkoOxj3X.js","assets/PaginaRespostas-W8_B0-KB.js","assets/PaginaTestarGratis-D8xx4nba.js","assets/PaginaVisaoDaClinica-Dx9bOHq4.js","assets/PassoDoCodigo--8mD3eRs.js","assets/PedidoDeTeste-Dh4Uiv9e.js","assets/Pix-CgxlEvz1.js","assets/PlanoDaClinica-C2KtugAE.js","assets/PrecoDoRemedio-CyKN7ahs.js","assets/Recorte-CMNbBI1J.js","assets/Renovacoes-CSRw5Vl1.js","assets/ResultadoDaEscala-PMDytt5t.js","assets/SeletorDeArquivos-DT6f_5qo.js","assets/SeletorDeTema-D0OBgWJW.js","assets/acesso-C5chNGuo.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DnYxpepz.js","assets/arrow-left-TAwYIfHS.js","assets/arrow-right-CTg_jHtU.js","assets/arrow-up-0yfUxzom.js","assets/arrow-up-right-DUTyP-Gt.js","assets/badge-check-BJWG5B9D.js","assets/bell-DaGGx7nc.js","assets/bell-ring-BTjtcVh7.js","assets/browser-Dj0MFofn.js","assets/building-complex-BpXqmJ_C.js","assets/busca-jMg_B5UC.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DZ8CKOjm.js","assets/cadeado-CU8o3x0J.js","assets/calendar-check-2-CPOSzImu.js","assets/calendar-plus-BeNkk-lC.js","assets/caminhoNeutro-BGyUEAiu.js","assets/check-DeNPFdbk.js","assets/check-check-UtGQQ0ly.js","assets/chevron-right-DIU1W1xa.js","assets/clipboard-list-BRVKM06A.js","assets/clock-B9LEzLa3.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DJOUW6LR.js","assets/consultas-BvcqOrZT.js","assets/consultorio-5k1TZ3eB.js","assets/consultorio-B2HbcPbV.js","assets/convite-Dpzmi_Zc.js","assets/copy-BrIcYjZS.js","assets/cores-sugeridas-DHsObCFn.js","assets/credit-card-Bl-mX2p6.js","assets/dados-Btykpha8.js","assets/dados-Bz9YLFT7.js","assets/dados-C95d9b0U.js","assets/dados-CRHpK28C.js","assets/dados-QezRWhxu.js","assets/dados-U2dVke6G.js","assets/dados-Wm19Wpbv.js","assets/dados-e2KXBNNF.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-D0RAdBsr.js","assets/documentosDoAparelho-CLT_Z-hP.js","assets/download-CsoF_cgm.js","assets/duasEtapas-BpPx6GKu.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C9POJFDV.js","assets/escalas-u5i24vjB.js","assets/exportar-CatZ3y6_.js","assets/exportar-CjloeMGP.js","assets/external-link-BPeuMiVD.js","assets/eye-pq3qrZmQ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-DS-zYczY.js","assets/file-text-Difn34n1.js","assets/flask-conical-NR4ZAy1C.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Bqx1l5S3.js","assets/gift-BqlL_vAS.js","assets/guardas-NV985ujt.js","assets/headphones-eJxOLFkG.js","assets/hoje-o2UoSMqb.js","assets/image-CFOzZj6l.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-D5xMiviC.js","assets/index-B3LVjmH3.js","assets/index-woZbmtTu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BdEbo2Oo.js","assets/liberado-CmMBaqka.js","assets/licenca-D2EqNs66.js","assets/link-1DoEinYw.js","assets/link-horizontal-D5wLszsd.js","assets/linkDoPaciente-BiMYgiV-.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-1V9QKkJ1.js","assets/lock-keyhole-BvtFeq1R.js","assets/map-pin-CjwdKHnf.js","assets/marcaNoPainel-C1hfwWEK.js","assets/memedAtivo-PzRc8dM5.js","assets/message-circle-CabnyRA3.js","assets/message-square-text-CGwFWMzt.js","assets/minus-CmoRGRAF.js","assets/modulo-c8OeB-Hu.js","assets/notebook-pen-CZX4qGum.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-BEv2Cnai.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BIW1MKx9.js","assets/pencil-ZCQoeW76.js","assets/perguntas-Bic1ukDq.js","assets/phone-D3glJLxi.js","assets/pill-aupTEGFI.js","assets/planos-CYwG7Yzd.js","assets/plus-Dmy3xJ42.js","assets/precos-DasnqQ4p.js","assets/presente-B0hVyWUo.js","assets/printer-BnkpWKMi.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-B1d20o-g.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CgYwf85L.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BjfPg4t8.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DBorezvu.js","assets/search-x-CCIK8CzN.js","assets/send-CwbwcHUZ.js","assets/servidor-BurjH7x3.js","assets/servidor-CQfpfHPR.js","assets/servidor-DDR7BqUd.js","assets/servidor-DVE6vTLg.js","assets/sessao-BUb4kSJB.js","assets/share-2-Cl6yJj-k.js","assets/share-CORyeb4O.js","assets/shield-check-C6rNH2Oc.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-x76VPz-h.js","assets/smartphone-CdCngY5B.js","assets/square-D4nzknA6.js","assets/src-BvAvl1jz.js","assets/star-Dxc1WZho.js","assets/stethoscope-eGUYRCo8.js","assets/store-BdzYlGlV.js","assets/supabase-CbZLGV3Y.js","assets/tag-CrIKHs3T.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-T9bb_-p7.js","assets/trash-DeUlEsnk.js","assets/ufs-CNOcWzD_.js","assets/upload-BAvg2huI.js","assets/useDigitando-aqirDFTr.js","assets/useLocais-DDXDt90V.js","assets/user-plus-DLQLz7Zn.js","assets/x-Gfqwr2FH.js","assets/xlsx-Cq9cFSVh.js"];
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
