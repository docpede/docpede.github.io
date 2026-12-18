// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "d16ddf1c3156";
const ARQUIVOS = ["assets/AreaDaEquipe-B2BsX2DP.js","assets/Avatar-Qr_HQdS9.js","assets/AvisoDeAtraso-DQCnq_c0.js","assets/BioDoMedico-BeeJLeMk.js","assets/BlocoConferir-DHQWQYCp.js","assets/CaixaDePresente-CqB9b3ny.js","assets/Campo-Cvo0jBjV.js","assets/CartaoDeAvisos-BPoNIcCs.js","assets/CartaoVisual-DhAiRjYT.js","assets/Contador-D2KJXFZC.js","assets/EditorDeDias-uKDd4oV2.js","assets/EquipeDaClinica-Y5Lim9j1.js","assets/Etapas-C479rI1p.js","assets/FaixaDaSemana-BEVrtYyj.js","assets/FichaDoPedido-BHo04a-c.js","assets/Folha-CzeXYYFE.js","assets/FolhaDoGoogle-DoqWNDwJ.js","assets/FolhaDocumento-Ce6Hxa4t.js","assets/FormularioDaAnamnese-E2knq417.js","assets/Graficos-C8K4-Rub.js","assets/IconesDoMenu-EAHOpkkP.js","assets/InicioDoConsultorio-DYH4hhDq.js","assets/Interruptor-G5w5uPo9.js","assets/IrParaOPainel-Chad4r_7.js","assets/LinkDireto-uglb84il.js","assets/MolduraDeEntrada-BxXLDiZO.js","assets/MolduraPainel-DHIvNjOm.js","assets/PaginaAcompanhamento-BeorpB7d.js","assets/PaginaAcompanhar-CgmunVeE.js","assets/PaginaAgenda-DLlJZqQ8.js","assets/PaginaAmostra-CIH00uwZ.js","assets/PaginaAnamnese-V8GPcgfX.js","assets/PaginaAnamneseGeral-XysBHedI.js","assets/PaginaAssinar-BSlohtEI.js","assets/PaginaBio-D2Kvp4ZK.js","assets/PaginaCadastro-DEYdLkjP.js","assets/PaginaCalculadoras-j5sC1ZPi.js","assets/PaginaCodigo-pUd_sM74.js","assets/PaginaCompartilhados-BQgTTDEN.js","assets/PaginaConfiguracoes-DUU-HMH1.js","assets/PaginaConvite-fqYvA1Cs.js","assets/PaginaCriarConta-C7J842tx.js","assets/PaginaDoMemed-CNDg_hyB.js","assets/PaginaEntrar-DDKqG5uJ.js","assets/PaginaEquipe-kvRgU6tp.js","assets/PaginaEsqueciSenha-t_kY-fG7.js","assets/PaginaExcluirConta-DGoWGOZb.js","assets/PaginaFarmacia-BIJf74DF.js","assets/PaginaHoje-BhDkqSdF.js","assets/PaginaImprimirFicha-BO-5Nkcj.js","assets/PaginaImprimirRelatorio-B6ix7syd.js","assets/PaginaInicio-qlCL-N91.js","assets/PaginaInstalar-8ffeRCXc.js","assets/PaginaLocais-CRiauMHt.js","assets/PaginaMarca-3u-3sRQW.js","assets/PaginaMeuCadastro-DDJwG8-0.js","assets/PaginaMeusPedidos-BY37M4F8.js","assets/PaginaModeloAnamnese-C7vccVC3.js","assets/PaginaNatal-BbOHI5-N.js","assets/PaginaNovaClinica-C5MyCu3F.js","assets/PaginaNovaEvolucao-BlgtXQoJ.js","assets/PaginaNovaSenha-Bzq9LkXW.js","assets/PaginaNovoPedido-B4nnMRt5.js","assets/PaginaPaciente-CXHzMd2V.js","assets/PaginaPacientes-Cm1Qr8O_.js","assets/PaginaPedido-R8MHWolX.js","assets/PaginaPlano-5wHUH22A.js","assets/PaginaPrimeiroAcesso-Diw7L4Ik.js","assets/PaginaQuadro-Cb-vKK7s.js","assets/PaginaRecebimentos-CA--_af2.js","assets/PaginaRelatorios-C5sIj3sy.js","assets/PaginaRespostas-Bn4jdRTW.js","assets/PaginaVisaoDaClinica-B1CnS1d0.js","assets/PassoDoCodigo-BYSFf1ps.js","assets/Pix-C4qx6Nup.js","assets/PlanoDaClinica--QC1h33j.js","assets/PrecoDoRemedio-CgrAbDD7.js","assets/Recorte-C6D2Oe1q.js","assets/Renovacoes-1Z9HUoEk.js","assets/ResultadoDaEscala-BxHtEcSX.js","assets/SeletorDeArquivos-CYOr4n9S.js","assets/SeletorDeTema-RBbnQRSn.js","assets/acesso-DyKkvSoE.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-CLoZ_Yho.js","assets/arrow-right-HBn0fp5E.js","assets/arrow-up-C9dolj--.js","assets/arrow-up-right-Dhlob1C7.js","assets/badge-check-JYkaU81f.js","assets/bell-ring-ElTjDOJt.js","assets/browser-Dj0MFofn.js","assets/building-complex-BV_vRPC9.js","assets/busca-BAYQoLgO.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BA6nMKtB.js","assets/cadeado-AWuX3xKD.js","assets/calendar-check-2-BN5VGegL.js","assets/calendar-plus-D0UYIkC4.js","assets/caminhoNeutro-D6GoWpec.js","assets/check-BJ9aBdUB.js","assets/chevron-right-C8iILm9A.js","assets/clipboard-list-DgGpk0eh.js","assets/clock-7GFiICqE.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CzoKXsgJ.js","assets/consultas-CbXbOIGs.js","assets/consultorio-Bjb35NJt.js","assets/consultorio-C4tNkN3i.js","assets/convite-XhNcHsK7.js","assets/copy-UmMPoAdf.js","assets/cores-sugeridas-DGJTEpGC.js","assets/credit-card-CEhvLuU-.js","assets/dados-7Bi_qnj3.js","assets/dados-B6kr_6Tv.js","assets/dados-CKu9fXBm.js","assets/dados-CWsFFllo.js","assets/dados-DXqWeAGX.js","assets/dados-DdLHwIsh.js","assets/dados-DdvetuLg.js","assets/dados-tOAa9S7l.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B3haJcnC.js","assets/documentosDoAparelho-l4rB5EA0.js","assets/download-BnBiMD30.js","assets/duasEtapas-Xxkj3WD3.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CfSXDbG_.js","assets/erros-d5En2dC_.js","assets/escalas-u5i24vjB.js","assets/exportar-4dWtIr8w.js","assets/exportar-Cfi5nsw7.js","assets/external-link-j8057tQQ.js","assets/eye-off-BRwr2ESY.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-D6RjIZPY.js","assets/file-text-VeBejd4F.js","assets/flask-conical-CbbbEp17.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-qIkF_kGD.js","assets/gift-C-U8a6lp.js","assets/guardas-CVzFn3Xb.js","assets/hoje-o2UoSMqb.js","assets/image-7G9WQaMe.js","assets/imagem-Cw0ri5E6.js","assets/imagens-ihXrbV5D.js","assets/inbox-CtEav4tN.js","assets/index-DLHUwFx7.css","assets/index-DrX_Bnx2.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Bim23_lJ.js","assets/licenca-YjY7_dX_.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-CngF4gXd.js","assets/linkDoPaciente-3LJuut2s.js","assets/lock-Dm0KNngb.js","assets/lock-keyhole-Cp2MVfSu.js","assets/map-pin-BGq39jvd.js","assets/marcaNoPainel-Cnagw0E7.js","assets/message-circle-Br8o852w.js","assets/minus-CbRJAM_R.js","assets/modulo-A3mDwi4j.js","assets/notebook-pen-CRnDXEtJ.js","assets/origem-B2q1Y_YV.js","assets/pecas-CouiR8dO.js","assets/pedirConferenciaDeCpf-BZjPQCUG.js","assets/pen-line-CI5hWiVa.js","assets/pencil-DgkKTyeV.js","assets/perguntas-Bic1ukDq.js","assets/phone-CQyz3fZd.js","assets/pill-DkzUICOV.js","assets/planos-CYwG7Yzd.js","assets/plus-Cl6jRV_z.js","assets/precos-DasnqQ4p.js","assets/presente-odXL7v-H.js","assets/printer-CcHlMW_s.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BZfxtPXk.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-Dh3VpJ62.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Cs0l-jsh.js","assets/saude-7r0syGUH.js","assets/search-CB34VDbi.js","assets/search-x-CW872ryj.js","assets/servidor-DcG_XsQs.js","assets/servidor-DeFhDrli.js","assets/servidor-uXNWt5ff.js","assets/sessao-BqoIb_Id.js","assets/share-2-Dtj3yndI.js","assets/share-C3D3H0cW.js","assets/shield-check-DajtKHKI.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D8cFyjeS.js","assets/smartphone-X68ON9_c.js","assets/src-4l1SQEss.js","assets/star-DbN5AyBJ.js","assets/stethoscope-CdnwCOGm.js","assets/store-BSvoGJCn.js","assets/tag-BVywuRI4.js","assets/tipos-BjnhuzXN.js","assets/transicao-Dl_7brAn.js","assets/trash-Ckp3FLXY.js","assets/ufs-CNOcWzD_.js","assets/upload-DlttPzxA.js","assets/useLocais-bfHbUBVe.js","assets/user-plus-CaK_UBLd.js","assets/x-nJdIqEZT.js","assets/xlsx-Cq9cFSVh.js"];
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
