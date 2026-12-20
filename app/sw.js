// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a09fe7a155ea";
const ARQUIVOS = ["assets/AreaDaEquipe-CPVWqYqQ.js","assets/Avatar-Csxt597X.js","assets/AvisoDeAtraso-Dw6V0eFr.js","assets/AvisoDeMensagem-fMZLkLZj.js","assets/BioDoMedico-DZp8uJkZ.js","assets/BlocoConferir-CunCCrmA.js","assets/CaixaDePresente-4ge48jSc.js","assets/Campo-D7eQaXI0.js","assets/CartaoDeAvisos-WhoSue17.js","assets/CartaoVisual-D45sUh9i.js","assets/Contador-oD0rVMWk.js","assets/EditorDeDias-CeA_Y5XV.js","assets/EquipeDaClinica-B_B0_lev.js","assets/Etapas-BYvvHwEc.js","assets/FaixaDaSemana-CkdiMStD.js","assets/FichaDoPedido-Deo-Modl.js","assets/Folha-Blp9BJzn.js","assets/FolhaDoGoogle-BzOiM8n5.js","assets/FolhaDocumento-Cr8WJ4jf.js","assets/FormularioDaAnamnese-j-HzfIjF.js","assets/Graficos-COCnMLA2.js","assets/IconesDoMenu-3-NxnQdB.js","assets/InicioDoConsultorio-yPNvu882.js","assets/Interruptor-CFaeLuSZ.js","assets/IrParaOPainel-DvFODzUm.js","assets/JanelaDaAjuda-G7vYxnX6.js","assets/LinkDireto-ZvqWOzon.js","assets/MarcaPassoAPasso-CmLP-qxU.js","assets/MolduraDeEntrada-TpI1U9_e.js","assets/MolduraDoPasso-CIGMXS4-.js","assets/MolduraIphone-CT0Qdl2m.js","assets/MolduraPainel-DBTr7ogP.js","assets/PaginaAcompanhamento-BBgmTzkX.js","assets/PaginaAcompanhar-CKHYTML0.js","assets/PaginaAgenda-J9ZtBC1a.js","assets/PaginaAjuda-2Ul4dZPJ.js","assets/PaginaAmostra-DgZzB_ZR.js","assets/PaginaAnamnese-CBBcqgfq.js","assets/PaginaAnamneseGeral-Dihy-GBn.js","assets/PaginaAssinar-BRQ6EDcp.js","assets/PaginaBio-CFbZmAxa.js","assets/PaginaCadastro-5d4sEHVa.js","assets/PaginaCalculadoras-Dp6Y3Z1N.js","assets/PaginaCodigo-DnnZSuC4.js","assets/PaginaCompartilhados-CkybdW0Y.js","assets/PaginaConfiguracoes-CBmsRhk7.js","assets/PaginaConvite-UbHLZ6Ab.js","assets/PaginaCriarConta-CPYwpbQx.js","assets/PaginaDoMemed-BMlgnzDP.js","assets/PaginaEntrar-Dva_ibBd.js","assets/PaginaEquipe-DFDyjMCy.js","assets/PaginaEsqueciSenha-CsjFbDhC.js","assets/PaginaExcluirConta-BOzfKHdk.js","assets/PaginaFarmacia-B9aXZeRA.js","assets/PaginaHoje-Bo57ttAj.js","assets/PaginaImprimirFicha-CSCK1XbS.js","assets/PaginaImprimirRelatorio-B83g6QAd.js","assets/PaginaInicio-TXYOWqv8.js","assets/PaginaInstalar-J8F-3Dk7.js","assets/PaginaLocais-CrOjnoBB.js","assets/PaginaMarca-CdAzmd98.js","assets/PaginaMeuCadastro-DNpwze40.js","assets/PaginaMeusPedidos-B3-hEBje.js","assets/PaginaModeloAnamnese-B8DyiuMY.js","assets/PaginaNatal-CJdcFHGl.js","assets/PaginaNovaClinica-D7ntnsWo.js","assets/PaginaNovaEvolucao-o_4z2Uhv.js","assets/PaginaNovaSenha-1zdaiMcq.js","assets/PaginaNovoPedido-BgampPbd.js","assets/PaginaPaciente-ifzOkmpA.js","assets/PaginaPacientes-XLkKNRwf.js","assets/PaginaPedido-BJ5a6KT0.js","assets/PaginaPlano-YNyOoSbS.js","assets/PaginaPrimeiroAcesso-kK-qyrcQ.js","assets/PaginaQuadro-BRLYm1AD.js","assets/PaginaRecebimentos-CELI74Wk.js","assets/PaginaRelatorios-B3yONwE3.js","assets/PaginaRespostas-CwsFVYhb.js","assets/PaginaTestarGratis-entqkCl_.js","assets/PaginaVisaoDaClinica-4q9DJglE.js","assets/PassoDoCodigo-B8-Xte10.js","assets/PedidoDeTeste-DylOsS8m.js","assets/Pix-FnSI7TDV.js","assets/PlanoDaClinica-C_YALSIz.js","assets/PrecoDoRemedio-vWk63ccx.js","assets/Recorte-Bwr7phjF.js","assets/Renovacoes-BUEbxHSe.js","assets/ResultadoDaEscala-Dxk490iZ.js","assets/SeletorDeArquivos-DVbOOA99.js","assets/SeletorDeTema-Af2wX0iZ.js","assets/_virtual_textos-da-tela-BQKir3EP.js","assets/acesso-BL_2bXVc.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-D-XoPL2C.js","assets/arrow-left-Dk2U1CJ_.js","assets/arrow-right-Ba6T9pFM.js","assets/arrow-up-lOnk3Vin.js","assets/arrow-up-right-Cq3CATvF.js","assets/at-sign-DrXk74nb.js","assets/badge-check-CsYd8IS9.js","assets/bell-CNm-5B7X.js","assets/bell-ring-KF5bpWiC.js","assets/browser-Dj0MFofn.js","assets/building-complex-K78QsFA2.js","assets/busca-B-AiYZUp.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Djx-B2Eg.js","assets/cadeado-TyOpcFEd.js","assets/calendar-check-2-DCMcLQeE.js","assets/calendar-plus-Bz9_7EW-.js","assets/caminhoNeutro-A8Deallz.js","assets/check-CZw6Vwyl.js","assets/check-check-CgMDg_az.js","assets/chevron-right-U8ZxAQcO.js","assets/clipboard-list-BirTA_cU.js","assets/clock-giu4DKJb.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-D-duQUXe.js","assets/consultas-BvcqOrZT.js","assets/consultorio-B60PSW84.js","assets/consultorio-Cm67ItKy.js","assets/convite-BOfO7DDa.js","assets/copy-c5dUXc1N.js","assets/cores-sugeridas-DurM333B.js","assets/credit-card-B2wSncQL.js","assets/dados-BvRg4STw.js","assets/dados-Bwts2hnC.js","assets/dados-CjaV1Vvb.js","assets/dados-D6j8m5K8.js","assets/dados-DA5xWo41.js","assets/dados-DbrEzkj4.js","assets/dados-Dvz7p13K.js","assets/dados-FYQkGmkr.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-Cy74Fs84.js","assets/documentosDoAparelho-DbXJrJTZ.js","assets/download-D7-hHYFS.js","assets/duasEtapas-BjOzHl0U.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-g08eUbqu.js","assets/escalas-u5i24vjB.js","assets/exportar-BzTNvvyE.js","assets/exportar-pkmDI_qq.js","assets/external-link-B9L9DyOl.js","assets/eye-DociKpoi.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-CsrCxUdM.js","assets/file-spreadsheet-CYFibt54.js","assets/file-text-CyPDoPov.js","assets/flask-conical-gBY6ElWi.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-D-EP84M-.js","assets/gift-DrlfBMQ4.js","assets/guardas-B4YUl9LP.js","assets/headphones-B2SbOaN3.js","assets/hoje-o2UoSMqb.js","assets/image-DIwB_HSi.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-vHQUBGac.js","assets/index--4DLKaLR.css","assets/index-CHcNCFVr.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CZDcAw3t.js","assets/liberado-DbMTMHae.js","assets/licenca-p33xvehn.js","assets/link-1DoEinYw.js","assets/link-horizontal-CjdwjAYc.js","assets/linkDoPaciente-oK5v6PTy.js","assets/list-checks-Ck_d1EEU.js","assets/lock-Bbphu5k3.js","assets/lock-keyhole-DA471oT-.js","assets/map-pin-BVqkvChZ.js","assets/marcaNoPainel-Ny7P2udn.js","assets/memedAtivo-B9Q7R-it.js","assets/message-circle-EvspZY_p.js","assets/message-square-text-DsmmRmko.js","assets/minus-DoqXUw91.js","assets/modulo-Dv87ivZU.js","assets/notebook-pen-B6P9Ffmv.js","assets/origem-LY1LeSy4.js","assets/party-popper-CVFQR7UV.js","assets/passos-U4wg9Rrx.js","assets/pecas-CUQMJ66Z.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BGMzb7YX.js","assets/pencil-_FbuvoYN.js","assets/perguntas-Bic1ukDq.js","assets/phone-BpDtrH_b.js","assets/pill-EnTx8GG2.js","assets/planos-CYwG7Yzd.js","assets/plus-C3zOT779.js","assets/precos-DasnqQ4p.js","assets/presente-LO28vzFs.js","assets/printer-C4eTfbsg.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CTzgiWGX.js","assets/regras-BIC0gMei.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-CzCPmWuq.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CZe-HJNt.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-DVYdz2oJ.js","assets/search-x-D2Gw5qqJ.js","assets/send-B79sskFy.js","assets/servidor-BurjH7x3.js","assets/servidor-C24z6GNg.js","assets/servidor-CGF8h00b.js","assets/servidor-DEhxe368.js","assets/servidor-jGUBgt9u.js","assets/sessao-CzLWH0k3.js","assets/share-2-Be7-1cTd.js","assets/share-CUmorlWW.js","assets/shield-check-CprAYApA.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D4uyfDQG.js","assets/smartphone-Cv4x7AqE.js","assets/square-C7LEGZAJ.js","assets/src-CrNJKBDq.js","assets/star-CQE9lOat.js","assets/stethoscope-Bvd0diEu.js","assets/store-BWPrIE_n.js","assets/supabase-CbZLGV3Y.js","assets/tag-BGsOOldM.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-B5pC8-o_.js","assets/trash-sJm6lM2G.js","assets/ufs-CNOcWzD_.js","assets/upload-Df98OI4z.js","assets/useDigitando-BNcsHEAL.js","assets/useLocais-BqN7Wx2Y.js","assets/user-plus-DJxae4Er.js","assets/x-DQq5D5fr.js","assets/xlsx-Cq9cFSVh.js"];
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
