// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e8280a353a72";
const ARQUIVOS = ["assets/AreaDaEquipe-BN7bzrjV.js","assets/Avatar-Be-pnYnO.js","assets/AvisoDeAtraso-DBpdWN7C.js","assets/BioDoMedico-BxhtKL_S.js","assets/BlocoConferir-k7vtiQ-2.js","assets/CaixaDePresente-CkPcxPX3.js","assets/Campo-BD1eFRl4.js","assets/CartaoDeAvisos-BQXvxJQL.js","assets/CartaoVisual-CGqwKPqg.js","assets/Contador-L_CfsvnG.js","assets/EditorDeDias-Dm0GWZJN.js","assets/EquipeDaClinica-CeB4M2c-.js","assets/Etapas-HJAP_2X6.js","assets/FaixaDaSemana-Cr1tdwQh.js","assets/FichaDoPedido-Bp6iT8Dt.js","assets/Folha-Hlm4zMlE.js","assets/FolhaDoGoogle-DvIL6o_D.js","assets/FolhaDocumento-CKmgDJUS.js","assets/FormularioDaAnamnese-Ba8hb8A2.js","assets/Graficos-Cx2AfOob.js","assets/IconesDoMenu-CPNvD72D.js","assets/InicioDoConsultorio-DTZa4EJO.js","assets/Interruptor-YWroZGzM.js","assets/IrParaOPainel-_o6d1VkX.js","assets/JanelaDaAjuda-D_elDcfN.js","assets/LinkDireto-C9IyRHi_.js","assets/MarcaPassoAPasso-mCp4VXHS.js","assets/MolduraDeEntrada-DCl1uOmX.js","assets/MolduraDoPasso-DQ7pYNGi.js","assets/MolduraPainel-B3HsDL4g.js","assets/PaginaAcompanhamento-MBMWpcVf.js","assets/PaginaAcompanhar-DPHgIu7x.js","assets/PaginaAgenda-DnC2YrN0.js","assets/PaginaAjuda-CAI7vLcW.js","assets/PaginaAmostra-CS-KRfz-.js","assets/PaginaAnamnese-7tJkjjLI.js","assets/PaginaAnamneseGeral-CBZ6Cest.js","assets/PaginaAssinar-x0TT39fO.js","assets/PaginaBio-DzdCFGen.js","assets/PaginaCadastro-D7um4D75.js","assets/PaginaCalculadoras-DrXk0jtZ.js","assets/PaginaCodigo-KD2EsEGC.js","assets/PaginaCompartilhados-CUugR1lc.js","assets/PaginaConfiguracoes-Cf9cgrOU.js","assets/PaginaConvite-D81bqOLM.js","assets/PaginaCriarConta-AF6FEX4z.js","assets/PaginaDoMemed-BtpAS2Q9.js","assets/PaginaEntrar-DHrFEYrj.js","assets/PaginaEquipe-DA6NiT4H.js","assets/PaginaEsqueciSenha-BCi_tXtw.js","assets/PaginaExcluirConta-BspBlWAZ.js","assets/PaginaFarmacia-DvPn-rKk.js","assets/PaginaHoje-CeWmVYZg.js","assets/PaginaImprimirFicha-Dwt0zAHq.js","assets/PaginaImprimirRelatorio-kGdGWrSn.js","assets/PaginaInicio-BnZUBuWF.js","assets/PaginaInstalar-C7jrxX0s.js","assets/PaginaLocais-BuMfqtHp.js","assets/PaginaMarca-BB6VfMXR.js","assets/PaginaMeuCadastro-ZL0ASFJd.js","assets/PaginaMeusPedidos-B0I2xwmT.js","assets/PaginaModeloAnamnese-4bAcG6CO.js","assets/PaginaNatal-StLyDOmH.js","assets/PaginaNovaClinica-CpNYSX7d.js","assets/PaginaNovaEvolucao-DpkoVeBH.js","assets/PaginaNovaSenha-CtN48L_w.js","assets/PaginaNovoPedido-DLRcHS-Q.js","assets/PaginaPaciente-DXhGa3zO.js","assets/PaginaPacientes-D9Us_1AM.js","assets/PaginaPedido-JkMrydqL.js","assets/PaginaPlano-DQxbzWlW.js","assets/PaginaPrimeiroAcesso-CnBoRvpU.js","assets/PaginaQuadro-ChURYKZG.js","assets/PaginaRecebimentos-Cq6qTHrL.js","assets/PaginaRelatorios-Cotjwn9Q.js","assets/PaginaRespostas-DpOhEmdT.js","assets/PaginaTestarGratis-Cz0C7dO7.js","assets/PaginaVisaoDaClinica-DTQuoeDW.js","assets/PassoDoCodigo-Dp3Lxuvg.js","assets/Pix-8d7ZJiF-.js","assets/PlanoDaClinica-yaMJ0mDk.js","assets/PrecoDoRemedio-CDGdQs6O.js","assets/Recorte-DxUAcwFU.js","assets/Renovacoes-BdibizSA.js","assets/ResultadoDaEscala-DgLTXDjh.js","assets/SeletorDeArquivos-CUfWUr0-.js","assets/SeletorDeTema-CZ8j42yW.js","assets/acesso-Yd7xDuUQ.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BCt3-KoZ.js","assets/arrow-left-D9euk-LE.js","assets/arrow-right-yhRLR-Wd.js","assets/arrow-up-D2hTM0K8.js","assets/arrow-up-right-Dg_GTB8h.js","assets/badge-check-DVj-Guwt.js","assets/bell-ring-Dwi9YX_h.js","assets/browser-Dj0MFofn.js","assets/building-complex-CqvWftxX.js","assets/busca-DqkFB--c.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-mlj7LtNO.js","assets/cadeado-Dxs11XIJ.js","assets/calendar-check-2-Cg3Cg9AI.js","assets/calendar-plus-2WYa9SJe.js","assets/caminhoNeutro-B-V5A1X3.js","assets/check-BxIIwQRJ.js","assets/check-check-CnX5-tca.js","assets/chevron-right-BhbpAWZT.js","assets/clipboard-list-BrzQLEDL.js","assets/clock-CAH4MHGm.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CiRjXh2l.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BVPCKnYy.js","assets/consultorio-DQgLPIoK.js","assets/convite-D7cOo8w1.js","assets/copy-DNamRnBe.js","assets/cores-sugeridas-BCch4zO-.js","assets/credit-card-Btwr3DBQ.js","assets/dados-BiB3J-7-.js","assets/dados-D1lC4X6E.js","assets/dados-DvbEQL4R.js","assets/dados-Dz2IXHxM.js","assets/dados-PquNc9Ij.js","assets/dados-PwxkZ4af.js","assets/dados-mtXkLoES.js","assets/dados-rdS11GwQ.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-HLFOnG34.js","assets/documentosDoAparelho-CMPo1l_T.js","assets/download-DwMUc4nL.js","assets/duasEtapas-Dn0BjyNd.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BGZVls2A.js","assets/escalas-u5i24vjB.js","assets/exportar-Q_zDdxlI.js","assets/exportar-lKec1BWa.js","assets/external-link-BQ9lF26-.js","assets/eye-off-BPRDT5_w.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-DWkzlTZO.js","assets/file-text-BtNJVDyl.js","assets/flask-conical-C93BVZAp.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CAnIfwDY.js","assets/gift-BwGaSiAz.js","assets/guardas-BnlQTxv2.js","assets/headphones-DNkD2GxO.js","assets/hoje-o2UoSMqb.js","assets/image-ClvtF-MS.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-3ZhyczkO.js","assets/index-D2_4cqVs.css","assets/index-DlOsGIws.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BGZXG37O.js","assets/liberado-oGTm9jQ8.js","assets/licenca-CnH138W7.js","assets/link-1DoEinYw.js","assets/link-horizontal-owtHD6wI.js","assets/linkDoPaciente-C_Rt3mfT.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lock-DqwIq6Gy.js","assets/lock-keyhole-gpuyT4jO.js","assets/map-pin-CY6GiZbQ.js","assets/marcaNoPainel-D0mqt21d.js","assets/message-circle-uXkRD9vb.js","assets/message-square-text-BTpIDz1p.js","assets/minus-CORaTybd.js","assets/modulo-CaE28SoD.js","assets/notebook-pen-BphTQX3a.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-Bne9X-IR.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CZuTgOUx.js","assets/pencil-DO78koWd.js","assets/perguntas-Bic1ukDq.js","assets/phone-DS_6kwGn.js","assets/pill-Da9DUPwL.js","assets/planos-CYwG7Yzd.js","assets/plus-C11JKkmG.js","assets/precos-DasnqQ4p.js","assets/presente-BVt9XkmT.js","assets/printer-BLhgf5eS.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-C0Cf0HpL.js","assets/regras-AAitsRmL.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-De_DlArD.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-K7cW1akW.js","assets/search-x-D_pdjIZr.js","assets/servidor-BMmbo43a.js","assets/servidor-BZ2ZarPt.js","assets/servidor-BurjH7x3.js","assets/servidor-MKuZvuXc.js","assets/sessao-CuwcDI4T.js","assets/share-2-DsVD4R1R.js","assets/share-YPJsiHlc.js","assets/shield-check-gFgsSek1.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-UM2_FAe-.js","assets/smartphone-Vf_rI3u4.js","assets/square-q8FZHps9.js","assets/src-CWB0i5_l.js","assets/star-Gxh_Thqr.js","assets/stethoscope-P9zsFk7f.js","assets/store-NB0S3erp.js","assets/supabase-CbZLGV3Y.js","assets/tag-DbnxMnib.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BrL-mMKK.js","assets/trash-0FjKJVIM.js","assets/ufs-CNOcWzD_.js","assets/upload-BiiIoKeh.js","assets/useDigitando-DvJG9tq9.js","assets/useLocais-CfLlE_T_.js","assets/useNovidades-CzHgZO2Z.js","assets/user-plus-BnjFYAzu.js","assets/x-tU8MeiOd.js","assets/xlsx-Cq9cFSVh.js"];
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
