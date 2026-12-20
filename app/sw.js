// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7c868ffc5fab";
const ARQUIVOS = ["assets/AreaDaEquipe-BJlWgit-.js","assets/Avatar-DWHb76ER.js","assets/AvisoDeAtraso-4Mqx5E3q.js","assets/AvisoDeMensagem-CoRa8nI5.js","assets/BioDoMedico-BEczP_QG.js","assets/BlocoConferir-D1um_Rmy.js","assets/CaixaDePresente-Bb5c-wYd.js","assets/Campo-DF7h_t99.js","assets/CartaoDeAvisos-DLxcDo4F.js","assets/CartaoVisual-BewUE3dL.js","assets/Contador-YL3MrOpE.js","assets/EditorDeDias-DahvUnZW.js","assets/EquipeDaClinica-DPSB71eG.js","assets/Etapas-Dk8WXPIX.js","assets/FaixaDaSemana-Dz7xrzjc.js","assets/FichaDoPedido-D8ufUTuv.js","assets/Folha-DVizX-kh.js","assets/FolhaDoGoogle-B5MFw9hk.js","assets/FolhaDocumento-xRs9GFt1.js","assets/FormularioDaAnamnese-f4hrx-K3.js","assets/Graficos-D0mDJV6n.js","assets/IconesDoMenu-pg8un7-H.js","assets/InicioDoConsultorio-DaJbduk3.js","assets/Interruptor-BxE3y7tE.js","assets/IrParaOPainel-CaVZveZd.js","assets/JanelaDaAjuda-BbZXm2Y9.js","assets/LinkDireto-DE2I7jpT.js","assets/MarcaPassoAPasso-pGKe1wSL.js","assets/MolduraDeEntrada-i1rZ2TAE.js","assets/MolduraDoPasso-bYftYuDl.js","assets/MolduraIphone-D6Gddab_.js","assets/MolduraPainel-CkgzPK36.js","assets/PaginaAcompanhamento-CgeYqknD.js","assets/PaginaAcompanhar-CW4fmAhg.js","assets/PaginaAgenda-DXslHAVO.js","assets/PaginaAjuda-ClAza9Vu.js","assets/PaginaAmostra-CV35zaxj.js","assets/PaginaAnamnese-Utn12QQv.js","assets/PaginaAnamneseGeral-Bjo_TR7c.js","assets/PaginaAssinar-Dv50UEFZ.js","assets/PaginaBio-uqeqfkSp.js","assets/PaginaCadastro-BPZeCG2Q.js","assets/PaginaCalculadoras-BoEbiLVB.js","assets/PaginaCodigo-DBkhFNwn.js","assets/PaginaCompartilhados-YJdtQ8h7.js","assets/PaginaConfiguracoes-BvE4ZGNZ.js","assets/PaginaConvite-Cx1h4L-H.js","assets/PaginaCriarConta-Bnl8dbnj.js","assets/PaginaDoMemed-B0l8-p7Z.js","assets/PaginaEntrar-DnE9WoIm.js","assets/PaginaEquipe-Ct1A0O3g.js","assets/PaginaEsqueciSenha-D5flea_s.js","assets/PaginaExcluirConta-C5HLtFvS.js","assets/PaginaFarmacia-CCmYziBq.js","assets/PaginaHoje-DtkZZPGh.js","assets/PaginaImprimirFicha-LAYE6HSN.js","assets/PaginaImprimirRelatorio-BZZWdPLW.js","assets/PaginaInicio-cCZXID6_.js","assets/PaginaInstalar-C59j4NjY.js","assets/PaginaLocais-DgAc2WaW.js","assets/PaginaMarca-CUOo2j1B.js","assets/PaginaMeuCadastro-moseKOCA.js","assets/PaginaMeusPedidos-DDMonr5Y.js","assets/PaginaModeloAnamnese-EMbfVp_d.js","assets/PaginaNatal-CBvG88K7.js","assets/PaginaNovaClinica-DJs0V7ko.js","assets/PaginaNovaEvolucao-CMgbNKFS.js","assets/PaginaNovaSenha-jt1sx9RK.js","assets/PaginaNovoPedido-DINg6BXd.js","assets/PaginaPaciente-CXq4_moq.js","assets/PaginaPacientes-LcmZU0nJ.js","assets/PaginaPedido-DunwGniu.js","assets/PaginaPlano-BNOriPdJ.js","assets/PaginaPrimeiroAcesso-64obVIG1.js","assets/PaginaQuadro-BFQYVcxA.js","assets/PaginaRecebimentos-CHnDWtDE.js","assets/PaginaRelatorios-BgJVXLp4.js","assets/PaginaRespostas-DVd_mQbw.js","assets/PaginaTestarGratis-uwk4blBF.js","assets/PaginaVisaoDaClinica-GubanMY3.js","assets/PassoDoCodigo-D-gv6yqs.js","assets/PedidoDeTeste-dL6NNBcd.js","assets/Pix-D5_LrQXl.js","assets/PlanoDaClinica-D2r6NfvO.js","assets/PrecoDoRemedio-wxRw2dMK.js","assets/Recorte-CCkoMobM.js","assets/Renovacoes-CjpoTrEv.js","assets/ResultadoDaEscala-DVFRp_RA.js","assets/SeletorDeArquivos-CgvuF6_b.js","assets/SeletorDeTema-JBgmzZsa.js","assets/acesso-DJh6V2XA.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-B01FgTFM.js","assets/arrow-left-Bi-yNSRi.js","assets/arrow-right-B3sO_Z6B.js","assets/arrow-up-eG69S76O.js","assets/arrow-up-right-O74TRpS5.js","assets/badge-check-CFVlA_VI.js","assets/bell-CsuOmeTO.js","assets/bell-ring-n0302sMc.js","assets/browser-Dj0MFofn.js","assets/building-complex-DIpOqPOn.js","assets/busca-CCzvUwXp.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-FMKaLwgv.js","assets/cadeado-CiYm4oqw.js","assets/calendar-check-2-CSkjKgCH.js","assets/calendar-plus-gdXA8VLd.js","assets/caminhoNeutro-bdfQ18Fm.js","assets/check-C4LflUN8.js","assets/check-check-CWu260z9.js","assets/chevron-right-asel5z_L.js","assets/clipboard-list-B4icKRoO.js","assets/clock-62GrB7ag.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DmPYgnDU.js","assets/consultas-BvcqOrZT.js","assets/consultorio-B0mAkZEs.js","assets/consultorio-LkYxIvah.js","assets/convite-kwmfN-AD.js","assets/copy-DCnlQ_nC.js","assets/cores-sugeridas-BAFWraGt.js","assets/credit-card-BofftgJb.js","assets/dados-AVy8aLtO.js","assets/dados-CC9qRLJJ.js","assets/dados-CKp0IbUy.js","assets/dados-DPtUWS-v.js","assets/dados-DSfSy8EJ.js","assets/dados-DWdpyXVi.js","assets/dados-Dojqgvm8.js","assets/dados-pLpDVYJs.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-fLSjfpmx.js","assets/documentosDoAparelho-Ca9fr2Ij.js","assets/download-gibNQvdM.js","assets/duasEtapas-CsJzOnxq.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CoprJ_Pt.js","assets/escalas-u5i24vjB.js","assets/exportar-Bwip4wlB.js","assets/exportar-DnCLwET1.js","assets/external-link-C7pX_0Q0.js","assets/eye-Bt-wwFvC.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-B8QK7hMp.js","assets/file-text-BlfA-42P.js","assets/flask-conical-CcjXTowA.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BvVCRRIu.js","assets/gift-CkPgrlv9.js","assets/guardas-zzSGijH_.js","assets/headphones-BfBGkFff.js","assets/hoje-o2UoSMqb.js","assets/image-BTLe5GBn.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Yuzoo2Os.js","assets/index-BDiyw_tX.css","assets/index-CFQNcHRF.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CMJMq_re.js","assets/liberado-BrjY6hmG.js","assets/licenca-DumTRrGu.js","assets/link-1DoEinYw.js","assets/link-horizontal-DoFyIcoB.js","assets/linkDoPaciente-DVpR2Y9r.js","assets/lock-Dn-wwURC.js","assets/lock-keyhole-BlyBOTY0.js","assets/map-pin-BZSkd2R8.js","assets/marcaNoPainel-CD6zv8RG.js","assets/memedAtivo-DidSzcyp.js","assets/message-circle-CIJ8BFyd.js","assets/message-square-text-D2YkoIx_.js","assets/minus-BHEakBUV.js","assets/modulo-B9OfGo_D.js","assets/notebook-pen-Cj4-86Zv.js","assets/origem-LY1LeSy4.js","assets/party-popper-M6WYIIWh.js","assets/passos-OkIAC74B.js","assets/pecas-DBROWiL0.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BWbYu2u0.js","assets/pencil-B-C8cme0.js","assets/perguntas-Bic1ukDq.js","assets/phone-C_W2I52z.js","assets/pill-C6S5V7Ip.js","assets/planos-CYwG7Yzd.js","assets/plus-BIuUG3gI.js","assets/precos-DasnqQ4p.js","assets/presente-CaRRr-Bd.js","assets/printer-B129_Pph.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CVkuWRBi.js","assets/regras-CDCRG_hK.js","assets/regras-CIDZrhfn.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DWncS61z.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-CbEqSVPP.js","assets/search-x-CNU_7Mug.js","assets/send-04Vyajr0.js","assets/servidor-BgSsHeFg.js","assets/servidor-BurjH7x3.js","assets/servidor-CJukBThm.js","assets/servidor-CnkKhOWJ.js","assets/servidor-v0CJ3J2T.js","assets/sessao-Br6_Zo4r.js","assets/share-2-Czh8ZKyj.js","assets/share-D4Hu0WG-.js","assets/shield-check-BJTPqtMT.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-zvOJtBfl.js","assets/smartphone-DJChUmRV.js","assets/square-BQ1eg0GZ.js","assets/src-DvwSm6st.js","assets/star-DZxS0qX3.js","assets/stethoscope-DDznO0Ie.js","assets/store-B9BefvEI.js","assets/supabase-CbZLGV3Y.js","assets/tag-B_yB_mal.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CAWsH0Vj.js","assets/trash-CCsVbvNB.js","assets/ufs-CNOcWzD_.js","assets/upload-Bv1YjTx2.js","assets/useDigitando-DF6w5Ls6.js","assets/useLocais-DRORCsJK.js","assets/user-plus-C4YODV0X.js","assets/x-CNQhDJan.js","assets/xlsx-Cq9cFSVh.js"];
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
