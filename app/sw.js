// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "58c62019635a";
const ARQUIVOS = ["assets/AreaDaEquipe-BR1DkSSg.js","assets/Avatar-3GGB3d6_.js","assets/AvisoDeAtraso-EUVevICE.js","assets/AvisoDeMensagem-BaIKgrvr.js","assets/BioDoMedico-DW4Knbe0.js","assets/BlocoConferir-D7fPkPkg.js","assets/CaixaDePresente-C5T8OuOM.js","assets/Campo-DDGLHyd4.js","assets/CartaoDeAvisos-D3GOhmeR.js","assets/CartaoVisual-CgaJyUvH.js","assets/Contador-C9sQ2m69.js","assets/EditorDeDias-CQtWbaBy.js","assets/EquipeDaClinica-Bpb9byPD.js","assets/Etapas-CnDGQzsF.js","assets/FaixaDaSemana-DUIkZ9hz.js","assets/FichaDoPedido-BlsiXfYs.js","assets/Folha-kwR_8Kck.js","assets/FolhaDoGoogle-IZVuwwjX.js","assets/FolhaDocumento-yHW_IyVP.js","assets/FormularioDaAnamnese-Dozkm71k.js","assets/Graficos-BOHFHXCK.js","assets/IconesDoMenu-B5tp2Tys.js","assets/InicioDoConsultorio-Ch8OA0m8.js","assets/Interruptor-Dr2nvjuw.js","assets/IrParaOPainel-DuD4G4Hs.js","assets/JanelaDaAjuda-jGVOI3zx.js","assets/LinkDireto-BJZGGOab.js","assets/MarcaPassoAPasso-BWjSaMUN.js","assets/MolduraDeEntrada-Dr2BEqN8.js","assets/MolduraDoPasso-BvqKkfSL.js","assets/MolduraIphone-DX1qYGGE.js","assets/MolduraPainel-B6Oc_Su_.js","assets/PaginaAcompanhamento-DZ8vVuJf.js","assets/PaginaAcompanhar-DjFN5Cxo.js","assets/PaginaAgenda-DMFYvak4.js","assets/PaginaAjuda-B9GsHS4Q.js","assets/PaginaAmostra-DUwGP8c9.js","assets/PaginaAnamnese-CgfawCMY.js","assets/PaginaAnamneseGeral-2LoOFyaa.js","assets/PaginaAssinar-PW6eGeSu.js","assets/PaginaBio-BV--_1zr.js","assets/PaginaCadastro-CJo8-5-n.js","assets/PaginaCalculadoras-BPIzsqnw.js","assets/PaginaCodigo-D5oeO8UZ.js","assets/PaginaCompartilhados-aDd9bzkK.js","assets/PaginaConfiguracoes-BXQP3Az3.js","assets/PaginaConvite-C4nPf239.js","assets/PaginaCriarConta-CxUHQaI9.js","assets/PaginaDoMemed-GBu1j8G6.js","assets/PaginaEntrar-DsqdzBKK.js","assets/PaginaEquipe-CMotOtXi.js","assets/PaginaEsqueciSenha-LepFdqyM.js","assets/PaginaExcluirConta-B3YLa66J.js","assets/PaginaFarmacia-DfDbxSmL.js","assets/PaginaHoje-Dx_rqm6o.js","assets/PaginaImprimirFicha-Bsxb2EQp.js","assets/PaginaImprimirRelatorio-B49j11Ev.js","assets/PaginaInicio-BJx81eE9.js","assets/PaginaInstalar-Bf6ARAn9.js","assets/PaginaLocais-CQttt6n1.js","assets/PaginaMarca-vKefgObk.js","assets/PaginaMeuCadastro-CC4Vzl58.js","assets/PaginaMeusPedidos-DsA1acDB.js","assets/PaginaModeloAnamnese-Dd9kH7OP.js","assets/PaginaNatal-DHkrtn5E.js","assets/PaginaNovaClinica-DAxwbB63.js","assets/PaginaNovaEvolucao-CJbqGp8u.js","assets/PaginaNovaSenha-BsQPWzNy.js","assets/PaginaNovoPedido-CelHhYwP.js","assets/PaginaPaciente-CBxLmgrO.js","assets/PaginaPacientes-BQDtRxs4.js","assets/PaginaPedido-kHQtBYGq.js","assets/PaginaPlano-dfVrzbmu.js","assets/PaginaPrimeiroAcesso-MENygmkD.js","assets/PaginaQuadro-CMA80K3d.js","assets/PaginaRecebimentos-Cg73NeBH.js","assets/PaginaRelatorios-xVXMFayx.js","assets/PaginaRespostas-BW2sFfDR.js","assets/PaginaTestarGratis-B889PFMI.js","assets/PaginaVisaoDaClinica-BaqwJh7D.js","assets/PassoDoCodigo-CJ84QJSl.js","assets/PedidoDeTeste-BKerD4-J.js","assets/Pix-Dx8Llkln.js","assets/PlanoDaClinica-DRK_iSgY.js","assets/PrecoDoRemedio-qsC31Jaz.js","assets/Recorte-TGXM5LFn.js","assets/Renovacoes-C04BDQUV.js","assets/ResultadoDaEscala-BqpBn0Qk.js","assets/SeletorDeArquivos-CRx6Bv8c.js","assets/SeletorDeTema-9-Ru9yl2.js","assets/acesso-Ho3I8QD1.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Dp8OhVg7.js","assets/arrow-left-CXSYBPRe.js","assets/arrow-right-hjM9LPmW.js","assets/arrow-up-BlKgBUeP.js","assets/arrow-up-right-BP7FPmUa.js","assets/badge-check-CxbgD7Ld.js","assets/bell-BqSEyrUt.js","assets/bell-ring-BmAfsfE1.js","assets/browser-Dj0MFofn.js","assets/building-complex-LlwCTjuN.js","assets/busca-DkzzE0w5.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-QKGrvzzt.js","assets/cadeado-Bzdpo_0v.js","assets/calendar-check-2-B_mbAlvK.js","assets/calendar-plus-B94vL-Oy.js","assets/caminhoNeutro-PZCl6WiB.js","assets/check-DLAtA8l3.js","assets/check-check-oenvcUlf.js","assets/chevron-right-ovZLfrNi.js","assets/clipboard-list-DWovu42K.js","assets/clock-BuiKqG2U.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BvNvYc9f.js","assets/consultas-BvcqOrZT.js","assets/consultorio-Bc-4ozxw.js","assets/consultorio-CX-bmufE.js","assets/convite-CUtVahI9.js","assets/copy-DCo0Pplm.js","assets/cores-sugeridas-x73xfU9y.js","assets/credit-card-CQfqZ62g.js","assets/dados-4SXq1HRt.js","assets/dados-B57xAz_e.js","assets/dados-CUZOvgPe.js","assets/dados-CmZEHPlQ.js","assets/dados-D2tADGFo.js","assets/dados-DSK5_SZl.js","assets/dados-Dw0Vzcjy.js","assets/dados-LY8UQK5A.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-D_2842qh.js","assets/documentosDoAparelho-MMf45l66.js","assets/download-B95rpI5U.js","assets/duasEtapas-DuMk940o.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BgNwjr20.js","assets/escalas-u5i24vjB.js","assets/exportar-6BRxZlwW.js","assets/exportar-Dx19Kzk4.js","assets/external-link-CjQg3-2o.js","assets/eye-CVHwUY6b.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-BXjm67g9.js","assets/file-text-G71rXtIU.js","assets/flask-conical-Dm0Kt0IC.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-D1xVgDwf.js","assets/gift-mwFVYWEH.js","assets/guardas-DmoFJLz-.js","assets/headphones-CgqkE-rg.js","assets/hoje-o2UoSMqb.js","assets/image-Dsx5oc_K.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-DU_HzaeD.js","assets/index-KTbYcULT.js","assets/index-woZbmtTu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DM4nQYq9.js","assets/liberado-BBid3XSu.js","assets/licenca-CaspuTMa.js","assets/link-1DoEinYw.js","assets/link-horizontal-JJTszWtt.js","assets/linkDoPaciente-D8MDfvHq.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-GBOsuz1y.js","assets/lock-keyhole-B4tQbxqH.js","assets/map-pin-B8uN0k01.js","assets/marcaNoPainel-HfEoPQhx.js","assets/memedAtivo-Iz2o1GQq.js","assets/message-circle-k5TIk-yo.js","assets/message-square-text-BpqCPnMX.js","assets/minus-CTXTEx2A.js","assets/modulo-D5PooZXl.js","assets/notebook-pen-Cxm6yZbE.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-DJtijioM.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BD040VZM.js","assets/pencil-ZUvLYIda.js","assets/perguntas-Bic1ukDq.js","assets/phone-DHR_4m3S.js","assets/pill-Dgr5ZTpG.js","assets/planos-CYwG7Yzd.js","assets/plus-B6Sq51GT.js","assets/precos-DasnqQ4p.js","assets/presente-rpza5pdC.js","assets/printer-PbWkeXSM.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-jrAOsnwq.js","assets/regras-BLBVP6ru.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BjsAlvRp.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-QFuXcPN3.js","assets/search-x-IgSqxdrm.js","assets/send-V-ci-2-7.js","assets/servidor-B5QO_gcP.js","assets/servidor-BurjH7x3.js","assets/servidor-CK1M2wsu.js","assets/servidor-Cs7K16ac.js","assets/sessao-AUsFZ_xM.js","assets/share-2-DKa_E-bP.js","assets/share-CYC2jSAh.js","assets/shield-check-DQnWktVv.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BYbSmvNS.js","assets/smartphone-jwbKczGz.js","assets/square-B3SGvTVD.js","assets/src-C6bLSndU.js","assets/star-DywnkKsk.js","assets/stethoscope-ZJYAKlA2.js","assets/store-CRKw1Sch.js","assets/supabase-CbZLGV3Y.js","assets/tag-H-Q-kt4-.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BGtdK3-C.js","assets/trash-D5Oz9Svi.js","assets/ufs-CNOcWzD_.js","assets/upload-Xw0q9INd.js","assets/useDigitando-CuCepJW8.js","assets/useLocais-CTMcnxwt.js","assets/user-plus-hyxrGrXq.js","assets/x-BIjPUBXu.js","assets/xlsx-Cq9cFSVh.js"];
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
