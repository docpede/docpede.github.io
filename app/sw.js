// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9c634c20a764";
const ARQUIVOS = ["assets/AreaDaEquipe-BmOfzB6L.js","assets/Avatar-CPznDeFq.js","assets/AvisoDeAtraso-DYnroIsH.js","assets/AvisoDeMensagem-BbBB5dcy.js","assets/BioDoMedico-BoHNs72p.js","assets/BlocoConferir-vLw8ngCS.js","assets/CaixaDePresente-BjFpTLly.js","assets/Campo-C-C0Dl22.js","assets/CartaoDeAvisos-QM31GJcq.js","assets/CartaoVisual-DAJYI0nc.js","assets/Contador-BlSKhUS4.js","assets/EditorDeDias-C9_fQLSc.js","assets/EquipeDaClinica-B4Jdvb-l.js","assets/Etapas-D_xMGmun.js","assets/FaixaDaSemana-BunyJL-f.js","assets/FichaDoPedido-C1E0rSTB.js","assets/Folha-CneU1xzf.js","assets/FolhaDoGoogle-BRUnlbri.js","assets/FolhaDocumento-9GdPGYsO.js","assets/FormularioDaAnamnese-D5bsQ1im.js","assets/Graficos-Bo1ZA9c1.js","assets/IconesDoMenu-CgrHJklv.js","assets/InicioDoConsultorio-uTZ8figF.js","assets/Interruptor-CDBdpYmP.js","assets/IrParaOPainel-Dhjz09qp.js","assets/JanelaDaAjuda-CvjkaSmZ.js","assets/LinkDireto-DWFNEkAp.js","assets/MarcaPassoAPasso-BV-OD4pX.js","assets/MolduraDeEntrada-2hoDwzfC.js","assets/MolduraDoPasso-BWwq7Rb7.js","assets/MolduraIphone-CIoJOIu7.js","assets/MolduraPainel-YptHhJLR.js","assets/PaginaAcompanhamento-B0ZIUKU7.js","assets/PaginaAcompanhar-Ca5-ZuZb.js","assets/PaginaAgenda-DSYei9kq.js","assets/PaginaAjuda-Cp-W5hbe.js","assets/PaginaAmostra-C-MM1nBn.js","assets/PaginaAnamnese-rL5LUpsO.js","assets/PaginaAnamneseGeral-fu5auROv.js","assets/PaginaAssinar-BKH6FqJR.js","assets/PaginaBio-xS9HsArH.js","assets/PaginaCadastro-Dox2HHei.js","assets/PaginaCalculadoras-DriTUxt4.js","assets/PaginaCodigo-DvV1vvi0.js","assets/PaginaCompartilhados-NQeyetkb.js","assets/PaginaConfiguracoes-22QRJx8q.js","assets/PaginaConvite-Czcm3xnp.js","assets/PaginaCriarConta-CSZshGjK.js","assets/PaginaDoMemed-Cb9EwqVi.js","assets/PaginaEntrar-D-5fXuRd.js","assets/PaginaEquipe-Npp57IxB.js","assets/PaginaEsqueciSenha-CrUmPce_.js","assets/PaginaExcluirConta-DCl68M5Z.js","assets/PaginaFarmacia-BwFJistT.js","assets/PaginaHoje-2x6jgl_-.js","assets/PaginaImprimirFicha-DSTazWd5.js","assets/PaginaImprimirRelatorio-P9UFHEcb.js","assets/PaginaInicio-4WSOe8dx.js","assets/PaginaInstalar-BPvEx8Jn.js","assets/PaginaLocais-DlDTsyhF.js","assets/PaginaMarca-CtlGHZ8I.js","assets/PaginaMeuCadastro-C2jGJOVp.js","assets/PaginaMeusPedidos-BEPznxoX.js","assets/PaginaModeloAnamnese-B2K_z2-Q.js","assets/PaginaNatal-DGKFrJiB.js","assets/PaginaNovaClinica-BfejXeCs.js","assets/PaginaNovaEvolucao-BDyWUAY1.js","assets/PaginaNovaSenha-Dv3w_I06.js","assets/PaginaNovoPedido-DtAAfs8C.js","assets/PaginaPaciente-D1Wejg3T.js","assets/PaginaPacientes-y-SOJjvX.js","assets/PaginaPedido-B6yL6-tD.js","assets/PaginaPlano-B5ImRLJQ.js","assets/PaginaPrimeiroAcesso-DEQLeSwI.js","assets/PaginaQuadro-BGZii7jl.js","assets/PaginaRecebimentos-CQeve_mK.js","assets/PaginaRelatorios-BDN56_hH.js","assets/PaginaRespostas-BsQ0lCFE.js","assets/PaginaTestarGratis-jksCP0cl.js","assets/PaginaVisaoDaClinica-C1IN4LKT.js","assets/PassoDoCodigo-BYa0INuL.js","assets/PedidoDeTeste-CEi6dRg1.js","assets/Pix-aKJDl7iN.js","assets/PlanoDaClinica-DqCs1wcU.js","assets/PrecoDoRemedio-WXNfmjLT.js","assets/Recorte-DGosYB3v.js","assets/Renovacoes-CkX_c5jg.js","assets/ResultadoDaEscala-DbTSECu0.js","assets/SeletorDeArquivos-Blshsqn2.js","assets/SeletorDeTema-DYZzfaz_.js","assets/acesso-BFCvYnRz.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CBOcyYX9.js","assets/arrow-left-DjdTcYws.js","assets/arrow-right-YLksrFEb.js","assets/arrow-up-Enaqxye4.js","assets/arrow-up-right-WwVW8ZUr.js","assets/badge-check-I1_nH89B.js","assets/bell-CcN-OPnD.js","assets/bell-ring-CtnveeCp.js","assets/browser-Dj0MFofn.js","assets/building-complex-CTD0hH6U.js","assets/busca-CZit8bx4.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DbpPiZ-v.js","assets/cadeado-7_33q60X.js","assets/calendar-check-2-DfJs7vNn.js","assets/calendar-plus-DI4ajOM7.js","assets/caminhoNeutro-AtwBtqR5.js","assets/check-DZ1ewCVX.js","assets/check-check-BANDImfE.js","assets/chevron-right-EUs7lsIw.js","assets/clipboard-list-CeLVK41x.js","assets/clock-CwTuX5y1.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Cw2lqC7Q.js","assets/consultas-BvcqOrZT.js","assets/consultorio-DkiUmAbU.js","assets/consultorio-pncvq5Dn.js","assets/convite-CLLxUS-q.js","assets/copy-BcixL9cZ.js","assets/cores-sugeridas-D5Pnhg0j.js","assets/credit-card-B5eGI6QJ.js","assets/dados-BCwqMGb0.js","assets/dados-BYH6Bqw-.js","assets/dados-Bt8JE80D.js","assets/dados-BvLByaC6.js","assets/dados-Cnx0q75D.js","assets/dados-CuqAb_VF.js","assets/dados-DBIq4byI.js","assets/dados-TWBX8oNQ.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CZxMmglQ.js","assets/documentosDoAparelho-BbfPmnqT.js","assets/download-DkfnLSN7.js","assets/duasEtapas-xFwRyIsx.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-FwYdiyAZ.js","assets/escalas-u5i24vjB.js","assets/exportar-CWK8Ltap.js","assets/exportar-DmNLhq0c.js","assets/external-link-DP_okjiF.js","assets/eye-off-BxLqmNH0.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-Bn2gyS4g.js","assets/file-text-CdkwdTjx.js","assets/flask-conical-BQalXKU6.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-qSPgEpYF.js","assets/gift-B2BWbdn5.js","assets/guardas-CE9IRq2M.js","assets/headphones-BJwFK-pT.js","assets/hoje-o2UoSMqb.js","assets/image-D-9QzZ_z.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CTbS8I6q.js","assets/index-B59-HL6f.js","assets/index-BtCh_e8A.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CIBqgdqN.js","assets/liberado-rz5c_Bcz.js","assets/licenca-OOiVfgeq.js","assets/link-1DoEinYw.js","assets/link-horizontal-D1mEjNyw.js","assets/linkDoPaciente-vuh4ehH4.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-keyhole-PDNNHxlH.js","assets/lock-p4aeYWv0.js","assets/map-pin-CMXrw-_W.js","assets/marcaNoPainel-DdjBmB_X.js","assets/memedAtivo-CJBN0AU7.js","assets/message-circle-DI994UKU.js","assets/message-square-text-h7jEilNK.js","assets/minus-D8b_glCG.js","assets/modulo-Cd43EEyA.js","assets/notebook-pen-VyYg3X1J.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-jVW9nKKi.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CvxenKhh.js","assets/pencil-CUOmTnXQ.js","assets/perguntas-Bic1ukDq.js","assets/phone-D71N8O8C.js","assets/pill-m1I0UyVk.js","assets/planos-CYwG7Yzd.js","assets/plus-CxSRgn34.js","assets/precos-DasnqQ4p.js","assets/presente-Da95RZ1M.js","assets/printer-V6QJ9svt.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Bj2RODyu.js","assets/regras-BgsGf4yF.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-B4WTE721.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-B9pMXc_q.js","assets/search-x-tAy1jOz5.js","assets/send-Di_EWrQW.js","assets/servidor-BpzR4qOL.js","assets/servidor-BurjH7x3.js","assets/servidor-Bwvlzmbf.js","assets/servidor-DGlpxSkI.js","assets/sessao-uG36P1g1.js","assets/share-2-C1iWxtoX.js","assets/share-BGkdMu6Y.js","assets/shield-check-lgvXgvV-.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Cwtbgjw9.js","assets/smartphone-CBhoRiLd.js","assets/square-Dg2YklFT.js","assets/src-DP_oEWru.js","assets/star-Sy7YqnJI.js","assets/stethoscope-BLqg7AfS.js","assets/store-BlFBhPE0.js","assets/supabase-CbZLGV3Y.js","assets/tag-Cx1-DeQp.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-zc8rpS_w.js","assets/trash-Cj_PADwH.js","assets/ufs-CNOcWzD_.js","assets/upload-C_7_xl8p.js","assets/useDigitando-5zKCIjL2.js","assets/useLocais-wOxyPNi0.js","assets/user-plus-CNi5pV83.js","assets/x-B-n0310c.js","assets/xlsx-Cq9cFSVh.js"];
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
