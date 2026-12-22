// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "2c2d5f2f8f66";
const ARQUIVOS = ["assets/AreaDaEquipe-ChKbnwWz.js","assets/Avatar-CtJJEti7.js","assets/AvisoDeAtraso-B0rhSfvy.js","assets/AvisoDeMensagem-bwp9Amp2.js","assets/BioDoMedico-Yzay6cyi.js","assets/BlocoConferir-ClQJRs9n.js","assets/CaixaDePresente-CftH30dP.js","assets/Campo-7DjVyDf9.js","assets/CartaoDeAvisos-DTrajG4_.js","assets/CartaoVisual-pHHpdyE6.js","assets/Contador-CVml2OOK.js","assets/Diagnosticos-uAadZV2I.js","assets/EditorDeDias-uPXEvHwm.js","assets/EquipeDaClinica-CY7Dc36L.js","assets/Etapas-DWCGcmHT.js","assets/FaixaDaSemana-B7bdCGBm.js","assets/FichaDoPedido-GN-UTiqg.js","assets/Folha--xzQ0_aK.js","assets/FolhaCid-xfPPZWDH.js","assets/FolhaDoGoogle-CDBltzG9.js","assets/FolhaDocumento-BZVUw5Pc.js","assets/FormularioDaAnamnese-DfDBsVAb.js","assets/Graficos-wd-uUbhk.js","assets/IconesDoMenu-CuBp1SMA.js","assets/InicioDoConsultorio-CfCkQEOn.js","assets/Interruptor-BlsYkgIE.js","assets/IrParaOPainel-B9RKrp54.js","assets/JanelaDaAjuda-BAFfZhMA.js","assets/LinkDireto-B49VO3l7.js","assets/Lipetto-B6vTanH4.js","assets/MarcaPassoAPasso-zOR-Go1H.js","assets/MemedPassoAPasso-DuATEzzN.js","assets/MolduraDeEntrada-ZKLLar62.js","assets/MolduraDoPasso-B7Uzp3Yd.js","assets/MolduraPainel-CGvIzHaj.js","assets/PaginaAcompanhamento-zuzJYpeS.js","assets/PaginaAcompanhar-DkO6BCBl.js","assets/PaginaAgenda-wyzW4NOI.js","assets/PaginaAjuda-B-R-LrEp.js","assets/PaginaAmostra-COgl_ZBR.js","assets/PaginaAnamnese-BNaFHuFu.js","assets/PaginaAnamneseGeral-BJzjtRsX.js","assets/PaginaAssinar-DeNF29Ye.js","assets/PaginaBio-BTwL0RcD.js","assets/PaginaCadastro-KztaeKlo.js","assets/PaginaCalculadoras-ByMlLqja.js","assets/PaginaCodigo-C4BmQUTZ.js","assets/PaginaCompartilhados-CQhzNmjw.js","assets/PaginaConfiguracoes-DIvCeSmu.js","assets/PaginaConvite-DWB1ajKN.js","assets/PaginaCriarConta-Cmzh6w27.js","assets/PaginaDoMemed-p5TGDWJH.js","assets/PaginaEntrar-BBjW5BgD.js","assets/PaginaEquipe-B-YEkAJZ.js","assets/PaginaEsqueciSenha-Dce1UgOg.js","assets/PaginaExcluirConta-DtlW5ms5.js","assets/PaginaFarmacia-6K6NOVvJ.js","assets/PaginaHoje-DNFq2ESP.js","assets/PaginaImprimirFicha-BE0J78fb.js","assets/PaginaImprimirRelatorio-uzu9DWRb.js","assets/PaginaInicio-BRFmf_9-.js","assets/PaginaInstalar-BKYwfsq-.js","assets/PaginaLocais-uhSADl4T.js","assets/PaginaMarca-Dz8EQKsX.js","assets/PaginaMeuCadastro-Dfg8sKPk.js","assets/PaginaMeusPedidos-Cf0l_Uo4.js","assets/PaginaModeloAnamnese-Dfdcljye.js","assets/PaginaModulos-Bo9aCjA-.js","assets/PaginaNatal-BmbclIhN.js","assets/PaginaNovaClinica-DN1wMayX.js","assets/PaginaNovaEvolucao-DG8mwmBN.js","assets/PaginaNovaSenha-YTHiOLX-.js","assets/PaginaNovoPedido-D-lYh8eF.js","assets/PaginaPaciente-5HVBOv4Z.js","assets/PaginaPacientes-B3aGBzmp.js","assets/PaginaPedido-CJDx9WTV.js","assets/PaginaPlano-BlNnOLyc.js","assets/PaginaPrimeiroAcesso-BivV4ehe.js","assets/PaginaQuadro-D_TK1XDh.js","assets/PaginaRecebimentos-CoRv4ipu.js","assets/PaginaRelatorios-BEZY_76F.js","assets/PaginaRespostas-C7jfJMwc.js","assets/PaginaTestarGratis-Ce7eCnwD.js","assets/PaginaVisaoDaClinica-BDnQ5yfa.js","assets/PassoDoCodigo-DIvY1ogL.js","assets/PedidoDeTeste-BU6nuslz.js","assets/Pix-BDLI-Tg3.js","assets/PlanoDaClinica-CFQYWEcB.js","assets/PrecoDoRemedio-C7YqNnWs.js","assets/Recorte-x8bXAhVP.js","assets/Renovacoes-DtU_ayvY.js","assets/SeletorDeArquivos-Bsknipps.js","assets/SeletorDeTema-D_IVr9ik.js","assets/Tutor-Bzj5UJgm.js","assets/WhatsappConfirmado-OWtOkIvZ.js","assets/_virtual_textos-da-tela-CvASnRPM.js","assets/acesso-DIaHyna5.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-DFDwPf0h.js","assets/arrow-down-BbZV0SNv.js","assets/arrow-left-Cbpbuu_g.js","assets/arrow-right-nLJqKNxQ.js","assets/arrow-up-DI0HlS5K.js","assets/arrow-up-right-B64msVrF.js","assets/at-sign-BBsi6YNn.js","assets/badge-check-BSvqmsH0.js","assets/ban-BGbOBLUG.js","assets/bell-CWryIOan.js","assets/bell-ring-DBwrrq1h.js","assets/browser-Dj0MFofn.js","assets/building-complex-BkosO_0f.js","assets/busca-YzQbA-Pd.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-pVlJdIqx.js","assets/cadeado-CDAKqsyv.js","assets/calendar-check-2-DkkYqRxq.js","assets/calendar-plus-5IjYrTrY.js","assets/caminhoNeutro-fZVw8zOh.js","assets/caminhos-DPVwP9Cp.js","assets/check-C41lv5JK.js","assets/check-check-CawtbBta.js","assets/chevron-right-CcrKV2Vk.js","assets/chevron-up-CQnOTnNl.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-B32aL-Tz.js","assets/clock-Chv6F-GT.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-NKpKMo-z.js","assets/consultas-CRy7jF7Z.js","assets/consultorio-Cp7YAcCs.js","assets/consultorio-Dc18hNQH.js","assets/convite-D4ei1U7u.js","assets/copy-CyvQaqMT.js","assets/cores-sugeridas-D2J-yQtF.js","assets/credit-card-jFh30VK1.js","assets/dados-BIqxMoBd.js","assets/dados-BlS2t0jL.js","assets/dados-BrGOYawA.js","assets/dados-Cq7j23U9.js","assets/dados-D7DWTY0U.js","assets/dados-Dw2WtZPI.js","assets/dados-UJSbrax_.js","assets/dados-jwA6DTEr.js","assets/dados-wEgr5J8o.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-Cqf3LKVI.js","assets/documentosDoAparelho-2yvhvQTn.js","assets/download-BdTpf3J-.js","assets/duasEtapas-Cv6dGfaC.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-4OJ3EXzP.js","assets/escalas-u5i24vjB.js","assets/exportar-Bm4KS_LA.js","assets/exportar-CSfyFSLs.js","assets/external-link-rYOpmAjr.js","assets/eye-B3AZ96OK.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-CGgXqg07.js","assets/file-spreadsheet-CugT47F5.js","assets/file-text-CxqtFMDS.js","assets/file-up-CvNqq4Zd.js","assets/flask-conical-DFFJUa96.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-DguT5unl.js","assets/foto-CFXWbtw9.js","assets/gift-B5OgxC0G.js","assets/guardas-BqZ_r9kA.js","assets/headphones-CMTXCdJK.js","assets/hoje-o2UoSMqb.js","assets/image-qKEnEpDy.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CF1koYc6.js","assets/inbox-BEqjP8rl.js","assets/index-CuH2l5Fn.js","assets/index-Cxilmm_g.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CM_SBOUp.js","assets/liberado-C1azSDDD.js","assets/licenca-DCFHWrYM.js","assets/link-1DoEinYw.js","assets/link-horizontal-CSU30r2y.js","assets/linkDoPaciente-DgE-lkom.js","assets/list-checks-U_m-VdGQ.js","assets/lock-BvSKcCjL.js","assets/lock-keyhole-DES_Sfqn.js","assets/map-pin-BEaglxPg.js","assets/marcaNoPainel-DpxMYUll.js","assets/memedAtivo-Ds4zMfTO.js","assets/message-circle-CX_7t5JQ.js","assets/message-square-text-BMjBjs0A.js","assets/minus-24icKCj9.js","assets/modulo-DGQrpbCd.js","assets/notebook-pen-DZrIDEkg.js","assets/origem-CeKKZvQ7.js","assets/party-popper-CJt281GJ.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-H7hLxQ7Z.js","assets/pedirMedicaoDoCadastro-CDuk2gr9.js","assets/pen-line-Bd4xv4Cm.js","assets/pencil-BdhFKB_T.js","assets/perguntas-Bic1ukDq.js","assets/phone-CHJsLZyM.js","assets/pill-IiAJnLUL.js","assets/planos-CYwG7Yzd.js","assets/play-CH6_oLV1.js","assets/plus-A_dHde8b.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-5J9RFsvX.js","assets/printer-Qc182G_L.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BK6_SRmx.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-CeRBSSAP.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-cd_c_Dqy.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DBjqY-5w.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-P8kc5Z0z.js","assets/search-x-3-m_G-pE.js","assets/servidor-BGuX3dx7.js","assets/servidor-BO6ecg3-.js","assets/servidor-DZzQCgT3.js","assets/servidor-Fxs_WoxY.js","assets/servidor-UEDa7Xc_.js","assets/share-2-D388AhHD.js","assets/share-DBVjZ27u.js","assets/shield-check-Cy-CbOT3.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BIbkNVw5.js","assets/smartphone-DVE7up-M.js","assets/sparkles-CZTqWsJ2.js","assets/square-C8a2Pmqx.js","assets/src-Bwl5iQSJ.js","assets/star-DWBOjp6C.js","assets/stethoscope-DlTs1iCV.js","assets/store-BjdkqNBq.js","assets/tag-ZQFDC_Jc.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BQzTEuYt.js","assets/trash-DaADsNNq.js","assets/ufs-CNOcWzD_.js","assets/upload-CDPZ1zOQ.js","assets/useDigitando--QE6qpgY.js","assets/useLocais-DyNxqTjs.js","assets/useNomeDaTela-DYf9mPiE.js","assets/user-plus-BA4WGOQR.js","assets/x-BKDcYscd.js","assets/xlsx-Cq9cFSVh.js"];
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
