// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4489e81bfc8c";
const ARQUIVOS = ["assets/AreaDaEquipe-DokEeDrJ.js","assets/Avatar-CE4AJIvy.js","assets/AvisoDeAtraso-5XZa8G_w.js","assets/BioDoMedico-CiNZiHNw.js","assets/BlocoConferir-B38TxIFD.js","assets/CaixaDePresente-CqgXLDwy.js","assets/Campo-aBpgJQgA.js","assets/CartaoDeAvisos-hl_3WyR-.js","assets/CartaoVisual-Ct9cLH4T.js","assets/Contador-1h7al1rL.js","assets/EditorDeDias-CdibUaSe.js","assets/EquipeDaClinica-Ct6SthH7.js","assets/Etapas-C3cCmqp9.js","assets/FaixaDaSemana-DQZm8z8A.js","assets/FichaDoPedido-ClfKjW-v.js","assets/Folha-CW5qoikl.js","assets/FolhaDoGoogle-CvI3U-KH.js","assets/FolhaDocumento-DPHohooa.js","assets/FormularioDaAnamnese-C9E14qzj.js","assets/Graficos-3tdUC3XW.js","assets/IconesDoMenu-BtLA6I4Z.js","assets/InicioDoConsultorio-_CzycYyT.js","assets/Interruptor-CVbHzrgV.js","assets/IrParaOPainel-5eau5XjR.js","assets/LinkDireto-UwSAo5pN.js","assets/MolduraComFoto-CsxAN-Fj.js","assets/MolduraPainel-dC_THa_y.js","assets/PaginaAcompanhamento-BYraEVQJ.js","assets/PaginaAcompanhar-B_CpI4v9.js","assets/PaginaAgenda-9k-Eh7dy.js","assets/PaginaAmostra-BLzEGrsy.js","assets/PaginaAnamnese-JLs0Az1w.js","assets/PaginaAnamneseGeral-CnGNEJVv.js","assets/PaginaAssinar-eLPF4PES.js","assets/PaginaBio-ChKmTI1F.js","assets/PaginaCadastro-BleX4Xjk.js","assets/PaginaCalculadoras-Dckf1e0n.js","assets/PaginaCodigo-DrTNLpx3.js","assets/PaginaCompartilhados-goxlCD9k.js","assets/PaginaConfiguracoes-BFjZMEa-.js","assets/PaginaConvite-DsEJsQRD.js","assets/PaginaCriarConta-DpHUbhY8.js","assets/PaginaDoMemed-f3QVbLFy.js","assets/PaginaEntrar-ykA4Gbn7.js","assets/PaginaEquipe-BBgLnYBr.js","assets/PaginaEsqueciSenha-DZmviNd5.js","assets/PaginaExcluirConta-BoDm7tOj.js","assets/PaginaFarmacia-CrvvecS7.js","assets/PaginaHoje-wUqpHROb.js","assets/PaginaImprimirFicha-Cun_XBOu.js","assets/PaginaImprimirRelatorio-Cgom2U5y.js","assets/PaginaInicio-Cs-q18GD.js","assets/PaginaInstalar-DqGtlZIh.js","assets/PaginaLocais-DhsQRnU8.js","assets/PaginaMarca-DSh6QH-y.js","assets/PaginaMeuCadastro-BzexKKyU.js","assets/PaginaMeusPedidos-DNL6ZuHB.js","assets/PaginaModeloAnamnese-CaTxfzXK.js","assets/PaginaNatal-DddrDu8t.js","assets/PaginaNovaClinica-Df0izzHw.js","assets/PaginaNovaEvolucao-CFTwg_LB.js","assets/PaginaNovaSenha-Dgz3205l.js","assets/PaginaNovoPedido-qSMg_SN0.js","assets/PaginaPaciente-BLql51jJ.js","assets/PaginaPacientes-BlAR6V_f.js","assets/PaginaPedido-CbS9-SLv.js","assets/PaginaPlano-B_GXfEq0.js","assets/PaginaPrimeiroAcesso-Bd0b462v.js","assets/PaginaQuadro-Ic_5ihTA.js","assets/PaginaRecebimentos-C8K7DomP.js","assets/PaginaRelatorios-DEN1BhmQ.js","assets/PaginaRespostas-DMs8kBOC.js","assets/PaginaVisaoDaClinica-iv0-R0pi.js","assets/Pix-DuHBlpTC.js","assets/PlanoDaClinica-Db215mfi.js","assets/PrecoDoRemedio-BRkV7S33.js","assets/Recorte-B33V6E1s.js","assets/Renovacoes-LoqzAURh.js","assets/ResultadoDaEscala-CIvhNYpO.js","assets/SeletorDeArquivos-DueQyHH7.js","assets/SeletorDeTema-CWZ8Ud0u.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-Dr__WW5U.js","assets/arrow-right-bgODmh81.js","assets/arrow-up-Tx_IvYfX.js","assets/arrow-up-right-B0AEzTbk.js","assets/badge-check-DO6f1A5G.js","assets/bell-ring-BHycMqqz.js","assets/browser-Dj0MFofn.js","assets/building-complex-C64nEAIY.js","assets/busca-6RptyLT7.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BIES22UO.js","assets/cadeado-DJqog9v1.js","assets/calendar-check-2-t-aPQM3F.js","assets/calendar-plus-C10iaKJS.js","assets/caminhoNeutro-WqP8EixP.js","assets/check-BQmTPEpv.js","assets/chevron-right-BHQtrkUf.js","assets/clipboard-list-DCF17rsR.js","assets/clock-CWgxIY8A.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DNeWFhvY.js","assets/consultas-CUwU4mwm.js","assets/consultorio-DzJ-A25r.js","assets/consultorio-HDwZbwXZ.js","assets/convite-Ulg4dNwK.js","assets/copy-Cj4RtlBw.js","assets/cores-sugeridas-DLux9Sy9.js","assets/credit-card-BoVwRcXU.js","assets/dados-18AJM7CE.js","assets/dados-B6aKB00c.js","assets/dados-BKhxXDOB.js","assets/dados-BsPIIm-h.js","assets/dados-C6rlqO7d.js","assets/dados-eRZ9hoE_.js","assets/dados-kdvA35hm.js","assets/dados-wBfCB6wd.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CGPCETy_.js","assets/documentosDoAparelho-CdVWLkDE.js","assets/download-CKsDIbjn.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DOttwlCC.js","assets/erros-Ah1e8R4L.js","assets/escalas-u5i24vjB.js","assets/exportar-BuCZDXpa.js","assets/exportar-DLusWdp7.js","assets/external-link-DJfQNgAR.js","assets/eye-off-CJkmouAl.js","assets/faceId-CQo0IIwR.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-CTGYdW1I.js","assets/file-text-CEujoFM5.js","assets/flask-conical-DpM8dqCU.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-gNAbh_pw.js","assets/guardas-CyIv6OwA.js","assets/hoje-o2UoSMqb.js","assets/image-N2IykqHw.js","assets/imagem-Cw0ri5E6.js","assets/imagens-MMuypVpR.js","assets/inbox-DA5n8F51.js","assets/index-Bhf4v7BF.css","assets/index-Cu8wR5NV.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CnTyymvv.js","assets/licenca-ixiIEP_-.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-D7jKTzS7.js","assets/linkDoPaciente-yBjoNenR.js","assets/lock-BPW3Op6T.js","assets/lock-keyhole-D8nSCk8R.js","assets/map-pin-C62a41tP.js","assets/marcaNoPainel-eITlRhv7.js","assets/message-circle-s88ps7lx.js","assets/minus-Fi8thsIv.js","assets/modulo-BGjslM7n.js","assets/notebook-pen-CPSSg_4L.js","assets/origem-B2q1Y_YV.js","assets/pecas-aufijah2.js","assets/pedirConferenciaDeCpf-GsqTbC5_.js","assets/pen-line--l6OWriU.js","assets/pencil-bpJfz1uK.js","assets/perguntas-Bic1ukDq.js","assets/phone-qdddDaq9.js","assets/pill-gBmSv6zH.js","assets/planos-CYwG7Yzd.js","assets/plus-CzBSE0mi.js","assets/precos-DasnqQ4p.js","assets/presente-B_oA0CLU.js","assets/printer-CHzgpUVJ.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CMHnEn3Z.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-CuHwO8eu.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Dt1kODx9.js","assets/saude-7r0syGUH.js","assets/search-C1-g-Cww.js","assets/search-x-Di-NBCew.js","assets/servidor-BC_wHCOj.js","assets/servidor-CYotjfOE.js","assets/servidor-CtdsIBlg.js","assets/sessao-DybZkk0n.js","assets/share-2-CsiNU40v.js","assets/share-D6e0mMpX.js","assets/shield-check-BZ87ESFR.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BWU-q0Qm.js","assets/smartphone-COHo9MZU.js","assets/src-CEgR5DR9.js","assets/star-QFHNheGP.js","assets/stethoscope-B1oCHuV1.js","assets/store-Ba-OncD6.js","assets/tag-DIkuHNHm.js","assets/tipos-BjnhuzXN.js","assets/transicao-DgNJeUXD.js","assets/trash-BbmFBwaR.js","assets/ufs-CNOcWzD_.js","assets/upload-CI4Hc86O.js","assets/useLocais-DJeE58gw.js","assets/user-plus-Dr3WtkKA.js","assets/x-Bi7tBmPU.js","assets/xlsx-Cq9cFSVh.js"];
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
