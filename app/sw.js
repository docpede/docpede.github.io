// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "3c05b25f248a";
const ARQUIVOS = ["assets/AreaDaEquipe-qDVeEHPP.js","assets/Avatar-DrKBaK80.js","assets/AvisoDeAtraso-huDJGIDk.js","assets/AvisoDeMensagem-B8_l6nJ7.js","assets/BioDoMedico-CeLIz9Yz.js","assets/BlocoConferir-BJd2QvmV.js","assets/CaixaDePresente-DIb6Dpp6.js","assets/Campo-Bdcm5eon.js","assets/CampoRemedio-Cj0H67wZ.js","assets/CartaoDeAvisos-DWWrxF8N.js","assets/CartaoVisual-CDWhwdPZ.js","assets/Contador-B44PP3UL.js","assets/Diagnosticos-DI5Ho2iB.js","assets/EditorDeDias-BFiVL5RJ.js","assets/EquipeDaClinica-DD1W7F3r.js","assets/Etapas-DubaRavv.js","assets/FaixaDaSemana-Cp1s04uV.js","assets/FichaDoPedido-Xy8B47hf.js","assets/Folha-CKorOmo7.js","assets/FolhaCid-D5eviy3x.js","assets/FolhaDesenhada-BclF8Gc1.js","assets/FolhaDoGoogle-DqCEtitJ.js","assets/FolhaDocumento-QmxoCfom.js","assets/FormularioDaAnamnese-ljtmz414.js","assets/Graficos-D681AzK_.js","assets/IconesDoMenu-Cu23vbym.js","assets/InicioDoConsultorio-CU5-V18t.js","assets/Interruptor-CH-K1hXB.js","assets/IrParaOPainel-CBw3_-FJ.js","assets/JanelaDaAjuda-B625rpUV.js","assets/LinkDireto-BsBavznV.js","assets/Lipetto-DoEfyqXe.js","assets/MarcaPassoAPasso-BV2Qk-Sy.js","assets/MemedPassoAPasso-DUAJV_Vv.js","assets/MolduraDeEntrada-DmfTxSlm.js","assets/MolduraDoPasso-DUU1PkMh.js","assets/MolduraPainel-Ce4nIpb6.js","assets/PaginaAcompanhamento-hbRg64wM.js","assets/PaginaAcompanhar-_Th3NsM-.js","assets/PaginaAgenda-CvUzFTgx.js","assets/PaginaAjuda-AMQODBrq.js","assets/PaginaAmostra-BjRlXtvZ.js","assets/PaginaAnamnese-BAMHQB5G.js","assets/PaginaAnamneseGeral-BS3kqEWV.js","assets/PaginaAssinar-BjkPD9Oe.js","assets/PaginaAssinatura-DMha-zSI.js","assets/PaginaBio-Cn6t-z-A.js","assets/PaginaCadastro-CDx7rChZ.js","assets/PaginaCalculadoras-BM2Fvhgd.js","assets/PaginaCodigo-Bobz7vru.js","assets/PaginaCompartilhados-BfLWJMch.js","assets/PaginaConfiguracoes-CEGkxu4G.js","assets/PaginaConvite-D7rMJcgG.js","assets/PaginaCriarConta-4AFYAVcP.js","assets/PaginaDoMemed-CIVObN9P.js","assets/PaginaEntrar-DMuGDR7D.js","assets/PaginaEquipe-DwCBlwF-.js","assets/PaginaEsqueciSenha-BiuC1FuY.js","assets/PaginaExcluirConta-D17AzQOK.js","assets/PaginaFarmacia-CQ_kKPws.js","assets/PaginaHoje-BWrw5Aij.js","assets/PaginaImprimirFicha-4vY5cFmY.js","assets/PaginaImprimirRelatorio-DAxgwFDl.js","assets/PaginaInicio-CG4r7lu2.js","assets/PaginaInstalar-D8zhn1SW.js","assets/PaginaLocais-pX9SxALZ.js","assets/PaginaMarca-MoldwooN.js","assets/PaginaMeuCadastro-BW5IMLm_.js","assets/PaginaMeusPedidos-DKbU0wE1.js","assets/PaginaModeloAnamnese-y8UQIm4b.js","assets/PaginaModulos-kkWGOzSp.js","assets/PaginaNatal-CwAABCtN.js","assets/PaginaNovaClinica-DOyhuKtN.js","assets/PaginaNovaEvolucao-BO-hWq3t.js","assets/PaginaNovaSenha-3Pncti06.js","assets/PaginaNovoPedido-BI7HQEOS.js","assets/PaginaPaciente-mffWf9eG.js","assets/PaginaPacientes-DyrvVJgo.js","assets/PaginaPedido-CvAQB3iU.js","assets/PaginaPlano-qlYq2WCW.js","assets/PaginaPrimeiroAcesso-0B_IZPVw.js","assets/PaginaQuadro-DR9JEnG7.js","assets/PaginaRecebimentos-CfEui_vy.js","assets/PaginaRelatorios-CPSp2NEE.js","assets/PaginaRespostas-BlOeBJIr.js","assets/PaginaTestarGratis-N83oMbZ1.js","assets/PaginaVisaoDaClinica-BP3nLOrI.js","assets/PassoDoCodigo-ClSFny48.js","assets/PedidoDeTeste-DuSvt7IE.js","assets/Pix-CLJ9hkw8.js","assets/PlanoDaClinica-AVCDpp3A.js","assets/PrecoDoRemedio-FtVnr-0g.js","assets/QuemIndicou-B1EqqDqX.js","assets/Recorte-KG_Nh5v9.js","assets/Renovacoes-CzC3RPmi.js","assets/SeletorDeArquivos-DGjPvEHH.js","assets/SeletorDeTema-D7kJrQzD.js","assets/Tutor-va5z9_2Y.js","assets/WhatsappConfirmado-BIUVbxJH.js","assets/_virtual_textos-da-tela-Dq21CQ-d.js","assets/acesso-BJ5npZvt.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-CmEweRL_.js","assets/arrow-down-BTbXJFbd.js","assets/arrow-left-OTINXlYM.js","assets/arrow-right-CqVQMwGa.js","assets/arrow-up-BQOoo-tS.js","assets/arrow-up-right-Cu6_MizJ.js","assets/at-sign-D2g767nq.js","assets/badge-check-us1UAyeb.js","assets/ban-DQKPIkhf.js","assets/bell-Bp249N7d.js","assets/bell-ring-BfcOXh3u.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-BLyqCYfB.js","assets/busca-DHfKE4ai.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BAAowcmz.js","assets/cadeado-DB7lbvxX.js","assets/calendar-check-2-CNCvzB4b.js","assets/calendar-plus-DMGhdXx9.js","assets/caminhoNeutro-dUVd32dr.js","assets/caminhos-Cnwmuiyi.js","assets/check-DkzYggR1.js","assets/check-check-BQ8lFNiX.js","assets/chevron-right-BLlsosaF.js","assets/chevron-up-BMGMHfqY.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-Y41y8EOs.js","assets/clock-CdK_aMiL.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BH_OYMaw.js","assets/consultas-BKLQQFot.js","assets/consultorio-BjgnPsF-.js","assets/consultorio-CfZ6cLNc.js","assets/convite-BtRSWXHF.js","assets/copy-Cj9tOzba.js","assets/cores-sugeridas-DZzc9_Hz.js","assets/credit-card-C6IR9j3r.js","assets/dados-0L3H32Yl.js","assets/dados-BW7VO4L8.js","assets/dados-BezeFaLy.js","assets/dados-CDEQWALu.js","assets/dados-CjLyUI5n.js","assets/dados-Dht49ttR.js","assets/dados-DxeTAQxd.js","assets/dados-UUx_Eh-5.js","assets/dados-gI34h6B0.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B4pyQbFu.js","assets/documentosDoAparelho-DCT3Hk6R.js","assets/download-by8bxblL.js","assets/duasEtapas-DD_oz5rT.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B1_quU4y.js","assets/escalas-u5i24vjB.js","assets/exportar-CcgoZqIZ.js","assets/exportar-Cib5jEI9.js","assets/external-link-SHBgqd5w.js","assets/eye-CjpVMhbI.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D7f6bSrK.js","assets/file-pen-line-B6zBYJYM.js","assets/file-spreadsheet-DjYUaVti.js","assets/file-text-CqX7Bp4I.js","assets/file-up-BvhfuflV.js","assets/flask-conical-oR5BWF3j.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-D3mbF0VT.js","assets/foto-Dhjk__Tv.js","assets/gift-KRta8LLt.js","assets/guardas-BNezB3vj.js","assets/headphones-lzhf2awk.js","assets/hoje-o2UoSMqb.js","assets/image-BRrqlgC5.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CFRVrR28.js","assets/inbox-C-iA3YJx.js","assets/index-CLzytf0Z.css","assets/index-DyNWaisO.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C93U8DSm.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-mySHwlIX.js","assets/licenca-0ly8EDmn.js","assets/link-1DoEinYw.js","assets/link-horizontal-ByF81si2.js","assets/linkDoPaciente-DGFcAk7H.js","assets/list-checks-DWa3wBIy.js","assets/lock-fAKIkk4v.js","assets/lock-keyhole-sYhvSzrK.js","assets/map-pin-DR1FFrML.js","assets/marca-no-documento-DDK5EGdR.js","assets/marcaNoPainel-C8E8vQNy.js","assets/memedAtivo-DW5fKCWa.js","assets/message-circle-kYrypxJu.js","assets/message-square-text-CmphXjbZ.js","assets/minus-Clfh4nlZ.js","assets/modulo-C6MXiQTj.js","assets/notebook-pen-Co95gq4k.js","assets/origem-B_NhcF9d.js","assets/party-popper-Py1WVuZC.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-BDzB7UNQ.js","assets/pedirMedicaoDoCadastro-DAnv5J2X.js","assets/pen-line-BNso59SX.js","assets/pencil-DOVHlPa4.js","assets/perguntas-Bic1ukDq.js","assets/phone-BjG25rom.js","assets/pill-BqKNvOgB.js","assets/planos-CYwG7Yzd.js","assets/play-Bzsi5lDA.js","assets/plus-BDVaOORg.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-BbjU_fY1.js","assets/printer-CAgp6iY-.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-ig4iIQaL.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-do-pedido-WIHldnkS.js","assets/regras-xHPtlMFB.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-Dwokj5SN.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Cq54srSX.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-BlC7GPOC.js","assets/search-x-CyZ5QIhb.js","assets/servidor-B4gYcHoj.js","assets/servidor-BMMcSMDu.js","assets/servidor-BVlHoFer.js","assets/servidor-BhVbI907.js","assets/servidor-Du4nbELk.js","assets/servidor-DzdMHn83.js","assets/share-2-Cwvit-_i.js","assets/share-CckyeCXh.js","assets/shield-check-J-UHNkma.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BCXhk6RH.js","assets/smartphone-DXdZUCB_.js","assets/sparkles-Al_aN4ek.js","assets/square-BLXrmtIo.js","assets/src-DNUQSjpL.js","assets/star-BS84Cmvw.js","assets/stethoscope-DsuhFauN.js","assets/store-D7WV0ytn.js","assets/tag-KUjZwETR.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BbQR-e6C.js","assets/trash-0MMU49no.js","assets/ufs-CNOcWzD_.js","assets/upload-BEmPcokP.js","assets/useDigitando-BAESn4p2.js","assets/useLocais-DYSXNAog.js","assets/useNomeDaTela-D6tFuYyB.js","assets/user-plus-Dyk7o8yN.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/x-VtoVzjgR.js","assets/xlsx-Cq9cFSVh.js"];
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
