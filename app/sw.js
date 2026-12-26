// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "f56c289d9c34";
const ARQUIVOS = ["assets/AreaDaEquipe-zrY0toUG.js","assets/Avatar-DjyrPWUT.js","assets/AvisoDeAtraso-frpcB4L-.js","assets/AvisoDeMensagem-CNE9BVbd.js","assets/AvisoDoValor-DxbMT9cY.js","assets/BioDoMedico-C3Ll6euw.js","assets/BlocoConferir-B0QoyQjY.js","assets/CaixaDePresente-BQ4Opllf.js","assets/Campo-Iz5b0Qh8.js","assets/CampoRemedio-eFCmpw2V.js","assets/CartaoDeAvisos-BxL2BDCs.js","assets/CartaoDoVideo-DMr5yXUz.js","assets/CartaoVisual-D4lg5m9U.js","assets/ChamarPorVideo-CvFxh80Z.js","assets/Contador-DbjvPDOz.js","assets/Diagnosticos-Bb20RFQ2.js","assets/EditorDeDias-Ba2VmIC9.js","assets/EntrarPeloWhatsapp-B0LTQ1sy.js","assets/EquipeDaClinica-BlMxq93i.js","assets/Etapas-BjtBYZqy.js","assets/FaixaDaSemana-DflJxpP1.js","assets/FichaDoPedido-CYY6DScH.js","assets/Folha-CMJKzx8a.js","assets/FolhaAgendar-DW9KGw3T.js","assets/FolhaCid-B5gpYuXJ.js","assets/FolhaDesenhada-CJDYRx0e.js","assets/FolhaDoGoogle-CSxshQWE.js","assets/FolhaDocumento-CuvafKzu.js","assets/FormularioDaAnamnese-kfWX7waX.js","assets/Graficos-BvLe9WJ8.js","assets/IconesDoMenu-w4S3DL3C.js","assets/InicioDoConsultorio-Cngw-J1c.js","assets/Interruptor-CTs0-dMc.js","assets/IrParaOPainel-BKwkS4Xc.js","assets/JanelaDaAjuda-DKG5bE7D.js","assets/LinkDireto-BAMx4X-S.js","assets/Lipetto-wDLBBH7H.js","assets/MarcaPassoAPasso-pKsxm8i3.js","assets/MemedPassoAPasso-CzMBWH5Q.js","assets/MolduraDeEntrada-B53122PY.js","assets/MolduraDoPasso-DC2fNyqY.js","assets/MolduraPainel-nnVVgvj3.js","assets/PagarPeloWhatsapp-DpQ4qR9K.js","assets/PaginaAcompanhamento-DaSK03lC.js","assets/PaginaAcompanhar-CP36Trph.js","assets/PaginaAgenda-CfATZGxe.js","assets/PaginaAjuda-DfDUOv-l.js","assets/PaginaAmostra-I0i6wy_v.js","assets/PaginaAnamnese-CuvQbKfJ.js","assets/PaginaAnamneseGeral-CnGz2Z6M.js","assets/PaginaAssinar-CSxLOHVd.js","assets/PaginaAssinatura-BwidQ7RF.js","assets/PaginaBio-BzeWgaY5.js","assets/PaginaCadastro-HD1KugWM.js","assets/PaginaCalculadoras-C-1LCX6T.js","assets/PaginaCodigo-BFYZV9-D.js","assets/PaginaCompartilhados-ChyMsoSC.js","assets/PaginaConfiguracoes-C149uk_K.js","assets/PaginaConvite-CdTtUi3M.js","assets/PaginaCriarConta-M9iDOQyi.js","assets/PaginaDoMemed-xmBBzdfP.js","assets/PaginaDoVideo-DFv3FSWr.js","assets/PaginaEntrar-Df6strUa.js","assets/PaginaEquipe-CZNb-tF0.js","assets/PaginaEsqueciSenha-BBv4s05S.js","assets/PaginaExcluirConta-DZMFjBR7.js","assets/PaginaFarmacia-CihHdfr7.js","assets/PaginaHoje-jc0Z7ozJ.js","assets/PaginaImprimirFicha-CF7og2PK.js","assets/PaginaImprimirRelatorio-6THALYN9.js","assets/PaginaInicio-1MxMhmor.js","assets/PaginaInstalar-sQRLqenY.js","assets/PaginaLocais-Bv3499aF.js","assets/PaginaMarca-C1MtL4Bb.js","assets/PaginaMeuCadastro-D5537HHj.js","assets/PaginaMeusPedidos-DJaWIO0A.js","assets/PaginaModeloAnamnese-Djo-6ZPA.js","assets/PaginaModulos-j0PhbOSn.js","assets/PaginaNatal-BdrrsDuD.js","assets/PaginaNovaClinica-CHm9NL6J.js","assets/PaginaNovaEvolucao-DL_Jkcgs.js","assets/PaginaNovaSenha-CaBzR9Be.js","assets/PaginaNovoPedido-D0lkHpEF.js","assets/PaginaPaciente-Bpc0uTef.js","assets/PaginaPacientes-oG1wJDrE.js","assets/PaginaPedido-BFvzU4pq.js","assets/PaginaPlano-DUyU7voM.js","assets/PaginaPrimeiroAcesso-DJZMYR8b.js","assets/PaginaQuadro-CPpDnRyq.js","assets/PaginaRecebimentos-KLrLMV-3.js","assets/PaginaRelatorios-CJDh6bwi.js","assets/PaginaRenovar-DyrO0ViV.js","assets/PaginaRespostas-Bn62gt68.js","assets/PaginaTeleconsulta-DPzKh0le.js","assets/PaginaTestarGratis-DYGrLbV3.js","assets/PaginaVideo-CcUY3phr.js","assets/PaginaVisaoDaClinica-C_K7liTo.js","assets/PainelDeVideo-BjXSro3t.js","assets/PassoDoCodigo-39Z1Jyd5.js","assets/PedidoDeTeste-S46GJvfW.js","assets/Pix-BHsDM4MP.js","assets/PixParaConferir-B3lIjxC7.js","assets/PlanoDaClinica-CW6uiXX_.js","assets/PrecoDoRemedio-EJE0Wsou.js","assets/QuemIndicou-BnU357-9.js","assets/Recorte-l8fftj8d.js","assets/Renovacoes-CC1Y7Och.js","assets/SeletorDeArquivos-9PRDmo2Y.js","assets/SeletorDeTema-B55bgZ0i.js","assets/Tutor-DXsB95MY.js","assets/WhatsappConfirmado-dzWq7Bql.js","assets/_virtual_textos-da-tela-CHeJbPrR.js","assets/acesso-DRaFRVYy.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-PGnX5zTS.js","assets/arrow-down-BsMGPaA1.js","assets/arrow-left-D_xsIL45.js","assets/arrow-right-rq73rQ3H.js","assets/arrow-up-WtWRZehZ.js","assets/arrow-up-right-hbPiVPqQ.js","assets/at-sign-C2lc3RQX.js","assets/badge-check-DqugV8b5.js","assets/ban-BgGwwQWp.js","assets/bell-Zmy5KByB.js","assets/bell-ring-DHmYCoTG.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-T4OKYq3U.js","assets/busca-CZJsCaMb.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-B5ugaBzS.js","assets/cadeado-IHOiPQ0M.js","assets/calendar-check-2-mIp3uYSQ.js","assets/calendar-clock-avFyitOP.js","assets/calendar-plus-YgoiYj5v.js","assets/camera-DXIl6TTD.js","assets/caminhoNeutro-AcpkCoSc.js","assets/caminhos-DTNuqmtv.js","assets/check-B0JblqPq.js","assets/check-check-BWvcdRZP.js","assets/chevron-right-CtBisadf.js","assets/chevron-up-CoGhrzbG.js","assets/ciclo-da-receita-CE8A5o4D.js","assets/cicloDaReceita-BzwqKN2Q.js","assets/clipboard-list-BO-ci0Rd.js","assets/clock-B-ZN3KJD.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CGk-iM6A.js","assets/consultas-DV1QYYQK.js","assets/consultorio-B-6_rDlO.js","assets/consultorio-Dx-gOwSo.js","assets/convite-CaxO-08-.js","assets/copy-DL6QfSDc.js","assets/cores-sugeridas-D_EeKhCU.js","assets/credit-card-DYz2Cvb0.js","assets/dados-B2BZsDHb.js","assets/dados-BCtvwxNm.js","assets/dados-CH3kUj1s.js","assets/dados-CsiwCBUq.js","assets/dados-DIB6NR21.js","assets/dados-DNHjBphb.js","assets/dados-DTnSFpSk.js","assets/dados-DbzWQ2av.js","assets/dados-DtwrLnJD.js","assets/dados-m6r7eRSB.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/destino-CBqyoru_.js","assets/doSite-COflzA9t.js","assets/documentos-BxgBX_bk.js","assets/documentosDoAparelho-4AdxUpYT.js","assets/download-HYJjUmxg.js","assets/duasEtapas-CXKb8486.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CT4qF6_P.js","assets/escalas-u5i24vjB.js","assets/exportar-B5hAZ5ZB.js","assets/exportar-Bb15-Ycv.js","assets/external-link-fAQA6iv2.js","assets/eye-CeslRNxB.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C5Xrpzv_.js","assets/file-pen-line-B2epgtVi.js","assets/file-spreadsheet-0mH500VN.js","assets/file-text-CkEvljJN.js","assets/file-up-GfZl1W3h.js","assets/flask-conical-D-fHrYqQ.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-CTQJ0-rj.js","assets/foto-hNrjP380.js","assets/gift-DCWrNB56.js","assets/guardas-C69jw0q9.js","assets/headphones-906tadVn.js","assets/hoje-UPVZio2g.js","assets/image-CiwLm2gl.js","assets/imagem-Cw0ri5E6.js","assets/imagens-rmUIGj3M.js","assets/inbox-CfuDGgvJ.js","assets/index-BEvzCg3A.css","assets/index-CTrBNtSJ.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BfgXzd85.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-Dt4PGWCG.js","assets/licenca-BQ0iVTpb.js","assets/link-1DoEinYw.js","assets/link-horizontal-DSvrFhAp.js","assets/linkDoPaciente-BlCCVjDr.js","assets/list-checks-C2wXYm1K.js","assets/lock-D3C43GlM.js","assets/lock-keyhole-BQRf2vhP.js","assets/map-pin-Bb1ooMnT.js","assets/marca-no-documento-Czdje727.js","assets/marcaNoPainel-4tD_3T4a.js","assets/memedAtivo-CxknPZDi.js","assets/message-circle-B3hrSmJE.js","assets/message-square-text-DPWbtFPS.js","assets/mic-BCCdnHCg.js","assets/minus-BhaIq8i9.js","assets/modulo-BJ5TluRX.js","assets/notebook-pen-B7evguGN.js","assets/origem-B_NhcF9d.js","assets/party-popper-Dip8gySw.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-BWMKKp-K.js","assets/pedirMedicaoDoCadastro-Wl8Be5dE.js","assets/pen-line-C_3mj3H2.js","assets/pencil-CEowRag8.js","assets/perguntas-Bic1ukDq.js","assets/phone-pGpLNysP.js","assets/pill-BM1gO_5G.js","assets/planos-CYwG7Yzd.js","assets/play-DDrC5YZO.js","assets/plus-iGAhSbUF.js","assets/prescritor-Ba0jLIft.js","assets/presente-B-mzJMiX.js","assets/printer-05EtO62t.js","assets/qr-Bfg6b1fq.js","assets/qr-code-BPVEEznI.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CYk1XIqW.js","assets/regras-D86dJ727.js","assets/regras-GOL-pOK1.js","assets/regras-TBjOwBZp.js","assets/regras-do-pedido-WIHldnkS.js","assets/regras-u6XlamL3.js","assets/regrasDeCobranca-B_UbF4Po.js","assets/remedios-ColipOB_.js","assets/renovacao-CCZDMcRQ.js","assets/repeat-Dhvh65w4.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BDrI2QH4.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-zqKOHIYQ.js","assets/search-Dopzr3Tt.js","assets/search-x-DkqiJ2lM.js","assets/servidor-BN19iru5.js","assets/servidor-BtW9bGOY.js","assets/servidor-C_uh1pOr.js","assets/servidor-D6Ej23lB.js","assets/servidor-Ddk-9U10.js","assets/servidor-kpP5egQT.js","assets/share-2-GYPz9Jx3.js","assets/share-CJ0TuK-f.js","assets/shield-check-COephBx1.js","assets/sigilo-DnJAuSm7.js","assets/situacao-BP2__-6Z.js","assets/sliders-horizontal-Cv8GoATF.js","assets/smartphone-D4jyYMid.js","assets/sparkles-jBTA6iI3.js","assets/square-CZXzLkpG.js","assets/src-GFy7qWGk.js","assets/star-8fcRUKS2.js","assets/stethoscope-D-3nlv0n.js","assets/tag-CEcbpZXA.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-C68u2JUO.js","assets/trash-Co1W0YKQ.js","assets/ufs-CNOcWzD_.js","assets/upload-BSguT_ei.js","assets/useDigitando-DgY3AlC-.js","assets/useLocais-D_Fe91nq.js","assets/useMidia-D_B2qjVK.js","assets/useNomeDaTela-DCDV7LoF.js","assets/useSala-DhCN3lIh.js","assets/useVideosDeHoje-CPocMhIs.js","assets/user-plus-D-FngOua.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/video-Ds6Fip3u.js","assets/volume-2-CUeUN9H3.js","assets/x-Bu3xDp55.js","assets/xlsx-Cq9cFSVh.js"];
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
