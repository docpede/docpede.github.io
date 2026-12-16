// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "c6fe87259e0b";
const ARQUIVOS = ["assets/AreaDaEquipe-BRsIOxnZ.js","assets/Avatar-D-wXvA64.js","assets/AvisoDeAtraso-5fgT3C8V.js","assets/BioDoMedico-C4xRhn7n.js","assets/BlocoConferir-ngNIUrsg.js","assets/CaixaDePresente-DcodyGXS.js","assets/Campo-B12sIAo9.js","assets/CartaoDeAvisos-Ce1KyBcv.js","assets/CartaoVisual-DA-XPmnS.js","assets/Contador-CXRWvQDy.js","assets/EditorDeDias-BxT_EIx9.js","assets/EquipeDaClinica-xHV3k_wT.js","assets/Etapas-C_9VoAN7.js","assets/FaixaDaSemana-S0a4xWEm.js","assets/FichaDoPedido-B6Ijpr5u.js","assets/Folha-eAcyUdQD.js","assets/FolhaDocumento-VlcVS_Bi.js","assets/FormularioDaAnamnese-p6jVbrqp.js","assets/Graficos-C1mfUDyJ.js","assets/IconesDoMenu-DYA0nRPD.js","assets/InicioDoConsultorio-BlQZVT5W.js","assets/Interruptor-BK-1Wd7m.js","assets/IrParaOPainel-KAC9SFE_.js","assets/LinkDireto-vbt9J3Pn.js","assets/MolduraComFoto-CsbTTlHI.js","assets/MolduraPainel-C-qKw5pX.js","assets/PaginaAcompanhamento-CnYzmoYW.js","assets/PaginaAcompanhar-B9aIvoBf.js","assets/PaginaAgenda-C8EFeju0.js","assets/PaginaAmostra-CYsYI1WP.js","assets/PaginaAnamnese-CMzbN2uc.js","assets/PaginaAnamneseGeral-Btmq-NzH.js","assets/PaginaAssinar-C6l7c_Mz.js","assets/PaginaBio-DZkjfKAG.js","assets/PaginaCadastro-D5YqhrQC.js","assets/PaginaCalculadoras-FjCmaWBa.js","assets/PaginaCodigo-BTyvF8wV.js","assets/PaginaCompartilhados-BNgbIk7N.js","assets/PaginaConfiguracoes-VHxKRZZF.js","assets/PaginaConvite-B2UACFyQ.js","assets/PaginaCriarConta-CtBPRUc6.js","assets/PaginaDoMemed-B1R7BQpX.js","assets/PaginaEntrar-DPDr_PPQ.js","assets/PaginaEquipe-J-94QzYm.js","assets/PaginaEsqueciSenha-BeAWl3ag.js","assets/PaginaExcluirConta-CGH14pDs.js","assets/PaginaFarmacia-Bt1bVYz1.js","assets/PaginaHoje-8gwGLlgw.js","assets/PaginaImprimirFicha-Bs6khw0q.js","assets/PaginaImprimirRelatorio-CjVaqgja.js","assets/PaginaInicio-BXIVpWh0.js","assets/PaginaInstalar-7qUCuX3P.js","assets/PaginaLocais-DzZpR8su.js","assets/PaginaMarca-DmPHvAjq.js","assets/PaginaMeuCadastro-CxfiIUAg.js","assets/PaginaMeusPedidos-PnDuLM8L.js","assets/PaginaModeloAnamnese-DREyaK35.js","assets/PaginaNatal-DVomjza9.js","assets/PaginaNovaClinica-OqGmIsNB.js","assets/PaginaNovaEvolucao-BfXtGayB.js","assets/PaginaNovaSenha-BA0aKy7l.js","assets/PaginaNovoPedido-BpZeE8HV.js","assets/PaginaPaciente-BOctTTOR.js","assets/PaginaPacientes-BhaXswev.js","assets/PaginaPedido-BDlftu1E.js","assets/PaginaPlano-CS9PN5JR.js","assets/PaginaPrimeiroAcesso-CI6P2tob.js","assets/PaginaQuadro-BrEGvB6K.js","assets/PaginaRecebimentos-CYU_b9He.js","assets/PaginaRelatorios-DDiSeLhr.js","assets/PaginaRespostas-CfJ9NtvU.js","assets/PaginaVisaoDaClinica-B-mn12T-.js","assets/Pix-CY0Lf8rw.js","assets/PlanoDaClinica-ChdLHPfY.js","assets/PrecoDoRemedio-DTJEwWv9.js","assets/Recorte-BG6bFiU1.js","assets/Renovacoes-C13ukkOF.js","assets/ResultadoDaEscala-CWsdRIXu.js","assets/SeletorDeArquivos-CT4pVs3P.js","assets/SeletorDeTema-tSlypQmA.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-w9q1KAWd.js","assets/arrow-right-8d-2O-QW.js","assets/arrow-up-DpnWq2Rp.js","assets/arrow-up-right-1lKwZOVG.js","assets/badge-check-C_dBwBX8.js","assets/bell-ring-D-1tLm_h.js","assets/browser-CkiREuY8.js","assets/building-complex-Bk0-Pt3o.js","assets/busca-Cz1sb9xG.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-VTvJTbT-.js","assets/calendar-check-2-DHpzhXdV.js","assets/calendar-plus-ChZA5YI_.js","assets/caminhoNeutro-DaRg5c7t.js","assets/check-C9uup_X0.js","assets/chevron-left-pKvVIlmT.js","assets/chevron-right-DzciNj1O.js","assets/clipboard-list-FjQhqtop.js","assets/clock-BswPT9_F.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-BOSoMPTn.js","assets/consultorio-Bep_7NyR.js","assets/convite-QjUTNr-n.js","assets/copy-VeFWDqMV.js","assets/cores-sugeridas-DzDMFTTA.js","assets/credit-card-C670_sQX.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BxZVOrtm.js","assets/dados-C9Z6rpae.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/dados-iQsLhXxj.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-Bh44cS4Q.js","assets/download-BMhRVn4g.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-0zQjiCQ8.js","assets/erros-CIgPVkxQ.js","assets/escalas-u5i24vjB.js","assets/exportar-GDLkdzLe.js","assets/exportar-HXrK7YYY.js","assets/external-link-lcgTTJVO.js","assets/eye-off-RPEbIwlU.js","assets/faceId-DoZ_9g1q.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-z3l6tDTG.js","assets/file-text-DvkoySse.js","assets/flask-conical-sY_ASaPe.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-DSsiVYVa.js","assets/guardas-BqsdLAg3.js","assets/hoje-o2UoSMqb.js","assets/image-CWHT_l_q.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-B4YE3-Ai.js","assets/index-B5TfTi-d.css","assets/index-UIOB3KoQ.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-DiOn2q6S.js","assets/licenca-zyNzXRF3.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-nS1Evxao.js","assets/linkDoPaciente-D8o0jLsI.js","assets/lock-BTWMMjLv.js","assets/lock-keyhole-DHNTLJOR.js","assets/map-pin-6CkdmoNP.js","assets/marcaNoPainel-Bneq8Kjh.js","assets/message-circle-us87VhAn.js","assets/minus-DVBF3NKa.js","assets/modulo-Cele5qV4.js","assets/notebook-pen-I4wkmJsz.js","assets/origem-B2q1Y_YV.js","assets/pecas-BBQbkURZ.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-BKo77riC.js","assets/pencil-DgnKomos.js","assets/perguntas-Bhsod3Fp.js","assets/phone-BXUUY7Mb.js","assets/pill-CReCUnD0.js","assets/planos-CYwG7Yzd.js","assets/plus-ZNbW7fP5.js","assets/precos-DasnqQ4p.js","assets/presente-D3JKKcHo.js","assets/printer-BaflQT0y.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-CKI-E13W.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-D-7M2-At.js","assets/saude-BmaKjp_w.js","assets/search-c_gqZIet.js","assets/search-x-i_AUHEpB.js","assets/servidor-DgCCg95-.js","assets/servidor-nZ4LOeul.js","assets/servidor-rYObW6_W.js","assets/sessao-wQnc4OPC.js","assets/share-2-5ORoSDAy.js","assets/share-zMlWf3GI.js","assets/shield-check-Byq1yFNL.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DPzDgdBP.js","assets/smartphone-DC9dhVeX.js","assets/src-Dd7HbzBl.js","assets/star-GMUwZnPR.js","assets/stethoscope-CHWECOD-.js","assets/store-DSaE1I9w.js","assets/supabase-Bfq9DPGd.js","assets/tag-BTX-2R94.js","assets/tipos-BjnhuzXN.js","assets/transicao-BcDXfHM6.js","assets/trash-BZHFndOR.js","assets/ufs-CNOcWzD_.js","assets/upload-vsgsXmdc.js","assets/useLocais-Bl9Dnh_t.js","assets/user-plus-DpEFLtQP.js","assets/x-DFbsYiwQ.js","assets/xlsx-Cq9cFSVh.js"];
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
