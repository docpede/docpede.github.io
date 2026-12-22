// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9d9c4f648f8e";
const ARQUIVOS = ["assets/AreaDaEquipe-np0x3WFn.js","assets/Avatar-CrBTmdEj.js","assets/AvisoDeAtraso-DaoOrk21.js","assets/AvisoDeMensagem-C9WPXAJP.js","assets/BioDoMedico-Blzfw8B7.js","assets/BlocoConferir-BzWUX-F7.js","assets/CaixaDePresente-BCHER-Z2.js","assets/Campo-BwH2xeQq.js","assets/CartaoDeAvisos-Bg5ccocV.js","assets/CartaoVisual-Dl41630O.js","assets/Contador-CxnhXpEj.js","assets/Diagnosticos-DwAv_9_N.js","assets/EditorDeDias-CzZ52aLn.js","assets/EquipeDaClinica-BOu3p7Xb.js","assets/Etapas-BcGi4Rsg.js","assets/FaixaDaSemana-CmCdIfCl.js","assets/FichaDoPedido-C4R0umX_.js","assets/Folha-DOy6dUnv.js","assets/FolhaCid-D702-Qo6.js","assets/FolhaDoGoogle-DVkuXCVJ.js","assets/FolhaDocumento-CnO-vob8.js","assets/FormularioDaAnamnese-3oV7Gato.js","assets/Graficos-CJ9AC18t.js","assets/IconesDoMenu-DbiE4Jaz.js","assets/InicioDoConsultorio-oe-c4LzX.js","assets/Interruptor-CNd-33Us.js","assets/IrParaOPainel-BxC8qj7u.js","assets/JanelaDaAjuda-DOJzBPdU.js","assets/LinkDireto-DWMNTH35.js","assets/Lipetto-B_esiPaG.js","assets/MarcaPassoAPasso-BTJviS99.js","assets/MemedPassoAPasso-QCsJ4-gf.js","assets/MolduraDeEntrada-BSWqmAnH.js","assets/MolduraDoPasso-DyeLaSUD.js","assets/MolduraIphone--WgCehpj.js","assets/MolduraPainel-BHwbyud3.js","assets/PaginaAcompanhamento-Bqoo_5fR.js","assets/PaginaAcompanhar-CgKto7Ku.js","assets/PaginaAgenda-JdnXOxgj.js","assets/PaginaAjuda-4TlOquQS.js","assets/PaginaAmostra-CPrM1YPY.js","assets/PaginaAnamnese-CqrU--BM.js","assets/PaginaAnamneseGeral-ClSbYw6M.js","assets/PaginaAssinar-LzDxFbva.js","assets/PaginaBio-CmO2FbyQ.js","assets/PaginaCadastro-BfAo_D6p.js","assets/PaginaCalculadoras-DXlunukg.js","assets/PaginaCodigo-BzxZ5Avp.js","assets/PaginaCompartilhados-BzH3EwMl.js","assets/PaginaConfiguracoes-BsUsop3M.js","assets/PaginaConvite-DGGrqo-w.js","assets/PaginaCriarConta-Y0-wSqZy.js","assets/PaginaDoMemed-CqlaCe_U.js","assets/PaginaEntrar-BhcTVsd5.js","assets/PaginaEquipe-Rtc-Hcjd.js","assets/PaginaEsqueciSenha-dy0sIPtT.js","assets/PaginaExcluirConta-CgdAVtq8.js","assets/PaginaFarmacia-DfDMftht.js","assets/PaginaHoje-MeREDF5v.js","assets/PaginaImprimirFicha-SlJKmkuw.js","assets/PaginaImprimirRelatorio-BqcDhkue.js","assets/PaginaInicio-C9wSFKR1.js","assets/PaginaInstalar-CskOI2DI.js","assets/PaginaLocais-qBPa_yQp.js","assets/PaginaMarca-BOtsGEZ_.js","assets/PaginaMeuCadastro-CGVkxQxG.js","assets/PaginaMeusPedidos-BOJ_bWID.js","assets/PaginaModeloAnamnese-DUB8roKO.js","assets/PaginaModulos-BHQDU2z8.js","assets/PaginaNatal-Bi8gc5gW.js","assets/PaginaNovaClinica-BRbUQY58.js","assets/PaginaNovaEvolucao-DUiqut78.js","assets/PaginaNovaSenha-Z9R6q_sD.js","assets/PaginaNovoPedido-D3_H-Gnn.js","assets/PaginaPaciente-6qdiL1pD.js","assets/PaginaPacientes-Ch9D6uGp.js","assets/PaginaPedido-CFMAyLdU.js","assets/PaginaPlano-CDYYROul.js","assets/PaginaPrimeiroAcesso-Dd11Gc7w.js","assets/PaginaQuadro-CBnq4_ox.js","assets/PaginaRecebimentos-D-MyOTpl.js","assets/PaginaRelatorios-DCRL10J4.js","assets/PaginaRespostas-BKZwhxk5.js","assets/PaginaTestarGratis-NMXjXO06.js","assets/PaginaVisaoDaClinica-C3WqNso4.js","assets/PassoDoCodigo-DCgQ4uRy.js","assets/PedidoDeTeste-C5nsH4wa.js","assets/Pix-vEJTS_AL.js","assets/PlanoDaClinica-vO3lIcul.js","assets/PrecoDoRemedio-CdbkMpBS.js","assets/Recorte-BPZwP53O.js","assets/Renovacoes-mJtJ-iez.js","assets/SeletorDeArquivos-DPDlTpKa.js","assets/SeletorDeTema-1phbamms.js","assets/WhatsappConfirmado-iZsrjbyn.js","assets/_virtual_textos-da-tela-CLunPRha.js","assets/acesso-CGAQ1A0o.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Wh4UgkMQ.js","assets/arrow-down-CUgF07rU.js","assets/arrow-left-DgjaXMHe.js","assets/arrow-right-Ds_tROsm.js","assets/arrow-up-DX2DPEAA.js","assets/arrow-up-right-Dy2K5KOq.js","assets/at-sign-CuYeEEhe.js","assets/badge-check-DZ6d45OE.js","assets/ban-D9eccgCO.js","assets/bell-DNeHpg1p.js","assets/bell-ring-B8imf1My.js","assets/browser-Dj0MFofn.js","assets/building-complex-BjOXBLCh.js","assets/busca-BC46GYfN.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-C_W3axGw.js","assets/cadeado-DJg6rkEy.js","assets/calendar-check-2-D3jJ0Uqz.js","assets/calendar-plus-DgbgaHhf.js","assets/caminhoNeutro-9OihIWD5.js","assets/check-CG1SYE87.js","assets/check-check-N4sllTkx.js","assets/chevron-right-CstaP9C-.js","assets/chevron-up-DVnF98cE.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-D65apC-X.js","assets/clock-Xt6W9nCn.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-sEY4JGcE.js","assets/consultas-DvV4nFOO.js","assets/consultorio-BLN7DrE2.js","assets/consultorio-DlqKtmKw.js","assets/convite-HBHLE9bx.js","assets/copy-Co9gEwK3.js","assets/cores-sugeridas-BVwudChT.js","assets/credit-card-CxpVpbqy.js","assets/dados-BEzKGh96.js","assets/dados-BRhVxZhG.js","assets/dados-BisuBFC_.js","assets/dados-CVcmQVpB.js","assets/dados-D4-C01sp.js","assets/dados-DiSV1FTD.js","assets/dados-DxnKfphG.js","assets/dados-Zy7wvwxq.js","assets/dados-nzgHBh3A.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B-yM3Vqp.js","assets/documentosDoAparelho-D47xjjTt.js","assets/download-H-beFoob.js","assets/duasEtapas-BvUSRtlp.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Ctyb2l_v.js","assets/escalas-u5i24vjB.js","assets/exportar-CCKroQvQ.js","assets/exportar-QWOVoEQG.js","assets/external-link-DCX-40WV.js","assets/eye-BnhFzehV.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-C0SAaRzT.js","assets/file-spreadsheet-CIPsijVF.js","assets/file-text-w49GiJY4.js","assets/flask-conical-BEmnPvUD.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-Oj9WmA04.js","assets/foto-Tb6raqlR.js","assets/gift-eGtpnZEF.js","assets/guardas-DcTmS-ag.js","assets/headphones-DIu4-PNu.js","assets/hoje-o2UoSMqb.js","assets/image-DoLH2VRr.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BaNQXCUR.js","assets/inbox-DQnEohv3.js","assets/index-C58xiQHM.css","assets/index-DP--Do1S.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Can-wB2s.js","assets/liberado-NF5ccnXQ.js","assets/licenca-CXQ7oRER.js","assets/link-1DoEinYw.js","assets/link-horizontal-Dy8McjX-.js","assets/linkDoPaciente-B-U7ucY1.js","assets/list-checks-BTl6tyeW.js","assets/lock-B9YhOshW.js","assets/lock-keyhole-GBtFKuxh.js","assets/map-pin-CTE0c3po.js","assets/marcaNoPainel-v-MfGKvi.js","assets/memedAtivo-DJsmuCiv.js","assets/message-circle-Diu8wLeU.js","assets/message-square-text-ByUeq0jI.js","assets/minus-Duku62tP.js","assets/modulo-l34bkWt5.js","assets/notebook-pen-Dn6g4Ayw.js","assets/origem-CA6Qes0Z.js","assets/party-popper-BNgkTX8M.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-CcWYCv4a.js","assets/pedirMedicaoDoCadastro-C90Mzpfe.js","assets/pen-line-BRKiWxJf.js","assets/pencil-2U2qtqSl.js","assets/perguntas-Bic1ukDq.js","assets/phone-CwjEad4l.js","assets/pill-DDf05s28.js","assets/planos-CYwG7Yzd.js","assets/play-x6JRjw6O.js","assets/plus-CyEbGjxw.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-D6GQh0Gk.js","assets/printer-VFufHdU_.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-21O_51zo.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-J4GMyBFA.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-n2pm2HKA.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DbBiXXGi.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-CdPLgljQ.js","assets/search-x-CsF6C3u5.js","assets/servidor-BAXReFlb.js","assets/servidor-Bm_DNnL2.js","assets/servidor-C5JCaLdX.js","assets/servidor-CM9jUbYm.js","assets/servidor-CMxOIett.js","assets/share-2-BCg7LCul.js","assets/share-k9XC2C1r.js","assets/shield-check-2nM3h0nB.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DCI1Q1h3.js","assets/smartphone-matbw0nV.js","assets/square-BGK7RWB3.js","assets/src-BtJy4Oy0.js","assets/star-Bw9Bbb7J.js","assets/stethoscope-B7jq026C.js","assets/store-DhpAQmgQ.js","assets/tag-D5jqThIk.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DX5YxNgO.js","assets/trash-jeg2L4MK.js","assets/ufs-CNOcWzD_.js","assets/upload-DU-OzGqS.js","assets/useDigitando-DEyROeQt.js","assets/useLocais-BcLa6eL7.js","assets/user-plus-DgMkknO0.js","assets/x-_rspnjeN.js","assets/xlsx-Cq9cFSVh.js"];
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
