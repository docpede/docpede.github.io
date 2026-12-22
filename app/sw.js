// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "d38c33f0a3c5";
const ARQUIVOS = ["assets/AreaDaEquipe-DSclYgxF.js","assets/Avatar-D4FnXl0C.js","assets/AvisoDeAtraso-CXV5LeIv.js","assets/AvisoDeMensagem-BnlOfPEY.js","assets/BioDoMedico-DpRFxdCd.js","assets/BlocoConferir-ByxNCMVP.js","assets/CaixaDePresente-3A10ltP_.js","assets/Campo-ZQ73v4U7.js","assets/CartaoDeAvisos-Cfo66r-A.js","assets/CartaoVisual-M3NOTq8s.js","assets/Contador-DEjK6y54.js","assets/EditorDeDias-8bobRQK7.js","assets/EquipeDaClinica-C5PhxMku.js","assets/Etapas-ESrEbNd4.js","assets/FaixaDaSemana-FoNwiE-g.js","assets/FichaDoPedido-CzP0SgCx.js","assets/Folha-BXij4sCH.js","assets/FolhaDoGoogle-l5dny8tT.js","assets/FolhaDocumento-s84S5LgM.js","assets/FormularioDaAnamnese-GqJq6Noi.js","assets/Graficos-CDjRC0T6.js","assets/IconesDoMenu-B79cLh8H.js","assets/InicioDoConsultorio-CZ3qKBIZ.js","assets/Interruptor-CrSz9sue.js","assets/IrParaOPainel-yvfgdMQJ.js","assets/JanelaDaAjuda-BW8sfaxw.js","assets/LinkDireto-MqwS_2O2.js","assets/Lipetto-C88ZWb3X.js","assets/MarcaPassoAPasso-DdyJmuoe.js","assets/MemedPassoAPasso-DSMFh5hI.js","assets/MolduraDeEntrada-DIsXYiPb.js","assets/MolduraDoPasso-Cak1-aJT.js","assets/MolduraIphone-F9BhBLsF.js","assets/MolduraPainel-Fp5wk3xM.js","assets/PaginaAcompanhamento-OcwMzfmo.js","assets/PaginaAcompanhar-BNU-BM62.js","assets/PaginaAgenda-CAe5UbuW.js","assets/PaginaAjuda-CsqAjKrm.js","assets/PaginaAmostra-DyBlexEd.js","assets/PaginaAnamnese-C_Wd6Rp8.js","assets/PaginaAnamneseGeral-Dbp5oebl.js","assets/PaginaAssinar-DzHryclE.js","assets/PaginaBio-DTuiiHpO.js","assets/PaginaCadastro-BQOWMIUF.js","assets/PaginaCalculadoras-D6mtHLHr.js","assets/PaginaCodigo-D-NOR6NO.js","assets/PaginaCompartilhados-ByrBAPzk.js","assets/PaginaConfiguracoes-pQecjgpp.js","assets/PaginaConvite-CIRYEVFs.js","assets/PaginaCriarConta-DFncUaou.js","assets/PaginaDoMemed-KmcB8Z4n.js","assets/PaginaEntrar-BSTDlh8z.js","assets/PaginaEquipe-CR7eDktd.js","assets/PaginaEsqueciSenha-DIafhaKH.js","assets/PaginaExcluirConta-CYQu-PWz.js","assets/PaginaFarmacia-DaoRV-v7.js","assets/PaginaHoje-CNPJT1RA.js","assets/PaginaImprimirFicha-BCJASFwd.js","assets/PaginaImprimirRelatorio-Dvv7Rikn.js","assets/PaginaInicio-8XASMNEp.js","assets/PaginaInstalar-DZSa1zfA.js","assets/PaginaLocais-B-4DIL-T.js","assets/PaginaMarca-wIcsI3us.js","assets/PaginaMeuCadastro-DNyHmL8V.js","assets/PaginaMeusPedidos-BtE2kfUD.js","assets/PaginaModeloAnamnese-6Cb3Ad0f.js","assets/PaginaNatal-CNMJjcQa.js","assets/PaginaNovaClinica-CK-VvibB.js","assets/PaginaNovaEvolucao-BReJ6fC3.js","assets/PaginaNovaSenha-CupLsWMf.js","assets/PaginaNovoPedido-D1t8Ul1x.js","assets/PaginaPaciente-CTgOJ32J.js","assets/PaginaPacientes-B-A7PXKR.js","assets/PaginaPedido-zJbalYu6.js","assets/PaginaPlano-CJxM5NHR.js","assets/PaginaPrimeiroAcesso-B_L4nHFF.js","assets/PaginaQuadro-DcEFKxgs.js","assets/PaginaRecebimentos-DlUfpvGT.js","assets/PaginaRelatorios-DaXL4JgE.js","assets/PaginaRespostas-ZdukU3qs.js","assets/PaginaTestarGratis-CH2p-FQk.js","assets/PaginaVisaoDaClinica-wqL1kaCs.js","assets/PassoDoCodigo-BhLc0MGB.js","assets/PedidoDeTeste-BkV4ufMV.js","assets/Pix-BD-gQbha.js","assets/PlanoDaClinica-CztzMTK9.js","assets/PrecoDoRemedio-CbgvRQEL.js","assets/Recorte-CgnC8hf1.js","assets/Renovacoes-C9ClFCvK.js","assets/ResultadoDaEscala-BHjAo2Ih.js","assets/SeletorDeArquivos-BeGyoPgK.js","assets/SeletorDeTema-DtUdxEO9.js","assets/WhatsappConfirmado-BsiHRlOa.js","assets/_virtual_textos-da-tela-LK9bHI1z.js","assets/acesso-CtENBPre.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-DhIM0pFD.js","assets/arrow-down-c-9mh2Gb.js","assets/arrow-left-pB6dBdzR.js","assets/arrow-right-DWg41LDx.js","assets/arrow-up-BjmrRD04.js","assets/arrow-up-right-JpQsCRSU.js","assets/at-sign-Am3Ee6CW.js","assets/badge-check-Cqo27XIx.js","assets/bell-DQTTEqNc.js","assets/bell-ring-DF1GA5KX.js","assets/browser-Dj0MFofn.js","assets/building-complex-lofQ3baX.js","assets/busca-CISUON9x.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BtdMs_j3.js","assets/cadeado-B3BwjHSV.js","assets/calendar-check-2-CFGBptYF.js","assets/calendar-plus-Dwj_-fjs.js","assets/caminhoNeutro-DVStwL9I.js","assets/check-CIRWddHo.js","assets/check-check-DJEIl45t.js","assets/chevron-right-BG1vLNIu.js","assets/chevron-up-7XYRHxdq.js","assets/clipboard-list-BAN-17Oo.js","assets/clock-BtYwVKKh.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Y_VOwy5-.js","assets/consultas-BvcqOrZT.js","assets/consultorio-B6qjJjLH.js","assets/consultorio-DKUzRaya.js","assets/convite-DNcjKSjH.js","assets/copy-Cph2gFO3.js","assets/cores-sugeridas-dIE0DVAK.js","assets/credit-card-DNrqdvk4.js","assets/dados-BKMpcPBE.js","assets/dados-BXUbhxDZ.js","assets/dados-BeMrHlgk.js","assets/dados-Be_Ric1D.js","assets/dados-C6bMDkLl.js","assets/dados-CTeHKrTm.js","assets/dados-DPqbavTM.js","assets/dados-Doxm7sGo.js","assets/dados-DybwG0YB.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B_otWeb4.js","assets/documentosDoAparelho-6JQ-JaOy.js","assets/download-Dx12t89t.js","assets/duasEtapas-DxCuADNW.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BI8VbHp0.js","assets/escalas-u5i24vjB.js","assets/exportar-B6ZVEzUz.js","assets/exportar-IqBDXNdm.js","assets/external-link-BJLBBkzC.js","assets/eye-B0CjcZ-e.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-zfizTZmI.js","assets/file-pen-line-BZ_nymk0.js","assets/file-spreadsheet-BDllNc5c.js","assets/file-text-CX6sd97f.js","assets/flask-conical-CZVtVe8k.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-BrqJHpfW.js","assets/formulario-CpxEOP48.js","assets/foto-AkKwMy6T.js","assets/gift-DCdmhbJ7.js","assets/guardas-Cv9vIutu.js","assets/headphones-Cd2uQ3R8.js","assets/hoje-o2UoSMqb.js","assets/image-DbVk2fef.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Dz3dQ2c4.js","assets/index-CfnsTNlj.js","assets/index-xx7kaeBG.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CkvygRCH.js","assets/liberado-kvzL0PxH.js","assets/licenca-DklncKPe.js","assets/link-1DoEinYw.js","assets/link-horizontal-uiXp0S8k.js","assets/linkDoPaciente-J9bDh0kJ.js","assets/list-checks-CNuJ1uR0.js","assets/lock-keyhole-a81kbKz7.js","assets/lock-rv7iECcd.js","assets/map-pin-B38uwLcY.js","assets/marcaNoPainel-X9EOOeQM.js","assets/memedAtivo-CPogf6QR.js","assets/message-circle-BPM-4LGo.js","assets/message-square-text-B0ceFjBc.js","assets/minus-B4yj9Q5Y.js","assets/modulo-Cdn6yYfl.js","assets/notebook-pen-BgGriVID.js","assets/origem-CA6Qes0Z.js","assets/party-popper-BsEz_gIi.js","assets/passos-Ch6Yyt_a.js","assets/pecas-BGGs1YJX.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-aIUrpQ1j.js","assets/pencil-BUosozaa.js","assets/perguntas-Bic1ukDq.js","assets/phone-DxxUGqIv.js","assets/pill-Bq1mTYdp.js","assets/planos-CYwG7Yzd.js","assets/play-DGNnmkIH.js","assets/plus-DZPveTdm.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-DcyKcHqX.js","assets/printer-2ujzI2jB.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-B2EbfhDA.js","assets/regras-BCQDoetW.js","assets/regras-CeV8I7b_.js","assets/regras-CpogUppO.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-CnGAFsJ1.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-54rwgJOw.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-zUUDGkN6.js","assets/search-DiB8vT0j.js","assets/search-x-BKxlSubs.js","assets/servidor-BTgS8fq7.js","assets/servidor-BreTdpUf.js","assets/servidor-BurjH7x3.js","assets/servidor-DGuQ23pi.js","assets/servidor-Ja92R2OX.js","assets/sessao-h0y8qtHV.js","assets/share-2-DV9Vp8wh.js","assets/share-DEPZvLhd.js","assets/shield-check-oHBmPaZN.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-pI_s7YDM.js","assets/smartphone-BvBclK1Q.js","assets/square-DQhhuvlL.js","assets/src-kg88JdpK.js","assets/star-DFfwy-ll.js","assets/stethoscope-DMeObFpO.js","assets/store-wE7GS7wO.js","assets/supabase-CbZLGV3Y.js","assets/tag-C0nQm3Gh.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BYC1dGkg.js","assets/trash-DWzfOQoL.js","assets/ufs-CNOcWzD_.js","assets/upload-BthP1lYK.js","assets/useDigitando-qziZNKMT.js","assets/useLocais-bYbDuB1k.js","assets/user-plus-Bm8twJy1.js","assets/x-hge7HQh2.js","assets/xlsx-Cq9cFSVh.js"];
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
