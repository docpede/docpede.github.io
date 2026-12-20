// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "3e3f099240b3";
const ARQUIVOS = ["assets/AreaDaEquipe-DSFAg9ij.js","assets/Avatar-jE0mJvOY.js","assets/AvisoDeAtraso-DtEkSRLe.js","assets/AvisoDeMensagem-CdRV-hw2.js","assets/BioDoMedico-Ijk4UE74.js","assets/BlocoConferir-DQk93Kjt.js","assets/CaixaDePresente-nJYEkOsD.js","assets/Campo-BI7p2j54.js","assets/CartaoDeAvisos-C0GDmL0n.js","assets/CartaoVisual-CKPdF2GB.js","assets/Contador-ljtBBxOj.js","assets/EditorDeDias-Benlj3Bs.js","assets/EquipeDaClinica-nxYSZyap.js","assets/Etapas-DJpA-WV1.js","assets/FaixaDaSemana-usNOynUx.js","assets/FichaDoPedido-Ce5_Dp7U.js","assets/Folha-CaDjYr91.js","assets/FolhaDoGoogle-D7weDZY9.js","assets/FolhaDocumento-DY_2yYF0.js","assets/FormularioDaAnamnese-BuJk9Iqv.js","assets/Graficos-CIO_GvTj.js","assets/IconesDoMenu-B-fi0ATx.js","assets/InicioDoConsultorio-DMkhOIZL.js","assets/Interruptor-DV-2Zpcs.js","assets/IrParaOPainel-Bm5b6O8f.js","assets/JanelaDaAjuda-e6lDiPjl.js","assets/LinkDireto-ww1tp3EZ.js","assets/MarcaPassoAPasso-BA4xl1ij.js","assets/MolduraDeEntrada-fMGrHsL3.js","assets/MolduraDoPasso-DuwKA6TC.js","assets/MolduraIphone-BFiejhtF.js","assets/MolduraPainel-BcNTRcqu.js","assets/PaginaAcompanhamento-BfB9BVhU.js","assets/PaginaAcompanhar-DoKc_1HY.js","assets/PaginaAgenda-DmZpVWrW.js","assets/PaginaAjuda--U5MD-Qz.js","assets/PaginaAmostra-CHjWbxWF.js","assets/PaginaAnamnese-DxLOdcVD.js","assets/PaginaAnamneseGeral-CfLrUk5q.js","assets/PaginaAssinar-Bnm4N7o0.js","assets/PaginaBio-QIvEhFiu.js","assets/PaginaCadastro-DkCTAI_K.js","assets/PaginaCalculadoras-CKQ3bxTt.js","assets/PaginaCodigo-DA0IrgXY.js","assets/PaginaCompartilhados-CC4xPDP5.js","assets/PaginaConfiguracoes-DeX8vQqe.js","assets/PaginaConvite-PqhxHa37.js","assets/PaginaCriarConta-gW20vldQ.js","assets/PaginaDoMemed-CHR7NoFO.js","assets/PaginaEntrar-DgHXZYlQ.js","assets/PaginaEquipe-Cq1zyXZC.js","assets/PaginaEsqueciSenha-CpmVZ0hI.js","assets/PaginaExcluirConta-EbYIcMK5.js","assets/PaginaFarmacia-1a9t2axW.js","assets/PaginaHoje-DMJugDFY.js","assets/PaginaImprimirFicha-DceUmUHC.js","assets/PaginaImprimirRelatorio-CK9O-PU_.js","assets/PaginaInicio-VvwDF05W.js","assets/PaginaInstalar-zotQIX86.js","assets/PaginaLocais-DIjeGpwa.js","assets/PaginaMarca-DJ-6W7h8.js","assets/PaginaMeuCadastro-rAPSjAHG.js","assets/PaginaMeusPedidos-CrxbECjx.js","assets/PaginaModeloAnamnese-iT_qFbqr.js","assets/PaginaNatal-CLY4pshw.js","assets/PaginaNovaClinica-BOfJQCBt.js","assets/PaginaNovaEvolucao-B1pyYahh.js","assets/PaginaNovaSenha-D2BSCmpW.js","assets/PaginaNovoPedido-CdQ-o8Hq.js","assets/PaginaPaciente-KpLTCeNE.js","assets/PaginaPacientes-C5br2Luo.js","assets/PaginaPedido-C_AAXpMU.js","assets/PaginaPlano-pPz9pUyO.js","assets/PaginaPrimeiroAcesso-DM-i-sLD.js","assets/PaginaQuadro-Bo-5xuUe.js","assets/PaginaRecebimentos-DrNS2pvh.js","assets/PaginaRelatorios-Baj7KJM8.js","assets/PaginaRespostas-DnEzJDGn.js","assets/PaginaTestarGratis-DLOvS0kL.js","assets/PaginaVisaoDaClinica-CV_VlXv6.js","assets/PassoDoCodigo-8HH21gho.js","assets/PedidoDeTeste-CC9SULfT.js","assets/Pix-sDFULF7E.js","assets/PlanoDaClinica-BK4m59bn.js","assets/PrecoDoRemedio-DMNtzTmn.js","assets/Recorte-G0poyNuN.js","assets/Renovacoes-Cq4HbQrc.js","assets/ResultadoDaEscala-Wbpgr1YW.js","assets/SeletorDeArquivos-CtiAHUFE.js","assets/SeletorDeTema-BJxTZ-5N.js","assets/acesso-BQFTi9pE.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BSz6SnGS.js","assets/arrow-left-DT4eP1DM.js","assets/arrow-right-D4S0IZen.js","assets/arrow-up-DEoMXbr1.js","assets/arrow-up-right-BQQIedA2.js","assets/at-sign-B9XwBSRe.js","assets/badge-check-RwOCfq4u.js","assets/bell-Cj5tlU46.js","assets/bell-ring-Bjpo2PNT.js","assets/browser-Dj0MFofn.js","assets/building-complex-DunBO8i5.js","assets/busca-11cHoMZD.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CjKg40vB.js","assets/cadeado-CeGHrMF7.js","assets/calendar-check-2-ZH8fJyUx.js","assets/calendar-plus-AWFYKjbi.js","assets/caminhoNeutro-4GczvNYp.js","assets/check-check-D33Lu10-.js","assets/check-odKRdh1K.js","assets/chevron-right-BXOywdE3.js","assets/clipboard-list-BfhLOBzO.js","assets/clock-BiKLfZMX.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B1Cs2zYL.js","assets/consultas-CM3uI3_t.js","assets/consultorio-BOzdyNUq.js","assets/consultorio-JaDEDs1k.js","assets/convite-DQSAKKlo.js","assets/copy-BrC60aPl.js","assets/cores-sugeridas-_NJ5gUXC.js","assets/credit-card-CfEV-uS7.js","assets/dados-Biys97re.js","assets/dados-DeDzreXs.js","assets/dados-Dgna8OQU.js","assets/dados-DiPw5J6O.js","assets/dados-Dr8ERlbx.js","assets/dados-DwFk4NgM.js","assets/dados-J-kf_Uyz.js","assets/dados-lIwFb-Me.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-C99ssnFd.js","assets/documentosDoAparelho-Vf8-wXUX.js","assets/download-DOUqdHHS.js","assets/duasEtapas-XhJvvpCa.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BiyyXKc5.js","assets/escalas-u5i24vjB.js","assets/exportar-BQ8mVJh_.js","assets/exportar-Bp0fP-Xw.js","assets/external-link-BLDW2JIu.js","assets/eye-Ctmz-QMA.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-COQBMf5R.js","assets/file-spreadsheet-DWZgVuRu.js","assets/file-text-CMwTtW-t.js","assets/flask-conical-DOP-Ruc_.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-EWo_iGoh.js","assets/gift-B80pVwS3.js","assets/guardas-DCGz4LHo.js","assets/headphones-AWTxOMgw.js","assets/hoje-o2UoSMqb.js","assets/image-BU3SUT27.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-fhrpllmm.js","assets/index-BDiyw_tX.css","assets/index-CK60NsYu.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CW8cKCqL.js","assets/liberado-pgLvEVjU.js","assets/licenca-C6ZUPrSA.js","assets/link-1DoEinYw.js","assets/link-horizontal-CbiPXq_i.js","assets/linkDoPaciente-BOdpSYuA.js","assets/list-checks-C9IS61QK.js","assets/lock-XvivWyRq.js","assets/lock-keyhole-DXGUiUAQ.js","assets/map-pin-CvG3Ghqv.js","assets/marcaNoPainel-BrkE-Qji.js","assets/memedAtivo-Ak4MRq0l.js","assets/message-circle-Dca9sfOU.js","assets/message-square-text-C8KHKwPd.js","assets/minus-ezpyexlY.js","assets/modulo-sB2OdpGD.js","assets/notebook-pen-DzTnR2YR.js","assets/origem-LY1LeSy4.js","assets/party-popper-C7QziTQj.js","assets/passos-U4wg9Rrx.js","assets/pecas-DvNF9Q5M.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-DRI48uLc.js","assets/pencil-BPhCVDro.js","assets/perguntas-Bic1ukDq.js","assets/phone-ApCdOCk_.js","assets/pill-CJ9coLGT.js","assets/planos-CYwG7Yzd.js","assets/plus-BzTLdINA.js","assets/precos-DasnqQ4p.js","assets/presente-ODLi1aKw.js","assets/printer-B9qnrLro.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-301iTYvk.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-D6AmifnH.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-GOattDiV.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Fcoalpfm.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-BMjPqoJ7.js","assets/search-x-DBc46kLO.js","assets/send-DIq7Wkgl.js","assets/servidor-B0HpDPVL.js","assets/servidor-CB_fV17e.js","assets/servidor-DaDkG17n.js","assets/servidor-a2Y3rb8a.js","assets/servidor-aYsdG_TU.js","assets/sessao-Dzge4wSM.js","assets/share-2-St2tye1K.js","assets/share-CFtr2ly0.js","assets/shield-check-lIdrV8kR.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Dt4B0W67.js","assets/smartphone-B8Dqyw8W.js","assets/square-CGJn52y0.js","assets/src-D4ptUbGG.js","assets/star-BQgey24W.js","assets/stethoscope-CaljM39G.js","assets/store-CqRkYk26.js","assets/supabase-CvExNMmX.js","assets/tag-BTJWYmBw.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CoclEMfX.js","assets/trash-ChL1BW6M.js","assets/ufs-CNOcWzD_.js","assets/upload-DFxNkAZo.js","assets/useDigitando-6TQqBJut.js","assets/useLocais-CjY23ezU.js","assets/user-plus-BBKHd6J-.js","assets/x-Cnfuwhyl.js","assets/xlsx-Cq9cFSVh.js"];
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
