// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "672fbddc9e0f";
const ARQUIVOS = ["assets/AreaDaEquipe-BU0ZGtsW.js","assets/Avatar-ChoTQkeB.js","assets/AvisoDeAtraso-Co12OytQ.js","assets/AvisoDeMensagem-BQJJvwh9.js","assets/BioDoMedico-BH381NVT.js","assets/BlocoConferir-DRvgxCHY.js","assets/CaixaDePresente-DOJbtIBS.js","assets/Campo-BWVgw-OG.js","assets/CartaoDeAvisos-BIHWMRMw.js","assets/CartaoVisual-BVS6qZ3b.js","assets/Contador-C7lGyV7E.js","assets/EditorDeDias-DB3Jd27P.js","assets/EquipeDaClinica-CoT5UReT.js","assets/Etapas-BMEnxfUL.js","assets/FaixaDaSemana-BkfYahy1.js","assets/FichaDoPedido-D0QDmHeh.js","assets/Folha-Tv7jbYvn.js","assets/FolhaDoGoogle-yFFzYsMb.js","assets/FolhaDocumento-BVw3mxH9.js","assets/FormularioDaAnamnese-CIjjXSHU.js","assets/Graficos-BkNuIzne.js","assets/IconesDoMenu-DMQWrXUW.js","assets/InicioDoConsultorio-DgzZFn3_.js","assets/Interruptor-BPmLp1Le.js","assets/IrParaOPainel-CeLVDDsz.js","assets/JanelaDaAjuda-DI3fjSum.js","assets/LinkDireto-Cpyo58GF.js","assets/MarcaPassoAPasso-GKEBkqwc.js","assets/MolduraDeEntrada-YpWylHVN.js","assets/MolduraDoPasso-uBmHL2Cj.js","assets/MolduraIphone-DtPGZLON.js","assets/MolduraPainel-CJYk179Z.js","assets/PaginaAcompanhamento-BBxPlmSX.js","assets/PaginaAcompanhar-BqazDCUr.js","assets/PaginaAgenda-BdPHviE-.js","assets/PaginaAjuda-DWY2X5oo.js","assets/PaginaAmostra-DOpiJnJR.js","assets/PaginaAnamnese-CmObbNoQ.js","assets/PaginaAnamneseGeral-BaZx4szw.js","assets/PaginaAssinar-DWo8JAlt.js","assets/PaginaBio-D7S8ilBS.js","assets/PaginaCadastro-t8Vepug5.js","assets/PaginaCalculadoras-CrSQckpB.js","assets/PaginaCodigo-Qutql8NI.js","assets/PaginaCompartilhados-BKdUF9AN.js","assets/PaginaConfiguracoes-DVHH0n3y.js","assets/PaginaConvite-DbhgEQiD.js","assets/PaginaCriarConta-DH5FiM3w.js","assets/PaginaDoMemed-BiDduzIN.js","assets/PaginaEntrar-BqlUj9SQ.js","assets/PaginaEquipe-CriyRDtM.js","assets/PaginaEsqueciSenha-BUXwlCid.js","assets/PaginaExcluirConta-CyuGZhyo.js","assets/PaginaFarmacia-CkG1Uv-A.js","assets/PaginaHoje-BdMo8Szh.js","assets/PaginaImprimirFicha-DrAhDnYD.js","assets/PaginaImprimirRelatorio-efPGMy-h.js","assets/PaginaInicio-C6Vt8Sie.js","assets/PaginaInstalar-TNFUrSDs.js","assets/PaginaLocais-Co240PzT.js","assets/PaginaMarca-CR2B85xz.js","assets/PaginaMeuCadastro-DMRKFg3V.js","assets/PaginaMeusPedidos-Cu_KItQd.js","assets/PaginaModeloAnamnese-B-urxFrG.js","assets/PaginaNatal-mlXQaZZZ.js","assets/PaginaNovaClinica-PQyi6Qan.js","assets/PaginaNovaEvolucao-D9z0EGDK.js","assets/PaginaNovaSenha-B4cL4fFA.js","assets/PaginaNovoPedido-J_cp5Uj3.js","assets/PaginaPaciente-Ck6bUrnN.js","assets/PaginaPacientes-C6WFpfjp.js","assets/PaginaPedido-D_pcSUF6.js","assets/PaginaPlano-CJ31x_zw.js","assets/PaginaPrimeiroAcesso-0V1nqwi6.js","assets/PaginaQuadro-BkmhS4Gm.js","assets/PaginaRecebimentos-8woO9tsm.js","assets/PaginaRelatorios-WgESqj7L.js","assets/PaginaRespostas-CVuRxyQG.js","assets/PaginaTestarGratis-CsnHQnVa.js","assets/PaginaVisaoDaClinica-CeOOW8N-.js","assets/PassoDoCodigo-CuDkUtOM.js","assets/PedidoDeTeste-DyLRuTPQ.js","assets/Pix-Ol5jneXp.js","assets/PlanoDaClinica-BaDmlwAb.js","assets/PrecoDoRemedio-DG7EaRYI.js","assets/Recorte-DuXQngRK.js","assets/Renovacoes-0kU-zJYP.js","assets/ResultadoDaEscala-DuhUNukk.js","assets/SeletorDeArquivos-DWxyobyc.js","assets/SeletorDeTema-CYoaiNM9.js","assets/acesso-BWLVNdN_.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BEzwzuPR.js","assets/arrow-left-BD8J8wpD.js","assets/arrow-right-BAFFJgDK.js","assets/arrow-up-Hi17nRNd.js","assets/arrow-up-right-uwv8KAeb.js","assets/badge-check-CnfabV9M.js","assets/bell-D3ogUUV8.js","assets/bell-ring-Cw8ym3u2.js","assets/browser-Dj0MFofn.js","assets/building-complex-B9dbDIt6.js","assets/busca-CXFV-hgN.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BcbVJhY9.js","assets/cadeado-DG24A7Fe.js","assets/calendar-check-2-Dtpm2XYm.js","assets/calendar-plus-BcjsYzX6.js","assets/caminhoNeutro-CGW287qy.js","assets/check-BkqdaYGc.js","assets/check-check-DlGe8vOt.js","assets/chevron-right-Wb-MhILP.js","assets/clipboard-list-BUaQXJUH.js","assets/clock-B80Tmtcg.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DtcBTrGp.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BlHbXwD6.js","assets/consultorio-DLOeXg7u.js","assets/convite-C6g-kXdb.js","assets/copy-RmwX9Pz8.js","assets/cores-sugeridas-B8dxRTSj.js","assets/credit-card-CLnvecM2.js","assets/dados-BFo1YsaC.js","assets/dados-BUggyrbk.js","assets/dados-Bc0iE7W_.js","assets/dados-BxACrDjg.js","assets/dados-C0jV1ito.js","assets/dados-C6eoIyS4.js","assets/dados-CA9fy0s8.js","assets/dados-z77TZFuH.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-kzoFMlCx.js","assets/documentosDoAparelho-4QmQmYyv.js","assets/download-Cz5gq0wi.js","assets/duasEtapas-B-jYRaZ1.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CJkULVXb.js","assets/escalas-u5i24vjB.js","assets/exportar-0eTpfAuz.js","assets/exportar-_U3xw8sO.js","assets/external-link-CpOZRLgF.js","assets/eye-off-CIjePENA.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-Lgm-Vi5o.js","assets/file-text-C0HoEFIW.js","assets/flask-conical-RA65l86b.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Cou2PP6W.js","assets/gift-U0WMc9OG.js","assets/guardas-BuIFiCvI.js","assets/headphones-JkCesgez.js","assets/hoje-o2UoSMqb.js","assets/image-Bw9m75Vu.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Bmd-JBHI.js","assets/index-DEtdu8JS.css","assets/index-_CIqAGNl.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DfDodBEP.js","assets/liberado-DmVAu8NM.js","assets/licenca-C2fWOkEi.js","assets/link-1DoEinYw.js","assets/link-horizontal-DDGFn36V.js","assets/linkDoPaciente-Dsz-0nBU.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-F5fpIYYw.js","assets/lock-keyhole-B_0XkrOJ.js","assets/map-pin-BGbkHyzH.js","assets/marcaNoPainel-CU0PvLm1.js","assets/memedAtivo-BMS0YOl2.js","assets/message-circle-Mm83rGdQ.js","assets/message-square-text-D2Cfjw9f.js","assets/minus-CfNOTucc.js","assets/modulo-BaXvkDwj.js","assets/notebook-pen-Cx5nexyt.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-gMfnJCGz.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-VjRaFQT3.js","assets/pencil-DyJ-QLqc.js","assets/perguntas-Bic1ukDq.js","assets/phone-DE0yMSWS.js","assets/pill-C1TqVST4.js","assets/planos-CYwG7Yzd.js","assets/plus-lPyLprBB.js","assets/precos-DasnqQ4p.js","assets/presente-P-AAR-sF.js","assets/printer-DTs1MPl0.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CglZPH6M.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-D3rKQ8PJ.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DZ1UGaxi.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-C-gUS_Vl.js","assets/search-x-BFtjJ0vD.js","assets/send-D_Q358ED.js","assets/servidor-BurjH7x3.js","assets/servidor-C-RHqfN5.js","assets/servidor-ZknqVPhJ.js","assets/servidor-cCRte75P.js","assets/sessao-ByPDpc5P.js","assets/share-2-D9FDls48.js","assets/share-BCq89TQI.js","assets/shield-check-DA1-th7H.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CXnDX05S.js","assets/smartphone-oHaDuuxI.js","assets/square-BIdDn7Xx.js","assets/src-CL1kjd-5.js","assets/star-CZk_I-B0.js","assets/stethoscope-CIOnVdpe.js","assets/store-BsAfBTg3.js","assets/supabase-CbZLGV3Y.js","assets/tag-Dtjvg4gt.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CvZ5OClQ.js","assets/trash-DrtpOmlK.js","assets/ufs-CNOcWzD_.js","assets/upload-BVd8q_kH.js","assets/useDigitando-DQFpm8tn.js","assets/useLocais-COg16bad.js","assets/user-plus-BuPO6AGq.js","assets/x-BrMVbFRC.js","assets/xlsx-Cq9cFSVh.js"];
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
