// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "163aa08f4438";
const ARQUIVOS = ["assets/AreaDaEquipe-Bp6RioyX.js","assets/Avatar-BaAT3Wlp.js","assets/Baloes-CQ5QDaXH.js","assets/BioDoMedico-aildEVut.js","assets/BlocoConferir-BKYCtDsQ.js","assets/CaixaDePresente-DAp83Vsi.js","assets/Campo-CIlJj3uH.js","assets/CartaoDeAvisos-Camum2Ev.js","assets/Contador-CJIvDIrm.js","assets/Etapas-IWlvMBGS.js","assets/FaixaDaSemana-DWH5IWC2.js","assets/FichaDoPedido-BiakuTzF.js","assets/Folha-C0WD7qUm.js","assets/FormularioDaAnamnese-X2j5B2Ef.js","assets/InicioDoConsultorio-DPzI64-s.js","assets/Interruptor-DLCSss-z.js","assets/IrParaOPainel-BCvIOYqt.js","assets/MolduraComFoto-Bx_LVtjl.js","assets/MolduraPainel-HCWM4PsH.js","assets/PaginaAcompanhamento-7uXEPkeZ.js","assets/PaginaAcompanhar-CMCB-7bf.js","assets/PaginaAgenda-pNtQNtX5.js","assets/PaginaAmostra-D2EXuiJA.js","assets/PaginaAnamnese-QDaJz6OI.js","assets/PaginaAnamneseGeral-BGYj_gij.js","assets/PaginaBio-DzDD92iz.js","assets/PaginaCadastro-CFgw-lnI.js","assets/PaginaConfiguracoes-DvNrdwZ2.js","assets/PaginaConvite-CmgCtoff.js","assets/PaginaCriarConta--Mp3DE0I.js","assets/PaginaDoMemed-B9aJSujc.js","assets/PaginaEntrar-Dhq_c6tQ.js","assets/PaginaEquipe-CWfoaYnm.js","assets/PaginaEsqueciSenha-_tYR2Uvt.js","assets/PaginaExcluirConta-CLw_rH8A.js","assets/PaginaHoje-B5rK3eo4.js","assets/PaginaImprimirFicha-B2bRwKeu.js","assets/PaginaInicio-B0RxmjZV.js","assets/PaginaInstalar-BNmexy2C.js","assets/PaginaMarca-DKdhNg76.js","assets/PaginaMeuCadastro-DaZjjjYu.js","assets/PaginaMeusPedidos-QBB5rzfu.js","assets/PaginaModeloAnamnese-CLDw-g89.js","assets/PaginaNatal-CRcve1Bx.js","assets/PaginaNovaEvolucao-dKH7Xv_Z.js","assets/PaginaNovaSenha-BqxN3Hxb.js","assets/PaginaNovoPedido-CYLcYsA-.js","assets/PaginaPaciente-CGOO1i5T.js","assets/PaginaPacientes-Cky7dwIZ.js","assets/PaginaPedido-B8e2qpdk.js","assets/PaginaPlano-BFvbqrOw.js","assets/PaginaPrimeiroAcesso-D10wlJNx.js","assets/PaginaQuadro-OY7UD6-t.js","assets/PaginaRecebimentos-C9ghQVPm.js","assets/PaginaRespostas-nxsuFhmy.js","assets/Pix-BY1AShpA.js","assets/PrecoDoRemedio-Ce1iTmLa.js","assets/Recorte-C5EsFD2k.js","assets/Renovacoes-CwhgdnIL.js","assets/SeletorDeArquivos-SUJ2uDEm.js","assets/SeletorDeTema-gceGP2MC.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-DwERSAqR.js","assets/arrow-right-DpNpjsRI.js","assets/arrow-up-B0y2PieJ.js","assets/bell-ring-D-I1GH0o.js","assets/browser-Dj0MFofn.js","assets/busca-DBawsMLB.js","assets/cadeado-uiLim27c.js","assets/calendar-check-2-CsNTLDQS.js","assets/calendar-days-CHj1gvui.js","assets/calendar-plus-CO8PItM1.js","assets/calendar-sync-CYt7J9R6.js","assets/check-DaJCoRKj.js","assets/chevron-down-CyzEBUCG.js","assets/chevron-right-eE0WcYbj.js","assets/clipboard-list-BXh545de.js","assets/clock-IJHrJ80j.js","assets/consultas-D3MdAQJp.js","assets/consultorio-C4_eOWhX.js","assets/consultorio-Dua32Pxd.js","assets/copy-wFt992mX.js","assets/credit-card-DEk63p_b.js","assets/cupom-Dtd27EEb.js","assets/dados-BFz3d3DS.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-G-HNCR-W.js","assets/dados-fzK5S_co.js","assets/datas-BiP7Rskz.js","assets/datas-DG_PvKHU.js","assets/doSite-D70lehZ9.js","assets/documentos-DNrZb4V2.js","assets/download-Cf61aIdH.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-B5MJQZe9.js","assets/erros-BbF-xp0Y.js","assets/external-link-Db5zYfDD.js","assets/faceId-D1fSIQsr.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-B6CWG-SK.js","assets/flask-conical-CxdeCnjR.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CYEvop08.js","assets/hoje-o2UoSMqb.js","assets/image-CXX8v2XK.js","assets/imagem-Cw0ri5E6.js","assets/inbox-duBPKtJ3.js","assets/index-Bw8jpGOU.js","assets/index-PsiBz_y7.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C06LFzt8.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-CwBZAIzE.js","assets/linkDoPaciente-Coaha6Ht.js","assets/lock-keyhole-DdSb6E-E.js","assets/map-pin-BQMVPgNz.js","assets/message-circle-DMSzHOQj.js","assets/minus-DFTNlQHj.js","assets/modulo-ChVZbp9R.js","assets/origem-Cz7CGTqC.js","assets/pecas-BB8lOo9l.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-CUOATsAJ.js","assets/perguntas-Bic1ukDq.js","assets/phone-CPz8wQRb.js","assets/pill-CS21v-bb.js","assets/planos-Ci2bNVZU.js","assets/plus-C5x-kvJZ.js","assets/precos-DasnqQ4p.js","assets/presente-DeZAkkBl.js","assets/rascunho-Dmclht6b.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-CRXJ-hV2.js","assets/saude-D2v3N4qT.js","assets/search-Dgq0WW49.js","assets/search-x-D94IkrOe.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CYIOuPai.js","assets/servidor-DW28rT76.js","assets/sessao-CspXYhgD.js","assets/share-2-B7bZIl0Y.js","assets/share-aMACFj-w.js","assets/shield-check-B8XmOczl.js","assets/situacao-Duh8mrzp.js","assets/src-Ct-Jc7Oh.js","assets/tipos-BjnhuzXN.js","assets/transicao-CPLLK3Xm.js","assets/trash-CqiitHiZ.js","assets/ufs-CNOcWzD_.js","assets/upload-BDkziI_p.js","assets/user-plus-Cmhet7Nn.js","assets/user-round-pTaaMgkl.js","assets/users-round-DICTuJvD.js","assets/wallet-BaHJo7wX.js","assets/x-BWmM962A.js"];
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
