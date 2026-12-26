// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "b4d2122ffc1f";
const ARQUIVOS = ["assets/AreaDaEquipe-Bh_-i_Ka.js","assets/Avatar-DuXDN465.js","assets/AvisoDeAtraso-B5n3XXuZ.js","assets/AvisoDeMensagem-CJ3k_4jj.js","assets/AvisoDoValor-CxyQxEti.js","assets/BioDoMedico-BMk5D5Gy.js","assets/BlocoConferir-cj4CjZ3k.js","assets/CaixaDePresente-H14p5ora.js","assets/Campo-DLtOlJpO.js","assets/CampoRemedio-Cg05n0El.js","assets/CartaoDeAvisos-ByDgWP2o.js","assets/CartaoVisual-z8MRwomy.js","assets/Contador-D5AdF9V8.js","assets/Diagnosticos-B0Nhjax9.js","assets/EditorDeDias-BGER-4_x.js","assets/EntrarPeloWhatsapp-DgJKRjXt.js","assets/EquipeDaClinica-sLFW-s5c.js","assets/Etapas-uic_fRwt.js","assets/FaixaDaSemana-D18_gkfx.js","assets/FichaDoPedido-CSKY9D9U.js","assets/Folha-CH_gZLsS.js","assets/FolhaCid-BOEC08fe.js","assets/FolhaDesenhada-CKm9Zf9q.js","assets/FolhaDoGoogle-BPm9dlR8.js","assets/FolhaDocumento-woIBh2fY.js","assets/FormularioDaAnamnese-BSVYlEcU.js","assets/Graficos-DXLb4lWL.js","assets/IconesDoMenu-CnlHZFo3.js","assets/InicioDoConsultorio-Ii9eev8f.js","assets/Interruptor-BPM9ir8v.js","assets/IrParaOPainel-CsoA0Exz.js","assets/JanelaDaAjuda-Bfw8Cylm.js","assets/LinkDireto-BUaegEL-.js","assets/Lipetto-D_2uUgQl.js","assets/MarcaPassoAPasso-DFXb3_Cp.js","assets/MemedPassoAPasso-Dqwm7R_F.js","assets/MolduraDeEntrada-HN-ZGt2D.js","assets/MolduraDoPasso-BcIG0QW6.js","assets/MolduraPainel-BwaJVs32.js","assets/PagarPeloWhatsapp-BDpmTUdN.js","assets/PaginaAcompanhamento-CYkO6IeX.js","assets/PaginaAcompanhar-CyOoZjyM.js","assets/PaginaAgenda-sCePJXLm.js","assets/PaginaAjuda-DiaK1hGL.js","assets/PaginaAmostra-eZexRata.js","assets/PaginaAnamnese-DBbInrny.js","assets/PaginaAnamneseGeral-DojiT6LB.js","assets/PaginaAssinar-DNcu7-Eq.js","assets/PaginaAssinatura-Cbkniqtr.js","assets/PaginaBio-B9ks9hpK.js","assets/PaginaCadastro-j5xhj7Il.js","assets/PaginaCalculadoras-ne51peQo.js","assets/PaginaCodigo-D3swIBpM.js","assets/PaginaCompartilhados-B9NO7RnH.js","assets/PaginaConfiguracoes-D4fv7oaS.js","assets/PaginaConvite-BhbWbI68.js","assets/PaginaCriarConta-D2a9vXWT.js","assets/PaginaDoMemed-B6B1syQU.js","assets/PaginaDoVideo-CVl68VxI.js","assets/PaginaEntrar-0sBLnA96.js","assets/PaginaEquipe-C2krOm0A.js","assets/PaginaEsqueciSenha-DVJrXqNd.js","assets/PaginaExcluirConta-u46mt3Gk.js","assets/PaginaFarmacia-Do-yhkRY.js","assets/PaginaHoje-Dh-49Ad5.js","assets/PaginaImprimirFicha-C5Fmt6ON.js","assets/PaginaImprimirRelatorio-uMNZ31OF.js","assets/PaginaInicio-D5VuKCo-.js","assets/PaginaInstalar-X89wkXYO.js","assets/PaginaLocais-DUzJKCG_.js","assets/PaginaMarca-CVU7IqPc.js","assets/PaginaMeuCadastro-Dx6UX44k.js","assets/PaginaMeusPedidos-BJhmxqU6.js","assets/PaginaModeloAnamnese-Hx_bN6wm.js","assets/PaginaModulos-uQjHOhFf.js","assets/PaginaNatal-ZgsoqdVw.js","assets/PaginaNovaClinica-CgCexRXV.js","assets/PaginaNovaEvolucao-C3S4X8Xa.js","assets/PaginaNovaSenha-wm1cdDt6.js","assets/PaginaNovoPedido-Cgr2bU36.js","assets/PaginaPaciente-BUXzTMDM.js","assets/PaginaPacientes-BfCiBq3m.js","assets/PaginaPedido-B2hKJTM3.js","assets/PaginaPlano-DPU9dEjI.js","assets/PaginaPrimeiroAcesso-SWJbMBpi.js","assets/PaginaQuadro-DetpzA6Y.js","assets/PaginaRecebimentos-DJfy843J.js","assets/PaginaRelatorios-Dneswxha.js","assets/PaginaRenovar-Bl8m6Gh0.js","assets/PaginaRespostas-CbbSZAbC.js","assets/PaginaTeleconsulta-CUoxyh2Z.js","assets/PaginaTestarGratis-Bnowemn-.js","assets/PaginaVisaoDaClinica-BCvQ-Zye.js","assets/PainelDeVideo-BL1Kdign.js","assets/PassoDoCodigo-BhwGy1D-.js","assets/PedidoDeTeste-7mQ0TixQ.js","assets/Pix-sEa5snyl.js","assets/PixParaConferir-DLc-X95s.js","assets/PlanoDaClinica-DznEyS6A.js","assets/PrecoDoRemedio-CSTCv1gN.js","assets/QuemIndicou-JRl_jt__.js","assets/Recorte-Dp6VBvYP.js","assets/Renovacoes-4yve5U4s.js","assets/SeletorDeArquivos-Bm24jrLC.js","assets/SeletorDeTema-CAlvu6s5.js","assets/Tutor-ChRJfbKh.js","assets/WhatsappConfirmado-CsoGS7fJ.js","assets/_virtual_textos-da-tela-CEDkY99H.js","assets/acesso-Cd_sr7bG.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Cjv-99EJ.js","assets/arrow-down-DSMZDaHN.js","assets/arrow-left-BLukL4-v.js","assets/arrow-right-CPk7sDtk.js","assets/arrow-up-0CeiQyEq.js","assets/arrow-up-right-D3hTawBw.js","assets/at-sign-COggqVGf.js","assets/badge-check-DeA954QH.js","assets/ban-DkvoKYlZ.js","assets/bell-BaHJUhC_.js","assets/bell-ring-DDHZLEnt.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-Bl2ZGgtp.js","assets/busca-DChEtQ6z.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DWmRuJbl.js","assets/cadeado-BbXyKVWu.js","assets/calendar-check-2-BhVYL69y.js","assets/calendar-clock-CKgZwnSE.js","assets/calendar-plus-hX2xpaba.js","assets/camera-CpXNgTZH.js","assets/caminhoNeutro-DRphd0F1.js","assets/caminhos-BbFXkBQn.js","assets/check-RM3INyqC.js","assets/check-check-CJPx8Npw.js","assets/chevron-right-KwkbgLBY.js","assets/chevron-up-CiHa7jfY.js","assets/ciclo-da-receita-CE8A5o4D.js","assets/cicloDaReceita-BzwqKN2Q.js","assets/clipboard-list-DL6HIhoq.js","assets/clock-CBySlmOl.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BU0Mz2or.js","assets/consultas-CK_tCL4i.js","assets/consultorio-CPcw2oSf.js","assets/consultorio-b0OzhMtM.js","assets/convite-RdGBJJAS.js","assets/copy-yod_1Wq3.js","assets/cores-sugeridas-Cw1MqfmO.js","assets/credit-card-CGbIr3dS.js","assets/dados-B3eCnJyw.js","assets/dados-BIrnaZ4M.js","assets/dados-BVHCFRmx.js","assets/dados-CNwckdLr.js","assets/dados-CcibcdPt.js","assets/dados-CnMTrdWU.js","assets/dados-DoGNJiSJ.js","assets/dados-U_MXX9oq.js","assets/dados-e16KirMw.js","assets/dados-sWcfKJBC.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/destino-CBqyoru_.js","assets/doSite-COflzA9t.js","assets/documentos-CNUh39KD.js","assets/documentosDoAparelho-JNr0QUWC.js","assets/download-B8h6HLdi.js","assets/duasEtapas-CFTj57W5.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BNpny9_g.js","assets/escalas-u5i24vjB.js","assets/exportar-CG7qmBE0.js","assets/exportar-CtYOROcb.js","assets/external-link-BaWNEX_O.js","assets/eye-B6ZcZZA0.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C5Xrpzv_.js","assets/file-pen-line-OGLexuXK.js","assets/file-spreadsheet-Cq92x2bl.js","assets/file-text-B0mUy4a2.js","assets/file-up-Q1QHd_1s.js","assets/flask-conical-yD7CpM6P.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-BLQDakUt.js","assets/foto-2F4Pi41F.js","assets/gift-DT5rtAoe.js","assets/guardas-BDD9xdc_.js","assets/headphones-B4x9v8jI.js","assets/hoje-UPVZio2g.js","assets/image-CnbKCSds.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DGl9oSpo.js","assets/inbox-DSyGnkk7.js","assets/index-B_n31c8O.js","assets/index-jNbW-Qnh.css","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DEu66hC3.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-8ew2EpLn.js","assets/licenca-ByO7US9I.js","assets/link-1DoEinYw.js","assets/link-horizontal-2Gw08T00.js","assets/linkDoPaciente-DQcqeXoF.js","assets/list-checks-C8iNbnU_.js","assets/lock-C3eyha9R.js","assets/lock-keyhole-Chal8hnb.js","assets/map-pin-CRL4RPnO.js","assets/marca-no-documento-ChjbulJt.js","assets/marcaNoPainel-CJvIPg5O.js","assets/memedAtivo-Di046EN-.js","assets/message-circle-CPtHpdwZ.js","assets/message-square-text-BEhOJ84E.js","assets/mic-YIevWHtz.js","assets/minus-C-u5GhkZ.js","assets/modulo-WTJN7T07.js","assets/notebook-pen-DHyo-Abv.js","assets/origem-B_NhcF9d.js","assets/party-popper-VucJixuu.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-B4IGTwlm.js","assets/pedirMedicaoDoCadastro-X1fDNm_R.js","assets/pen-line-DNtLAoDJ.js","assets/pencil-AW8rsBK-.js","assets/perguntas-Bic1ukDq.js","assets/phone-_Y5KYon1.js","assets/pill-9buSePAN.js","assets/planos-CYwG7Yzd.js","assets/play-DARUYXUd.js","assets/plus-Dm7t4hKX.js","assets/prescritor-Ba0jLIft.js","assets/presente-ClJLA7om.js","assets/printer-Bi54Ezwa.js","assets/qr-Cw0gtV_3.js","assets/qr-code-HABTNflJ.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-G0iBh3Ae.js","assets/regras-D86dJ727.js","assets/regras-TBjOwBZp.js","assets/regras-VEKFei1d.js","assets/regras-do-pedido-WIHldnkS.js","assets/regrasDeCobranca-B_UbF4Po.js","assets/remedios-ColipOB_.js","assets/renovacao-CCZDMcRQ.js","assets/repeat-Dn7_oMKf.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BawIYULA.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-zqKOHIYQ.js","assets/search-DSu3kAt4.js","assets/search-x-BUv4rF4D.js","assets/servidor-B_TZ8qCt.js","assets/servidor-CcNiR5Dy.js","assets/servidor-CdqDS5NR.js","assets/servidor-DbcL4tEs.js","assets/servidor-Djn5_-I8.js","assets/servidor-JtpbiRrs.js","assets/share-2-C854TbnB.js","assets/share-B72eFQmD.js","assets/shield-check-Dt3lqr-Y.js","assets/sigilo-DnJAuSm7.js","assets/situacao-BP2__-6Z.js","assets/sliders-horizontal-BKTEZocn.js","assets/smartphone-D5Ga9jzH.js","assets/sparkles-Bzkrdj1F.js","assets/square-DYvvpNrP.js","assets/src-Cvb7GRSh.js","assets/star-osA_MJl7.js","assets/stethoscope-CmH8lp9b.js","assets/store-ByLtRhf9.js","assets/tag-BXgTYYSv.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DQRV_GSs.js","assets/trash-Baa5TPxr.js","assets/ufs-CNOcWzD_.js","assets/upload-B45S2hgK.js","assets/useDigitando-2vcD8IJR.js","assets/useLocais-6uDChPCE.js","assets/useMidia-DdVTqGm8.js","assets/useNomeDaTela-NnbFwuZj.js","assets/useSala-BrylPvrO.js","assets/user-plus-CNzLDDME.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/volume-2-3k1I_R5h.js","assets/x-CCGv7wWh.js","assets/xlsx-Cq9cFSVh.js"];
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
