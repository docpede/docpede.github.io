// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a94104bc1fce";
const ARQUIVOS = ["assets/AreaDaEquipe-rof8V4d0.js","assets/Avatar-BsTVipcX.js","assets/AvisoDeAtraso-C2zztLG2.js","assets/AvisoDeMensagem-DzD1tvfo.js","assets/BioDoMedico-Dm1wmFf6.js","assets/BlocoConferir-CIkGMe7c.js","assets/CaixaDePresente-BQM3tUZI.js","assets/Campo-55O2ZsAw.js","assets/CartaoDeAvisos-BE5yNHm1.js","assets/CartaoVisual-keDopDgx.js","assets/Contador-DTvURQb4.js","assets/EditorDeDias-0HsFfBx8.js","assets/EquipeDaClinica-BhHQr9in.js","assets/Etapas-eLQRp32X.js","assets/FaixaDaSemana-BqLKXSD7.js","assets/FichaDoPedido-D7yXEciD.js","assets/Folha-B2SIC0zq.js","assets/FolhaDoGoogle-9zlLsCtp.js","assets/FolhaDocumento-D1yja_cr.js","assets/FormularioDaAnamnese-D0R9paEQ.js","assets/Graficos-Cgyqt7yH.js","assets/IconesDoMenu-UX4PxD5v.js","assets/InicioDoConsultorio-BSjoq90P.js","assets/Interruptor-rQL3MZPL.js","assets/IrParaOPainel-0q7eC4EQ.js","assets/JanelaDaAjuda-9KlZ9lLe.js","assets/LinkDireto-BpGjYsnQ.js","assets/MarcaPassoAPasso-BhBftJzZ.js","assets/MolduraDeEntrada-SdVudRoZ.js","assets/MolduraDoPasso-BD5scNm7.js","assets/MolduraIphone-BJoqql24.js","assets/MolduraPainel-BZ16Q6tm.js","assets/PaginaAcompanhamento-DWyWs300.js","assets/PaginaAcompanhar-l2OKBhq2.js","assets/PaginaAgenda-Dii-Jd8p.js","assets/PaginaAjuda-DESrbiIM.js","assets/PaginaAmostra-HjAi4GrK.js","assets/PaginaAnamnese-DP_4aDG3.js","assets/PaginaAnamneseGeral-D4BtWZO8.js","assets/PaginaAssinar-CVj_6Njy.js","assets/PaginaBio-2pPkK-iQ.js","assets/PaginaCadastro-CxzURtTn.js","assets/PaginaCalculadoras-DPRgCO71.js","assets/PaginaCodigo-BeHWz7RC.js","assets/PaginaCompartilhados-BZB6xuVC.js","assets/PaginaConfiguracoes-5XNGzqw5.js","assets/PaginaConvite-jUEHSK0Q.js","assets/PaginaCriarConta-DfOoQjTV.js","assets/PaginaDoMemed-LwnZbc62.js","assets/PaginaEntrar-gCRUHuPA.js","assets/PaginaEquipe-COBqpVbQ.js","assets/PaginaEsqueciSenha-Co2c93Vl.js","assets/PaginaExcluirConta-B51NUMz_.js","assets/PaginaFarmacia-xzEU_zDj.js","assets/PaginaHoje-o0NTqQ7v.js","assets/PaginaImprimirFicha-GdPW5XD5.js","assets/PaginaImprimirRelatorio-IXsiivkd.js","assets/PaginaInicio-BRBCCSBz.js","assets/PaginaInstalar-C3BB8sI1.js","assets/PaginaLocais-eWxQopCY.js","assets/PaginaMarca-YiyM7MUW.js","assets/PaginaMeuCadastro-B57ZvED_.js","assets/PaginaMeusPedidos-0R_uX0CG.js","assets/PaginaModeloAnamnese-DidqbuJH.js","assets/PaginaNatal-DS9Ff61T.js","assets/PaginaNovaClinica-mRpAV44t.js","assets/PaginaNovaEvolucao-7sE0pTcU.js","assets/PaginaNovaSenha-keJ3fBZB.js","assets/PaginaNovoPedido-DPLxStg_.js","assets/PaginaPaciente-DT8MIoUy.js","assets/PaginaPacientes-DyojUw5C.js","assets/PaginaPedido-Bxehvv-R.js","assets/PaginaPlano-CcENBlTb.js","assets/PaginaPrimeiroAcesso-C9wIaaCp.js","assets/PaginaQuadro-BGe5uK1Q.js","assets/PaginaRecebimentos-Cu6hkvaY.js","assets/PaginaRelatorios-C-2NHIwb.js","assets/PaginaRespostas-C6G46Wci.js","assets/PaginaTestarGratis-Bc1PWJKj.js","assets/PaginaVisaoDaClinica-BbRRirZO.js","assets/PassoDoCodigo-Ckr86Q7b.js","assets/PedidoDeTeste-Cb7GXJ65.js","assets/Pix-D-TsyWC2.js","assets/PlanoDaClinica-DKYpJOTd.js","assets/PrecoDoRemedio-D3xYnS_7.js","assets/Recorte-BYRn5thP.js","assets/Renovacoes-DZKlsh60.js","assets/ResultadoDaEscala-H78kFN_y.js","assets/SeletorDeArquivos-CS-1p1wi.js","assets/SeletorDeTema-CFqTQL2o.js","assets/_virtual_textos-da-tela-oeNalznf.js","assets/acesso-Du2_HM-u.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DuebmJ4r.js","assets/arrow-left-CPwBbnct.js","assets/arrow-right-D-v6uuyU.js","assets/arrow-up-BibQnK5w.js","assets/arrow-up-right-BrNragzz.js","assets/at-sign-DRbWHSKs.js","assets/badge-check-CoCBsXtY.js","assets/bell-DJHZDKhF.js","assets/bell-ring-BafzotHx.js","assets/browser-Dj0MFofn.js","assets/building-complex-DQSwdq4u.js","assets/busca-SZUjCUjo.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-D6OBL6A2.js","assets/cadeado-CH1BRJE2.js","assets/calendar-check-2-Q6xiJYrb.js","assets/calendar-plus-2jqqqzXe.js","assets/caminhoNeutro-DdvuzNe2.js","assets/check-check-BERIijmx.js","assets/check-jLK54UQz.js","assets/chevron-right-Ym12wH9I.js","assets/clipboard-list-B8cF7_ez.js","assets/clock-B7b2DIfo.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-LFW_P1vF.js","assets/consultas-BvcqOrZT.js","assets/consultorio-CFv98NL4.js","assets/consultorio-D437IwWA.js","assets/convite-BJp_zPwQ.js","assets/copy-BrW2jBLT.js","assets/cores-sugeridas-C-ILYMep.js","assets/credit-card-D_WenAEP.js","assets/dados-BBmpnb31.js","assets/dados-BRxOWUcz.js","assets/dados-CMRUoJAW.js","assets/dados-CzrwdFgG.js","assets/dados-DE0CUyu-.js","assets/dados-DESdloId.js","assets/dados-DOnW6Y44.js","assets/dados-iPns1uD6.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-nEUbwLTr.js","assets/documentosDoAparelho-B7aCSuRd.js","assets/download-ChZUdokO.js","assets/duasEtapas-D-gpiBor.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BsvtKxgM.js","assets/escalas-u5i24vjB.js","assets/exportar-CMgAxcSA.js","assets/exportar-Hv5sqqrm.js","assets/external-link-DPuU6eX1.js","assets/eye-DNmkVKHw.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-DlIKcjaN.js","assets/file-spreadsheet-Ch6B-LGj.js","assets/file-text-BtV9YTdq.js","assets/flask-conical-BrmXEsEF.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-YkmICkx9.js","assets/gift-CH2llq5I.js","assets/guardas-CtVqSbLK.js","assets/headphones-BzSZUflT.js","assets/hoje-o2UoSMqb.js","assets/image-BHcjRJvY.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-DZXxwqXP.js","assets/index-DHUdaA1X.css","assets/index-a7-JY7lc.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BuGk4_BS.js","assets/liberado-j9iJqoGX.js","assets/licenca-kOOFK9ek.js","assets/link-1DoEinYw.js","assets/link-horizontal-Ce7fXhog.js","assets/linkDoPaciente-BqvnJ8_g.js","assets/list-checks-xyBusX68.js","assets/lock-BLjGC-pR.js","assets/lock-keyhole-iMfPKd_K.js","assets/map-pin-Cv-qcdsc.js","assets/marcaNoPainel-OAbBrQNp.js","assets/memedAtivo-CgwckJ_-.js","assets/message-circle-zQGJRVeG.js","assets/message-square-text-6xgkeOFp.js","assets/minus-Cjcv2SCa.js","assets/modulo-BVaMlcoa.js","assets/notebook-pen-BvwO4NQx.js","assets/origem-CA6Qes0Z.js","assets/party-popper-CpLxceV1.js","assets/passos-U4wg9Rrx.js","assets/pecas-FUv1A7ZN.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DugLbGjS.js","assets/pencil-B_0wSdMt.js","assets/perguntas-Bic1ukDq.js","assets/phone-VbyE4-Iq.js","assets/pill-Bp1xLmMe.js","assets/planos-CYwG7Yzd.js","assets/plus-WxG6x1bE.js","assets/precos-DasnqQ4p.js","assets/presente-CvPFzUDb.js","assets/printer-BqWdNCyN.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CIptLdUF.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-CFcRKuaK.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-InS-v8Wd.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DCpU3rU9.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-BEwMJliO.js","assets/search-x-DChJs-Ik.js","assets/send-Da2qMrON.js","assets/servidor-BurjH7x3.js","assets/servidor-Cc6z8uHQ.js","assets/servidor-DEaO4b6g.js","assets/servidor-ZZosW78O.js","assets/servidor-wJfkhfFk.js","assets/sessao-CdiLc_pM.js","assets/share-2-D3kwrXvG.js","assets/share-umb-tVhb.js","assets/shield-check-CAH1RXAf.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-8Rhh13u9.js","assets/smartphone-kofnWQl4.js","assets/square-BwLf7_Hk.js","assets/src-F4RAdQRX.js","assets/star-Clv0S6OA.js","assets/stethoscope-DDU9SOtm.js","assets/store-CPjQt043.js","assets/supabase-CbZLGV3Y.js","assets/tag-C_x9gS3B.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CgOVOIyW.js","assets/trash-D0fuVca2.js","assets/ufs-CNOcWzD_.js","assets/upload-5tsqhYhv.js","assets/useDigitando-DFwJ4pJJ.js","assets/useLocais-91xd55DO.js","assets/user-plus-C6UdhcT7.js","assets/x-BSf332O3.js","assets/xlsx-Cq9cFSVh.js"];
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
