// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "1beb92d27ea0";
const ARQUIVOS = ["assets/AreaDaEquipe-CiyqEPWJ.js","assets/Avatar-8YT2vrCt.js","assets/AvisoDeAtraso-Bco4GMzH.js","assets/BioDoMedico-CrX3w326.js","assets/BlocoConferir-rPJmfaLA.js","assets/CaixaDePresente-D-nhcgxP.js","assets/Campo-fjUADAND.js","assets/CartaoDeAvisos-59zaCps3.js","assets/CartaoVisual-xvsnxVnZ.js","assets/Contador-CQQwLJ0K.js","assets/EditorDeDias-BUi30U87.js","assets/EquipeDaClinica-LVOO32z0.js","assets/Etapas-CNt2bkcv.js","assets/FaixaDaSemana-4EsMgbVr.js","assets/FichaDoPedido-D8clRAp9.js","assets/Folha-bYxDc3Yc.js","assets/FolhaDoGoogle-ZF4Shl2c.js","assets/FolhaDocumento-CKYzMKE_.js","assets/FormularioDaAnamnese-DEE20F9n.js","assets/Graficos-10exCZPq.js","assets/IconesDoMenu-BA03afuv.js","assets/InicioDoConsultorio-CJZKvd78.js","assets/Interruptor-BKPQr7r4.js","assets/IrParaOPainel-DSqOJckL.js","assets/JanelaDaAjuda-BDfvtzOW.js","assets/LinkDireto-CEdoA7hk.js","assets/MolduraDeEntrada-DO3qqUQg.js","assets/MolduraPainel-Dp_oG6hT.js","assets/PaginaAcompanhamento-D5Le2nMd.js","assets/PaginaAcompanhar-gh7CvtKd.js","assets/PaginaAgenda-u2alzNUg.js","assets/PaginaAjuda-CDCCNzNY.js","assets/PaginaAmostra-om-Mz4WV.js","assets/PaginaAnamnese-BgMy-PBr.js","assets/PaginaAnamneseGeral-BGJonuSk.js","assets/PaginaAssinar-BfscO4_j.js","assets/PaginaBio-ByENKg4x.js","assets/PaginaCadastro-BmRHQmXz.js","assets/PaginaCalculadoras-DozHghkb.js","assets/PaginaCodigo-DuWgacTz.js","assets/PaginaCompartilhados-D0xzTjY_.js","assets/PaginaConfiguracoes-C8xsEpY-.js","assets/PaginaConvite--PgwuTAJ.js","assets/PaginaCriarConta-C9R45HSd.js","assets/PaginaDoMemed-tq6eLjJA.js","assets/PaginaEntrar-BkvJU3q0.js","assets/PaginaEquipe-CXYYEKmf.js","assets/PaginaEsqueciSenha-Du9BEg5U.js","assets/PaginaExcluirConta-B3eB8N9v.js","assets/PaginaFarmacia-B9ChqXU1.js","assets/PaginaHoje-DSNK0Mdi.js","assets/PaginaImprimirFicha-DaMwXVHW.js","assets/PaginaImprimirRelatorio-Ce_W3rsU.js","assets/PaginaInicio-Bgjq3f7e.js","assets/PaginaInstalar-CcWsRTZO.js","assets/PaginaLocais-Dj3dWB06.js","assets/PaginaMarca-30E_Dlc0.js","assets/PaginaMeuCadastro-BnaeVuQC.js","assets/PaginaMeusPedidos-BQQ8QSow.js","assets/PaginaModeloAnamnese-DmtfjCbI.js","assets/PaginaNatal-DE61QYL7.js","assets/PaginaNovaClinica-DK75OJCa.js","assets/PaginaNovaEvolucao-mjNvUTDh.js","assets/PaginaNovaSenha-BQTb3fXM.js","assets/PaginaNovoPedido-ffgseXGM.js","assets/PaginaPaciente-RKPlugND.js","assets/PaginaPacientes-C-dnblvw.js","assets/PaginaPedido-B_Sl-qTi.js","assets/PaginaPlano-CpjKjKb8.js","assets/PaginaPrimeiroAcesso-Cf51dL6O.js","assets/PaginaQuadro-3h28C8DS.js","assets/PaginaRecebimentos-DRF0Stsh.js","assets/PaginaRelatorios-DCNOhbCY.js","assets/PaginaRespostas-CGai8gEC.js","assets/PaginaVisaoDaClinica-CGxoYXOI.js","assets/PassoDoCodigo-3wEMamd1.js","assets/Pix-qbyl7JAZ.js","assets/PlanoDaClinica-DyYicncW.js","assets/PrecoDoRemedio-mjc-1L6N.js","assets/Recorte-BB7dNT0j.js","assets/Renovacoes-Dnw0y_6u.js","assets/ResultadoDaEscala-C5YN82zm.js","assets/SeletorDeArquivos-CUusPgcf.js","assets/SeletorDeTema-BSxwmxlm.js","assets/acesso-DrBlzmGM.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Dyu6RRlT.js","assets/arrow-left-BqFF2gad.js","assets/arrow-right-DwGDrIMN.js","assets/arrow-up-BDpSGruq.js","assets/arrow-up-right-DRRvn7P5.js","assets/badge-check-C4_uxRnQ.js","assets/bell-ring-O1ql6E1Y.js","assets/browser-Dj0MFofn.js","assets/building-complex-CS-Ni6GB.js","assets/busca-B5SrLpwk.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DPvyPhlx.js","assets/cadeado-DHYldPE-.js","assets/calendar-check-2-133AwfPI.js","assets/calendar-plus-C41V57Ff.js","assets/caminhoNeutro-BhWWbvSG.js","assets/check-bDkonGtG.js","assets/check-check-mnpyP3hK.js","assets/chevron-right-CnJFp7hR.js","assets/clipboard-list-EdnB1OT0.js","assets/clock-CKK3hORq.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Czjxffwi.js","assets/consultas-BvcqOrZT.js","assets/consultorio-_TK7FNYy.js","assets/consultorio-jvE-08gl.js","assets/convite-B2RMSgpy.js","assets/copy-B4lUHGqJ.js","assets/cores-sugeridas-BM1HxLOm.js","assets/credit-card-BErw2KXM.js","assets/dados-BFWZN0l1.js","assets/dados-BNxXwARz.js","assets/dados-C1LeDMFE.js","assets/dados-CTiTXlEQ.js","assets/dados-DPC8V6gN.js","assets/dados-DSHgR_92.js","assets/dados-DbMQMhVB.js","assets/dados-_LbQq-yR.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-mBXXXXA_.js","assets/documentosDoAparelho-F9QJHaU2.js","assets/download-Q-bR-e9u.js","assets/duasEtapas-CF1T1ICi.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DR1vh5bV.js","assets/escalas-u5i24vjB.js","assets/exportar-CE2R9r42.js","assets/exportar-CF-efJKX.js","assets/external-link-DQtJ6RpG.js","assets/eye-off-DpLHmfnS.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-fh_GfDuI.js","assets/file-text-Bl3U_3uI.js","assets/flask-conical-BUJ2baUu.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BD9jsh7o.js","assets/gift-DlvvBs_Z.js","assets/guardas-WyIGAQMS.js","assets/headphones-pwY3EGPP.js","assets/hoje-o2UoSMqb.js","assets/image-Cv2rqGlf.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-D0z4AztM.js","assets/index-BfHo_xNK.js","assets/index-BwObhN6z.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BSP0zCRl.js","assets/licenca-DIqh34UF.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-HIbM1Eiq.js","assets/linkDoPaciente-C12JB-Es.js","assets/lock-B2IAwpGr.js","assets/lock-keyhole-p9Wb2c74.js","assets/map-pin-Bxq5_eoP.js","assets/marcaNoPainel-lCkI7dA5.js","assets/message-circle-C7SbbWLA.js","assets/message-square-text-WjA4H0Nt.js","assets/minus-Bsuw42rX.js","assets/modulo-Ocp6bgw8.js","assets/notebook-pen-Bwn-qQA0.js","assets/origem-LY1LeSy4.js","assets/pecas-Kobn5u8O.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-CEAzBiJA.js","assets/pencil-TKdtCq95.js","assets/perguntas-Bic1ukDq.js","assets/phone-r_k_vgQ-.js","assets/pill-CWgJBK46.js","assets/planos-CYwG7Yzd.js","assets/plus-euBLKeJ0.js","assets/precos-DasnqQ4p.js","assets/presente-DWGRGu89.js","assets/printer-UutWpj-l.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DHTF4Id_.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-ReRgDHLb.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BgInCo38.js","assets/saude-7r0syGUH.js","assets/search-D080xnLv.js","assets/search-x-0zKeqWJb.js","assets/servidor-6DUIaEef.js","assets/servidor-BXS-SNBy.js","assets/servidor-BurjH7x3.js","assets/sessao-DSe3Y0Lc.js","assets/share-2-BvRlHyNY.js","assets/share-D_j3qhTg.js","assets/shield-check-CAP3gE_6.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BlSkUDx3.js","assets/smartphone-aFpO4jNV.js","assets/sparkles-6aZrdDJV.js","assets/square-XTTq5qrk.js","assets/src-D2Kdm2MO.js","assets/star-BiAP7Twf.js","assets/stethoscope-Ck-Or5Lm.js","assets/store-Cv69mlAC.js","assets/supabase-CbZLGV3Y.js","assets/tag-BWM1xlum.js","assets/tipos-BjnhuzXN.js","assets/transicao-IBzX1Iop.js","assets/trash-DWVqS7uo.js","assets/ufs-CNOcWzD_.js","assets/upload-KIJxUJUW.js","assets/useDigitando-BH_jfNCS.js","assets/useLocais-CrZJjMTZ.js","assets/useNovidades-BhdbtWau.js","assets/user-plus-BBYPdNO-.js","assets/x-BwqQ2lnJ.js","assets/xlsx-Cq9cFSVh.js"];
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
