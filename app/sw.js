// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e71f9351f22a";
const ARQUIVOS = ["assets/AreaDaEquipe-yH5k3pff.js","assets/Avatar-BYCj-Jhr.js","assets/AvisoDeAtraso-B3PGvR3j.js","assets/BioDoMedico-BQmtrcOu.js","assets/BlocoConferir-D4xHpU2O.js","assets/CaixaDePresente-BzscmCyU.js","assets/Campo-OhgBEipt.js","assets/CartaoDeAvisos-XOEhN8Mj.js","assets/CartaoVisual-gKIWZNLQ.js","assets/Contador-CaerUdq-.js","assets/EditorDeDias-0MOP-Dyw.js","assets/EquipeDaClinica-Bq1WwrOz.js","assets/Etapas-B2qKVT1f.js","assets/FaixaDaSemana-GgHqKW4t.js","assets/FichaDoPedido-Czryx_m-.js","assets/Folha-BKPLqWkt.js","assets/FolhaDocumento-8iA5fxYJ.js","assets/FormularioDaAnamnese-KJpFvpfY.js","assets/Graficos-Bhbll75Q.js","assets/IconesDoMenu-4IKPrMkD.js","assets/InicioDoConsultorio-CmZ8u3hm.js","assets/Interruptor-BgF8oave.js","assets/IrParaOPainel-4S4s5EOZ.js","assets/LinkDireto-wpXdQxH1.js","assets/MolduraComFoto-_gNB_BDo.js","assets/MolduraPainel-CRwoiFX4.js","assets/PaginaAcompanhamento-LR8Ar9V_.js","assets/PaginaAcompanhar-c3Qnpsor.js","assets/PaginaAgenda-ByvlbMpn.js","assets/PaginaAmostra-B0NmdF-h.js","assets/PaginaAnamnese-NCrpPHPR.js","assets/PaginaAnamneseGeral-CGdJceCk.js","assets/PaginaAssinar-CqJ84aZV.js","assets/PaginaBio-BRzBeyrP.js","assets/PaginaCadastro-BqAIlsNi.js","assets/PaginaCalculadoras-B4miSV4T.js","assets/PaginaCodigo-B4MQUR6M.js","assets/PaginaCompartilhados-C2Il8ACZ.js","assets/PaginaConfiguracoes-BICIBw2E.js","assets/PaginaConvite-DMe0JXI6.js","assets/PaginaCriarConta-DOisULOI.js","assets/PaginaDoMemed-Dvb5oY_c.js","assets/PaginaEntrar-CHbChSoc.js","assets/PaginaEquipe-B3VwA271.js","assets/PaginaEsqueciSenha-CXtZluIR.js","assets/PaginaExcluirConta-DZZApITx.js","assets/PaginaFarmacia-DVN6uFLI.js","assets/PaginaHoje-C4wE9OMB.js","assets/PaginaImprimirFicha-B6De3E_w.js","assets/PaginaImprimirRelatorio-oc3ncLs6.js","assets/PaginaInicio-BwmuBptG.js","assets/PaginaInstalar-HIZ8eGRd.js","assets/PaginaLocais-D21PRp1J.js","assets/PaginaMarca-xEIBecKp.js","assets/PaginaMeuCadastro-DJAnNaWF.js","assets/PaginaMeusPedidos-BUqchZOv.js","assets/PaginaModeloAnamnese-TOUYe7us.js","assets/PaginaNatal-BwZ4i48C.js","assets/PaginaNovaClinica-DPZqT8j7.js","assets/PaginaNovaEvolucao-DMSFuC7X.js","assets/PaginaNovaSenha-Bl8pCACC.js","assets/PaginaNovoPedido-Dvg6UWG2.js","assets/PaginaPaciente-Dlko5P6P.js","assets/PaginaPacientes-QPXwvQWI.js","assets/PaginaPedido-DTPR2J8G.js","assets/PaginaPlano-C-iHVTAW.js","assets/PaginaPrimeiroAcesso-nmzjKR8E.js","assets/PaginaQuadro-o2Hnzn5p.js","assets/PaginaRecebimentos-BzTttxDk.js","assets/PaginaRelatorios-D9hH2tZS.js","assets/PaginaRespostas-CMON8ge5.js","assets/PaginaVisaoDaClinica-lyvfGRyC.js","assets/Pix-DurbKl9i.js","assets/PlanoDaClinica-BAFgT7yR.js","assets/PrecoDoRemedio-DxYSqoCb.js","assets/Recorte-DOc89K1-.js","assets/Renovacoes-B7J5tGj_.js","assets/ResultadoDaEscala-CwUniB1k.js","assets/SeletorDeArquivos-BttG9aTP.js","assets/SeletorDeTema-r92gZBzF.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-TeXQrh8A.js","assets/arrow-right-BHwV9lkJ.js","assets/arrow-up-CpzU3S2g.js","assets/arrow-up-right-cKma9ym2.js","assets/badge-check-DOa77QgH.js","assets/bell-ring-uqyDlqkA.js","assets/browser-CkiREuY8.js","assets/building-complex-UupY76U7.js","assets/busca-B6sEk-p1.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-BBQnaFvu.js","assets/calendar-check-2-irnHpu77.js","assets/calendar-plus-C1WfdMKq.js","assets/caminhoNeutro-BeyB3FK_.js","assets/check-U-cC34nq.js","assets/chevron-right-BW6ZjD9B.js","assets/clipboard-list-fWQIH88o.js","assets/clock-Cbnoh-FK.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-DeHVP6o5.js","assets/consultorio-GTwgoOcf.js","assets/convite-DOIDFfFD.js","assets/copy-DlTfN3Wf.js","assets/cores-sugeridas-CEnaC0KU.js","assets/credit-card-B9v-VOVP.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-Bf9wTd74.js","assets/dados-BxZVOrtm.js","assets/dados-Bz_-JnNw.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-UijJPGac.js","assets/download-CXEreY_z.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BHvwZmvE.js","assets/erros-CIgPVkxQ.js","assets/escalas-u5i24vjB.js","assets/exportar-DoNYEgxv.js","assets/exportar-DzGgnHfP.js","assets/external-link-FS3Zb8Dr.js","assets/eye-off-MQE4ITxg.js","assets/faceId-CzdjX1IN.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-ytje5a7n.js","assets/file-text-DDWt024e.js","assets/flask-conical-BWj9ZrGF.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-DFuFbQ5S.js","assets/guardas-Bsg575nf.js","assets/hoje-o2UoSMqb.js","assets/image-DLNR8QAI.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-ClaU1PkT.js","assets/index-CHqnXzeY.js","assets/index-DkU0xkBR.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-BefhorEo.js","assets/licenca-CDJZWDQm.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-Xz8pzBsh.js","assets/linkDoPaciente-B5WHv_Zb.js","assets/lock-BWcrhDLH.js","assets/lock-keyhole-W7rJn2L2.js","assets/map-pin-Rd5eY_f-.js","assets/marcaNoPainel-B875NUFg.js","assets/message-circle-DoywZ_IO.js","assets/minus-D1QwvjAM.js","assets/modulo-Duuh7hPV.js","assets/notebook-pen-CvikIx9p.js","assets/origem-B2q1Y_YV.js","assets/pecas-D-m6mP28.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-jQXlLdHv.js","assets/pencil-DgH4Ko0M.js","assets/perguntas-Bhsod3Fp.js","assets/phone-B-Ptx1Jp.js","assets/pill-Czvqw7km.js","assets/planos-CYwG7Yzd.js","assets/plus-CBlOCKgX.js","assets/precos-DasnqQ4p.js","assets/presente-BH2-ZUwh.js","assets/printer-C344Xsko.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-uCK6aqLF.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CH6duT15.js","assets/saude-BmaKjp_w.js","assets/search-CHeDMiiJ.js","assets/search-x-D2sbALmB.js","assets/servidor-4QaxNGfw.js","assets/servidor-BW7Kf-zq.js","assets/servidor-nZ4LOeul.js","assets/sessao-i4fszf60.js","assets/share-2-DlxP7oFg.js","assets/share-DND9AVAD.js","assets/shield-check-C_RVfq9W.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CWUuDupX.js","assets/smartphone-Dmf_dTlg.js","assets/src-C10xj0G_.js","assets/star-yZHjhZnb.js","assets/stethoscope-DgXxjuQW.js","assets/store-kGfo3-iB.js","assets/supabase-Bfq9DPGd.js","assets/tag-Buvd1qPZ.js","assets/tipos-BjnhuzXN.js","assets/transicao-pKzqtyds.js","assets/trash-Cef2YHkk.js","assets/ufs-CNOcWzD_.js","assets/upload-DcFsHqJA.js","assets/useLocais-CImSykz6.js","assets/user-plus-CqQ55MXY.js","assets/x-CMV8L0pU.js","assets/xlsx-Cq9cFSVh.js"];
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
