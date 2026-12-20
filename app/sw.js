// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "1fde51a8d3dc";
const ARQUIVOS = ["assets/AreaDaEquipe-BfZg3Ltf.js","assets/Avatar-Dz6FCdGg.js","assets/AvisoDeAtraso-jYTwmzL-.js","assets/AvisoDeMensagem-goyFtxwz.js","assets/BioDoMedico-Duu_sCHM.js","assets/BlocoConferir-DXY3egoo.js","assets/CaixaDePresente-BNIXwAx_.js","assets/Campo-CBddXCzN.js","assets/CartaoDeAvisos-Yw_bmA4s.js","assets/CartaoVisual-CaDYc1b7.js","assets/Contador-nqjB47Ja.js","assets/EditorDeDias-CVBcPYVY.js","assets/EquipeDaClinica-CLcqBR9Z.js","assets/Etapas-f_pikEVv.js","assets/FaixaDaSemana-AaRBO-Fb.js","assets/FichaDoPedido-BUwCgLi_.js","assets/Folha-PS8CWy3P.js","assets/FolhaDoGoogle-DYLGjLI2.js","assets/FolhaDocumento-BacCsdIF.js","assets/FormularioDaAnamnese-B2w02TzK.js","assets/Graficos-1lOVL09s.js","assets/IconesDoMenu-D7v7naLv.js","assets/InicioDoConsultorio-rzQ4M8De.js","assets/Interruptor-C2J-hTvM.js","assets/IrParaOPainel-Bgd8aEWR.js","assets/JanelaDaAjuda-CDytVxBC.js","assets/LinkDireto-DPUTvT44.js","assets/MarcaPassoAPasso-C_7-wzG-.js","assets/MolduraDeEntrada-B_9jS4M5.js","assets/MolduraDoPasso-DPuXG5xM.js","assets/MolduraIphone-xBoq9Mxx.js","assets/MolduraPainel-CG0YD8rn.js","assets/PaginaAcompanhamento-CWDEhjVy.js","assets/PaginaAcompanhar-DXT2fRUk.js","assets/PaginaAgenda-DDSjl6Ig.js","assets/PaginaAjuda-DHkBg4BU.js","assets/PaginaAmostra-Cm4m80Wk.js","assets/PaginaAnamnese-BKFO244w.js","assets/PaginaAnamneseGeral-dEAKjK07.js","assets/PaginaAssinar-DgA-wgY_.js","assets/PaginaBio-D0VtXZGi.js","assets/PaginaCadastro-CJgQ2UGb.js","assets/PaginaCalculadoras-CnKkWR9R.js","assets/PaginaCodigo-C5M51hMX.js","assets/PaginaCompartilhados-DWHu9jXh.js","assets/PaginaConfiguracoes-C6xUaRyH.js","assets/PaginaConvite-Cx5LURAr.js","assets/PaginaCriarConta-Docmr0_b.js","assets/PaginaDoMemed-BQtkHRjX.js","assets/PaginaEntrar-DEh4OOoH.js","assets/PaginaEquipe-DqnAnbLz.js","assets/PaginaEsqueciSenha-DQIwPMA6.js","assets/PaginaExcluirConta-DUk-K6MQ.js","assets/PaginaFarmacia-CwZgtNz4.js","assets/PaginaHoje-CL-Gpvh9.js","assets/PaginaImprimirFicha-DUmgXVZZ.js","assets/PaginaImprimirRelatorio-DaYZvyn8.js","assets/PaginaInicio-CAhavEyN.js","assets/PaginaInstalar-YF1fuyAT.js","assets/PaginaLocais-BrXmrlmI.js","assets/PaginaMarca-cAYA4sTL.js","assets/PaginaMeuCadastro-BWi3fibm.js","assets/PaginaMeusPedidos-B1wYVO9q.js","assets/PaginaModeloAnamnese-XxO7LjRL.js","assets/PaginaNatal-D7FSklCW.js","assets/PaginaNovaClinica-Cs0jJ0U-.js","assets/PaginaNovaEvolucao-CoScInFr.js","assets/PaginaNovaSenha-B5I_KcTj.js","assets/PaginaNovoPedido-BqLxAnBg.js","assets/PaginaPaciente-D0ROnZn_.js","assets/PaginaPacientes-dGz1axss.js","assets/PaginaPedido-C8Tu-qt7.js","assets/PaginaPlano-Z5SXTKPa.js","assets/PaginaPrimeiroAcesso-BfmG3oiF.js","assets/PaginaQuadro-DZERwO1q.js","assets/PaginaRecebimentos-C-QnJ27C.js","assets/PaginaRelatorios-qTNQZ1pq.js","assets/PaginaRespostas-Dl_CyPcN.js","assets/PaginaTestarGratis-Cbtad6jw.js","assets/PaginaVisaoDaClinica-CuHEbwpj.js","assets/PassoDoCodigo-B0o3pNoh.js","assets/PedidoDeTeste-CIFRDIjW.js","assets/Pix-4I6rP7Z5.js","assets/PlanoDaClinica-CtDr6ItI.js","assets/PrecoDoRemedio-BIhacQPp.js","assets/Recorte-DP_NuY8k.js","assets/Renovacoes-D_BMEnQT.js","assets/ResultadoDaEscala-DjISH1Zl.js","assets/SeletorDeArquivos-bGv1vcpo.js","assets/SeletorDeTema-Bsns4Ke8.js","assets/_virtual_textos-da-tela-VndMYb_B.js","assets/acesso-DEZ9htBZ.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-9gNr8g8T.js","assets/arrow-left-jPqQHaAl.js","assets/arrow-right-CmAne_A5.js","assets/arrow-up-LCcrU1Kp.js","assets/arrow-up-right-C7Wbb8Fx.js","assets/at-sign-Z9fk81Xn.js","assets/badge-check-DxZQWTCr.js","assets/bell-ChvYV8rV.js","assets/bell-ring-BxipbqYg.js","assets/browser-Dj0MFofn.js","assets/building-complex-ZvXtsn92.js","assets/busca-DNt9D5Br.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Sw6vDdZK.js","assets/cadeado-DvSfNiPA.js","assets/calendar-check-2-DrbgaEug.js","assets/calendar-plus-COmNKbGi.js","assets/caminhoNeutro-Bgx5zZBO.js","assets/check-Dm9kIlCe.js","assets/check-check-CQOLaCQF.js","assets/chevron-right-Dv50adoN.js","assets/clipboard-list-CUzoMchH.js","assets/clock-DuAB1loa.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3aGK16Y.js","assets/consultas-BvcqOrZT.js","assets/consultorio-YX80NLhw.js","assets/consultorio-Z2zuPUoH.js","assets/convite-BeyOfH8c.js","assets/copy-BcUJzhDk.js","assets/cores-sugeridas-XRkkNs0T.js","assets/credit-card-Ca5nV4nf.js","assets/dados-CGmnA46w.js","assets/dados-CUy1x0sM.js","assets/dados-CaubkZCO.js","assets/dados-CfwNygFJ.js","assets/dados-DFQ6WCZf.js","assets/dados-DuM8kr79.js","assets/dados-yhq5ydAG.js","assets/dados-yr7zZwHA.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B1CrhNZE.js","assets/documentosDoAparelho-CCwyOGCd.js","assets/download-C11decwe.js","assets/duasEtapas-zhVxM2JL.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Dd0d3HkL.js","assets/escalas-u5i24vjB.js","assets/exportar-BogvQJ1y.js","assets/exportar-SdGOgeVI.js","assets/external-link-B7prNog2.js","assets/eye-uTiQvgFc.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-D9n5vrTh.js","assets/file-spreadsheet-BDgZqBpx.js","assets/file-text-BkrbywA9.js","assets/flask-conical-bDzdnLFu.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CKSadtQm.js","assets/gift-DqTVV3yb.js","assets/guardas-ByghaQK3.js","assets/headphones-BRjequ07.js","assets/hoje-o2UoSMqb.js","assets/image-C4e_7h48.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-BbQ0K0WZ.js","assets/index-B1V5-Iae.js","assets/index-BI80pdzD.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-NhvrJK4b.js","assets/liberado-Du22Nptz.js","assets/licenca-9uzq8KGc.js","assets/link-1DoEinYw.js","assets/link-horizontal-1HmO_pBt.js","assets/linkDoPaciente-C2oEreye.js","assets/list-checks-DRV5-Lr_.js","assets/lock-Dz16sF-w.js","assets/lock-keyhole-BQebRWaP.js","assets/map-pin-BLfWlz_I.js","assets/marcaNoPainel-7uoFKYKr.js","assets/memedAtivo-BdRMR0W3.js","assets/message-circle-BWYdu3Vf.js","assets/message-square-text-B7xGcVhj.js","assets/minus-D6qc_yHQ.js","assets/modulo-Cgt5Sgfs.js","assets/notebook-pen-Djk4wEPQ.js","assets/origem-LY1LeSy4.js","assets/party-popper-Cl2ekpTQ.js","assets/passos-U4wg9Rrx.js","assets/pecas-BcvydKO_.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-JzAJAzax.js","assets/pencil-BLX98ki8.js","assets/perguntas-Bic1ukDq.js","assets/phone-Bqr9aliv.js","assets/pill-T3x7zYjZ.js","assets/planos-CYwG7Yzd.js","assets/plus-BREEmx3s.js","assets/precos-DasnqQ4p.js","assets/presente-DeI8olns.js","assets/printer-DSwOSskC.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DblV5Ifh.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-Dd7Ra8Ja.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-CbHVzHTH.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DjvW_bfp.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-C1etKWFA.js","assets/search-x-BrWFdd2R.js","assets/send-CIiO_41z.js","assets/servidor-BCPdo4J9.js","assets/servidor-BurjH7x3.js","assets/servidor-C7RU2uN7.js","assets/servidor-CvJsChZj.js","assets/servidor-Dw7XMRl-.js","assets/sessao-1CkOd6S1.js","assets/share-2-CBFbgCp-.js","assets/share-9M7SlGCj.js","assets/shield-check-BiluTG7f.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-5Yv3lP-g.js","assets/smartphone-nmZMSCfN.js","assets/square-DMrmBZfb.js","assets/src-D72j-ceP.js","assets/star-CzDtnZ-x.js","assets/stethoscope-BrpifaMr.js","assets/store-M5WH_Y_A.js","assets/supabase-CbZLGV3Y.js","assets/tag-C3g8-qU7.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DbtlDZLa.js","assets/trash-CF67kqM5.js","assets/ufs-CNOcWzD_.js","assets/upload-BW-d4XrO.js","assets/useDigitando-BurFDw7a.js","assets/useLocais-0iAbpzWC.js","assets/user-plus-D6NLv0WD.js","assets/x-BqPB_vCI.js","assets/xlsx-Cq9cFSVh.js"];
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
