// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "6f725f548dc9";
const ARQUIVOS = ["assets/AreaDaEquipe-Bdsgy7B0.js","assets/Avatar-cp6R6NI3.js","assets/AvisoDeAtraso-CJOLVbbR.js","assets/AvisoDeMensagem-qaB82O4T.js","assets/BioDoMedico-CZzFNPkW.js","assets/BlocoConferir-BeI0kFGD.js","assets/CaixaDePresente-DbFPcsPT.js","assets/Campo-4gaz3Aq4.js","assets/CartaoDeAvisos-CGlvpj8h.js","assets/CartaoVisual-DiJAJPfV.js","assets/Contador-B9UuKR5G.js","assets/Diagnosticos-D8dw9hpQ.js","assets/EditorDeDias-0d4_BoXo.js","assets/EquipeDaClinica-O0NcRd26.js","assets/Etapas-BEo94TfN.js","assets/FaixaDaSemana-D1SYX0kV.js","assets/FichaDoPedido-CmjBAyDs.js","assets/Folha-BZRAMfgd.js","assets/FolhaCid-DK0RYwoT.js","assets/FolhaDoGoogle-CXhboO4f.js","assets/FolhaDocumento-RcZa3hm2.js","assets/FormularioDaAnamnese-C3U-j4Su.js","assets/Graficos-CHNhKhn1.js","assets/IconesDoMenu-B9MvX7AJ.js","assets/InicioDoConsultorio-zVUZkRZW.js","assets/Interruptor-D5MKRVX9.js","assets/IrParaOPainel-Dq6grxqW.js","assets/JanelaDaAjuda-le4jpvXu.js","assets/LinkDireto-KeDVwJZP.js","assets/Lipetto-Q1IsCzwh.js","assets/MarcaPassoAPasso-CUAanXPn.js","assets/MemedPassoAPasso-DLp82S2r.js","assets/MolduraDeEntrada-hxNuluBT.js","assets/MolduraDoPasso-C6ppWAyO.js","assets/MolduraPainel-B5lg0Uwr.js","assets/PaginaAcompanhamento-BtsSQ42d.js","assets/PaginaAcompanhar-CR-KCcwq.js","assets/PaginaAgenda-D7q0kt30.js","assets/PaginaAjuda-BvMDVRyH.js","assets/PaginaAmostra-OZ0aymr9.js","assets/PaginaAnamnese-4Gf28X_a.js","assets/PaginaAnamneseGeral-C7h3hT4l.js","assets/PaginaAssinar-C6Sxaivc.js","assets/PaginaBio-dlzbDPG3.js","assets/PaginaCadastro-BWo5Lrp4.js","assets/PaginaCalculadoras-BwLbyEam.js","assets/PaginaCodigo-re62PSf5.js","assets/PaginaCompartilhados-CaPLZ-R6.js","assets/PaginaConfiguracoes-B8J0faD7.js","assets/PaginaConvite-C2S6XM_C.js","assets/PaginaCriarConta-CCdiXucK.js","assets/PaginaDoMemed-CxuTeU5v.js","assets/PaginaEntrar-CQrHGFCc.js","assets/PaginaEquipe-EVE6_4jj.js","assets/PaginaEsqueciSenha-D6RGRW7p.js","assets/PaginaExcluirConta-DfikPU8v.js","assets/PaginaFarmacia-JmiJL2OZ.js","assets/PaginaHoje-zYdon7z6.js","assets/PaginaImprimirFicha-C5DvPF9B.js","assets/PaginaImprimirRelatorio-Dr2DhQ3M.js","assets/PaginaInicio-Belyd2Qp.js","assets/PaginaInstalar-DoJ0AW5H.js","assets/PaginaLocais-BxluxUD0.js","assets/PaginaMarca-DrujSysz.js","assets/PaginaMeuCadastro-5D6Qtjdg.js","assets/PaginaMeusPedidos-sq02SWct.js","assets/PaginaModeloAnamnese-CMS-QtYI.js","assets/PaginaModulos-Bt3-Q1u8.js","assets/PaginaNatal-Csx_Kj7t.js","assets/PaginaNovaClinica-DA7Awhxk.js","assets/PaginaNovaEvolucao-NonDaJzB.js","assets/PaginaNovaSenha-BAZlS91n.js","assets/PaginaNovoPedido-C-ZYX6Ys.js","assets/PaginaPaciente-DCwSWXz1.js","assets/PaginaPacientes-Nk7n--Uj.js","assets/PaginaPedido-CjsOlNEQ.js","assets/PaginaPlano-DXx65DLS.js","assets/PaginaPrimeiroAcesso-CkDT8CN1.js","assets/PaginaQuadro-BvPZLkIh.js","assets/PaginaRecebimentos-DENXgnhp.js","assets/PaginaRelatorios-BB_01Khg.js","assets/PaginaRespostas-xdqTzNv5.js","assets/PaginaTestarGratis-C2waMLQL.js","assets/PaginaVisaoDaClinica-DcIWtr9w.js","assets/PassoDoCodigo-BrfwotGU.js","assets/PedidoDeTeste-Dzki4gL3.js","assets/Pix-CJdyJ_jl.js","assets/PlanoDaClinica-CbKx-Xky.js","assets/PrecoDoRemedio-CvGPKjzf.js","assets/QuemIndicou-CEb8LSwf.js","assets/Recorte-Bsmp1wC8.js","assets/Renovacoes-DLEKdggk.js","assets/SeletorDeArquivos-B27YBo-j.js","assets/SeletorDeTema-DHRhuKtL.js","assets/Tutor-3XJOQjuh.js","assets/WhatsappConfirmado--8qaBswe.js","assets/_virtual_textos-da-tela-DatU5iKx.js","assets/acesso-DHkegg8f.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BzB47UJo.js","assets/arrow-down-3HHwif3b.js","assets/arrow-left-DmaotDYc.js","assets/arrow-right-DUnLca04.js","assets/arrow-up-BP41gfD_.js","assets/arrow-up-right-7yxtwiw9.js","assets/at-sign-kh2U5h5z.js","assets/badge-check-9NnMGpBH.js","assets/ban-BH2dXv1z.js","assets/bell-bsJ4CgD_.js","assets/bell-ring-DvyzA7Z1.js","assets/browser-Dj0MFofn.js","assets/building-complex-DGeelGg5.js","assets/busca-CriK1yQN.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BAo9_b1u.js","assets/cadeado-C9Pb6ewG.js","assets/calendar-check-2-BJPVWbzS.js","assets/calendar-plus-sSwUg344.js","assets/caminhoNeutro-_f4d7gn4.js","assets/caminhos-DJHBC4Dk.js","assets/check-BqUON3_d.js","assets/check-check-Bzk5rV1y.js","assets/chevron-right-Cl_soCR4.js","assets/chevron-up-CI_SckV8.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-BlheI3sx.js","assets/clock-mH6X94xQ.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C8WnoSjg.js","assets/consultas-ou0s6KgA.js","assets/consultorio-BzJJAgot.js","assets/consultorio-DPy1yQaF.js","assets/convite-DlYzfVnr.js","assets/copy-BW4KJh89.js","assets/cores-sugeridas-De9MbFRf.js","assets/credit-card-BeFMAu4L.js","assets/dados-B399Uss_.js","assets/dados-BkDCuwZ7.js","assets/dados-CV5fGOe4.js","assets/dados-CbF47wLJ.js","assets/dados-D2SlbwIX.js","assets/dados-DYG00S-J.js","assets/dados-DZXg0X8p.js","assets/dados-kyUM6FGh.js","assets/dados-u06MoZgL.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BHbzF2jO.js","assets/documentosDoAparelho-DDwbJEjg.js","assets/download-BVfuDIVk.js","assets/duasEtapas-kU6mxRy3.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DVGIA5V5.js","assets/escalas-u5i24vjB.js","assets/exportar-DcISxs7s.js","assets/exportar-DrNyxOJj.js","assets/external-link-C9cbieFv.js","assets/eye-CmnlsFuy.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-CVSz3299.js","assets/file-spreadsheet-CAipTil3.js","assets/file-text-CptP10oY.js","assets/file-up-D42vrAfg.js","assets/flask-conical-Co_dnKxx.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-OCzTdHQz.js","assets/foto-C2PqIl9J.js","assets/gift-B24HS3Fm.js","assets/guardas-UCtbsUpE.js","assets/headphones-BBGBdr4E.js","assets/hoje-o2UoSMqb.js","assets/image-RVxhTBkF.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DKwbVf0x.js","assets/inbox-DkXX4pEI.js","assets/index-9lTraijr.css","assets/index-BC-rMKd6.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DPihCB6R.js","assets/liberado-BwTBaUBL.js","assets/licenca-CBWdiZdn.js","assets/link-1DoEinYw.js","assets/link-horizontal-Q49MJBUN.js","assets/linkDoPaciente-D8AgZ4zI.js","assets/list-checks-Bt9ZpKrM.js","assets/lock-D_gZwhR-.js","assets/lock-keyhole-mVetCj7K.js","assets/map-pin-B3MBccGM.js","assets/marcaNoPainel-0P2AoeLU.js","assets/memedAtivo-DpS4rn06.js","assets/message-circle-Cwa2lNxn.js","assets/message-square-text-CZqQB6SM.js","assets/minus-CyxPsLEw.js","assets/modulo-DuqEpsOo.js","assets/notebook-pen-CyjnwsbH.js","assets/origem-B_NhcF9d.js","assets/party-popper-DFc5isI0.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-CsfGVevR.js","assets/pedirMedicaoDoCadastro-ljhY8Rtr.js","assets/pen-line-DO4MoZbY.js","assets/pencil-CYviI4sD.js","assets/perguntas-Bic1ukDq.js","assets/phone-DExOitI0.js","assets/pill-B3eE7lUM.js","assets/planos-CYwG7Yzd.js","assets/play-CusBVmh-.js","assets/plus-BcitV4Ou.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-yTuJBCM1.js","assets/printer-Dlj57fRc.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-B65RMU90.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-LToGnTbf.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-CD0_iPyJ.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CnKfL4Mq.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-DwmKBuaR.js","assets/search-x-DMS8dwPx.js","assets/servidor-DK1E18b5.js","assets/servidor-DuxuAI8K.js","assets/servidor-U4mAmq7v.js","assets/servidor-f_a3ibl3.js","assets/servidor-oJ37HLYM.js","assets/share-2-6nIdwI_z.js","assets/share-BFfvkApL.js","assets/shield-check-DIy5I5hH.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BF_sEBXn.js","assets/smartphone-B85SACCV.js","assets/sparkles-C-OuZDqP.js","assets/square-BJdAcHYS.js","assets/src-CrQayF6k.js","assets/star-C7q-v3bT.js","assets/stethoscope-CAv3Oajz.js","assets/store-FRK8DkqC.js","assets/tag-DyU541Qw.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-C8JN7rt6.js","assets/trash-CN1icro6.js","assets/ufs-CNOcWzD_.js","assets/upload-C1JKMc3C.js","assets/useDigitando-CMx1_2Lu.js","assets/useLocais-1NJCGksE.js","assets/useNomeDaTela-kzK8fTLJ.js","assets/user-plus-Dq5aYSQN.js","assets/x-N3uKL_JN.js","assets/xlsx-Cq9cFSVh.js"];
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
