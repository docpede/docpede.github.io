// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "790bd3d42868";
const ARQUIVOS = ["assets/AreaDaEquipe-CtM7znUM.js","assets/Avatar-DBNAmJ1e.js","assets/AvisoDeAtraso-B8jw3eUt.js","assets/BioDoMedico-Cyy41Pn4.js","assets/BlocoConferir-DzlJvH7C.js","assets/CaixaDePresente-EMKbEbJy.js","assets/Campo-D2RIQ9DO.js","assets/CartaoDeAvisos-C38dnuAB.js","assets/CartaoVisual-TGL4GoNS.js","assets/Contador-Co7VKNU4.js","assets/EditorDeDias-D2PiJ_yg.js","assets/EquipeDaClinica-CLQUv4Lf.js","assets/Etapas-RCdXA6Nd.js","assets/FaixaDaSemana-zaCFpMP4.js","assets/FichaDoPedido-g6U4-Y4Y.js","assets/Folha-CTUKgPL8.js","assets/FolhaDoGoogle-Dzp_7H8H.js","assets/FolhaDocumento-B2E-HjnO.js","assets/FormularioDaAnamnese-DKP389Go.js","assets/Graficos-DpFFAn1y.js","assets/IconesDoMenu-BAxQuvCA.js","assets/InicioDoConsultorio-BYwXAOqp.js","assets/Interruptor-C1PfMYdz.js","assets/IrParaOPainel-DSxq2Z_u.js","assets/JanelaDaAjuda-BxnhQCUa.js","assets/LinkDireto-CwrA4lma.js","assets/MolduraDeEntrada-Dsd2HrEb.js","assets/MolduraPainel-ToVamDLl.js","assets/PaginaAcompanhamento-CwqJOHaq.js","assets/PaginaAcompanhar-DRBmB3Wj.js","assets/PaginaAgenda-BZV5H-eR.js","assets/PaginaAjuda-BzH06JFs.js","assets/PaginaAmostra-ChNGLJcn.js","assets/PaginaAnamnese-f3rN6owt.js","assets/PaginaAnamneseGeral-CITD8-SG.js","assets/PaginaAssinar-ctmeeXXa.js","assets/PaginaBio-vctzE6bY.js","assets/PaginaCadastro-CQieGbDv.js","assets/PaginaCalculadoras-CbGeGx_h.js","assets/PaginaCodigo-QXuTWg4U.js","assets/PaginaCompartilhados-BWIXECxh.js","assets/PaginaConfiguracoes-BwlLJkmM.js","assets/PaginaConvite-B7Wj5nJN.js","assets/PaginaCriarConta-DHXjw5wN.js","assets/PaginaDoMemed-DGpbun43.js","assets/PaginaEntrar-k5diqguS.js","assets/PaginaEquipe-BMSpOLXG.js","assets/PaginaEsqueciSenha-k_llm7Az.js","assets/PaginaExcluirConta-CzV8cKIq.js","assets/PaginaFarmacia-B3NFf2N2.js","assets/PaginaHoje-p0SbXGYv.js","assets/PaginaImprimirFicha-B_GL-K-x.js","assets/PaginaImprimirRelatorio-Bc5vD-gO.js","assets/PaginaInicio-CzPIKt_W.js","assets/PaginaInstalar-Bkp9JBLh.js","assets/PaginaLocais-t4uw3w3B.js","assets/PaginaMarca-DqOXxuvw.js","assets/PaginaMeuCadastro-Bzkn_gFr.js","assets/PaginaMeusPedidos-DLlPgTlu.js","assets/PaginaModeloAnamnese-EYDiax6T.js","assets/PaginaNatal-DNlI05ux.js","assets/PaginaNovaClinica-DVLqa-Hd.js","assets/PaginaNovaEvolucao-OgrBMWyn.js","assets/PaginaNovaSenha-Brc22_N2.js","assets/PaginaNovoPedido-KrKNVgbV.js","assets/PaginaPaciente-Br3pk1xW.js","assets/PaginaPacientes-Dd2BSrjD.js","assets/PaginaPedido-S-nzSl8N.js","assets/PaginaPlano-BALTXZuY.js","assets/PaginaPrimeiroAcesso-pvmyPIX9.js","assets/PaginaQuadro-Dbca6_FX.js","assets/PaginaRecebimentos-B4DuGb0s.js","assets/PaginaRelatorios-DfcjBdks.js","assets/PaginaRespostas-De2dER36.js","assets/PaginaVisaoDaClinica-B4PBtloT.js","assets/PassoDoCodigo-BTYg_hMQ.js","assets/Pix-ljWPXGlf.js","assets/PlanoDaClinica-CUlKjgcO.js","assets/PrecoDoRemedio-Sy5GkXMW.js","assets/Recorte-cL4G6zab.js","assets/Renovacoes-BV-jbWO-.js","assets/ResultadoDaEscala-Ba5HioA0.js","assets/SeletorDeArquivos-AvSKM5Sl.js","assets/SeletorDeTema-X5dWG8kN.js","assets/acesso-Ci1SVhlq.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DDJjIZsg.js","assets/arrow-left-C7GwjRDa.js","assets/arrow-right-CYMjyeQ9.js","assets/arrow-up-CjQLQYt-.js","assets/arrow-up-right-DIbYLvAL.js","assets/badge-check-BteJGuZy.js","assets/bell-ring-BXkmNmI4.js","assets/browser-Dj0MFofn.js","assets/building-complex-BExgmJnp.js","assets/busca-DjPW4qq8.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-1azDdXW_.js","assets/cadeado-Az3nyAR9.js","assets/calendar-check-2-DODsLJR2.js","assets/calendar-plus-CrF7akK9.js","assets/caminhoNeutro-BPElkfo7.js","assets/check-B6erWrn-.js","assets/check-check--5ASO1d7.js","assets/chevron-right-BJyZkPA_.js","assets/clipboard-list-B3QQsiI5.js","assets/clock-CsC7A1wN.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B-ekfSub.js","assets/consultas-DjAoeSnm.js","assets/consultorio-BhBvlmo0.js","assets/consultorio-Dx97HlLx.js","assets/convite-C9J_8bwB.js","assets/copy-DIp1rPlT.js","assets/cores-sugeridas-3SlN8H00.js","assets/credit-card-ncJFPq-T.js","assets/dados-BVUlh8i2.js","assets/dados-Bcdjy-Iq.js","assets/dados-CIPzmwpv.js","assets/dados-DIlHfRcf.js","assets/dados-DuXZz2oz.js","assets/dados-ScjdvZwv.js","assets/dados-Y60U-BZn.js","assets/dados-dxld9JSK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-tlfvPrwj.js","assets/documentosDoAparelho-KXC5yYB6.js","assets/download-CTXx_9Tf.js","assets/duasEtapas-BcsUVnKk.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DlUArO1f.js","assets/erros-DIwoxDdv.js","assets/escalas-u5i24vjB.js","assets/exportar-Cy1HpnnX.js","assets/exportar-PQjII_DW.js","assets/external-link--eGno4bF.js","assets/eye-off-Cm2yQYSR.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-DI374W8J.js","assets/file-text-BYh_FgX-.js","assets/flask-conical-53YQC7Xq.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DzlbiA7w.js","assets/gift-6QL8i6Me.js","assets/guardas-CrYrbn-C.js","assets/headphones-DxDhPpTC.js","assets/hoje-o2UoSMqb.js","assets/image-Ci6sXwsR.js","assets/imagem-Cw0ri5E6.js","assets/imagens-sDrj9gIb.js","assets/inbox-CjUddMYY.js","assets/index-MVQZnHcS.css","assets/index-UDFzgWb-.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Dvl63YwA.js","assets/licenca-D2HPkIMi.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-LVyICBLm.js","assets/linkDoPaciente-CRHMCKsv.js","assets/lock-BVSTsSdB.js","assets/lock-keyhole-CG0ME5bW.js","assets/map-pin-phuNLs2v.js","assets/marcaNoPainel-C_VwNvw8.js","assets/message-circle-Cs_D5Sfo.js","assets/message-square-text-BkLg_TuO.js","assets/minus-DSzHKsMb.js","assets/modulo-CW3H2JHU.js","assets/notebook-pen-Ch8XTIZD.js","assets/origem-LY1LeSy4.js","assets/pecas-DfjwbX0x.js","assets/pedirConferenciaDeCpf-BAMMKFjV.js","assets/pen-line-D-9t_qB8.js","assets/pencil-C7II-9KG.js","assets/perguntas-Bic1ukDq.js","assets/phone-DYuygSmA.js","assets/pill-BAfzzpp-.js","assets/planos-CYwG7Yzd.js","assets/plus-BEcVJ04j.js","assets/precos-DasnqQ4p.js","assets/presente-DuLLmDC-.js","assets/printer-DWfe_Ews.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-pdQbny0-.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DYPPt7js.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BVNdlnrJ.js","assets/saude-7r0syGUH.js","assets/search-CzS14TxT.js","assets/search-x-CSvoHLl0.js","assets/servidor-BGPt_igF.js","assets/servidor-BshjgV85.js","assets/servidor-cTTJLJ7Y.js","assets/sessao-BJICbg5b.js","assets/share-2-Co6gs26O.js","assets/share-4_IA7PmP.js","assets/shield-check-ozvElXDj.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-PHy_po29.js","assets/smartphone-CWq2vW3C.js","assets/sparkles-BsPqLs6o.js","assets/square-DPW8ebEe.js","assets/src-D0kIbQjm.js","assets/star-BpArKCAu.js","assets/stethoscope-BXqVNCIP.js","assets/store-BebX6dvl.js","assets/tag-nUJI_-ff.js","assets/tipos-BjnhuzXN.js","assets/transicao-cYGZfLdS.js","assets/trash-D4zk8Rkf.js","assets/ufs-CNOcWzD_.js","assets/upload-KOFAqydY.js","assets/useDigitando-B51MNhcy.js","assets/useLocais-DStlmjgf.js","assets/useNovidades-BqhWTJAj.js","assets/user-plus-OhShD0KK.js","assets/x-Dr7xGjTG.js","assets/xlsx-Cq9cFSVh.js"];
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
