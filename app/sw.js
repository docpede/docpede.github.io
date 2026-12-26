// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "799a6aeaef09";
const ARQUIVOS = ["assets/AreaDaEquipe-BG3GaSpd.js","assets/Avatar-BHIBLlUS.js","assets/AvisoDeAtraso-BWu3V0ZR.js","assets/AvisoDeMensagem-Bva4Jluf.js","assets/AvisoDoValor-DSwqmM4P.js","assets/BioDoMedico-CorikLfB.js","assets/BlocoConferir-CqVL904g.js","assets/CaixaDePresente-CGCFxw81.js","assets/Campo-DeWwLCe4.js","assets/CampoRemedio-BpBRcZZi.js","assets/CartaoDeAvisos-C-G4_L39.js","assets/CartaoDoVideo-DDLdGZv_.js","assets/CartaoVisual-DI9-32yU.js","assets/ChamarPorVideo-Cdyuv7_8.js","assets/Combinados-B1fNZt7y.js","assets/Contador-c36WC949.js","assets/Diagnosticos-b9rV__iN.js","assets/EditorDeDias-CNe__SzZ.js","assets/EntrarPeloWhatsapp-CiV_dPGn.js","assets/EquipeDaClinica-BuwsYfwe.js","assets/Etapas-DvLYXiQD.js","assets/FaixaDaSemana-IM4sm-WF.js","assets/FichaDoPedido-DUqJOHOH.js","assets/Folha-BpX9Gg4g.js","assets/FolhaAgendar-Hg1ANZMG.js","assets/FolhaCid-De8mHEc7.js","assets/FolhaDesenhada-n1rY8HkS.js","assets/FolhaDoGoogle-CI_XovLC.js","assets/FolhaDocumento-UJ0EDOSb.js","assets/FormularioDaAnamnese-CDKBtfFv.js","assets/Graficos-Ctl_xbkT.js","assets/IconesDoMenu-RfC269Zx.js","assets/InicioDoConsultorio-BeVSOwOF.js","assets/Interruptor-D9sFlRLl.js","assets/IrParaOPainel-BZeI7x2E.js","assets/JanelaDaAjuda-CWVp7sbW.js","assets/Legendas-CjVOpPmE.js","assets/LinkDireto-BeA42Itk.js","assets/LinkDoVideo-9aM6glbQ.js","assets/Lipetto-Dj4juM4v.js","assets/MarcaPassoAPasso-Csyxvgji.js","assets/MemedPassoAPasso-CFGE478F.js","assets/MolduraDeEntrada-Dwg-4HPA.js","assets/MolduraDoPasso-B5tCxNNm.js","assets/MolduraPainel-Bu_1kVcN.js","assets/PagarPeloWhatsapp-C7uH6WD4.js","assets/PaginaAcompanhamento-sOD1vkHL.js","assets/PaginaAcompanhar-D1x4Q1MD.js","assets/PaginaAgenda-CQKJzrPQ.js","assets/PaginaAjuda-D7t7v71g.js","assets/PaginaAmostra-CO4cAG_z.js","assets/PaginaAnamnese-CuuQiRdU.js","assets/PaginaAnamneseGeral-BBcEQZ8g.js","assets/PaginaAssinar-Dwsh5YkV.js","assets/PaginaAssinatura-C165wbpP.js","assets/PaginaBio-Cpwg1jm2.js","assets/PaginaCadastro-q-Qt7pRX.js","assets/PaginaCalculadoras-AWIiV2TB.js","assets/PaginaCodigo-BVjQ0hNN.js","assets/PaginaCompartilhados-CrLSJU1v.js","assets/PaginaConfiguracoes-C948SCuH.js","assets/PaginaConvite-o2xcxhU6.js","assets/PaginaCriarConta-Cwth2hPq.js","assets/PaginaDoMemed-Di2EvNrx.js","assets/PaginaDoVideo-D9C-Gjsf.js","assets/PaginaEntrar-BzXhKGTl.js","assets/PaginaEquipe-l4NdUleS.js","assets/PaginaEsqueciSenha-CfXYY7-o.js","assets/PaginaExcluirConta-Bg_4ck_Q.js","assets/PaginaFarmacia-Tdyom6ov.js","assets/PaginaHoje-B9sfSkLe.js","assets/PaginaImprimirFicha-DX5AU2Pr.js","assets/PaginaImprimirRelatorio-B_D4J12Y.js","assets/PaginaInicio-tIwtO4QC.js","assets/PaginaInstalar-DeIGMYD3.js","assets/PaginaLocais-CJ6uH_Lz.js","assets/PaginaMarca-D2vf55cL.js","assets/PaginaMeuCadastro-BPNvt5B4.js","assets/PaginaMeusPedidos-6LyI7xoW.js","assets/PaginaModeloAnamnese-_KixDGEm.js","assets/PaginaModulos-BpuR2HQu.js","assets/PaginaNatal-BogxaEHR.js","assets/PaginaNovaClinica-BUq4KuvX.js","assets/PaginaNovaEvolucao-CYnrnknF.js","assets/PaginaNovaSenha-YeFQLN-_.js","assets/PaginaNovoPedido-CuObWWbs.js","assets/PaginaPaciente-D3owb42a.js","assets/PaginaPacientes-CB2hvqnU.js","assets/PaginaPedido-CsYyhhUH.js","assets/PaginaPlano-pamzclSc.js","assets/PaginaPrimeiroAcesso-CMIY-rUe.js","assets/PaginaQuadro-Bq1kKQs9.js","assets/PaginaRecebimentos-C36Hq8Ph.js","assets/PaginaRelatorios-DZmE4DW9.js","assets/PaginaRenovar-Ha-OK-8H.js","assets/PaginaRespostas-BvC_8VkY.js","assets/PaginaTeleconsulta-BO_7o3xn.js","assets/PaginaTestarGratis-GIw5rFIp.js","assets/PaginaVideo-Dms-jbJz.js","assets/PaginaVisaoDaClinica-V_QBfffd.js","assets/PainelDeVideo-8v2Y_iQm.js","assets/PassoDoCodigo-C_ngZXGt.js","assets/PedidoDeTeste-Bs5BNvyQ.js","assets/Pix-DqUu-nny.js","assets/PixParaConferir-BVlv84Dn.js","assets/PlanoDaClinica-bs1IvOG1.js","assets/PrecoDoRemedio-9hY_jeJK.js","assets/QuemIndicou-DLEQdav_.js","assets/Recorte-Du8f3Hpn.js","assets/Renovacoes-BdiKLv8p.js","assets/SalaAberta-D-nejxgK.js","assets/SeletorDeArquivos-1ZWgX0ky.js","assets/SeletorDeTema-CHFp-p0y.js","assets/Tutor-BV94V6KG.js","assets/WhatsappConfirmado-DZ7ai8-h.js","assets/_virtual_textos-da-tela-BuPHzSfS.js","assets/abrirExame-BD_Uk1Ug.js","assets/acesso-D-KgZaZm.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Deb3z3mg.js","assets/arrow-down-DT21rQ4O.js","assets/arrow-left-CmG08Enj.js","assets/arrow-right-B_U7g9Yq.js","assets/arrow-up-8LF0pGrv.js","assets/arrow-up-right-BlzDfZ1Q.js","assets/at-sign-CE59rr81.js","assets/badge-check-D1kuUT9m.js","assets/ban-uYQ1FDxj.js","assets/bell-CsFcns4Q.js","assets/bell-ring-C4YpOT2_.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-BZXY9a00.js","assets/busca-BvKTEjI-.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Dpsp0Adv.js","assets/cadeado-BBzfYNdD.js","assets/calendar-check-2-C_YYvUPA.js","assets/calendar-clock-CRhUxV61.js","assets/calendar-plus-BFZWWnsN.js","assets/camera-CnqPz15b.js","assets/caminhoNeutro-BqjJQl7Z.js","assets/caminhos-C7d-sg8R.js","assets/check-DWvKfS-L.js","assets/check-check-kyGaySRb.js","assets/chevron-down-CLMexSS6.js","assets/chevron-right--ez9mRzu.js","assets/chevron-up-asTuI50K.js","assets/ciclo-da-receita-CE8A5o4D.js","assets/cicloDaReceita-BzwqKN2Q.js","assets/clipboard-list-D1h_S_oh.js","assets/clock-Ccq2HsUX.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DxVkyFGI.js","assets/consultas-WhKX21o3.js","assets/consultorio-DifRn0Ey.js","assets/consultorio-ZRE50HaJ.js","assets/convite-CIgEfhD3.js","assets/copy-DRJKFsxZ.js","assets/cores-sugeridas-DB7dkOex.js","assets/credit-card-Bf9wn6IB.js","assets/dados-C2Bx4_Ok.js","assets/dados-CEfN5Thy.js","assets/dados-CKd1BXin.js","assets/dados-CXjCEWWy.js","assets/dados-DW3pulkR.js","assets/dados-DYp4GYIE.js","assets/dados-Dl2pzqp6.js","assets/dados-MyzAeOZb.js","assets/dados-aIPyrJg8.js","assets/dados-o4qhsYx9.js","assets/dados-yHtuiDUt.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/desenho-BhER-uah.js","assets/destino-CBqyoru_.js","assets/doSite-COflzA9t.js","assets/documentos-B97y-HBs.js","assets/documentosDoAparelho-ByzH08ZV.js","assets/download-D1MKj2zT.js","assets/duasEtapas-BvaWZEpM.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-D2Z1YBEk.js","assets/escalas-u5i24vjB.js","assets/exportar-B3z1p60i.js","assets/exportar-B6m7cWsG.js","assets/external-link-sUfr_fOA.js","assets/eye-Dm5-GqBK.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C5Xrpzv_.js","assets/file-pen-line-DTy0vZc2.js","assets/file-spreadsheet-U7lV_YXx.js","assets/file-text-B9LDYbTt.js","assets/file-up-B21MNpZz.js","assets/flask-conical-IO3e51TW.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-DPUiz37s.js","assets/foto-CMnQrupI.js","assets/gift-Dn6WEb1J.js","assets/guardas-nO_Vkx04.js","assets/headphones-15vSSC0S.js","assets/hoje-UPVZio2g.js","assets/image-B_9fuAMh.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DCro9vDJ.js","assets/inbox-D0P2KgmU.js","assets/index-BfxZkxEP.css","assets/index-Bo9Q7aQL.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Bxx7LkCj.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-Br52ncQd.js","assets/licenca-PGdqqFG-.js","assets/link-1DoEinYw.js","assets/link-horizontal-BHMna0yN.js","assets/linkDoPaciente-Ba7FJ2-0.js","assets/list-checks-8aJeHxvW.js","assets/lock-keyhole-C17SJ7wL.js","assets/lock-p2YpHIkH.js","assets/map-pin-D6EKbF91.js","assets/marca-no-documento-BYn5Abvz.js","assets/marcaNoPainel-cDs6Lz4b.js","assets/memedAtivo-BMzvDoEs.js","assets/message-circle-CyGSgxMw.js","assets/message-square-text-BjoRA47g.js","assets/mic-CYSQw8yX.js","assets/minus-BsF05HOe.js","assets/modulo-c5WQA5AF.js","assets/notebook-pen-BtElDUcI.js","assets/origem-B_NhcF9d.js","assets/party-popper-j3-OmeMY.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-D_q2tiaE.js","assets/pedirMedicaoDoCadastro-CoqdUxvb.js","assets/pen-line-CmyYP47T.js","assets/pencil-DuiDmEWN.js","assets/perguntas-Bic1ukDq.js","assets/phone-4fX0saTy.js","assets/pill-B-DbbfOR.js","assets/planos-CYwG7Yzd.js","assets/play-BFtjgTC4.js","assets/plus-CAz755SH.js","assets/prescritor-Ba0jLIft.js","assets/presente-BJKDqMXW.js","assets/printer-D-aD8WOv.js","assets/qr-DZg3980z.js","assets/qr-code-C9lRLTfh.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-C2fr4EiR.js","assets/regras-BkKPXHN_.js","assets/regras-D86dJ727.js","assets/regras-GOL-pOK1.js","assets/regras-TBjOwBZp.js","assets/regras-do-pedido-WIHldnkS.js","assets/regrasDeCobranca-B_UbF4Po.js","assets/remedios-ColipOB_.js","assets/renovacao-CCZDMcRQ.js","assets/repeat-B8En-DD5.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-B9EEaecv.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-zqKOHIYQ.js","assets/search-CJTV_V3b.js","assets/search-x-B9Io4GFg.js","assets/servidor-Bwto41Ec.js","assets/servidor-Cvhqnnbf.js","assets/servidor-D3xQ1-rb.js","assets/servidor-DvsXAauZ.js","assets/servidor-RDodjlSm.js","assets/servidor-jSzYt_zj.js","assets/share-2-Bh1yjWWJ.js","assets/share-Bz54-uDb.js","assets/shield-check-BMxRuPrv.js","assets/sigilo-DnJAuSm7.js","assets/situacao-BP2__-6Z.js","assets/sliders-horizontal-DIaIKeNd.js","assets/smartphone-z3xKGhHv.js","assets/sparkles-BpSa0dsy.js","assets/square-C-lYcShI.js","assets/src-BeNwVo3j.js","assets/star-ba1e5feR.js","assets/stethoscope-CUiKIdoN.js","assets/tag-DCcSloRs.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CrqJR7eW.js","assets/trash-DM59e46q.js","assets/ufs-CNOcWzD_.js","assets/upload-DSMM6mL9.js","assets/useChamada-Q6Z3fSfP.js","assets/useDigitando-BFtulSLT.js","assets/useLocais-MTDjNJtm.js","assets/useNomeDaTela-DR95gOuz.js","assets/useSala-anktDleb.js","assets/useVideosDeHoje-DsGbvmdx.js","assets/user-plus-CYmmI_ih.js","assets/users-round-BHn_H4Ic.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/video-BEUFlR-7.js","assets/volume-2-c7avfMR4.js","assets/x-CjmX5-64.js","assets/xlsx-Cq9cFSVh.js"];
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
