// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "2e2c14bbd8c8";
const ARQUIVOS = ["assets/AreaDaEquipe-bFKZnsjc.js","assets/Avatar-Byb_0HZQ.js","assets/AvisoDeAtraso-D5DXEiKk.js","assets/AvisoDeMensagem-B3v2hIPF.js","assets/BioDoMedico-YPvMFQg7.js","assets/BlocoConferir-BbVo-DyE.js","assets/CaixaDePresente-BFf_vu8U.js","assets/Campo-cCN3VFhj.js","assets/CampoRemedio-DQc8cPhf.js","assets/CartaoDeAvisos-BP95-J3b.js","assets/CartaoVisual-Ckl4m2hX.js","assets/Contador-CK16pDBJ.js","assets/Diagnosticos-wJtocuTD.js","assets/EditorDeDias-BvDLKqFl.js","assets/EquipeDaClinica-Dz0tp22Z.js","assets/Etapas-CfcF7053.js","assets/FaixaDaSemana-Dtyx-abI.js","assets/FichaDoPedido-Dc9q_QTV.js","assets/Folha-DMx_pa7C.js","assets/FolhaCid-FUPCA4iN.js","assets/FolhaDesenhada-PUiakh0C.js","assets/FolhaDoGoogle-CZloQxQB.js","assets/FolhaDocumento-DhN6oE_B.js","assets/FormularioDaAnamnese-DqKwyMdO.js","assets/Graficos-7OI409px.js","assets/IconesDoMenu-fadyrAG1.js","assets/InicioDoConsultorio-B5AtupTM.js","assets/Interruptor-DLPalttS.js","assets/IrParaOPainel-BDeMJFcR.js","assets/JanelaDaAjuda-CBt5yXhp.js","assets/LinkDireto-BvFbMTk-.js","assets/Lipetto-D2zcgvVy.js","assets/MarcaPassoAPasso-DSuoR7V_.js","assets/MemedPassoAPasso-CnojdILm.js","assets/MolduraDeEntrada-Dm62QVCe.js","assets/MolduraDoPasso-GNliOXgL.js","assets/MolduraPainel-BpIjpjeq.js","assets/PaginaAcompanhamento-klJXY_T2.js","assets/PaginaAcompanhar-CoHypdws.js","assets/PaginaAgenda-CRSOTmQI.js","assets/PaginaAjuda-DmGz5uJf.js","assets/PaginaAmostra-hVm-jRjq.js","assets/PaginaAnamnese-DQN93QMq.js","assets/PaginaAnamneseGeral-DSRSwUTo.js","assets/PaginaAssinar-DCWN9MDa.js","assets/PaginaAssinatura-P7mkERoN.js","assets/PaginaBio-B2qri5Js.js","assets/PaginaCadastro-doxI9WiB.js","assets/PaginaCalculadoras-Dc8xX8mJ.js","assets/PaginaCodigo-CEpnY20s.js","assets/PaginaCompartilhados-Cx_r8W2T.js","assets/PaginaConfiguracoes-2sdI-HdG.js","assets/PaginaConvite-FthSkP92.js","assets/PaginaCriarConta-CukFXPcI.js","assets/PaginaDoMemed-B6-fn_3R.js","assets/PaginaEntrar-Bnl__dlV.js","assets/PaginaEquipe-CESfx-KB.js","assets/PaginaEsqueciSenha-D8uqMHFU.js","assets/PaginaExcluirConta-xlIycbkj.js","assets/PaginaFarmacia-CBID-kR2.js","assets/PaginaHoje-Gmq49lBj.js","assets/PaginaImprimirFicha-tSe-0po0.js","assets/PaginaImprimirRelatorio-VOiJEi50.js","assets/PaginaInicio-1j7W6tkR.js","assets/PaginaInstalar-HDI5UD6p.js","assets/PaginaLocais-XL2eUsdw.js","assets/PaginaMarca-BCnFty2S.js","assets/PaginaMeuCadastro-DNFfUscJ.js","assets/PaginaMeusPedidos-BBVfqt60.js","assets/PaginaModeloAnamnese-DrLny_Fj.js","assets/PaginaModulos-D4f2fgVZ.js","assets/PaginaNatal-mW9IC21U.js","assets/PaginaNovaClinica-D8VSPx5t.js","assets/PaginaNovaEvolucao-L0H_0PZo.js","assets/PaginaNovaSenha-rby9Z03g.js","assets/PaginaNovoPedido-CCZND2QI.js","assets/PaginaPaciente-D71LJ7fv.js","assets/PaginaPacientes-Dq02Dqnl.js","assets/PaginaPedido-BmFhvHHy.js","assets/PaginaPlano-K3h5blGf.js","assets/PaginaPrimeiroAcesso-Dh1jDm5A.js","assets/PaginaQuadro-BY6nfY3s.js","assets/PaginaRecebimentos-Lm2HsGKW.js","assets/PaginaRelatorios-5m-dPJzj.js","assets/PaginaRespostas-D7ZhDvS4.js","assets/PaginaTestarGratis-Dz8bppYl.js","assets/PaginaVisaoDaClinica-4c_sTI_9.js","assets/PassoDoCodigo-66Ew-eI-.js","assets/PedidoDeTeste--9-7xL8p.js","assets/Pix-DPa69OnX.js","assets/PlanoDaClinica-CxYdnKr5.js","assets/PrecoDoRemedio-BmmulbSs.js","assets/QuemIndicou-BE1tFTjH.js","assets/Recorte-DFs1xlFX.js","assets/Renovacoes-Ba5deKSj.js","assets/SeletorDeArquivos-DZJB93bQ.js","assets/SeletorDeTema-1ZI1-OKY.js","assets/Tutor-DO-L3TN_.js","assets/WhatsappConfirmado-rQMozjjs.js","assets/_virtual_textos-da-tela-BlIkfCxe.js","assets/acesso-C-ggZo2y.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Dfm1dl4q.js","assets/arrow-down-DMbf_iU3.js","assets/arrow-left-DJO_Sgfz.js","assets/arrow-right-Dl6yZ0JQ.js","assets/arrow-up-B1n3-GVH.js","assets/arrow-up-right-ByVmuYoU.js","assets/at-sign-8fqlLuCJ.js","assets/badge-check-rxCNeqe7.js","assets/ban-BYxf2ejJ.js","assets/bell--7Sqbzsx.js","assets/bell-ring-Bx3w-M7y.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-B3gfUh9F.js","assets/busca-CWWpysz5.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CL2Myz9o.js","assets/cadeado-C_LHmL-j.js","assets/calendar-check-2-DL4Q0SR6.js","assets/calendar-plus-B_HTr5tr.js","assets/caminhoNeutro-CAYExEc9.js","assets/caminhos-CGq4glcF.js","assets/check-CzA1IdTm.js","assets/check-check-CNIfKXP0.js","assets/chevron-right-SnKCl3Db.js","assets/chevron-up-Q-SRnXMt.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-BV1GV7IZ.js","assets/clock-lKF1hRlG.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B6CChubl.js","assets/consultas-kMi-knUK.js","assets/consultorio-BXpXFgCT.js","assets/consultorio-DDB5dj_3.js","assets/convite-Di8EmwfV.js","assets/copy-D6LEbbmC.js","assets/cores-sugeridas-CHTJS-a5.js","assets/credit-card-B82v2ehh.js","assets/dados-BRSX-pFd.js","assets/dados-BTk-O_cM.js","assets/dados-Bm2R2APS.js","assets/dados-BpsPEv1n.js","assets/dados-CVF5S9e5.js","assets/dados-DJKrc4dc.js","assets/dados-DQp2ylvJ.js","assets/dados-DaQnkC87.js","assets/dados-J9_90b1K.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-NKHVnUqE.js","assets/documentosDoAparelho-nCaeU36K.js","assets/download-D2TLNCxE.js","assets/duasEtapas-BrmCe64j.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-FBnu4Aq4.js","assets/escalas-u5i24vjB.js","assets/exportar-CaigUshO.js","assets/exportar-V48kWzlW.js","assets/external-link-Cj4Ovm3N.js","assets/eye-BScK2xF5.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D7f6bSrK.js","assets/file-pen-line-BVSGCDSd.js","assets/file-spreadsheet-j6II2gbO.js","assets/file-text-B-rUGCny.js","assets/file-up-gcr3p1VS.js","assets/flask-conical-GPP_JRIA.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CBoCSFEg.js","assets/formulario-CpxEOP48.js","assets/foto-D0k2P1HJ.js","assets/gift-h_OLLELR.js","assets/guardas-l_atunTb.js","assets/headphones-BWIW3e1q.js","assets/hoje-o2UoSMqb.js","assets/image-pjt4KqOj.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CY6rgBr2.js","assets/inbox-UoYbWkbQ.js","assets/index-BAkaaG9V.js","assets/index-DD1MB07w.css","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-D-dTidR6.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-riqRjxEP.js","assets/licenca-eop1jIHi.js","assets/link-1DoEinYw.js","assets/link-horizontal-_4y3Lpmv.js","assets/linkDoPaciente-CklDKzQa.js","assets/list-checks-Bcq-2BxD.js","assets/lock-CMfEp7Vv.js","assets/lock-keyhole-DXteuG12.js","assets/map-pin-DIRr-1hW.js","assets/marca-no-documento-CLXNE3VY.js","assets/marcaNoPainel-DlKtOkqu.js","assets/memedAtivo-CQUkp6dx.js","assets/message-circle-DDmmIpHF.js","assets/message-square-text-BnB5sbMn.js","assets/minus-CRnhwmDr.js","assets/modulo-D_J4Sh0u.js","assets/notebook-pen-Cz_UFwsU.js","assets/origem-B_NhcF9d.js","assets/party-popper-CGOJmp39.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-ff63_ycE.js","assets/pedirMedicaoDoCadastro-BsEH81Ng.js","assets/pen-line-CkQ4N7cQ.js","assets/pencil-CrmkLILr.js","assets/perguntas-Bic1ukDq.js","assets/phone-C7oDaOMu.js","assets/pill-CkKkSbiO.js","assets/planos-CYwG7Yzd.js","assets/play-CGvwY7cM.js","assets/plus-CepY-Td6.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-C6UWEkO4.js","assets/printer-V4GkgaMq.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-ieWKNTC9.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-Ct602MgS.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-CalPRyZj.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DnMRl88I.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-e9g-UI-i.js","assets/search-x-lXU-4noh.js","assets/servidor-CAkRgik4.js","assets/servidor-CiDuRYGq.js","assets/servidor-Cs5GD-bE.js","assets/servidor-D0YIe74F.js","assets/servidor-DcRwDDW6.js","assets/servidor-hvHU8JDC.js","assets/share-2-BcuvycsH.js","assets/share-CtfaTnq7.js","assets/shield-check-Ddk-OUN5.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CxhhBo4D.js","assets/smartphone-3FKoUa2L.js","assets/sparkles-BL6_g64-.js","assets/square-CJ9LKzZP.js","assets/src-CywWzrF1.js","assets/star-DIpinC6O.js","assets/stethoscope-D9i1Ce2P.js","assets/store-DVvQUA3b.js","assets/tag-B4aKBpEk.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DuyVEbsY.js","assets/trash-C-1ex6ar.js","assets/ufs-CNOcWzD_.js","assets/upload-NfmEDkRy.js","assets/useDigitando-CgXNUD2d.js","assets/useLocais-C9LOss-n.js","assets/useNomeDaTela-BZ0GZ_-O.js","assets/user-plus-DrBhRbh7.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/x-BRXodPhp.js","assets/xlsx-Cq9cFSVh.js"];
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
