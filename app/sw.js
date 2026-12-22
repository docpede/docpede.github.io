// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "dd4bfb8e75ec";
const ARQUIVOS = ["assets/AreaDaEquipe-5hy8zW2i.js","assets/Avatar-5xmJ_Z6y.js","assets/AvisoDeAtraso-DTWRlwLS.js","assets/AvisoDeMensagem-DSMTcfhC.js","assets/BioDoMedico-Ddf3US4Z.js","assets/BlocoConferir-CEVLHZX7.js","assets/CaixaDePresente-Brsw4KWE.js","assets/Campo-BqMcJLJS.js","assets/CartaoDeAvisos-jrFoPjtd.js","assets/CartaoVisual-BvE_lhch.js","assets/Contador-DTYBJ-ZF.js","assets/Diagnosticos-CLRcIhuq.js","assets/EditorDeDias-CulamYeI.js","assets/EquipeDaClinica-D3xE4O32.js","assets/Etapas-DUg_Mlx4.js","assets/FaixaDaSemana-D78sVzEW.js","assets/FichaDoPedido-CW0HxluM.js","assets/Folha-zaaA2O_3.js","assets/FolhaCid-Dajqm8mm.js","assets/FolhaDoGoogle-BlxvtTVA.js","assets/FolhaDocumento-BbxEx5Bv.js","assets/FormularioDaAnamnese-CIK0YXUF.js","assets/Graficos-Bu4KNQpg.js","assets/IconesDoMenu-BhPu1eVK.js","assets/InicioDoConsultorio-CPAChitI.js","assets/Interruptor-D8TdyD0L.js","assets/IrParaOPainel-DtxNLmcW.js","assets/JanelaDaAjuda-D_fVWtf4.js","assets/LinkDireto-DvIuy6oU.js","assets/Lipetto-BbgTwkuM.js","assets/MarcaPassoAPasso-BKYB_IqM.js","assets/MemedPassoAPasso-DVkWUQNy.js","assets/MolduraDeEntrada-BIO-yz7z.js","assets/MolduraDoPasso-Djh1uhb3.js","assets/MolduraPainel-CXP_rTRb.js","assets/PaginaAcompanhamento-CJFq8S2p.js","assets/PaginaAcompanhar-DLeqFnab.js","assets/PaginaAgenda-C1ZSDII_.js","assets/PaginaAjuda-BdunyuAI.js","assets/PaginaAmostra-Bx8t_92Z.js","assets/PaginaAnamnese-CiLLqDuf.js","assets/PaginaAnamneseGeral-DxWh8ab-.js","assets/PaginaAssinar-BVhb9JO-.js","assets/PaginaBio-CbUMwRNH.js","assets/PaginaCadastro-CwhNLU-7.js","assets/PaginaCalculadoras-CPypUxr9.js","assets/PaginaCodigo-CbtZVv4k.js","assets/PaginaCompartilhados-CRDkPNKG.js","assets/PaginaConfiguracoes-0giCDFRN.js","assets/PaginaConvite-BmDVEl6k.js","assets/PaginaCriarConta-CJiVj6lR.js","assets/PaginaDoMemed-DnBjrzLx.js","assets/PaginaEntrar-CMjj4sdZ.js","assets/PaginaEquipe-CMofpa7v.js","assets/PaginaEsqueciSenha-BsyIlvXj.js","assets/PaginaExcluirConta-oKF8rXWE.js","assets/PaginaFarmacia-B73rFWBm.js","assets/PaginaHoje-dmHWWxua.js","assets/PaginaImprimirFicha-caqa_MBJ.js","assets/PaginaImprimirRelatorio-CYEGyDvL.js","assets/PaginaInicio-CVCVWIdo.js","assets/PaginaInstalar-vbHI-HAb.js","assets/PaginaLocais-BQFFYyCx.js","assets/PaginaMarca-Cd59EF9y.js","assets/PaginaMeuCadastro-PPDXO5T0.js","assets/PaginaMeusPedidos-DwUFLpOc.js","assets/PaginaModeloAnamnese-CLkosddq.js","assets/PaginaModulos-DDgCe_a1.js","assets/PaginaNatal-RmNFLQ89.js","assets/PaginaNovaClinica-BRKFsNlQ.js","assets/PaginaNovaEvolucao-DNYemb6W.js","assets/PaginaNovaSenha-BxN-u6BW.js","assets/PaginaNovoPedido-CtJ3IHeF.js","assets/PaginaPaciente-tPYazn8w.js","assets/PaginaPacientes-CQWrwv2U.js","assets/PaginaPedido-CMaz7Rve.js","assets/PaginaPlano-IaK3Ko7g.js","assets/PaginaPrimeiroAcesso-CyI74VkK.js","assets/PaginaQuadro-Crme9Nto.js","assets/PaginaRecebimentos-9GFdGP_n.js","assets/PaginaRelatorios-B3ApVuJz.js","assets/PaginaRespostas-BRl9YwwE.js","assets/PaginaTestarGratis-BXA0ahTw.js","assets/PaginaVisaoDaClinica-IoMex4-r.js","assets/PassoDoCodigo-DQqgAvQ7.js","assets/PedidoDeTeste-ALmRyL0o.js","assets/Pix-CTueMMv7.js","assets/PlanoDaClinica-BdUIXAVN.js","assets/PrecoDoRemedio-DjWvtQn6.js","assets/Recorte-Dy07X605.js","assets/Renovacoes-D7AmH9_Y.js","assets/SeletorDeArquivos-BtXAygPc.js","assets/SeletorDeTema-BpATT5KV.js","assets/Tutor-DYUi0QA2.js","assets/WhatsappConfirmado-ChIMt6-1.js","assets/_virtual_textos-da-tela-CvASnRPM.js","assets/acesso-CEh1vfbH.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BlzBy2zB.js","assets/arrow-down-4rryTnHf.js","assets/arrow-left-Crc-TTLK.js","assets/arrow-right-BLOj5vQU.js","assets/arrow-up-DNw6UOLO.js","assets/arrow-up-right-B-k-m6zd.js","assets/at-sign-Cq0oLCV8.js","assets/badge-check-DMEGNES4.js","assets/ban-VpsldVmP.js","assets/bell-ring-BebUkAP2.js","assets/bell-s2VtRrnB.js","assets/browser-Dj0MFofn.js","assets/building-complex-Da6zGj0Q.js","assets/busca-15HW4zYl.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-C3bice_r.js","assets/cadeado-BiupoT9z.js","assets/calendar-check-2-BjRqX_k1.js","assets/calendar-plus-gNNxS73D.js","assets/caminhoNeutro-DEBlXZb1.js","assets/caminhos-D7CeeNpp.js","assets/check-Id1X30uA.js","assets/check-check-BsHWWuVS.js","assets/chevron-right-BA2jFDHV.js","assets/chevron-up-Dn32B2jB.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-Bkiqb5JS.js","assets/clock-ChZ2z3Ke.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Bgmm-VZM.js","assets/consultas-Ctc66cvT.js","assets/consultorio-BJArEyKO.js","assets/consultorio-BWAjoCnr.js","assets/convite-AH-J23Fr.js","assets/copy-CZyTQbS4.js","assets/cores-sugeridas-Dmgg9-pg.js","assets/credit-card-BgNTcCg0.js","assets/dados-7xJjYVCN.js","assets/dados-BQ5oXMhN.js","assets/dados-Cu5ATOVq.js","assets/dados-DDD_woHV.js","assets/dados-DpCmo1TH.js","assets/dados-DqRBYjFq.js","assets/dados-UcMocJ_v.js","assets/dados-izQvEEin.js","assets/dados-oJqCO5Jl.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DdHCs-je.js","assets/documentosDoAparelho-C3rRN_4z.js","assets/download-BRc4VF0i.js","assets/duasEtapas-DLT4DPca.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B-w0oIRU.js","assets/escalas-u5i24vjB.js","assets/exportar-DDc4pLAR.js","assets/exportar-DosadpqJ.js","assets/external-link-PBh61QVg.js","assets/eye-CZ5PqT0z.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-DSxKinxd.js","assets/file-spreadsheet-YuiCQmxl.js","assets/file-text-BkM9YGwj.js","assets/file-up-CPtqjfhc.js","assets/flask-conical-B6X_7WBD.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-BRJ2BQ2a.js","assets/formulario-CpxEOP48.js","assets/foto-CeFQy_sC.js","assets/gift-BHPxYUvo.js","assets/guardas-tyPNsreO.js","assets/headphones-oOHskPjY.js","assets/hoje-o2UoSMqb.js","assets/image-DuB0MdYS.js","assets/imagem-Cw0ri5E6.js","assets/imagens-bAHRazUY.js","assets/inbox-CQWF0vjY.js","assets/index-Cxilmm_g.css","assets/index-Diz7Xywh.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DEHPZ3TX.js","assets/liberado-DJbtB3Hs.js","assets/licenca-lrEOB3pa.js","assets/link-1DoEinYw.js","assets/link-horizontal-Dkn7FFX7.js","assets/linkDoPaciente-Dl1oJfNT.js","assets/list-checks-CCK_z6SR.js","assets/lock-asMnML4F.js","assets/lock-keyhole-FEavnnxt.js","assets/map-pin-C_Gs3M32.js","assets/marcaNoPainel-Bwn5P4aU.js","assets/memedAtivo-CwwBBSgw.js","assets/message-circle-CwTW_mWI.js","assets/message-square-text-KNj8dprB.js","assets/minus-DUM0RBjq.js","assets/modulo-CadyB4LB.js","assets/notebook-pen-MdtYT0p4.js","assets/origem-CeKKZvQ7.js","assets/party-popper-DAshogI1.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-WZ9lHOiP.js","assets/pedirMedicaoDoCadastro-y7y_y1Gk.js","assets/pen-line-DSRC49u7.js","assets/pencil-Bmpi-ZM3.js","assets/perguntas-Bic1ukDq.js","assets/phone-DgJoTPwv.js","assets/pill-CPrYZIkY.js","assets/planos-CYwG7Yzd.js","assets/play-CaiKbBkO.js","assets/plus-Bdr54Ud0.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-BGATCY9p.js","assets/printer-D3n9euyJ.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Bu0GbS73.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-COIAp3uK.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-C4rTcjT7.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CM7HX4Iw.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-JDGMygH0.js","assets/search-x-DD6P5LPI.js","assets/servidor-1yhsghHb.js","assets/servidor-7oVofo5X.js","assets/servidor-Bh8epxkT.js","assets/servidor-C2kQyIiq.js","assets/servidor-vX3BZ-Ot.js","assets/share-2-DJ6nBzHp.js","assets/share-CqTwSZO0.js","assets/shield-check-D0s5jJMJ.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BtG9-8K_.js","assets/smartphone-CQ_iEqPN.js","assets/sparkles-0MbOGcAm.js","assets/square-eYRdD7Df.js","assets/src-Gv0B7zOV.js","assets/star-CgB4LxsH.js","assets/stethoscope-DoYOTKAZ.js","assets/store-swDVi6_5.js","assets/tag-CRcFYLN5.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-B3V0JLG0.js","assets/trash-BK0X-g7x.js","assets/ufs-CNOcWzD_.js","assets/upload-C5TSQSYx.js","assets/useDigitando-BXQ11a1x.js","assets/useLocais-D5mqrc2W.js","assets/useNomeDaTela-5v7-ITkt.js","assets/user-plus-CFd0Qovf.js","assets/x-BM4tDvpr.js","assets/xlsx-Cq9cFSVh.js"];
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
