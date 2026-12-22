// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0b7725d2e55c";
const ARQUIVOS = ["assets/AreaDaEquipe-FABE35Wm.js","assets/Avatar-ABvXkvgq.js","assets/AvisoDeAtraso-Dk9ujbSw.js","assets/AvisoDeMensagem-C22zhmKD.js","assets/BioDoMedico-zqn5cJEf.js","assets/BlocoConferir-Nv8f4b3O.js","assets/CaixaDePresente-Bs9TTuMy.js","assets/Campo-N3l23F-c.js","assets/CartaoDeAvisos-BCFjD9lR.js","assets/CartaoVisual-BBJYd22M.js","assets/Contador-BSqJqd8p.js","assets/Diagnosticos-Cida5IDl.js","assets/EditorDeDias-C5F8NE6x.js","assets/EquipeDaClinica-pRwQGdig.js","assets/Etapas-DiGv-JoK.js","assets/FaixaDaSemana-DmphIhoU.js","assets/FichaDoPedido-qkhJ0SZ6.js","assets/Folha-zHvTMUr-.js","assets/FolhaCid-DeEV-ppS.js","assets/FolhaDoGoogle-hvKJzD4E.js","assets/FolhaDocumento-DS9-rJIa.js","assets/FormularioDaAnamnese-DQ3lGGf5.js","assets/Graficos-DaK8rjJL.js","assets/IconesDoMenu-DZUPfKR9.js","assets/InicioDoConsultorio-BdNHE5zX.js","assets/Interruptor-BazMvw8M.js","assets/IrParaOPainel-CRPyyJ9e.js","assets/JanelaDaAjuda-LII3X4Pa.js","assets/LinkDireto-jJVBk75F.js","assets/MarcaPassoAPasso-BXxxtojp.js","assets/MemedPassoAPasso-BWgFzOCq.js","assets/MolduraDeEntrada-CDk_JDFQ.js","assets/MolduraDoPasso-CZQ56483.js","assets/MolduraPainel-CdOAGCe6.js","assets/PaginaAcompanhamento-CE3z17ML.js","assets/PaginaAcompanhar-B6NHqsIc.js","assets/PaginaAgenda-DAUBkDTb.js","assets/PaginaAjuda-YSDTORKO.js","assets/PaginaAmostra-SV1BdB-v.js","assets/PaginaAnamnese-nPAUdjtN.js","assets/PaginaAnamneseGeral-MyuRqjpS.js","assets/PaginaAssinar-DMdGyUvE.js","assets/PaginaBio-CjNskkpE.js","assets/PaginaCadastro-B3YASUHc.js","assets/PaginaCalculadoras-CbYRxcRu.js","assets/PaginaCodigo-B8FZK6i4.js","assets/PaginaCompartilhados-C8-vDF1E.js","assets/PaginaConfiguracoes-BkxtDrn8.js","assets/PaginaConvite-DWLaNk-B.js","assets/PaginaCriarConta-DMFzcPOI.js","assets/PaginaDoMemed-DillIXDD.js","assets/PaginaEntrar-DRVkRKSh.js","assets/PaginaEquipe-BK0Wn_Qo.js","assets/PaginaEsqueciSenha-DwSXjlDQ.js","assets/PaginaExcluirConta-CKlyWCo9.js","assets/PaginaFarmacia-qrcfx8vl.js","assets/PaginaHoje-B7OFQ0eP.js","assets/PaginaImprimirFicha-UN2Hl_DI.js","assets/PaginaImprimirRelatorio-DWsryR6_.js","assets/PaginaInicio-DcBI1Zjw.js","assets/PaginaInstalar-CkSZS0xU.js","assets/PaginaLocais-aYI8RS6V.js","assets/PaginaMarca-BDLYAXAk.js","assets/PaginaMeuCadastro-Dy9cQuhP.js","assets/PaginaMeusPedidos-itqK7ZcR.js","assets/PaginaModeloAnamnese-tcV3_5jy.js","assets/PaginaModulos-5qsoSczu.js","assets/PaginaNatal-C5gI5zkB.js","assets/PaginaNovaClinica-oRdOnLHD.js","assets/PaginaNovaEvolucao-C5We8Ql5.js","assets/PaginaNovaSenha-tjFIbKsN.js","assets/PaginaNovoPedido-8JRWj0zU.js","assets/PaginaPaciente-CgVABG_2.js","assets/PaginaPacientes-CcsPeCtM.js","assets/PaginaPedido-CnEhFslQ.js","assets/PaginaPlano-BlKBiXQQ.js","assets/PaginaPrimeiroAcesso-COKiVJbK.js","assets/PaginaQuadro-BnDd7D6J.js","assets/PaginaRecebimentos-CO8cy66k.js","assets/PaginaRelatorios-DOwm4keu.js","assets/PaginaRespostas-g0Fwwruv.js","assets/PaginaTestarGratis-CXkZ9fmp.js","assets/PaginaVisaoDaClinica-DieMyWAf.js","assets/PassoDoCodigo-DipxqinZ.js","assets/PedidoDeTeste-CSApuZVY.js","assets/Pix-tiNP-bfT.js","assets/PlanoDaClinica-4RbT9vv0.js","assets/PrecoDoRemedio-BtEBURwA.js","assets/Recorte-D5drKK-v.js","assets/Renovacoes-tGvxiEXe.js","assets/SeletorDeArquivos-DsqAKVT4.js","assets/SeletorDeTema-Z6RDL1MN.js","assets/Tutor-DpOiwkSi.js","assets/WhatsappConfirmado-DGtS2vXD.js","assets/_virtual_textos-da-tela-CfFJ9t2z.js","assets/acesso-D6WS4jnc.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-CgqtksvV.js","assets/arrow-down-B0nr9jM8.js","assets/arrow-left-C5TJ68wJ.js","assets/arrow-right-vQE51JXw.js","assets/arrow-up-DEUzQV6f.js","assets/arrow-up-right-BcA7pwYf.js","assets/at-sign-8bRuzl9y.js","assets/badge-check-CcGxHJTK.js","assets/ban-lWnsnvsa.js","assets/bell-Duje8Kr6.js","assets/bell-ring-CIteVgIQ.js","assets/browser-Dj0MFofn.js","assets/building-complex--SQ9euxF.js","assets/busca-VKcNjKyH.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BeXBlDan.js","assets/cadeado-tZRO1wYm.js","assets/calendar-check-2-L3IGfeYU.js","assets/calendar-plus-D7oZ-G92.js","assets/caminhoNeutro-u7Y2ns0K.js","assets/check-JnPDE1ST.js","assets/check-check-vezyEN2W.js","assets/chevron-right-DGqe1Lw4.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-BB4MnGlX.js","assets/clock-4rLFVjem.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-0F58vGw1.js","assets/consultas-DJSGkZIf.js","assets/consultorio-CHcaEkh3.js","assets/consultorio-CeCJVn0n.js","assets/convite-CPMn63QT.js","assets/copy-BoB1RUUt.js","assets/cores-sugeridas-CvCc4ULz.js","assets/credit-card-BoSurNld.js","assets/dados-B9GNKacU.js","assets/dados-CLGwWd7t.js","assets/dados-CLdGHHmw.js","assets/dados-CivpL9tk.js","assets/dados-CoofcqhB.js","assets/dados-DI4wQRWE.js","assets/dados-DfXfdZCz.js","assets/dados-Ds1R3nLw.js","assets/dados-dGtneYWd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DjQDuwwZ.js","assets/documentosDoAparelho-D0r8nEs3.js","assets/download-Qwf-N_Z7.js","assets/duasEtapas-H74NO8bH.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DHVGMwAe.js","assets/escalas-u5i24vjB.js","assets/exportar-BapT7cK9.js","assets/exportar-D_paink5.js","assets/external-link-Bc3Ht_5l.js","assets/eye-DTSBWS5G.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-b6R34bCj.js","assets/file-spreadsheet-D2Tz-7O5.js","assets/file-text-DiusosqP.js","assets/flask-conical-BUE-Sw0D.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CKx3VHj6.js","assets/formulario-CpxEOP48.js","assets/foto-CW_eecHy.js","assets/gift-BpYSvl4K.js","assets/guardas-DLEVEM0h.js","assets/headphones-B-MJHJao.js","assets/hoje-o2UoSMqb.js","assets/image-CE8M57Bk.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CcNzV2Do.js","assets/inbox-h8XvvR0e.js","assets/index-B8lfNURC.css","assets/index-w9rpt4qj.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Cm7-Abdl.js","assets/liberado-B6x1cssN.js","assets/licenca-hhEZe_gB.js","assets/link-1DoEinYw.js","assets/link-horizontal-5wORmls-.js","assets/linkDoPaciente-CIgM8kg4.js","assets/list-checks-2fra43RG.js","assets/lock-ByBbKLzN.js","assets/lock-keyhole-CrvXfwJ_.js","assets/map-pin-CsFvrKHG.js","assets/marcaNoPainel-CZTHR-tD.js","assets/memedAtivo-B29T-G-7.js","assets/message-circle-CdjZTw2k.js","assets/message-square-text-CysPcf3S.js","assets/minus-B9j9I0xj.js","assets/modulo-B-PgTCPc.js","assets/notebook-pen-CYDEjOLQ.js","assets/origem-CA6Qes0Z.js","assets/party-popper-CHW1aOeA.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-Dei6qNR5.js","assets/pedirMedicaoDoCadastro-BdpPDN9B.js","assets/pen-line-aEafSh_o.js","assets/pencil-B1-zRfT8.js","assets/perguntas-Bic1ukDq.js","assets/phone-Bv6eoiJU.js","assets/pill-DVjj2uuz.js","assets/planos-CYwG7Yzd.js","assets/play-DeqIv3NW.js","assets/plus-Df55yjqr.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-xLC5mMoE.js","assets/printer-xON8B9vf.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-C7QcRrHm.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-LZm44ki1.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-BIabw0Vd.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-C48S6a7q.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-BudIFNPi.js","assets/search-x-BC54AEwk.js","assets/servidor-BFQHt-GT.js","assets/servidor-BVuMNlNy.js","assets/servidor-DNRjSD47.js","assets/servidor-DrwlWwI1.js","assets/servidor-TGVhKqe3.js","assets/share-2-DOGgl2ZA.js","assets/share-65Zvbz-3.js","assets/shield-check-C50mj7Bp.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DcxT7bbL.js","assets/smartphone-DJr9E_z9.js","assets/square-DJuNJvXA.js","assets/src-BIoy4-7X.js","assets/star-DlltT0Nf.js","assets/stethoscope-BbkvRPB_.js","assets/store-CXYRk6iu.js","assets/tag-DbGUQU3M.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CaoNKGMz.js","assets/trash-B_JYtQ85.js","assets/ufs-CNOcWzD_.js","assets/upload-BmACeqaF.js","assets/useDigitando-psd6-VyZ.js","assets/useLocais-Bme0DJox.js","assets/user-plus-pPm2Q0Lc.js","assets/x-Ba2gjp_Y.js","assets/xlsx-Cq9cFSVh.js"];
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
