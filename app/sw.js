// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "22d0dbe0ba8c";
const ARQUIVOS = ["assets/AreaDaEquipe-C0S8d-9G.js","assets/Avatar-BrdW9Orj.js","assets/AvisoDeAtraso-DiC3AwNG.js","assets/BioDoMedico-C2ZTaOt4.js","assets/BlocoConferir-C_QPQ5Kn.js","assets/CaixaDePresente-KR-YRKVd.js","assets/Campo-CPAiJSN9.js","assets/CartaoDeAvisos-BkUQEYfz.js","assets/CartaoVisual-CJwMsS1k.js","assets/Contador-DAmAaXRL.js","assets/EditorDeDias-DzJMoFPU.js","assets/EquipeDaClinica-Chv_bFr0.js","assets/Etapas-5MKyLtAN.js","assets/FaixaDaSemana-o8DkWUsi.js","assets/FichaDoPedido-Du-rlwb7.js","assets/Folha-DcjcELZ3.js","assets/FolhaDoGoogle-CH_HGiPU.js","assets/FolhaDocumento-CD0VFuP8.js","assets/FormularioDaAnamnese-Dc3q2s02.js","assets/Graficos-Dg_K-yPd.js","assets/IconesDoMenu-CEmd5iCR.js","assets/InicioDoConsultorio-BWVjjJ6Z.js","assets/Interruptor-ev7HWEyy.js","assets/IrParaOPainel-OxJzzppO.js","assets/JanelaDaAjuda-CcjiboQP.js","assets/LinkDireto-DzWfuswN.js","assets/MarcaPassoAPasso-DUqwC04z.js","assets/MolduraDeEntrada-JK9gIeGH.js","assets/MolduraDoPasso-BQoLvlde.js","assets/MolduraPainel-CJ1d_hFO.js","assets/PaginaAcompanhamento-CARDCX1h.js","assets/PaginaAcompanhar-yEopJLB2.js","assets/PaginaAgenda-BcwwKNNe.js","assets/PaginaAjuda-oSUvK_U5.js","assets/PaginaAmostra-CNFgka7Q.js","assets/PaginaAnamnese-CjMX3_O5.js","assets/PaginaAnamneseGeral-Dw0Fx85S.js","assets/PaginaAssinar-CBsWA-7x.js","assets/PaginaBio-CMqCCYlC.js","assets/PaginaCadastro-BaMY02rS.js","assets/PaginaCalculadoras-DZGwrgfo.js","assets/PaginaCodigo-JbclEKfC.js","assets/PaginaCompartilhados-BN1d-xsa.js","assets/PaginaConfiguracoes-CQZRDGD4.js","assets/PaginaConvite-CLe2AVnJ.js","assets/PaginaCriarConta-D48mQ2IN.js","assets/PaginaDoMemed-CHP-rSVs.js","assets/PaginaEntrar-Cz2SgKir.js","assets/PaginaEquipe-CDM3HTSm.js","assets/PaginaEsqueciSenha-DzCB6xFI.js","assets/PaginaExcluirConta-_gxDm-1t.js","assets/PaginaFarmacia-LCui4rw1.js","assets/PaginaHoje-BWTXAiUL.js","assets/PaginaImprimirFicha-C09mZLZB.js","assets/PaginaImprimirRelatorio-C89i71IB.js","assets/PaginaInicio-DMCiV4U1.js","assets/PaginaInstalar-gCp3_Bmo.js","assets/PaginaLocais-B1LPYwzt.js","assets/PaginaMarca-B11kWLeO.js","assets/PaginaMeuCadastro-Kv0K2YiN.js","assets/PaginaMeusPedidos-CLlhDRpF.js","assets/PaginaModeloAnamnese-DR96e6AC.js","assets/PaginaNatal-1ywc3pYZ.js","assets/PaginaNovaClinica-4oJSx8wS.js","assets/PaginaNovaEvolucao-CCnztRfX.js","assets/PaginaNovaSenha-CzVCf8kK.js","assets/PaginaNovoPedido-DhQraocS.js","assets/PaginaPaciente-Cn6877UP.js","assets/PaginaPacientes-zf8J0fES.js","assets/PaginaPedido-JyHfSyyI.js","assets/PaginaPlano-C5vrpSi-.js","assets/PaginaPrimeiroAcesso-VivfYvvE.js","assets/PaginaQuadro-aYFK8aBO.js","assets/PaginaRecebimentos-r6wvfr5S.js","assets/PaginaRelatorios-D_JzI8i8.js","assets/PaginaRespostas-BUAV34hX.js","assets/PaginaTestarGratis-CRW0Mvg1.js","assets/PaginaVisaoDaClinica-CFabZlaZ.js","assets/PassoDoCodigo-CrLIPXsX.js","assets/Pix-CeOE1T9c.js","assets/PlanoDaClinica-OmrlX-kp.js","assets/PrecoDoRemedio-C-HtYMPy.js","assets/Recorte-DTYyIzOA.js","assets/Renovacoes-zLViD9x7.js","assets/ResultadoDaEscala-C_CuJI7N.js","assets/SeletorDeArquivos-BHTNvK2S.js","assets/SeletorDeTema-xutMqET3.js","assets/acesso-DqdKD29H.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CtFKvWQI.js","assets/arrow-left-B0CvsGIQ.js","assets/arrow-right-C18caWMo.js","assets/arrow-up-B8RWWM9j.js","assets/arrow-up-right-BZG1A5oG.js","assets/badge-check-CECEYGVq.js","assets/bell-ring-CczswJun.js","assets/browser-Dj0MFofn.js","assets/building-complex-mBiNQTAD.js","assets/busca-C1Ajk9WT.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DqjZvvHD.js","assets/cadeado-B_xone3u.js","assets/calendar-check-2-CEOGKomO.js","assets/calendar-plus-sSQVHgxa.js","assets/caminhoNeutro-Dtr2JVt-.js","assets/check-HRJm6eGj.js","assets/check-check-CodTZ54W.js","assets/chevron-right-DSCbNBrZ.js","assets/clipboard-list-DZwG_QKn.js","assets/clock-Bl4Z9f8C.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Q_E5V8KG.js","assets/consultas-BvcqOrZT.js","assets/consultorio-Budfv1hg.js","assets/consultorio-JNNXjXlk.js","assets/convite-xUI_8qNe.js","assets/copy-BiSHK3Bt.js","assets/cores-sugeridas-BrEU_rCB.js","assets/credit-card-D9cW2Gdw.js","assets/dados-57zPhdon.js","assets/dados-BA44YPmC.js","assets/dados-BSrrNJ9z.js","assets/dados-D5Ty-bHW.js","assets/dados-DZbyKteI.js","assets/dados-Dbll0zs-.js","assets/dados-ZBwzE5xf.js","assets/dados-slf2ROiY.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-wpaT6Pcr.js","assets/documentosDoAparelho-lcPIPJVR.js","assets/download-DUNh3LXb.js","assets/duasEtapas-DflPkktV.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-mm499Ab_.js","assets/escalas-u5i24vjB.js","assets/exportar-BfFDGcd0.js","assets/exportar-CfkC5al-.js","assets/external-link-DL-Cl8rT.js","assets/eye-off-C1Zk8a1a.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-BBBHNAAu.js","assets/file-text-BawDZu2C.js","assets/flask-conical-BijARqUW.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DQYPdq35.js","assets/gift-DNngjAFL.js","assets/guardas-C-sWbTQh.js","assets/headphones-B_qRyk7b.js","assets/hoje-o2UoSMqb.js","assets/image-Bn3UknVv.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-DQNkcpe0.js","assets/index-BOKDNJYL.css","assets/index-Dhkvb4ko.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DvCMT6_G.js","assets/liberado-C0aG_p1n.js","assets/licenca-Bj0rOlM_.js","assets/link-1DoEinYw.js","assets/link-horizontal-d-9sCa1A.js","assets/linkDoPaciente-PDlq6OpB.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-DjhDYda6.js","assets/lipetto-acenando-BxnUND_J.webp","assets/lock-CHutKa87.js","assets/lock-keyhole-BZCBooXo.js","assets/map-pin-DchHB-7Y.js","assets/marcaNoPainel-S7tqo3Mf.js","assets/message-circle-BsG3C26L.js","assets/message-square-text-DPsx79XG.js","assets/minus-D7nqlTzQ.js","assets/modulo-CpoCB40d.js","assets/notebook-pen-BmuXK728.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-BolwKhFf.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CIpYAIS_.js","assets/pencil-B0mdlU9g.js","assets/perguntas-Bic1ukDq.js","assets/phone-CUkOm0Ok.js","assets/pill-CTMOI_K2.js","assets/planos-CYwG7Yzd.js","assets/plus-BFiY-Msi.js","assets/precos-DasnqQ4p.js","assets/presente-Bsj_uLPC.js","assets/printer-BAbYrD_P.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-uoaS8JrR.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CmJgsRvA.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Bo7GZbRL.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-WIUcutzo.js","assets/search-x-CxEDY95a.js","assets/servidor-8ghLwKUR.js","assets/servidor-BPtkCaRe.js","assets/servidor-BurjH7x3.js","assets/servidor-Vq82277I.js","assets/sessao-DljVpe9x.js","assets/share-2-Bn_FQ4Jt.js","assets/share-DgP055W8.js","assets/shield-check-BjmtJSrm.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-POZkgTND.js","assets/smartphone-KICz4UBa.js","assets/sparkles-DKTELqGZ.js","assets/square-IFXN8g44.js","assets/src-BUoNenxp.js","assets/star-DLzoRyUa.js","assets/stethoscope-DdDBF5VI.js","assets/store-IlV_LvfT.js","assets/supabase-CbZLGV3Y.js","assets/tag-BxpfGYyx.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DLHb5zh_.js","assets/trash-Di1E2GXA.js","assets/ufs-CNOcWzD_.js","assets/upload-KEOfcL5m.js","assets/useDigitando-BkEM_qyl.js","assets/useLocais-DmwNJukV.js","assets/user-plus-D-1pWrkb.js","assets/x-CmNIDBcr.js","assets/xlsx-Cq9cFSVh.js"];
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
