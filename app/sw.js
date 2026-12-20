// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0d402d7221be";
const ARQUIVOS = ["assets/AreaDaEquipe-CXU1NaPA.js","assets/Avatar-Nb40LW1x.js","assets/AvisoDeAtraso-DcTo7Bcu.js","assets/AvisoDeMensagem-Bichi7oR.js","assets/BioDoMedico-3EXIvl3L.js","assets/BlocoConferir-B8YnArl5.js","assets/CaixaDePresente-BzRNeg8H.js","assets/Campo-B_vMkc5N.js","assets/CartaoDeAvisos-C7n1orhf.js","assets/CartaoVisual-2mVZwO6E.js","assets/Contador-T83CqtlD.js","assets/EditorDeDias-Dmtpr4v9.js","assets/EquipeDaClinica-C9cGeqB5.js","assets/Etapas-Dq1NHGWo.js","assets/FaixaDaSemana-DfLWDZ-r.js","assets/FichaDoPedido-n1joMB0W.js","assets/Folha-Ba5SBH54.js","assets/FolhaDoGoogle-C0rhRcJY.js","assets/FolhaDocumento-Bw0PDzxT.js","assets/FormularioDaAnamnese-B8vgAt1P.js","assets/Graficos-BYhTXX8H.js","assets/IconesDoMenu-DhoVSROm.js","assets/InicioDoConsultorio-BGKnXhkY.js","assets/Interruptor-D_lGuysl.js","assets/IrParaOPainel-ChYo09_p.js","assets/JanelaDaAjuda-CbfLO3pl.js","assets/LinkDireto-BRW3iyyS.js","assets/MarcaPassoAPasso-GVRozvxi.js","assets/MolduraDeEntrada-CvCTZaTg.js","assets/MolduraDoPasso-v-I1HQbp.js","assets/MolduraIphone-CSB7LzjB.js","assets/MolduraPainel-BKaNA1pw.js","assets/PaginaAcompanhamento-RLlKrbQE.js","assets/PaginaAcompanhar-DNGp3ns-.js","assets/PaginaAgenda-t2BFBz_G.js","assets/PaginaAjuda-DVfIQ0Nj.js","assets/PaginaAmostra-DwlY5j6H.js","assets/PaginaAnamnese-CJpW6Xe7.js","assets/PaginaAnamneseGeral-t5q5IcKM.js","assets/PaginaAssinar-SZwz8HjB.js","assets/PaginaBio-1nzRe5zM.js","assets/PaginaCadastro-BDz9W28_.js","assets/PaginaCalculadoras-BVOjwT8E.js","assets/PaginaCodigo-Cnw8FEHW.js","assets/PaginaCompartilhados-BipG5GhW.js","assets/PaginaConfiguracoes-D81zCsJQ.js","assets/PaginaConvite-BimivEVk.js","assets/PaginaCriarConta-B1AehS0k.js","assets/PaginaDoMemed-D51yAdwN.js","assets/PaginaEntrar-B1vEzryE.js","assets/PaginaEquipe-DvWxCfut.js","assets/PaginaEsqueciSenha-BIUlnZYw.js","assets/PaginaExcluirConta-DJcWQvfy.js","assets/PaginaFarmacia-Dvk8H4Vc.js","assets/PaginaHoje-D4fPaeXM.js","assets/PaginaImprimirFicha-BXv11G-7.js","assets/PaginaImprimirRelatorio-CGZjcBiD.js","assets/PaginaInicio-C_Nq8Q1k.js","assets/PaginaInstalar-Ct8LNYDw.js","assets/PaginaLocais-Dqe-1Wl9.js","assets/PaginaMarca-DUgDv7_i.js","assets/PaginaMeuCadastro-DiP4y2lo.js","assets/PaginaMeusPedidos-B1EBb3yv.js","assets/PaginaModeloAnamnese-C7oygzci.js","assets/PaginaNatal-TySWq8fx.js","assets/PaginaNovaClinica-BJ-s9-83.js","assets/PaginaNovaEvolucao-DDB_9s6I.js","assets/PaginaNovaSenha-C-50ZB_u.js","assets/PaginaNovoPedido-BJ6XVF6Z.js","assets/PaginaPaciente-DFnqTB6I.js","assets/PaginaPacientes-MJY3nO8C.js","assets/PaginaPedido-CGQnBAIq.js","assets/PaginaPlano-Dkac7ERd.js","assets/PaginaPrimeiroAcesso-e_YVr6ZH.js","assets/PaginaQuadro-DXtVURGV.js","assets/PaginaRecebimentos-BC2zjYFH.js","assets/PaginaRelatorios-CHfSKkc5.js","assets/PaginaRespostas-Di84nwS7.js","assets/PaginaTestarGratis-C8lo-3oo.js","assets/PaginaVisaoDaClinica-Br4qTuX1.js","assets/PassoDoCodigo-CxcReKMq.js","assets/PedidoDeTeste-BWoe3Bww.js","assets/Pix-DFyFURmr.js","assets/PlanoDaClinica-DLQO8f1Y.js","assets/PrecoDoRemedio-k8BKZByx.js","assets/Recorte-BUFkgq3f.js","assets/Renovacoes-BO_LAszz.js","assets/ResultadoDaEscala-BvYb09gQ.js","assets/SeletorDeArquivos-BzfVcXDL.js","assets/SeletorDeTema-Beu3IaOZ.js","assets/acesso-DcclRrNq.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-7Lh9CEF5.js","assets/arrow-left-CQSTvpiC.js","assets/arrow-right-Hd3wVPOW.js","assets/arrow-up-CQpvEfoO.js","assets/arrow-up-right-BtxX8tN3.js","assets/badge-check-CoOWuoL3.js","assets/bell-Bow0T5P9.js","assets/bell-ring-UKVaHpJC.js","assets/browser-Dj0MFofn.js","assets/building-complex-mZjF60-E.js","assets/busca-fIWcKtAy.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-C5APh7YY.js","assets/cadeado-CdqjoMt6.js","assets/calendar-check-2-BTBB9dbH.js","assets/calendar-plus-D8d_Ekto.js","assets/caminhoNeutro-Be40orGM.js","assets/check-Dw5zxQHH.js","assets/check-check-DS-F83tH.js","assets/chevron-right-km-R0_BD.js","assets/clipboard-list-R-7CZucH.js","assets/clock-BU6qIzU_.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C1clnnN_.js","assets/consultas-BvcqOrZT.js","assets/consultorio-CGEmkyhj.js","assets/consultorio-MZVYN7YY.js","assets/convite-CTC442nD.js","assets/copy-B3GxTE4A.js","assets/cores-sugeridas-Dbu_GHoR.js","assets/credit-card-BnrPSQmi.js","assets/dados-CXxB6U_S.js","assets/dados-CZ0J0XVg.js","assets/dados-CqPONbf4.js","assets/dados-CroOfyHX.js","assets/dados-DLbyYmxw.js","assets/dados-DdwCb2vq.js","assets/dados-DuxqeOQg.js","assets/dados-zGakKiwd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BR8gTBSk.js","assets/documentosDoAparelho-Cxk7hZ_c.js","assets/download-DwHXMfCH.js","assets/duasEtapas-DOJUAph-.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bwr-VX2u.js","assets/escalas-u5i24vjB.js","assets/exportar-B87y7wTm.js","assets/exportar-DTsoVGLB.js","assets/external-link-BFfvs5-J.js","assets/eye-BpF8jy7Z.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-BtuFANuc.js","assets/file-text-BYa2beR0.js","assets/flask-conical-Ct_coF9_.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CrMHpH9y.js","assets/gift-DSHubQUF.js","assets/guardas-CmcpN3Rj.js","assets/headphones-BKbYpT9U.js","assets/hoje-o2UoSMqb.js","assets/image-C3BBZuRr.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-zuNyg93l.js","assets/index-BDiyw_tX.css","assets/index-aAj4FrrD.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Bi5nF5W_.js","assets/liberado-DknHRulo.js","assets/licenca-AFVfkj1p.js","assets/link-1DoEinYw.js","assets/link-horizontal-u1VoPJMW.js","assets/linkDoPaciente-DUFflAa_.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-DxytDe4H.js","assets/lock-keyhole-eNu3Tq-Y.js","assets/map-pin-CiUdsK4-.js","assets/marcaNoPainel-it1MUvCJ.js","assets/memedAtivo-8B0wQSsX.js","assets/message-circle-Ba4lw_72.js","assets/message-square-text-Bp3geweo.js","assets/minus-C-sQSxHV.js","assets/modulo-B7M7zgVQ.js","assets/notebook-pen-D8OyMGjI.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-7FeTf2zW.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CGap8s3_.js","assets/pencil-DuigsN8h.js","assets/perguntas-Bic1ukDq.js","assets/phone-Cc5682eE.js","assets/pill-oKDHQQV8.js","assets/planos-CYwG7Yzd.js","assets/plus-ByWcZiKW.js","assets/precos-DasnqQ4p.js","assets/presente-9VVMTP_w.js","assets/printer-Darqk2IE.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-C1z5uYjI.js","assets/regras-BXD7bKzD.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DAc-mt2-.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-9o26w6qz.js","assets/search-x-DwWGl3Jg.js","assets/send-D4qD_IoW.js","assets/servidor-B-S27UQ_.js","assets/servidor-BurjH7x3.js","assets/servidor-DnCBj7W8.js","assets/servidor-LDVanhoJ.js","assets/sessao-BLA1mARi.js","assets/share-2-B_Yp4IKf.js","assets/share-C3ZUMXx5.js","assets/shield-check-BqwYJ7AM.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D5JJfsAs.js","assets/smartphone-B31xtvyV.js","assets/square-BkHQt20X.js","assets/src-XvqOPlXi.js","assets/star-C9zSP6lX.js","assets/stethoscope-PHIg5tmp.js","assets/store-DGfU4tAJ.js","assets/supabase-CbZLGV3Y.js","assets/tag-BHhDLrzG.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BJSDqhEI.js","assets/trash-DVA4VK1o.js","assets/ufs-CNOcWzD_.js","assets/upload-DzDM8Ma-.js","assets/useDigitando-BohKuOFq.js","assets/useLocais-AUR2ieKi.js","assets/user-plus-rSnDiMxx.js","assets/x-BtHy73qZ.js","assets/xlsx-Cq9cFSVh.js"];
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
