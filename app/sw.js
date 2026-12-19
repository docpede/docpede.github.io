// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "5c5ed05ea325";
const ARQUIVOS = ["assets/AreaDaEquipe-D4qL48YY.js","assets/Avatar-UShGzbR6.js","assets/AvisoDeAtraso-C1AI8Aq4.js","assets/BioDoMedico-T4xmMw9M.js","assets/BlocoConferir-Bw4FshNe.js","assets/CaixaDePresente-B6gLK9q_.js","assets/Campo-bKh8pz-C.js","assets/CartaoDeAvisos-BpgX5k0y.js","assets/CartaoVisual-DMXuotUJ.js","assets/Contador-CvCPFVZU.js","assets/EditorDeDias-DskLXKmO.js","assets/EquipeDaClinica-acrE364q.js","assets/Etapas-BksmJysV.js","assets/FaixaDaSemana-LvUulLhd.js","assets/FichaDoPedido-CPej1-pW.js","assets/Folha-ClN0n0e0.js","assets/FolhaDoGoogle-B4zZYTW0.js","assets/FolhaDocumento-DR2t88-v.js","assets/FormularioDaAnamnese-CulgZkYt.js","assets/Graficos-CntrM9dz.js","assets/IconesDoMenu-Df-mjKRb.js","assets/InicioDoConsultorio-CjOUx_yb.js","assets/Interruptor-CTDP9Nhb.js","assets/IrParaOPainel-C_S068i1.js","assets/JanelaDaAjuda-Dx0gSs16.js","assets/LinkDireto-D00aH1nz.js","assets/MarcaPassoAPasso-BMu9uXa5.js","assets/MolduraDeEntrada-BRHSkM6b.js","assets/MolduraDoPasso-DiqgIuIn.js","assets/MolduraPainel-Dz8pb4W1.js","assets/PaginaAcompanhamento-B95AfRE4.js","assets/PaginaAcompanhar-i4h-P1Z1.js","assets/PaginaAgenda-D-3cSz6o.js","assets/PaginaAjuda-DEHmbT5F.js","assets/PaginaAmostra-ClPLVLR-.js","assets/PaginaAnamnese-NNvpsXIB.js","assets/PaginaAnamneseGeral-BeTAl-2k.js","assets/PaginaAssinar-BAfI3esV.js","assets/PaginaBio-B56zWi4k.js","assets/PaginaCadastro-qx-slVpF.js","assets/PaginaCalculadoras-CcDD4KB4.js","assets/PaginaCodigo-FmlaBiih.js","assets/PaginaCompartilhados-DtMz6-tp.js","assets/PaginaConfiguracoes-Do2tTX39.js","assets/PaginaConvite-0IpFkCV9.js","assets/PaginaCriarConta-ChBgAbdP.js","assets/PaginaDoMemed-BMA5ccaP.js","assets/PaginaEntrar-CZO_XbxH.js","assets/PaginaEquipe-D8m-YJKN.js","assets/PaginaEsqueciSenha-DL1_HVmk.js","assets/PaginaExcluirConta-CTWNXE6k.js","assets/PaginaFarmacia-B8qmB4j5.js","assets/PaginaHoje-B0iQ6Gf3.js","assets/PaginaImprimirFicha-awYGJ1Bv.js","assets/PaginaImprimirRelatorio-B-_IkdRn.js","assets/PaginaInicio-CLBbqhkB.js","assets/PaginaInstalar-s65joqKi.js","assets/PaginaLocais-D8J0ab0l.js","assets/PaginaMarca-DyqulNhY.js","assets/PaginaMeuCadastro-CLqud6Zk.js","assets/PaginaMeusPedidos-Cfec2LqN.js","assets/PaginaModeloAnamnese-CaTDA9Hx.js","assets/PaginaNatal-CttfxqzE.js","assets/PaginaNovaClinica-BGlK4TOk.js","assets/PaginaNovaEvolucao-CdaRHKJ_.js","assets/PaginaNovaSenha-BA1RTdUk.js","assets/PaginaNovoPedido-B3PekzjW.js","assets/PaginaPaciente-DAelPHpv.js","assets/PaginaPacientes-D9-5mI_t.js","assets/PaginaPedido-C284qWy1.js","assets/PaginaPlano-Dgy11hdW.js","assets/PaginaPrimeiroAcesso-CmEgWrQ8.js","assets/PaginaQuadro-CknaFK9M.js","assets/PaginaRecebimentos-B9T2fgEN.js","assets/PaginaRelatorios-Dy_3n4EW.js","assets/PaginaRespostas-CAaPC2TK.js","assets/PaginaTestarGratis-B1YoMpDg.js","assets/PaginaVisaoDaClinica-DO1mvUzr.js","assets/PassoDoCodigo-BD1HGrIw.js","assets/Pix-Bk-YOPXS.js","assets/PlanoDaClinica-B0BS3zk5.js","assets/PrecoDoRemedio-CVTuDhvf.js","assets/Recorte-BncU9uSE.js","assets/Renovacoes-CS1OFuFa.js","assets/ResultadoDaEscala-iAl_OjvX.js","assets/SeletorDeArquivos-oVHKm8Lh.js","assets/SeletorDeTema-CexN0ATg.js","assets/acesso-D-5hZTzg.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-C62yLNLc.js","assets/arrow-left-CxGLWgLg.js","assets/arrow-right-DcxlfJ1u.js","assets/arrow-up-CnxsM-FW.js","assets/arrow-up-right-DWEGPaad.js","assets/badge-check-D223vyDp.js","assets/bell-ring-DhS6U5IR.js","assets/browser-Dj0MFofn.js","assets/building-complex-mTK0Yqhk.js","assets/busca-BM28JOfu.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CBCgFGg0.js","assets/cadeado-BZmUHGQX.js","assets/calendar-check-2-ByDoG4Lr.js","assets/calendar-plus-DTffHGEm.js","assets/caminhoNeutro-BZjTkf6o.js","assets/check-BqssWGDs.js","assets/check-check-Buxyqv0s.js","assets/chevron-right-CMQ8aVaX.js","assets/clipboard-list-Bw5SZ-sW.js","assets/clock-C6Xk-rwq.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-voFtfyND.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BDxiTRiA.js","assets/consultorio-DDp-abri.js","assets/convite-BS8Pi4tL.js","assets/copy-BZYZN_Uo.js","assets/cores-sugeridas-Q_SwooOj.js","assets/credit-card-Bwh3uNRV.js","assets/dados-BSfMLNbi.js","assets/dados-BxAMXdh6.js","assets/dados-C9kEmRNW.js","assets/dados-CUbUM81a.js","assets/dados-DNcKT3N3.js","assets/dados-DvIfZzhi.js","assets/dados-Dx6EUOou.js","assets/dados-LLpYQmlk.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CVoDRNTF.js","assets/documentosDoAparelho-EXvWoLI3.js","assets/download-DJwxqB5R.js","assets/duasEtapas-BG8c-RsU.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-q3hSS3LH.js","assets/escalas-u5i24vjB.js","assets/exportar-B57UDfIC.js","assets/exportar-BjBqUYfe.js","assets/external-link-CzFmL_qW.js","assets/eye-off-X3oSjSsF.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-BsNHsyKL.js","assets/file-text-k_D4inGg.js","assets/flask-conical-Bfja45gE.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BFFbUIC4.js","assets/gift-tGH6ahja.js","assets/guardas-Bec5YVkV.js","assets/headphones-mMOSUBFD.js","assets/hoje-o2UoSMqb.js","assets/image-BqnqjZKf.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-DEsTJhRA.js","assets/index-Bqf_SaDp.css","assets/index-BxnG21Ty.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-gtYtTSOt.js","assets/liberado-CQtAHNpA.js","assets/licenca-inHoOVF-.js","assets/link-1DoEinYw.js","assets/link-horizontal-CiMb2ToQ.js","assets/linkDoPaciente-BX3MRoZy.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lock-2CqfNup3.js","assets/lock-keyhole-tx1UUjTg.js","assets/map-pin-a0fSI_ZV.js","assets/marcaNoPainel-Bsr9lwgf.js","assets/message-circle-Bxk06i60.js","assets/message-square-text-gdhwyBS-.js","assets/minus-DzQhzTwG.js","assets/modulo-ClUANNu9.js","assets/notebook-pen-CORNh0aQ.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-CAgKoZmA.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BDv_deJK.js","assets/pencil-y3hsLfKO.js","assets/perguntas-Bic1ukDq.js","assets/phone-DymRrbFR.js","assets/pill-N9OEGFsP.js","assets/planos-CYwG7Yzd.js","assets/plus-CtzzLGxk.js","assets/precos-DasnqQ4p.js","assets/presente-wphpu-Ka.js","assets/printer-BKOwv8Da.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Dsg_o1J0.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/regras-lDdQsgDO.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DQ9qkK0Q.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-BubNpacI.js","assets/search-x-CkDwi5xs.js","assets/servidor-BurjH7x3.js","assets/servidor-BwbJmDwb.js","assets/servidor-CIDEXpPV.js","assets/servidor-cIgYRoR3.js","assets/sessao-qJOHCwVe.js","assets/share-2-B4lc-FbX.js","assets/share-DmCBiptZ.js","assets/shield-check-SeUKZfs7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D27SgAyU.js","assets/smartphone-Dm8UaX9T.js","assets/square-Cd78l4pU.js","assets/src-Due69Nsi.js","assets/star-B-kJq-zm.js","assets/stethoscope-C1z-utz4.js","assets/store-sMg07479.js","assets/supabase-CbZLGV3Y.js","assets/tag-eQ1pifh-.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-Cj6iUM26.js","assets/trash-5fA-JGWp.js","assets/ufs-CNOcWzD_.js","assets/upload-gKwpnH63.js","assets/useDigitando-CH0qBsXf.js","assets/useLocais-DmsHWTs_.js","assets/useNovidades-CiXFPSwm.js","assets/user-plus-Bj1-oteE.js","assets/x-CEw5vFUn.js","assets/xlsx-Cq9cFSVh.js"];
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
