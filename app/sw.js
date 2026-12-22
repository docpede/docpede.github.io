// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a8f7603592fc";
const ARQUIVOS = ["assets/AreaDaEquipe-CHvfL3CQ.js","assets/Avatar-CFU_QG7S.js","assets/AvisoDeAtraso-DRijjvba.js","assets/AvisoDeMensagem-hZlbDbNq.js","assets/BioDoMedico-Bm28kHdE.js","assets/BlocoConferir-_Nec6zu5.js","assets/CaixaDePresente-YdSntO2Z.js","assets/Campo-BUW-bbKU.js","assets/CartaoDeAvisos-aft1h24D.js","assets/CartaoVisual-CP86nuv5.js","assets/Contador-D4m7nfxa.js","assets/Diagnosticos-1BbPZPoj.js","assets/EditorDeDias-BZvJs6Zf.js","assets/EquipeDaClinica-CBJqNVb0.js","assets/Etapas-nfwQlrni.js","assets/FaixaDaSemana-GxvOZf_C.js","assets/FichaDoPedido-A6GfUoBv.js","assets/Folha-C0VJJwWO.js","assets/FolhaCid-BrwGSUP_.js","assets/FolhaDoGoogle-C2slwWHA.js","assets/FolhaDocumento-DM8Y2o6P.js","assets/FormularioDaAnamnese-mJYsrYar.js","assets/Graficos-CVZQ0RLU.js","assets/IconesDoMenu-DKvR1EiB.js","assets/InicioDoConsultorio-Ceuce1kr.js","assets/Interruptor-DUJqADO8.js","assets/IrParaOPainel-BcmY44Xy.js","assets/JanelaDaAjuda-DgFnoOJ4.js","assets/LinkDireto-BcQ2oOwO.js","assets/MarcaPassoAPasso-CIqR0XG0.js","assets/MemedPassoAPasso-DzVmNU6s.js","assets/MolduraDeEntrada-BVX8A5Tm.js","assets/MolduraDoPasso-DCwAhGQ3.js","assets/MolduraPainel-BZ1Lb84F.js","assets/PaginaAcompanhamento-CAIqY7qV.js","assets/PaginaAcompanhar-DxmhHkzw.js","assets/PaginaAgenda-47O7EMNB.js","assets/PaginaAjuda-DWKKXQSG.js","assets/PaginaAmostra-V0bLqDe5.js","assets/PaginaAnamnese-Dw12WQlB.js","assets/PaginaAnamneseGeral-BhhYlvDw.js","assets/PaginaAssinar-CNwX7s9i.js","assets/PaginaBio-jhJTdpmE.js","assets/PaginaCadastro-C8Cz_-UF.js","assets/PaginaCalculadoras-BwEHKsJB.js","assets/PaginaCodigo-8QpgyOlY.js","assets/PaginaCompartilhados-D4ohNEqA.js","assets/PaginaConfiguracoes-CkGA92Ul.js","assets/PaginaConvite-DH3vepkP.js","assets/PaginaCriarConta-BelivLyX.js","assets/PaginaDoMemed-N7NNHQYa.js","assets/PaginaEntrar-CEosBLGn.js","assets/PaginaEquipe-FooLMZ4U.js","assets/PaginaEsqueciSenha-CjzFXJG-.js","assets/PaginaExcluirConta-CP7tp-n9.js","assets/PaginaFarmacia-CChLyoRr.js","assets/PaginaHoje-B9bJeMF3.js","assets/PaginaImprimirFicha-4P_5JLCj.js","assets/PaginaImprimirRelatorio-DYG9fT3W.js","assets/PaginaInicio-DOfiIYLc.js","assets/PaginaInstalar-Crbaad3l.js","assets/PaginaLocais-DNorV7Cg.js","assets/PaginaMarca-Dckno9ad.js","assets/PaginaMeuCadastro-Da2pjMgT.js","assets/PaginaMeusPedidos-C4Q6uXph.js","assets/PaginaModeloAnamnese-CSG7mcsH.js","assets/PaginaModulos-BzG-kAs8.js","assets/PaginaNatal-UBfFPAOY.js","assets/PaginaNovaClinica-CzkjyC6G.js","assets/PaginaNovaEvolucao-Bzd5UuKt.js","assets/PaginaNovaSenha-BfB7oU1K.js","assets/PaginaNovoPedido-DJ3JqUGc.js","assets/PaginaPaciente-D9mLeQtz.js","assets/PaginaPacientes-61ubGR1J.js","assets/PaginaPedido-DTHylR3T.js","assets/PaginaPlano-CMXQf8Oe.js","assets/PaginaPrimeiroAcesso-gFeSLxCu.js","assets/PaginaQuadro-C2IPggwq.js","assets/PaginaRecebimentos-BXApUOiX.js","assets/PaginaRelatorios-DwcRvIBo.js","assets/PaginaRespostas-BD6V3bxX.js","assets/PaginaTestarGratis-UW2asBJ1.js","assets/PaginaVisaoDaClinica-D1e695Ls.js","assets/PassoDoCodigo-CIiJWjk7.js","assets/PedidoDeTeste-C3JCpuF5.js","assets/Pix-MwOihgOK.js","assets/PlanoDaClinica-CjnGOqKa.js","assets/PrecoDoRemedio-BTQPgpCi.js","assets/Recorte-Dzdch7ui.js","assets/Renovacoes-BPRTXX5n.js","assets/SeletorDeArquivos-DZU9b5du.js","assets/SeletorDeTema-CZV5YjsN.js","assets/Tutor-CNzJAOFu.js","assets/WhatsappConfirmado-DeOQol81.js","assets/_virtual_textos-da-tela-CfFJ9t2z.js","assets/acesso-DzKHijA_.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-DThEPCDH.js","assets/arrow-down-CWc18Rrn.js","assets/arrow-left-BjNiI2EA.js","assets/arrow-right-BfgQmQ0a.js","assets/arrow-up-BMJd8WSB.js","assets/arrow-up-right-DYDaSPkM.js","assets/at-sign-C7l1y9kY.js","assets/badge-check-LbNsd8Z7.js","assets/ban-CwoC5sOm.js","assets/bell-C481t5ry.js","assets/bell-ring-BM1Jz91l.js","assets/browser-Dj0MFofn.js","assets/building-complex-Dzc_2cns.js","assets/busca-WWHEuu4E.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Bl_YMkgY.js","assets/cadeado-DaDYYTPq.js","assets/calendar-check-2-5vAPDOTq.js","assets/calendar-plus-Drlb0-FM.js","assets/caminhoNeutro-CnI1j7HF.js","assets/check-CyO4gohW.js","assets/check-check-BtxhFymX.js","assets/chevron-right--CCxKFVw.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-Cl6jxA34.js","assets/clock-DEMaoMrD.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-MNWpdN1G.js","assets/consultas-C1XCIEvo.js","assets/consultorio-CNSQ2JDV.js","assets/consultorio-kvKZonKR.js","assets/convite-BF9DS1u-.js","assets/copy-C-YT7bX6.js","assets/cores-sugeridas-D1bl7xTH.js","assets/credit-card-CAUp1ofb.js","assets/dados-B8m7JoHi.js","assets/dados-C-1eKjoI.js","assets/dados-C7IG1a6v.js","assets/dados-CQABTCDZ.js","assets/dados-Cap_AKj1.js","assets/dados-D4Xpvx5Z.js","assets/dados-DEpe3RqF.js","assets/dados-DvMOIWST.js","assets/dados-SxVuxcIt.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B4I7HxZ9.js","assets/documentosDoAparelho-B-dvToXC.js","assets/download-Bb9WSdtY.js","assets/duasEtapas-E59aOjvS.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-D8makDiQ.js","assets/escalas-u5i24vjB.js","assets/exportar-BmWgeEyv.js","assets/exportar-DxW6L_qf.js","assets/external-link-aeN3Ely5.js","assets/eye-DEISunp4.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-xKm63pBT.js","assets/file-spreadsheet-GtYTpkwq.js","assets/file-text-BwPL8tSE.js","assets/flask-conical-CEkrhPTl.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-ChKhruWo.js","assets/formulario-CpxEOP48.js","assets/foto-lrmSfvpf.js","assets/gift-ZjC2ebju.js","assets/guardas-DNIwKTma.js","assets/headphones-D-b7JuYB.js","assets/hoje-o2UoSMqb.js","assets/image-BEWg6DaM.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Dg1SRShX.js","assets/inbox-IZoCUIkc.js","assets/index-B8lfNURC.css","assets/index-CStGKHWg.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-KzOnYG3s.js","assets/liberado-BX1ddXzI.js","assets/licenca-D4MLTg3h.js","assets/link-1DoEinYw.js","assets/link-horizontal-D-b8YPMt.js","assets/linkDoPaciente-DXpLUAak.js","assets/list-checks-CP1RZroj.js","assets/lock-FoWXlFCB.js","assets/lock-keyhole-BBBVWPnt.js","assets/map-pin-Ehtd7_GU.js","assets/marcaNoPainel-Cr0jxGMS.js","assets/memedAtivo-Db9A4woX.js","assets/message-circle-DhMdscy9.js","assets/message-square-text-DbrZfaoC.js","assets/minus-BsZINyu_.js","assets/modulo-COol5DA9.js","assets/notebook-pen-C7vHqSGi.js","assets/origem-CA6Qes0Z.js","assets/party-popper-B3-zHl3h.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-BnllUE3F.js","assets/pedirMedicaoDoCadastro-RCzoJw0a.js","assets/pen-line-DBcSIAyI.js","assets/pencil-_Kf6sYLf.js","assets/perguntas-Bic1ukDq.js","assets/phone-Z_6jCq34.js","assets/pill-eVv0cNpw.js","assets/planos-CYwG7Yzd.js","assets/play-Cdom2t91.js","assets/plus-Dl2-kUHJ.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-BVMBytcZ.js","assets/printer-Dnu1IzEb.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CuCE5BgR.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-Luo5y6hf.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-gjJbLZex.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DFzw7w3o.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-Cqh0UjxI.js","assets/search-x-DMHPAYyZ.js","assets/servidor-B6U-SBfl.js","assets/servidor-CiW7ePr5.js","assets/servidor-Crd-Zfvg.js","assets/servidor-Cx5WNCTJ.js","assets/servidor-obqsLo8Q.js","assets/share-2-BHFhuLuw.js","assets/share-DU0uB2gw.js","assets/shield-check-CcopObH5.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Cu2efs11.js","assets/smartphone-BSEz7f4E.js","assets/square-NYUerZLH.js","assets/src-Czp0beOY.js","assets/star-DDqRMNar.js","assets/stethoscope-ZEenoviz.js","assets/store-B3acdW1v.js","assets/tag-B8KLAIXV.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CrJVZYGE.js","assets/trash-ow9gMgBb.js","assets/ufs-CNOcWzD_.js","assets/upload-CY_kIRMm.js","assets/useDigitando-DYux6H05.js","assets/useLocais-BOQ01IPX.js","assets/user-plus-hpsQFyTZ.js","assets/videoDestravado-Cprk3_g4.js","assets/x-d5coAN1u.js","assets/xlsx-Cq9cFSVh.js"];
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
