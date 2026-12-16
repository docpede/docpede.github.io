// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0223096c6eda";
const ARQUIVOS = ["assets/AreaDaEquipe-B9P3ET8E.js","assets/Avatar-0_jKQZA1.js","assets/AvisoDeAtraso-CXkLDqDl.js","assets/Baloes-DTkeQvCf.js","assets/BioDoMedico-CPlEjq8N.js","assets/BlocoConferir-DJd7JGD6.js","assets/CaixaDePresente-CummBsQu.js","assets/Campo-BYb9CXIl.js","assets/CartaoDeAvisos-CdSQRxjG.js","assets/CartaoVisual-CMvhq_39.js","assets/Contador-DBxqSR5e.js","assets/EditorDeDias-yhai3oy1.js","assets/EquipeDaClinica-Dde3eYxs.js","assets/Etapas-DoyEcQCU.js","assets/FaixaDaSemana-BMQ7URee.js","assets/FichaDoPedido-Bk00ugWB.js","assets/Folha-CyIZLBeo.js","assets/FolhaDocumento-ihPtYSAm.js","assets/FormularioDaAnamnese-DCmQZ42n.js","assets/Graficos-CnlzXvc6.js","assets/IconesDoMenu-BvjMQPFo.js","assets/InicioDoConsultorio-B41GGvqP.js","assets/Interruptor-Bgjxn9WT.js","assets/IrParaOPainel-BId0twhL.js","assets/LinkDireto-Di1Clwds.js","assets/MolduraComFoto-eBLRYRHB.js","assets/MolduraPainel-CWNuh2y1.js","assets/PaginaAcompanhamento-_L_u8BoF.js","assets/PaginaAcompanhar-BoRx2rXt.js","assets/PaginaAgenda-DBE19R4e.js","assets/PaginaAmostra-D5ryE6_3.js","assets/PaginaAnamnese-CZ6gpFRU.js","assets/PaginaAnamneseGeral-CjCj567n.js","assets/PaginaAssinar-deoX7cx7.js","assets/PaginaBio-B7LwdZcr.js","assets/PaginaCadastro-DoX0R4co.js","assets/PaginaCodigo-BrLgHUsY.js","assets/PaginaCompartilhados-BxXYVFTR.js","assets/PaginaConfiguracoes-Ig1GkIkw.js","assets/PaginaConvite-DH4X6XiQ.js","assets/PaginaCriarConta-DU22bwZq.js","assets/PaginaDoMemed-DXUD-QbP.js","assets/PaginaEntrar-CBIIxCw5.js","assets/PaginaEquipe-6Cjh8f0L.js","assets/PaginaEsqueciSenha-ByM-aWA8.js","assets/PaginaExcluirConta-BLWllyRe.js","assets/PaginaFarmacia-19wGwZhS.js","assets/PaginaHoje-DBHr7q2v.js","assets/PaginaImprimirFicha-DrWL7QCt.js","assets/PaginaImprimirRelatorio-rPSuiCV7.js","assets/PaginaInicio-BA1TvZ0f.js","assets/PaginaInstalar-BeX-FbAY.js","assets/PaginaLocais-BT_RGRX3.js","assets/PaginaMarca-CF6M8YvY.js","assets/PaginaMeuCadastro-CZAq27Xw.js","assets/PaginaMeusPedidos-BBvjcQsw.js","assets/PaginaModeloAnamnese-D_Y_PZRx.js","assets/PaginaNatal-CySJ4qlk.js","assets/PaginaNovaClinica-DSOPyTxX.js","assets/PaginaNovaEvolucao-CgZ8ysss.js","assets/PaginaNovaSenha-DICZJ038.js","assets/PaginaNovoPedido-DTXvPW-9.js","assets/PaginaPaciente-EaDglwYa.js","assets/PaginaPacientes-De-H9WaY.js","assets/PaginaPedido-Djq_OKYx.js","assets/PaginaPlano-DfyFWDq6.js","assets/PaginaPrimeiroAcesso-jLR8LeHZ.js","assets/PaginaQuadro-_-DxNwsY.js","assets/PaginaRecebimentos-NOKfa30s.js","assets/PaginaRelatorios-BzwRqzwr.js","assets/PaginaRespostas-CO-8-zzZ.js","assets/PaginaVisaoDaClinica-MRNuLX9Y.js","assets/Pix-jN1Gmn2L.js","assets/PlanoDaClinica-BN7LisQv.js","assets/PrecoDoRemedio-wto5WjUS.js","assets/Recorte-BN_iaKZq.js","assets/Renovacoes-Cqx1nbpl.js","assets/SeletorDeArquivos-lQH-cHWX.js","assets/SeletorDeTema-CQvCUcm7.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-CRAiF1Cy.js","assets/arrow-left-mJoOVnJV.js","assets/arrow-right-T1ZpS8N3.js","assets/arrow-up-oBPkmCHq.js","assets/arrow-up-right-BoCuCPGh.js","assets/badge-check-DACGF6cT.js","assets/bell-ring-BL-T39l_.js","assets/browser-CkiREuY8.js","assets/building-complex-Du8WD_qI.js","assets/busca-CDXT6QOw.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-CPVjxEeo.js","assets/calendar-check-2-8r3KlI9c.js","assets/calendar-plus-BOFjREJs.js","assets/caminhoNeutro-RNqluht3.js","assets/check-Bb32GJy6.js","assets/chevron-right-CLItkmBf.js","assets/clipboard-list-1o_JzQjF.js","assets/clock-CfkKW49J.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-BqAUxBuP.js","assets/consultorio-DSVApvc2.js","assets/convite-nyvfO5fF.js","assets/copy-CKpyuJ9P.js","assets/cores-sugeridas-BKhXZ70G.js","assets/credit-card-DSaR8uYT.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BxZVOrtm.js","assets/dados-D6L5Mk0p.js","assets/dados-DgNFVPZF.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-CRVzIn9W.js","assets/download-_8scuywD.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C9X--JN0.js","assets/erros-CIgPVkxQ.js","assets/exportar-BG14TgtT.js","assets/exportar-demNvFHS.js","assets/external-link-CIFY_nZE.js","assets/eye-off-CCcwyzcN.js","assets/faceId-C9C12iB8.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-7sKGH7yy.js","assets/file-text-D8pDku-Y.js","assets/flask-conical-EIH1Wyyd.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-CjIdN_yo.js","assets/guardas-C03YoBrw.js","assets/hoje-o2UoSMqb.js","assets/image-aE13sbxE.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-BDfWINc5.js","assets/index-B2h9AqRQ.css","assets/index-CUk_E-t9.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-J68-JqQ0.js","assets/licenca--R9kwxWg.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-7cMxJptz.js","assets/linkDoPaciente-k7ppfy9J.js","assets/lock-jOMmnj-d.js","assets/lock-keyhole-DBxQzxwg.js","assets/map-pin-Bo9Gum3N.js","assets/message-circle-BW9WcxI7.js","assets/minus-DmDyTsXs.js","assets/modulo-DbN-axcC.js","assets/origem-B2q1Y_YV.js","assets/pecas-DYI5lsLE.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-DLYWPw-i.js","assets/pencil-B1AGVTV0.js","assets/perguntas-Bhsod3Fp.js","assets/phone-Dkg71H-L.js","assets/pill-3XdWSxUH.js","assets/planos-CYwG7Yzd.js","assets/plus-CVhqUGlC.js","assets/precos-DasnqQ4p.js","assets/presente-hTFCJaj0.js","assets/printer-BrpCVY8e.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-DEMGbVuW.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BQkL1DHD.js","assets/saude-BmaKjp_w.js","assets/search-Cg36syV7.js","assets/search-x-U-oimaHs.js","assets/servidor-4PCrSMPS.js","assets/servidor-D2acYv9j.js","assets/servidor-nZ4LOeul.js","assets/sessao-D3J-iVR-.js","assets/share-2-CCg_t54m.js","assets/share-Bm4UwDL4.js","assets/shield-check-Dkk_le0X.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-fPPmUdU3.js","assets/smartphone-DgxYtd17.js","assets/src-Bn5JhfNm.js","assets/star-DdVDeyGK.js","assets/stethoscope-HPUw204j.js","assets/store-DcggrJpx.js","assets/supabase-Bfq9DPGd.js","assets/tag-ImTjqOHB.js","assets/tipos-BjnhuzXN.js","assets/transicao-DGd5GyKD.js","assets/trash-UDwOdPIF.js","assets/ufs-CNOcWzD_.js","assets/upload-CxQgqwIT.js","assets/useLocais-Bs2Cs7kD.js","assets/user-plus-MfiE8lp2.js","assets/x-DFqKABs3.js","assets/xlsx-Cq9cFSVh.js"];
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
