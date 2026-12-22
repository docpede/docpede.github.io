// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7d0ca1d46ee9";
const ARQUIVOS = ["assets/AreaDaEquipe-BqVHq22H.js","assets/Avatar-BhkOeU53.js","assets/AvisoDeAtraso-G5dHFPpu.js","assets/AvisoDeMensagem-DFkmafSq.js","assets/BioDoMedico-v2rHYj5D.js","assets/BlocoConferir-CYA7j_ea.js","assets/CaixaDePresente-Ckhg499i.js","assets/Campo-CZVUYw2w.js","assets/CartaoDeAvisos-DFydWc4p.js","assets/CartaoVisual-DvBiGU3n.js","assets/Contador-Dsdftsvx.js","assets/Diagnosticos-Dbim82zd.js","assets/EditorDeDias-B5CWIXbd.js","assets/EquipeDaClinica-Dz9XRwQy.js","assets/Etapas-CJKzUvNd.js","assets/FaixaDaSemana-B3KSwrIy.js","assets/FichaDoPedido-CqEeCJp5.js","assets/Folha-CS0bvbeQ.js","assets/FolhaCid-k3q4CUD_.js","assets/FolhaDoGoogle-BrfCNIC1.js","assets/FolhaDocumento-CxRFHsu_.js","assets/FormularioDaAnamnese-P01FuYps.js","assets/Graficos-CztS1urS.js","assets/IconesDoMenu-gdaUv-7G.js","assets/InicioDoConsultorio-DtI_Wnr5.js","assets/Interruptor-CRK8QlCt.js","assets/IrParaOPainel-Crsr2-qb.js","assets/JanelaDaAjuda-CjRwt71M.js","assets/LinkDireto-4uc6mLJu.js","assets/MarcaPassoAPasso-B9oDYw2j.js","assets/MemedPassoAPasso-BfauPqNg.js","assets/MolduraDeEntrada-DdVi7JY9.js","assets/MolduraDoPasso-vxgOTJFb.js","assets/MolduraPainel-HwXf395p.js","assets/PaginaAcompanhamento-IxMpqlbY.js","assets/PaginaAcompanhar-DGlHKW5l.js","assets/PaginaAgenda-BXOf1JHk.js","assets/PaginaAjuda-3bqW3twq.js","assets/PaginaAmostra-CNGkrjVV.js","assets/PaginaAnamnese-HaL-G7UY.js","assets/PaginaAnamneseGeral-4pGqmv47.js","assets/PaginaAssinar-C_vJBVpF.js","assets/PaginaBio-BqAvH-y5.js","assets/PaginaCadastro-D92wf3ju.js","assets/PaginaCalculadoras-DZdUEFNL.js","assets/PaginaCodigo-mEMlxM5e.js","assets/PaginaCompartilhados-CprjmKNh.js","assets/PaginaConfiguracoes-xUN1oQ5p.js","assets/PaginaConvite-Ds4Bhedk.js","assets/PaginaCriarConta-C_kYD0Us.js","assets/PaginaDoMemed-DKyPyi2M.js","assets/PaginaEntrar-BmnctxTY.js","assets/PaginaEquipe-CEHkWUYh.js","assets/PaginaEsqueciSenha-C8cSJDJ6.js","assets/PaginaExcluirConta-ClB3lYMV.js","assets/PaginaFarmacia-Dw4hoQjR.js","assets/PaginaHoje-Dkz-DhrK.js","assets/PaginaImprimirFicha-BH9Mkx4Q.js","assets/PaginaImprimirRelatorio-hCOJVXPY.js","assets/PaginaInicio-DvBtAf5Y.js","assets/PaginaInstalar-OOgjXz17.js","assets/PaginaLocais-DXtE9-bn.js","assets/PaginaMarca-C6olpSVV.js","assets/PaginaMeuCadastro-pu34ZkJR.js","assets/PaginaMeusPedidos-CDP_GDdE.js","assets/PaginaModeloAnamnese-D1zhfrK4.js","assets/PaginaModulos-81lmFJAf.js","assets/PaginaNatal-C1oKnIdi.js","assets/PaginaNovaClinica-DA5pINRt.js","assets/PaginaNovaEvolucao-CceOJoBA.js","assets/PaginaNovaSenha-CI_RT6nF.js","assets/PaginaNovoPedido-DS7VZFsC.js","assets/PaginaPaciente-CSglDAxx.js","assets/PaginaPacientes-DyBOPAbq.js","assets/PaginaPedido-eyldaJoe.js","assets/PaginaPlano-CqhD552u.js","assets/PaginaPrimeiroAcesso-no_9tPxr.js","assets/PaginaQuadro-HstvA2T8.js","assets/PaginaRecebimentos-C-PPKlRO.js","assets/PaginaRelatorios-CKE3hH5w.js","assets/PaginaRespostas-CI8cF9dL.js","assets/PaginaTestarGratis-BoYcp5bT.js","assets/PaginaVisaoDaClinica-BC7E-X3x.js","assets/PassoDoCodigo-CtWImgny.js","assets/PedidoDeTeste-dOBgb5ZR.js","assets/Pix-DtKiYqYm.js","assets/PlanoDaClinica-D3HZp-eL.js","assets/PrecoDoRemedio-B69ih9_I.js","assets/Recorte-CrwyZYs-.js","assets/Renovacoes-EG7AJnmW.js","assets/SeletorDeArquivos-DyO-eTvR.js","assets/SeletorDeTema-OyERsElI.js","assets/Tutor-BDKHjtyE.js","assets/WhatsappConfirmado-Cv_a6Zy8.js","assets/_virtual_textos-da-tela-CfFJ9t2z.js","assets/acesso-BIBJumQh.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Cr0xPMsH.js","assets/arrow-down-baHK3vsn.js","assets/arrow-left-D7pcjV4M.js","assets/arrow-right-D8JcpMED.js","assets/arrow-up-DlMJjT2D.js","assets/arrow-up-right-DsP3pnXV.js","assets/at-sign-CzA1CaPl.js","assets/badge-check-zE_kVDUj.js","assets/ban-ofCskXZO.js","assets/bell-BgkxwzPo.js","assets/bell-ring-CGgNCksz.js","assets/browser-Dj0MFofn.js","assets/building-complex-5Fw6gJEI.js","assets/busca-Cq4qnEF2.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BwtldUDS.js","assets/cadeado-KvQFOIKl.js","assets/calendar-check-2-B6mouvA4.js","assets/calendar-plus-DjYhXKhC.js","assets/caminhoNeutro-Csv7BWBG.js","assets/check-bSuopwYM.js","assets/check-check-CkP5wxfW.js","assets/chevron-right-D8UcLLW7.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-DODL_Mxp.js","assets/clock-BNomeTk6.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Cov_fKOg.js","assets/consultas-CulvsBsr.js","assets/consultorio-BkchPRr9.js","assets/consultorio-C9LMUuYD.js","assets/convite-Crz1sm19.js","assets/copy-B6WiOLGV.js","assets/cores-sugeridas-C_UCYVXq.js","assets/credit-card-NOhDNtre.js","assets/dados-BK-mHQPh.js","assets/dados-BV9hJbgU.js","assets/dados-BafDF51M.js","assets/dados-BobrVKPU.js","assets/dados-BvovkVuU.js","assets/dados-C0cEdnVo.js","assets/dados-CFDzmO5C.js","assets/dados-CTLux_Ac.js","assets/dados-CYId6Sv-.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-C7fD3ZYA.js","assets/documentosDoAparelho-ObOgTtxd.js","assets/download-aifzDhJk.js","assets/duasEtapas-D3XQ1CVg.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bbj4dB7N.js","assets/escalas-u5i24vjB.js","assets/exportar-BplNMz5f.js","assets/exportar-D1_q7dKi.js","assets/external-link-Mh74AxFk.js","assets/eye-yKiJ1g-3.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-CWbWzFTE.js","assets/file-spreadsheet-Byup-4IT.js","assets/file-text-C7UAxXS4.js","assets/flask-conical-Dn4scBU8.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CKaKn-iV.js","assets/formulario-CpxEOP48.js","assets/foto-BSxOerq0.js","assets/gift-D_zQfSlV.js","assets/guardas-DKcED2dx.js","assets/headphones-CyjS0n9D.js","assets/hoje-o2UoSMqb.js","assets/image-DbtieVw-.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CkIRQiur.js","assets/inbox-DTplDc0g.js","assets/index-BOwnrQJR.css","assets/index-DpdHE-Bw.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BWVulPmT.js","assets/liberado-D-NaJsY7.js","assets/licenca-Bc-7nEhJ.js","assets/link-1DoEinYw.js","assets/link-horizontal-C9dOTqsN.js","assets/linkDoPaciente-BCMhp2x8.js","assets/list-checks-B-Efk8ch.js","assets/lock-CvJjsdF3.js","assets/lock-keyhole-BtpTvPIu.js","assets/map-pin-DCxG92e2.js","assets/marcaNoPainel-B__IKSyF.js","assets/memedAtivo-C87QNdFB.js","assets/message-circle-CTT5W8kM.js","assets/message-square-text-C48xiQqw.js","assets/minus-D8s54ELO.js","assets/modulo-Bl90blan.js","assets/notebook-pen-CEOAaa5C.js","assets/origem-CA6Qes0Z.js","assets/party-popper-DcKayWHn.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-BzyDRuK9.js","assets/pedirMedicaoDoCadastro-Ceug95hV.js","assets/pen-line-DHsf3PWv.js","assets/pencil-BFMmLtnv.js","assets/perguntas-Bic1ukDq.js","assets/phone-DRAu92Z1.js","assets/pill-D2xpa_Ud.js","assets/planos-CYwG7Yzd.js","assets/play-BRNIX5eE.js","assets/plus-BMyJ84Pe.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-DnC3eg9j.js","assets/printer-DOK4TAFG.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CiXSUcx_.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-DlOLGm1t.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-B1qo4Kqv.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BbBGJ_aQ.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-CHZUbTk4.js","assets/search-x-BPnTBQXO.js","assets/servidor-9CzcCCte.js","assets/servidor-BLx4WqVQ.js","assets/servidor-CUHEoq1Q.js","assets/servidor-DMsfFVc3.js","assets/servidor-GAWNi2ig.js","assets/share-2-CUK8mYIH.js","assets/share-D1z4e1f6.js","assets/shield-check-DeNGxNzE.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CEoSBUch.js","assets/smartphone-k4avF7Zn.js","assets/square-J3HpNnk4.js","assets/src-D7Ii1J8o.js","assets/star-O6PH5pww.js","assets/stethoscope-CVqO8NGd.js","assets/store-BAXLKW3B.js","assets/tag-EACGeDoc.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-D_jbTWWQ.js","assets/trash-CHmc7bVx.js","assets/ufs-CNOcWzD_.js","assets/upload-D6RqCGdk.js","assets/useDigitando-B08IMVlX.js","assets/useLocais-0wuEl6QV.js","assets/user-plus-WoKzZCk0.js","assets/videoDestravado-Cprk3_g4.js","assets/x-D61wiypS.js","assets/xlsx-Cq9cFSVh.js"];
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
