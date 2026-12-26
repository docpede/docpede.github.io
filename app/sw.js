// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0a7967383e11";
const ARQUIVOS = ["assets/AreaDaEquipe-C_r2Sxuo.js","assets/Avatar-Csjpftn7.js","assets/AvisoDeAtraso-DLw4hftc.js","assets/AvisoDeMensagem-CinfrvHN.js","assets/BioDoMedico-DZIaGrXu.js","assets/BlocoConferir-fFMYz8HY.js","assets/CaixaDePresente-BQ65AT6n.js","assets/Campo-m6PW9HoY.js","assets/CampoRemedio-VBsavQG5.js","assets/CartaoDeAvisos-C8wXYYGL.js","assets/CartaoVisual-DkHK_TCi.js","assets/Contador-Cq6HLFIS.js","assets/Diagnosticos-D8tiZ0AO.js","assets/EditorDeDias-B_mG0lwl.js","assets/EquipeDaClinica-DOy-ZdCv.js","assets/Etapas-Bmu0wHP_.js","assets/FaixaDaSemana-DH2gQDxH.js","assets/FichaDoPedido-DcDgAuLW.js","assets/Folha-BmdwXEz_.js","assets/FolhaCid-DrwuDoNC.js","assets/FolhaDesenhada-CAAZ9-2p.js","assets/FolhaDoGoogle-DoUe6jl9.js","assets/FolhaDocumento-UqWlPfLd.js","assets/FormularioDaAnamnese-CKxGIk-s.js","assets/Graficos-Dy_zQDyy.js","assets/IconesDoMenu-COxgQ0Eg.js","assets/InicioDoConsultorio-_yO7bY6e.js","assets/Interruptor-LDcwR306.js","assets/IrParaOPainel-Df7OXS5d.js","assets/JanelaDaAjuda-BIYAlMwd.js","assets/LinkDireto-_bkS3stS.js","assets/Lipetto-kziVHtTR.js","assets/MarcaPassoAPasso-iysb2KsO.js","assets/MemedPassoAPasso-BkYB6zyx.js","assets/MolduraDeEntrada-C8xDAaUm.js","assets/MolduraDoPasso-hQr0B2iO.js","assets/MolduraPainel-Cb0hmclC.js","assets/PaginaAcompanhamento-B6bGMGjk.js","assets/PaginaAcompanhar-Dd-I01DB.js","assets/PaginaAgenda-DzcP0rAX.js","assets/PaginaAjuda-DQOn1rIQ.js","assets/PaginaAmostra-DgM4si0A.js","assets/PaginaAnamnese--_q08i0W.js","assets/PaginaAnamneseGeral-rnD_Iyda.js","assets/PaginaAssinar-Csjb39jp.js","assets/PaginaAssinatura-Cfr-yR2u.js","assets/PaginaBio-CqMxOUfr.js","assets/PaginaCadastro-D4eaRWNt.js","assets/PaginaCalculadoras-C3lZnsZY.js","assets/PaginaCodigo-DqJejTDU.js","assets/PaginaCompartilhados-BENCAsTb.js","assets/PaginaConfiguracoes-D9ekwGdQ.js","assets/PaginaConvite-C7_nQapd.js","assets/PaginaCriarConta-BrqPDxpW.js","assets/PaginaDoMemed-BLckLCXD.js","assets/PaginaEntrar-DYdlyjYe.js","assets/PaginaEquipe-DSjXbH-X.js","assets/PaginaEsqueciSenha-Ciofy5ZJ.js","assets/PaginaExcluirConta-C7IhKUDK.js","assets/PaginaFarmacia-ogurPspS.js","assets/PaginaHoje-DuPONvuC.js","assets/PaginaImprimirFicha-97lGaRuH.js","assets/PaginaImprimirRelatorio-DjKQ5irL.js","assets/PaginaInicio-CQQFhxaw.js","assets/PaginaInstalar-DE2jqoPr.js","assets/PaginaLocais-16OMxH7I.js","assets/PaginaMarca-CH0oS5AT.js","assets/PaginaMeuCadastro-D935wGAR.js","assets/PaginaMeusPedidos-B1HrMT6c.js","assets/PaginaModeloAnamnese-DF82Ybss.js","assets/PaginaModulos-CrvZYKPO.js","assets/PaginaNatal-DFdSK-CD.js","assets/PaginaNovaClinica-Bf8SBshc.js","assets/PaginaNovaEvolucao-BMcUoVmK.js","assets/PaginaNovaSenha-BxLxzJUY.js","assets/PaginaNovoPedido-CTM4wOS2.js","assets/PaginaPaciente-C8xMRqD7.js","assets/PaginaPacientes-CK7qJE-j.js","assets/PaginaPedido-Dpgag3OJ.js","assets/PaginaPlano-BROTLN7P.js","assets/PaginaPrimeiroAcesso-DM0KseqU.js","assets/PaginaQuadro--l_PDFJo.js","assets/PaginaRecebimentos-CxhB0YTc.js","assets/PaginaRelatorios-DXra8S6V.js","assets/PaginaRespostas-t4cN42t3.js","assets/PaginaTestarGratis-C6QU_NL-.js","assets/PaginaVisaoDaClinica-D5_k94LI.js","assets/PassoDoCodigo-9OB8CL2I.js","assets/PedidoDeTeste-4jCgHReC.js","assets/Pix-DVSn8F6T.js","assets/PlanoDaClinica-BlwwlnY4.js","assets/PrecoDoRemedio-CWwxypc1.js","assets/QuemIndicou-_Wf7LNYB.js","assets/Recorte-4AtFNP-H.js","assets/Renovacoes-DLEqwqxS.js","assets/SeletorDeArquivos-CqVrYth7.js","assets/SeletorDeTema-vcAiOHgj.js","assets/Tutor-BybgK-F6.js","assets/WhatsappConfirmado-D6-C2-qD.js","assets/_virtual_textos-da-tela-BxDJDJXQ.js","assets/acesso-sngYGx7F.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BzfebNkt.js","assets/arrow-down-CX9rIX6Z.js","assets/arrow-left-Djwq5Urk.js","assets/arrow-right-D9TYIZ0E.js","assets/arrow-up-CjSn1-sc.js","assets/arrow-up-right-BJZLJHcA.js","assets/at-sign-BvETVXny.js","assets/badge-check-S6zrfYyn.js","assets/ban-D3zmIYHD.js","assets/bell-DK2mol2P.js","assets/bell-ring-KOVZ-6LD.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-CeBnPxtg.js","assets/busca-jZm9IqH9.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-l15cdS_t.js","assets/cadeado-PMvYH-eN.js","assets/calendar-check-2-yAx09IjH.js","assets/calendar-plus-mvQQgto9.js","assets/caminhoNeutro-BJABGRHy.js","assets/caminhos-C6nxw5va.js","assets/check-CIfYVYO-.js","assets/check-check-Bmt3KRV5.js","assets/chevron-right-DjiCaOaW.js","assets/chevron-up-Dq3OyTby.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-BggtRZxC.js","assets/clock-CaUNDZVJ.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CDl1OwaQ.js","assets/consultas-BH_ohRR8.js","assets/consultorio-BFGg0j8-.js","assets/consultorio-DeI_NulD.js","assets/convite-DR-8VAnY.js","assets/copy-CULVyxH9.js","assets/cores-sugeridas-CdUJ_WV4.js","assets/credit-card-IhoNQH8_.js","assets/dados-B3v415yt.js","assets/dados-BDpcHzF2.js","assets/dados-Bnti7qEo.js","assets/dados-BpjklfUc.js","assets/dados-D0nG15og.js","assets/dados-D2Pjauiz.js","assets/dados-D5J9Etw1.js","assets/dados-DOMsU4BO.js","assets/dados-IHfUAFgV.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B4LCJZd4.js","assets/documentosDoAparelho-BT33hj85.js","assets/download-ByB0zMrw.js","assets/duasEtapas-Taiqoipr.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-HyoGgU94.js","assets/escalas-u5i24vjB.js","assets/exportar-Cu31S2av.js","assets/exportar-NnkcTL24.js","assets/external-link-CqdT1OuI.js","assets/eye-adWY7dn6.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D7f6bSrK.js","assets/file-pen-line-BqMSZjuX.js","assets/file-spreadsheet-Bb8JjEos.js","assets/file-text-D7oLzJ7e.js","assets/file-up-bK-BXdx1.js","assets/flask-conical-CStwotGn.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CCq3_b-r.js","assets/formulario-CpxEOP48.js","assets/foto-CVFvdQO6.js","assets/gift-B6B-QE3U.js","assets/guardas-CIIT4UfD.js","assets/headphones-_QpQLwe_.js","assets/hoje-o2UoSMqb.js","assets/image-B6cyQ17X.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Cx3GdPW0.js","assets/inbox-DnTSonlL.js","assets/index-CEmaYnwM.js","assets/index-IfRdSJFr.css","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-qAduJ-HI.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-E16OTMda.js","assets/licenca-CFPlF-Vq.js","assets/link-1DoEinYw.js","assets/link-horizontal-CoXm78tx.js","assets/linkDoPaciente-Bh6DckLV.js","assets/list-checks-Fa8J6kvm.js","assets/lock-Zftz4-C1.js","assets/lock-keyhole-5O1-2H2U.js","assets/map-pin-lkSkS9ca.js","assets/marca-no-documento-BOO_vOIV.js","assets/marcaNoPainel-CH1Hggex.js","assets/memedAtivo-BCaGSiAV.js","assets/message-circle-BZh8NTM-.js","assets/message-square-text-DB1g2mbI.js","assets/minus-CWcLpwU4.js","assets/modulo-YufS6SXS.js","assets/notebook-pen-DWKjEqT2.js","assets/origem-B_NhcF9d.js","assets/party-popper-Bzt86E8a.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-DK5ZkEDK.js","assets/pedirMedicaoDoCadastro-r5CYYLSB.js","assets/pen-line-NhueW2Nr.js","assets/pencil-Bu_HFJ_W.js","assets/perguntas-Bic1ukDq.js","assets/phone-B3I_IqA7.js","assets/pill-CJqHNFlZ.js","assets/planos-CYwG7Yzd.js","assets/play-Balxsb-v.js","assets/plus-C7x4Bvyz.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-4V8OV5vr.js","assets/printer-Dxa8WvDC.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CFBiN9aY.js","assets/regras-8QhOVT0b.js","assets/regras-BByw3YZ6.js","assets/regras-BrTwFAOv.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-qHYRosoS.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BdsxNpBl.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-U6fBc6B_.js","assets/search-x-CKCL7XKY.js","assets/servidor-1AwnDTh0.js","assets/servidor-BM_1oVF3.js","assets/servidor-Bh0R1KEn.js","assets/servidor-CtxVWWen.js","assets/servidor-DsVB-wOo.js","assets/servidor-Dv-ZF_or.js","assets/share-2-DltL1HjR.js","assets/share-CAh-moBF.js","assets/shield-check-KUo58Zx3.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-C9RL_VfG.js","assets/smartphone-DowIgivJ.js","assets/sparkles-DN2L__1m.js","assets/square-Dd0-kiIq.js","assets/src-BZO-kv3G.js","assets/star-qJ4xaVcS.js","assets/stethoscope-gp1FL-NC.js","assets/store-zCvZ39tB.js","assets/tag-V9La6Aky.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-C7xoTmos.js","assets/trash-CzqTZAEo.js","assets/ufs-CNOcWzD_.js","assets/upload-D51lqeSP.js","assets/useDigitando-DPIm8l8n.js","assets/useLocais-Dzv6CTgY.js","assets/useNomeDaTela-Bfpq7CI5.js","assets/user-plus-kovYj-T4.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/x-CmzYPVP_.js","assets/xlsx-Cq9cFSVh.js"];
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
