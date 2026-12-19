// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7850ea3b7f48";
const ARQUIVOS = ["assets/AreaDaEquipe-DGcnzlfo.js","assets/Avatar-DaE29dQb.js","assets/AvisoDeAtraso-CQDoxraH.js","assets/AvisoDeMensagem-CeSReQ_3.js","assets/BioDoMedico-4r0oZR1M.js","assets/BlocoConferir-CXUdIPB-.js","assets/CaixaDePresente-CmciGUxp.js","assets/Campo-CalYOdiv.js","assets/CartaoDeAvisos-BSvMp4Oz.js","assets/CartaoVisual-CSZhvfNH.js","assets/Contador-DL6du6bH.js","assets/EditorDeDias-B-WLYpNx.js","assets/EquipeDaClinica-o-UnrQ4E.js","assets/Etapas-sbz6D6cl.js","assets/FaixaDaSemana-CugmoI0a.js","assets/FichaDoPedido-Cu6mm_VD.js","assets/Folha-BLjB5c_y.js","assets/FolhaDoGoogle-CDfxPr-N.js","assets/FolhaDocumento--X-bPff-.js","assets/FormularioDaAnamnese-BioUVhds.js","assets/Graficos-wv_hKES9.js","assets/IconesDoMenu-Dz4Qg5xU.js","assets/InicioDoConsultorio-uIuFrjWW.js","assets/Interruptor-DGs30eme.js","assets/IrParaOPainel-CSnahytZ.js","assets/JanelaDaAjuda-D6nQhQgy.js","assets/LinkDireto-DpfiDJwU.js","assets/MarcaPassoAPasso-D42910Bm.js","assets/MolduraDeEntrada-BFfsMLDA.js","assets/MolduraDoPasso-A7pxzEht.js","assets/MolduraIphone-DQKiJA6-.js","assets/MolduraPainel-BOHUIulT.js","assets/PaginaAcompanhamento-hLRQpi3E.js","assets/PaginaAcompanhar-N8M7Ene8.js","assets/PaginaAgenda-Ci-5znTT.js","assets/PaginaAjuda-2DIJC96A.js","assets/PaginaAmostra-IdlIbsfq.js","assets/PaginaAnamnese-BhEkHyvq.js","assets/PaginaAnamneseGeral-BDjFPUjQ.js","assets/PaginaAssinar-C3RRkHBU.js","assets/PaginaBio-ePQ9yr8r.js","assets/PaginaCadastro-DYSRZpqC.js","assets/PaginaCalculadoras-l2iZkaiq.js","assets/PaginaCodigo-B01UxYoG.js","assets/PaginaCompartilhados-Bp6JVjJg.js","assets/PaginaConfiguracoes-s-F35jXs.js","assets/PaginaConvite-C5DX-UkH.js","assets/PaginaCriarConta-coy2IXXm.js","assets/PaginaDoMemed-DPtVLt8B.js","assets/PaginaEntrar-CYHfcifV.js","assets/PaginaEquipe-BIvNDAeL.js","assets/PaginaEsqueciSenha-Cv3XokDy.js","assets/PaginaExcluirConta-A8NtmQ02.js","assets/PaginaFarmacia-hreGYkAY.js","assets/PaginaHoje-CJLMm7t-.js","assets/PaginaImprimirFicha-BxWy2cRs.js","assets/PaginaImprimirRelatorio-CJcRsKuq.js","assets/PaginaInicio-CJVrr-ZC.js","assets/PaginaInstalar-2LD8xp0a.js","assets/PaginaLocais-BGmRFsGK.js","assets/PaginaMarca-Cznw0evP.js","assets/PaginaMeuCadastro-DWEz6er6.js","assets/PaginaMeusPedidos-ySJlTCg5.js","assets/PaginaModeloAnamnese-BSPMrOGb.js","assets/PaginaNatal-Dg6N_1UX.js","assets/PaginaNovaClinica-DLTZGdyV.js","assets/PaginaNovaEvolucao-PnCz5-GA.js","assets/PaginaNovaSenha-By9dW4RA.js","assets/PaginaNovoPedido-BMYAhBW4.js","assets/PaginaPaciente-56tNAmBS.js","assets/PaginaPacientes-BaMggWJ5.js","assets/PaginaPedido-CocC_CVD.js","assets/PaginaPlano-C94PUBoq.js","assets/PaginaPrimeiroAcesso-Bwk1Ggus.js","assets/PaginaQuadro-BLBfMG8S.js","assets/PaginaRecebimentos-r4uGky_8.js","assets/PaginaRelatorios-nRNeiS_5.js","assets/PaginaRespostas-CinEFgjr.js","assets/PaginaTestarGratis-IaTGSp8J.js","assets/PaginaVisaoDaClinica-9pJMcfjf.js","assets/PassoDoCodigo-CrlKZlje.js","assets/PedidoDeTeste-C8m5eZYA.js","assets/Pix-CcQw79Cc.js","assets/PlanoDaClinica-yYZpV6lU.js","assets/PrecoDoRemedio-ROKtFbOk.js","assets/Recorte-ewiIyB-m.js","assets/Renovacoes-Ci07N3qg.js","assets/ResultadoDaEscala-P3OF3C4z.js","assets/SeletorDeArquivos-DbVfXa-g.js","assets/SeletorDeTema-BHlV2Gdo.js","assets/acesso-WT5YgvfF.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CCXxB2-a.js","assets/arrow-left-CKANfKZV.js","assets/arrow-right-Dk6U63Hc.js","assets/arrow-up-CReiTCP3.js","assets/arrow-up-right-DL9aUHkJ.js","assets/badge-check-Dq-HIxJd.js","assets/bell-CQCoTpmF.js","assets/bell-ring-Due503Z_.js","assets/browser-Dj0MFofn.js","assets/building-complex-DQtH0xaB.js","assets/busca-BxCYFyEe.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BlnWdt-f.js","assets/cadeado-CN6Ww3Uu.js","assets/calendar-check-2-D_dl6V74.js","assets/calendar-plus-DAP8fjXl.js","assets/caminhoNeutro-nIFoGSua.js","assets/check-DpIyYr2h.js","assets/check-check-C-AwVVVf.js","assets/chevron-right-5O0mBDQT.js","assets/clipboard-list-C1FwPVqY.js","assets/clock-DyED-Lq7.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-LgZUhCbW.js","assets/consultas-BvcqOrZT.js","assets/consultorio-Cps49onT.js","assets/consultorio-CynFbx6W.js","assets/convite-BwIyenAN.js","assets/copy-f22a30yL.js","assets/cores-sugeridas-DL-crWJF.js","assets/credit-card-BAna25x2.js","assets/dados-4SMvwPzE.js","assets/dados-CtFXCRhc.js","assets/dados-DQILlCyC.js","assets/dados-DgRZsSB3.js","assets/dados-DsGDzYQg.js","assets/dados-Dw8QOjP0.js","assets/dados-GdXDvS-c.js","assets/dados-K1c23bHr.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-C2jqbmao.js","assets/documentosDoAparelho-BsO1bGt-.js","assets/download-DfcAum9E.js","assets/duasEtapas-C4ga3KUA.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-xnu_xU48.js","assets/escalas-u5i24vjB.js","assets/exportar-B8aykPdT.js","assets/exportar-DRfkGiWN.js","assets/external-link-Dbt07Z9L.js","assets/eye-off-Uqyc4HVJ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-zxL97Sgh.js","assets/file-text-ClPcKy0N.js","assets/flask-conical-DaOMi5WT.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Y7y5KeoL.js","assets/gift-tdtO6uhE.js","assets/guardas-BaREDaN5.js","assets/headphones-BlbveWAi.js","assets/hoje-o2UoSMqb.js","assets/image-mIdjYhog.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CkQoWNXu.js","assets/index-BHgyTlHM.css","assets/index-CeyQXKYD.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C6r9go8H.js","assets/liberado-Do8imcA4.js","assets/licenca-CA_barHc.js","assets/link-1DoEinYw.js","assets/link-horizontal-QAauoyVB.js","assets/linkDoPaciente-DipzDsjJ.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-acenando-loop-BwwVhz34.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lock-Cdasdz8-.js","assets/lock-keyhole-GvwXcfnl.js","assets/map-pin-CPbA-wCX.js","assets/marcaNoPainel-D2sU-ixX.js","assets/message-circle-CG-8-k_B.js","assets/message-square-text-CbAHPVkm.js","assets/minus-CSNvsM1H.js","assets/modulo-CzT7LIZ_.js","assets/notebook-pen-Dm0PAq3v.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-Bkt-3Tv8.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CVZvux9x.js","assets/pencil-ClOtI8wh.js","assets/perguntas-Bic1ukDq.js","assets/phone-DesKeYpi.js","assets/pill-DtINgVe7.js","assets/planos-CYwG7Yzd.js","assets/plus-DR6Weqi1.js","assets/precos-DasnqQ4p.js","assets/presente-CuR1TQ81.js","assets/printer-fQqdzhiE.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BJ70ub7r.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CxMX-D00.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DZ957b1C.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DlppHXAJ.js","assets/search-x-n-uIe3Mu.js","assets/send-DzBxa7-A.js","assets/servidor-BurjH7x3.js","assets/servidor-ByWPXtZk.js","assets/servidor-Dgt1dpe9.js","assets/servidor-Z5GV-ZKf.js","assets/sessao-0tlWJHA_.js","assets/share-2-Drem9fR0.js","assets/share-CzrHJAum.js","assets/shield-check-gE2Xa0Zv.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Dorq-Njx.js","assets/smartphone-CEunv5KU.js","assets/square-De3PGWAI.js","assets/src-C3pBRN6l.js","assets/star-C1uSrCGU.js","assets/stethoscope-DPK6RIbD.js","assets/store-CaHqRh5c.js","assets/supabase-CbZLGV3Y.js","assets/tag-BTrTLLSA.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BtWTgXev.js","assets/trash-Bi_niPuc.js","assets/ufs-CNOcWzD_.js","assets/upload-zC4a4WN6.js","assets/useDigitando-CCL9KY4j.js","assets/useLocais-Dhpyv-Z6.js","assets/user-plus-Dv_frMVk.js","assets/x-CzSdaWyB.js","assets/xlsx-Cq9cFSVh.js"];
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
