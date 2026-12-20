// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "69d4ef770c8f";
const ARQUIVOS = ["assets/AreaDaEquipe-BdVMp5Xv.js","assets/Avatar-JGizUiBb.js","assets/AvisoDeAtraso-BcNeT8bj.js","assets/AvisoDeMensagem-DxuosIsT.js","assets/BioDoMedico-CMvhDPVu.js","assets/BlocoConferir-D1Ko0XUI.js","assets/CaixaDePresente-MGgtJdFS.js","assets/Campo-BEa_MEfr.js","assets/CartaoDeAvisos-C17cTTv-.js","assets/CartaoVisual-DpM0UppD.js","assets/Contador-Cb1RAxUX.js","assets/EditorDeDias-CjSUcUzl.js","assets/EquipeDaClinica-CbQCdsup.js","assets/Etapas-D-PUqmRU.js","assets/FaixaDaSemana-DEV4CpVw.js","assets/FichaDoPedido-B2R8etLP.js","assets/Folha-bNwEM7LS.js","assets/FolhaDoGoogle-C8iSi4wt.js","assets/FolhaDocumento-B8llufUw.js","assets/FormularioDaAnamnese-DBfU3EG0.js","assets/Graficos-CGjn9yMn.js","assets/IconesDoMenu-DdTD7HFJ.js","assets/InicioDoConsultorio-CP06Fjud.js","assets/Interruptor-tdjfBuCb.js","assets/IrParaOPainel-CX1kTABG.js","assets/JanelaDaAjuda-Oi_Ls93t.js","assets/LinkDireto-ASi1EyxT.js","assets/MarcaPassoAPasso-D_n6iazQ.js","assets/MolduraDeEntrada-BnhJKkAq.js","assets/MolduraDoPasso-BieyKpEa.js","assets/MolduraIphone-DyRkfCpg.js","assets/MolduraPainel-f7LKdDJQ.js","assets/PaginaAcompanhamento-DornJX8U.js","assets/PaginaAcompanhar-D1PHqodq.js","assets/PaginaAgenda-DDHJewLx.js","assets/PaginaAjuda-DN4v7lT9.js","assets/PaginaAmostra-DH-SykqE.js","assets/PaginaAnamnese-BncAb-Wj.js","assets/PaginaAnamneseGeral-DdFcVQJH.js","assets/PaginaAssinar-2fKM7rG-.js","assets/PaginaBio-CipskBoI.js","assets/PaginaCadastro-DT_zHpdN.js","assets/PaginaCalculadoras-DtkI5Dxe.js","assets/PaginaCodigo-BlLOjsXA.js","assets/PaginaCompartilhados-yBC1DGRn.js","assets/PaginaConfiguracoes-SUJc_xIH.js","assets/PaginaConvite-B2HzdUrL.js","assets/PaginaCriarConta-L_6J41hp.js","assets/PaginaDoMemed-B-dNpN6V.js","assets/PaginaEntrar-DiMFUHFz.js","assets/PaginaEquipe-NnMzQX7X.js","assets/PaginaEsqueciSenha-BMJn62Ip.js","assets/PaginaExcluirConta-BCyFdq3_.js","assets/PaginaFarmacia-Dj7NqWHo.js","assets/PaginaHoje-5-qylU6H.js","assets/PaginaImprimirFicha-JFvK1_-C.js","assets/PaginaImprimirRelatorio-kctCuuIS.js","assets/PaginaInicio-Cydxvydu.js","assets/PaginaInstalar-hlsEAI9A.js","assets/PaginaLocais-nFT3tHw2.js","assets/PaginaMarca-B7HqYExd.js","assets/PaginaMeuCadastro-DfR81rnm.js","assets/PaginaMeusPedidos-CakjLPjj.js","assets/PaginaModeloAnamnese-CnlJCBQi.js","assets/PaginaNatal-DQtudElW.js","assets/PaginaNovaClinica-CQFBWUem.js","assets/PaginaNovaEvolucao-Bohv-6EC.js","assets/PaginaNovaSenha-BlUclgyo.js","assets/PaginaNovoPedido-BC_yLL79.js","assets/PaginaPaciente-CWUof_II.js","assets/PaginaPacientes-B4sYWULD.js","assets/PaginaPedido-BPL11Dvj.js","assets/PaginaPlano-HjDihwgK.js","assets/PaginaPrimeiroAcesso-C8i5lTYP.js","assets/PaginaQuadro-BO99VMFp.js","assets/PaginaRecebimentos-CN12BfF6.js","assets/PaginaRelatorios-BZ4QgAJW.js","assets/PaginaRespostas-DCcaKJq6.js","assets/PaginaTestarGratis-Cvs6GZ9_.js","assets/PaginaVisaoDaClinica-j3gM5MO1.js","assets/PassoDoCodigo-DE08qeci.js","assets/PedidoDeTeste-BAO-nrha.js","assets/Pix-ChYjKlpU.js","assets/PlanoDaClinica-BnAoESme.js","assets/PrecoDoRemedio-DA3nQ7ad.js","assets/Recorte-YWmaLClR.js","assets/Renovacoes-18sCn7N_.js","assets/ResultadoDaEscala-Brk4bDO0.js","assets/SeletorDeArquivos-BQo9JdpV.js","assets/SeletorDeTema-DmqHMmHO.js","assets/acesso-Bzpc4yVB.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CFCTB6qI.js","assets/arrow-left-CCb4p5Pi.js","assets/arrow-right-CehFqE8V.js","assets/arrow-up-CHFX6-6s.js","assets/arrow-up-right-DcQ-USyb.js","assets/badge-check-BjQNttyy.js","assets/bell-BMk3jPcJ.js","assets/bell-ring-CEXkZKLg.js","assets/browser-Dj0MFofn.js","assets/building-complex-BL_4RKKh.js","assets/busca-Cvtjkoc-.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-z6W3o1L-.js","assets/cadeado-BoL6sIqX.js","assets/calendar-check-2-vqg6mD3P.js","assets/calendar-plus-C-wtlGqr.js","assets/caminhoNeutro-C6a9Zo0Z.js","assets/check-DK2cCfJL.js","assets/check-check-G9v8-2vi.js","assets/chevron-right-DFqJg6KD.js","assets/clipboard-list-D4PUIv0f.js","assets/clock-ySrymEFn.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BhxEZxSB.js","assets/consultas-CM3uI3_t.js","assets/consultorio-BuCfGddT.js","assets/consultorio-DZUGLj_8.js","assets/convite-B2OZ6U-G.js","assets/copy-CKehVEIM.js","assets/cores-sugeridas-C4rAvetO.js","assets/credit-card-B-9W7vhC.js","assets/dados-CHCCILaQ.js","assets/dados-Cbec8i9-.js","assets/dados-CsxDYbBL.js","assets/dados-DBiPXUSP.js","assets/dados-DwdOGRZt.js","assets/dados-GVFnxL86.js","assets/dados-XV-Mw2ew.js","assets/dados-oNzLmnrd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-aeDRluUW.js","assets/documentosDoAparelho-CbqEssQI.js","assets/download-Ci_Nr7h4.js","assets/duasEtapas-fA69fgAJ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CK1zZ6xh.js","assets/escalas-u5i24vjB.js","assets/exportar-DHefwnh0.js","assets/exportar-DvbdJ-_a.js","assets/external-link-0aBW7fch.js","assets/eye-4rd4QkiB.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-Bu9eZ-T2.js","assets/file-text-bu8GtQ08.js","assets/flask-conical-B9GgFr7v.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CPwKqn2v.js","assets/gift-Buy6WBEe.js","assets/guardas-CRBF0xRa.js","assets/headphones-CipYCP4O.js","assets/hoje-o2UoSMqb.js","assets/image-DDQoaTMM.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-BvTrtcbH.js","assets/index-BDiyw_tX.css","assets/index-Cts1FFuw.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-dakS_fJU.js","assets/liberado-uhcUA3_K.js","assets/licenca-As8LhoGy.js","assets/link-1DoEinYw.js","assets/link-horizontal-DYMci6Rr.js","assets/linkDoPaciente-KUfb7Kub.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-4uSh2Gsg.js","assets/lock-keyhole-DLfATP8F.js","assets/map-pin-D9FkirtQ.js","assets/marcaNoPainel-Der6HUNO.js","assets/memedAtivo-DMuvNd-N.js","assets/message-circle-BMJrnaGs.js","assets/message-square-text-BnSVsMxf.js","assets/minus-C6cHuf3l.js","assets/modulo-CL5-DKSs.js","assets/notebook-pen-9BPHM3wG.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-ByrBQ4CZ.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-Dpjh4mkH.js","assets/pencil-MKi8RwfA.js","assets/perguntas-Bic1ukDq.js","assets/phone-DlFmoMoS.js","assets/pill-C4XvsASG.js","assets/planos-CYwG7Yzd.js","assets/plus-CNp1JKlV.js","assets/precos-DasnqQ4p.js","assets/presente-IsuHCIvR.js","assets/printer-B5PRDtOc.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CXb9KV-E.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DfXdBqQ1.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-jduUknwF.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-BTK0IKL5.js","assets/search-x-DqegldEL.js","assets/send-sKlg8eD_.js","assets/servidor-ButxiBeu.js","assets/servidor-DaDkG17n.js","assets/servidor-DeyPmySa.js","assets/servidor-EGjg_r07.js","assets/sessao-WP81OQG4.js","assets/share-2-Beca8a6f.js","assets/share-BXuFTnEL.js","assets/shield-check-CXDtL4eb.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DVI6DZsw.js","assets/smartphone-eHnr9t4a.js","assets/square-CkSo8_sP.js","assets/src-BR47kMaL.js","assets/star-CbAV1VAT.js","assets/stethoscope-DTB9_3zH.js","assets/store-Bgc9qDwX.js","assets/supabase-CvExNMmX.js","assets/tag-lSd9I5Hm.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CFIGk0_0.js","assets/trash-D_dv8tUy.js","assets/ufs-CNOcWzD_.js","assets/upload-CDYuYeXC.js","assets/useDigitando-2qulYf3t.js","assets/useLocais-QKqbqQqY.js","assets/user-plus-BdWSlvGS.js","assets/x-z7WEOeBr.js","assets/xlsx-Cq9cFSVh.js"];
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
