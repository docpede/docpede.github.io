// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "f74fe0041837";
const ARQUIVOS = ["assets/AceiteDeTelemedicina-DD1dE-aV.js","assets/AreaDaEquipe-VNkjpeDs.js","assets/Avatar-_mZzndA4.js","assets/AvisoDeAtraso-BGgH9uq9.js","assets/AvisoDeMensagem-BNs6qiNg.js","assets/BioDoMedico-CVxKpNH0.js","assets/BlocoConferir-OXtIDu_X.js","assets/CaixaDePresente-C5y7kbxE.js","assets/Campo-A0jv58Pr.js","assets/CampoRemedio-Blw7qh6C.js","assets/CartaoDeAvisos-CgiC8P_U.js","assets/CartaoVisual-Q2AWxYmy.js","assets/Contador-DCEdStz4.js","assets/Diagnosticos-as6wHWNt.js","assets/EditorDeDias-DqopTul2.js","assets/EquipeDaClinica-C0tQhu3k.js","assets/Etapas-EuVnHnYn.js","assets/FaixaDaSemana-BnEjvNWS.js","assets/FichaDoPedido-BDEXOEyX.js","assets/Folha-C1YaLU4h.js","assets/FolhaCid-DN1BmNAl.js","assets/FolhaDesenhada-CO99GEZb.js","assets/FolhaDoGoogle-d9k5sYSG.js","assets/FolhaDocumento-Usah1wov.js","assets/FormularioDaAnamnese-Bqgp8leG.js","assets/Graficos-DsxNVHTj.js","assets/IconesDoMenu-DK9n5YI7.js","assets/InicioDoConsultorio-CzjAU22T.js","assets/Interruptor-CHqMM780.js","assets/IrParaOPainel-K33CzoWE.js","assets/JanelaDaAjuda-BR3ZR4XI.js","assets/LinkDireto-Cv77lVwa.js","assets/Lipetto-C_z7F3kU.js","assets/MarcaPassoAPasso-CLTT9rY2.js","assets/MemedPassoAPasso-B_1w0igO.js","assets/MolduraDeEntrada-ChWm2sOA.js","assets/MolduraDoPasso-D628njsC.js","assets/MolduraPainel-DR5sYmAi.js","assets/PaginaAcompanhamento-BL_PZUEf.js","assets/PaginaAcompanhar-BR8nofdH.js","assets/PaginaAgenda-BjVYB8_O.js","assets/PaginaAjuda-DrpreOql.js","assets/PaginaAmostra-UdN3O6FA.js","assets/PaginaAnamnese-CALggILW.js","assets/PaginaAnamneseGeral-BKNAoPuB.js","assets/PaginaAssinar-Cel3A_xv.js","assets/PaginaAssinatura-DSFNkFFs.js","assets/PaginaBio-NFQP2Lue.js","assets/PaginaCadastro-BkS0zyW0.js","assets/PaginaCalculadoras-B6uOnMxU.js","assets/PaginaCodigo-n-XgIrgd.js","assets/PaginaCompartilhados-BVitMuzo.js","assets/PaginaConfiguracoes-B7EuT00s.js","assets/PaginaConvite-ByekOX_f.js","assets/PaginaCriarConta-BYCD_xNa.js","assets/PaginaDoMemed-DLMW90vU.js","assets/PaginaEntrar-Bojtworv.js","assets/PaginaEquipe-B2U5JD5v.js","assets/PaginaEsqueciSenha-DE7aV8Ju.js","assets/PaginaExcluirConta-DVcKdYUy.js","assets/PaginaFarmacia-XEZ0colO.js","assets/PaginaHoje-DOEckueE.js","assets/PaginaImprimirFicha-CGvZ1Jo6.js","assets/PaginaImprimirRelatorio-DIJH21e6.js","assets/PaginaInicio-B4kg8NBz.js","assets/PaginaInstalar-Doe6FIai.js","assets/PaginaLocais-Dn1qQfIp.js","assets/PaginaMarca-BsttH6Ll.js","assets/PaginaMeuCadastro-DY9oDyVb.js","assets/PaginaMeusPedidos-D323dICq.js","assets/PaginaModeloAnamnese-CYaY7Aec.js","assets/PaginaModulos-ChXpC3K0.js","assets/PaginaNatal-DTtvso7e.js","assets/PaginaNovaClinica-CIWtl_Pb.js","assets/PaginaNovaEvolucao-B_zwFF2X.js","assets/PaginaNovaSenha-DgshEK8A.js","assets/PaginaNovoPedido-DW9qS2MZ.js","assets/PaginaPaciente-CuE7-org.js","assets/PaginaPacientes-jmw3zBrc.js","assets/PaginaPedido-DVRIQM72.js","assets/PaginaPlano-DJjwVFwG.js","assets/PaginaPrimeiroAcesso-B67mz-uk.js","assets/PaginaQuadro-BGRXzelH.js","assets/PaginaRecebimentos-B3HKnuAu.js","assets/PaginaRelatorios-PQuN-cHD.js","assets/PaginaRenovar-k3jf4d6t.js","assets/PaginaRespostas-CdU167Es.js","assets/PaginaTestarGratis-icui3XZ0.js","assets/PaginaVisaoDaClinica-u4OnZHNr.js","assets/PassoDoCodigo-o3mndgEk.js","assets/PedidoDeTeste-DFP3a-tb.js","assets/Pix-DiLjEaD4.js","assets/PlanoDaClinica-DV8rlGff.js","assets/PrecoDoRemedio-DT1YjlQ4.js","assets/QuemIndicou-DezQZY5Z.js","assets/Recorte-SmteRvH-.js","assets/Renovacoes-CXBCd8zz.js","assets/SeletorDeArquivos-BmPv6q-p.js","assets/SeletorDeTema-DtjhAICI.js","assets/Tutor-CM40bNbT.js","assets/WhatsappConfirmado-BYRNlz9Y.js","assets/_virtual_textos-da-tela-Bq0wf7-r.js","assets/acesso-D7Vyw54P.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-B2uNTTVs.js","assets/arrow-down-DXNC_82U.js","assets/arrow-left-nrszTfv2.js","assets/arrow-right-BRAAwYio.js","assets/arrow-up-6MxDUu2K.js","assets/arrow-up-right-COESi4Y_.js","assets/at-sign-DFx3zSLG.js","assets/badge-check-HODCxGNk.js","assets/ban-BKEoblly.js","assets/bell-Coc5PiG1.js","assets/bell-ring-xx6r2c5v.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-D2fAIqIY.js","assets/busca-CgxWCx41.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-B1xC4yml.js","assets/cadeado-BUHcMwv6.js","assets/calendar-check-2-VuSD5EWQ.js","assets/calendar-clock-ie81xX_l.js","assets/calendar-plus-BA9sIUSO.js","assets/caminhoNeutro-BTDmMJzf.js","assets/caminhos-ZxjCtMfJ.js","assets/check-BwI1RHir.js","assets/check-check-shyXCEP4.js","assets/chevron-right-D0Bw-uEf.js","assets/chevron-up-BijRry0j.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-DTHLGdoR.js","assets/clock-E1ByX3H_.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CxKScMyH.js","assets/consultas-DjVz4OiT.js","assets/consultorio-Dfj2iRPe.js","assets/consultorio-dfC4kAR7.js","assets/convite-DB70AXrR.js","assets/copy-Cp27roDO.js","assets/cores-sugeridas-KwadWl-p.js","assets/credit-card-3wcPBUn2.js","assets/dados-B2C2RC09.js","assets/dados-B5wkyjtF.js","assets/dados-BG9--0o0.js","assets/dados-Bg88lxey.js","assets/dados-C6vZxZU3.js","assets/dados-Tyr-ahk_.js","assets/dados-rfsAINAc.js","assets/dados-tj6-AC_n.js","assets/dados-uc8iLbmc.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BEl0t0Nu.js","assets/documentosDoAparelho-U_GttezN.js","assets/download-BRkHPafX.js","assets/duasEtapas-vPkqaX6u.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DFBo3C_o.js","assets/escalas-u5i24vjB.js","assets/exportar-B5829qyj.js","assets/exportar-KTeR3ozS.js","assets/external-link-A4GVIcml.js","assets/eye-BlfiJYFy.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-B-QMdzUi.js","assets/file-pen-line-Chv4V4ZK.js","assets/file-spreadsheet-Bjo3BUyR.js","assets/file-text-BPh9dh3j.js","assets/file-up-BgkR2vtK.js","assets/flask-conical-Z_TZI_Ro.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-TAK5uqAR.js","assets/foto-DXyMpRkQ.js","assets/gift-5H_X85of.js","assets/guardas-BQbgJrVG.js","assets/headphones-BXWzG-GQ.js","assets/hoje-o2UoSMqb.js","assets/image-DnOGt0wT.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DsFiQDQw.js","assets/inbox-ps1sVYmM.js","assets/index-CLzytf0Z.css","assets/index-Ddw_SeyQ.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Cat6Zb40.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-D7bE47TS.js","assets/licenca-BzD8ffQW.js","assets/link-1DoEinYw.js","assets/link-horizontal-B4ZL645V.js","assets/linkDoPaciente-Bvi2EDNu.js","assets/list-checks-BSZ_B2Bt.js","assets/lock-CdAdMc1Q.js","assets/lock-keyhole-B5ZU8WMW.js","assets/map-pin-BoQY7zV4.js","assets/marca-no-documento-DlSf3C57.js","assets/marcaNoPainel-CbGCMWSI.js","assets/memedAtivo-BtRX-ZSh.js","assets/message-circle-CTaZff_6.js","assets/message-square-text-CvNmIiH6.js","assets/minus-CcIASH2E.js","assets/modulo-AseOS8Tx.js","assets/notebook-pen-DzTd3Vs2.js","assets/origem-B_NhcF9d.js","assets/party-popper-D00mHY3E.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-BtSVIybp.js","assets/pedirMedicaoDoCadastro-CZgLSRgd.js","assets/pen-line-DFgWT78w.js","assets/pencil-DMSGfO8x.js","assets/perguntas-Bic1ukDq.js","assets/phone-BdYb3qMd.js","assets/pill-nb_trmHo.js","assets/planos-CYwG7Yzd.js","assets/play-eFKUnD6u.js","assets/plus-BFgfmxa1.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-CI9XTK3d.js","assets/printer-la5de2EA.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DtFrPGe1.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-XC2IX3Du.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-DAVrrH2e.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-C5eur7j5.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-Bzqj0Tm9.js","assets/search-x-BTDpmmVQ.js","assets/servidor-BXCjLsNp.js","assets/servidor-C8A-_YkZ.js","assets/servidor-CjTFhzBU.js","assets/servidor-Cp5RL374.js","assets/servidor-D-BC670R.js","assets/servidor-DffHAXXk.js","assets/share-2-C-PT__Iq.js","assets/share-6W57RvSb.js","assets/shield-check-BDfmYFkW.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DUfSIVh2.js","assets/smartphone-BhvvVBFZ.js","assets/sparkles-DltRlH5V.js","assets/square-DwFgqiAd.js","assets/src-BKyCs5N8.js","assets/star-DKyTcfKr.js","assets/stethoscope-CFqyVLhw.js","assets/store-Ba8ivq1f.js","assets/tag-Dz1o0hqA.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-B2rRyvtE.js","assets/trash-BbEI3Vco.js","assets/ufs-CNOcWzD_.js","assets/upload-CU_YXY-Q.js","assets/useDigitando-CIhHL62j.js","assets/useLocais-B_0nggjk.js","assets/useNomeDaTela-qKmtVtBX.js","assets/user-plus-y4X37fP6.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/x-BgiiH1Q3.js","assets/xlsx-Cq9cFSVh.js"];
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
