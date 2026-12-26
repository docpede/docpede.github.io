// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7a3874a16be8";
const ARQUIVOS = ["assets/AreaDaEquipe-D2dacvzR.js","assets/Avatar-D-vsTf7h.js","assets/AvisoDeAtraso-Ks4H5b6x.js","assets/AvisoDeMensagem-DOimm5AT.js","assets/AvisoDoValor-BOGqxQBx.js","assets/BioDoMedico-BCPpr93R.js","assets/BlocoConferir-BdPRsut5.js","assets/CaixaDePresente-CtSikttk.js","assets/Campo-BjAGAxl_.js","assets/CampoRemedio-Cx5qCkXb.js","assets/CartaoDeAvisos-D0LqhHmQ.js","assets/CartaoVisual-gxuv6xQk.js","assets/Contador-_CRdIwkn.js","assets/Diagnosticos-DvvKw5VG.js","assets/EditorDeDias-uWCKQLoV.js","assets/EquipeDaClinica-j2CdUJ3L.js","assets/Etapas-BwONey_f.js","assets/FaixaDaSemana-B12uAV5x.js","assets/FichaDoPedido-Bcc8RoSF.js","assets/Folha-ClbZl3O5.js","assets/FolhaCid-BdFS5dnh.js","assets/FolhaDesenhada-Bn4lA0pB.js","assets/FolhaDoGoogle-16ExVy8B.js","assets/FolhaDocumento-DxXbTEKs.js","assets/FormularioDaAnamnese-BbKgX4Jq.js","assets/Graficos-D7Trd5mi.js","assets/IconesDoMenu-q5wH6lQb.js","assets/InicioDoConsultorio-B4N32Tya.js","assets/Interruptor-DtFr2cX8.js","assets/IrParaOPainel-vBDaSOMe.js","assets/JanelaDaAjuda-Ce5e4Tg5.js","assets/LinkDireto-B1neYtMz.js","assets/Lipetto-K8QfoPMG.js","assets/MarcaPassoAPasso-CwpbeQYe.js","assets/MemedPassoAPasso-CN1bu7bn.js","assets/MolduraDeEntrada-C9g4kIrz.js","assets/MolduraDoPasso-BAQVmSuX.js","assets/MolduraPainel-JQ46_kPv.js","assets/PaginaAcompanhamento-C1vhSmOf.js","assets/PaginaAcompanhar--BtQAPRl.js","assets/PaginaAgenda-CAA2FkXJ.js","assets/PaginaAjuda-CB4W1_qm.js","assets/PaginaAmostra-B8jCA82J.js","assets/PaginaAnamnese-afiW7zNk.js","assets/PaginaAnamneseGeral-BybdyugR.js","assets/PaginaAssinar-BdzrnGqM.js","assets/PaginaAssinatura-Df7YCb0Y.js","assets/PaginaBio-DYJ_YmD0.js","assets/PaginaCadastro-D11aR2G4.js","assets/PaginaCalculadoras-D3yf6QiQ.js","assets/PaginaCodigo-Dc-PogXz.js","assets/PaginaCompartilhados-UMMLQHiL.js","assets/PaginaConfiguracoes-CE3jGX5Z.js","assets/PaginaConvite-D2AxpUug.js","assets/PaginaCriarConta-wEIqYNCV.js","assets/PaginaDoMemed-geVlR1-P.js","assets/PaginaDoVideo-BTQl4erd.js","assets/PaginaEntrar-BY2hUsBy.js","assets/PaginaEquipe-7PYM1Y7e.js","assets/PaginaEsqueciSenha-u7FRnpFu.js","assets/PaginaExcluirConta-D6sZA_ZC.js","assets/PaginaFarmacia-CIhelU9k.js","assets/PaginaHoje-B8HhCMPz.js","assets/PaginaImprimirFicha-owl-5NNH.js","assets/PaginaImprimirRelatorio-D6pJneoU.js","assets/PaginaInicio-Dexlz8Nt.js","assets/PaginaInstalar-lzi2vYcw.js","assets/PaginaLocais-DEUMfPSs.js","assets/PaginaMarca-ca03OMrr.js","assets/PaginaMeuCadastro-Ch_-Oa_h.js","assets/PaginaMeusPedidos-CEONogPq.js","assets/PaginaModeloAnamnese-BPNDeaDT.js","assets/PaginaModulos-Cs3WaGwJ.js","assets/PaginaNatal-C632J9kU.js","assets/PaginaNovaClinica-fHFkxi9H.js","assets/PaginaNovaEvolucao-CqObeIid.js","assets/PaginaNovaSenha-Ct1Zpwqk.js","assets/PaginaNovoPedido-CQmwyqhU.js","assets/PaginaPaciente-CbH35h65.js","assets/PaginaPacientes-EmAd53Hh.js","assets/PaginaPedido-37wgHVeO.js","assets/PaginaPlano-qcltUyos.js","assets/PaginaPrimeiroAcesso-0INP1M73.js","assets/PaginaQuadro-CKc0GquM.js","assets/PaginaRecebimentos-3TxX2iKz.js","assets/PaginaRelatorios-gQHLva8J.js","assets/PaginaRenovar-Sl6x6Bzk.js","assets/PaginaRespostas-SdkkwPag.js","assets/PaginaTeleconsulta-fNMtpSwt.js","assets/PaginaTestarGratis-BChfYFxF.js","assets/PaginaVisaoDaClinica-C7PE7us8.js","assets/PainelDeVideo-Dk-Nr5mQ.js","assets/PassoDoCodigo-C_QI3W9t.js","assets/PedidoDeTeste-Be8OWHLh.js","assets/Pix-BPw45UMF.js","assets/PixParaConferir-Cgvo9FKY.js","assets/PlanoDaClinica-DkKj9IVX.js","assets/PrecoDoRemedio-CfZxTawd.js","assets/QuemIndicou-BXsSjKyE.js","assets/Recorte-xFORBkoQ.js","assets/Renovacoes-COr2Xa6Q.js","assets/SeletorDeArquivos-BduyH4Ur.js","assets/SeletorDeTema-C2Ifaq3h.js","assets/Tutor-DfLG2Y31.js","assets/WhatsappConfirmado-DWZe84SB.js","assets/_virtual_textos-da-tela-BVyRDbGH.js","assets/acesso-DILKhtO4.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-pbTpf1ds.js","assets/arrow-down-6o9rsjHx.js","assets/arrow-left-BrhF4wiA.js","assets/arrow-right-DqIR_6Rr.js","assets/arrow-up-right-vbgqpL0q.js","assets/arrow-up-tHB7F0-R.js","assets/at-sign-BaCdzEFl.js","assets/badge-check-CEkWhH_6.js","assets/ban-Bl9hlZVx.js","assets/bell-cjcT9-Dl.js","assets/bell-ring-BrhFWUlm.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-BdfhO2hb.js","assets/busca-y1L1gVbz.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-4IbehR3H.js","assets/cadeado-Nn5i0Zyb.js","assets/calendar-check-2-DXb_THBy.js","assets/calendar-clock-Bzq6MTnW.js","assets/calendar-plus-geX2ULqA.js","assets/camera-DnFkiala.js","assets/caminhoNeutro-skyjeyZP.js","assets/caminhos-BJ2uhbFK.js","assets/check-DQJGAnRd.js","assets/check-check-BpLvMxvp.js","assets/chevron-right-DFCJ91HZ.js","assets/chevron-up-CIUa51ml.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-PTEB7y5O.js","assets/clock-C5jSAoao.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-D17oT-tP.js","assets/consultas-DqH4JzIX.js","assets/consultorio-BhWeW6u0.js","assets/consultorio-CG8ZTi3N.js","assets/convite-Oc9S4C3f.js","assets/copy-BbiAstDE.js","assets/cores-sugeridas-9UlDkubP.js","assets/credit-card-Brds4scB.js","assets/dados-BexK3yd_.js","assets/dados-BpAq-d1O.js","assets/dados-CvXMv7WP.js","assets/dados-DACiBRvi.js","assets/dados-DM9yZFrG.js","assets/dados-DfY8KZhN.js","assets/dados-DhcQKqfX.js","assets/dados-Dyyv2Zvr.js","assets/dados-Wcqs7lQe.js","assets/dados-iio7uP7c.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BwhB7Dic.js","assets/documentosDoAparelho-Cyvv_rFf.js","assets/download-u08UofqO.js","assets/duasEtapas-CSTVNDyj.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C0gS4iXm.js","assets/escalas-u5i24vjB.js","assets/exportar-Cl6M6KAv.js","assets/exportar-pzpTEvtJ.js","assets/external-link-gqBoSMjU.js","assets/eye-DUzgUeGQ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-pHFZckWh.js","assets/file-pen-line-CID4tAWh.js","assets/file-spreadsheet-Q5HOElZi.js","assets/file-text-BnDUj1Xe.js","assets/file-up-DrqlCSdw.js","assets/flask-conical-DvZYNsq_.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-B7qcEt4s.js","assets/foto-HKbNtYCB.js","assets/gift-BTKpjEhl.js","assets/guardas-Czej4VG6.js","assets/headphones-C8mHHzBG.js","assets/hoje-UPVZio2g.js","assets/image-BWOUcd0M.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DxNPitOj.js","assets/inbox-Be5wvabR.js","assets/index-C0kLtzCH.css","assets/index-vN1VJxih.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Ux2yqEyE.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-DfUsXTUb.js","assets/licenca-C0AY7QX7.js","assets/link-1DoEinYw.js","assets/link-horizontal-CWnsAzAv.js","assets/linkDoPaciente-DX-x34GY.js","assets/list-checks-CdYAz7Bc.js","assets/lock-DXifRsNV.js","assets/lock-keyhole-Bw4KaDRU.js","assets/map-pin-WF0HIuQe.js","assets/marca-no-documento-DjFOvkxp.js","assets/marcaNoPainel-BSF5y5Vx.js","assets/memedAtivo-DXkk-o-9.js","assets/message-circle-BLDuLg1l.js","assets/message-square-text-B8wJAoVz.js","assets/mic-Un5WoWIx.js","assets/minus-D7pCZExO.js","assets/modulo-BJmr1Uj6.js","assets/notebook-pen-BhK64adO.js","assets/origem-B_NhcF9d.js","assets/party-popper-wn5pQpsw.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-DrGSjc-r.js","assets/pedirMedicaoDoCadastro-6GpGX8-J.js","assets/pen-line-KAmN4n8q.js","assets/pencil-CNpGljEW.js","assets/perguntas-Bic1ukDq.js","assets/phone-B4BrWPeX.js","assets/pill-ZTXkv9YJ.js","assets/planos-CYwG7Yzd.js","assets/play-BOHa_bCd.js","assets/plus-DkkADdNf.js","assets/prescritor-Ba0jLIft.js","assets/presente-D_w5y47b.js","assets/printer-Dj_T-O5B.js","assets/qr-8rcxv8H0.js","assets/qr-code-5tBA0UVf.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Ch-q5brL.js","assets/regras-BuU0fv89.js","assets/regras-CCDKxrqb.js","assets/regras-DlHP8AT3.js","assets/regras-do-pedido-WIHldnkS.js","assets/regrasDeCobranca-B_UbF4Po.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-bRy_Sb9-.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BS1IBDGx.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-GjbDMxIM.js","assets/search-B2pAKc8L.js","assets/search-x-KevYNSvE.js","assets/servidor-BNlq8Xie.js","assets/servidor-CUER4-lP.js","assets/servidor-CYK7zmx3.js","assets/servidor-C_fOeasu.js","assets/servidor-CnM5TDEf.js","assets/servidor-x4LntmkT.js","assets/share-2-BZLjcGMM.js","assets/share-DmcDz-14.js","assets/shield-check-d3a-FsFJ.js","assets/sigilo-DnJAuSm7.js","assets/situacao-BP2__-6Z.js","assets/sliders-horizontal-SDc2cHa1.js","assets/smartphone-D19xq2eg.js","assets/sparkles-B1PeMmS7.js","assets/square-BJi4IUZ5.js","assets/src-BPDZBIxJ.js","assets/star-CWYRZEjU.js","assets/stethoscope-C_TJ9Oac.js","assets/store-C4B9qEU7.js","assets/tag-C4nEhmLP.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BgGfmJF-.js","assets/trash-CbxqfK76.js","assets/ufs-CNOcWzD_.js","assets/upload-DTvwDoom.js","assets/useDigitando-BRKLbyQ3.js","assets/useLocais-PHU7WIK4.js","assets/useMidia-CL_GYS5-.js","assets/useNomeDaTela-wGsNnMTJ.js","assets/useSala-Dlayyq22.js","assets/user-plus-DytL-5bM.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/volume-2-B5duVGCm.js","assets/x-D0aw8bIV.js","assets/xlsx-Cq9cFSVh.js"];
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
