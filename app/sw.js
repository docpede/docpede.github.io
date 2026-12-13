// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a1300c8d5bc1";
const ARQUIVOS = ["assets/AreaDaEquipe-CsZCeFk9.js","assets/Avatar-BzBIjBmg.js","assets/Baloes-DCZ9VxjS.js","assets/BioDoMedico-i78jhZHc.js","assets/BlocoConferir-CxsN1LPe.js","assets/CaixaDePresente-CkRO7LL5.js","assets/Campo-BQJDjR3X.js","assets/CampoRemedio-CeelRc4H.js","assets/CartaoDeAvisos-Dkk0lhL3.js","assets/Contador-CfCL2Ose.js","assets/Etapas-C1In1Bsi.js","assets/FaixaDaSemana-rhNIpY1j.js","assets/FichaDoPedido-DP0C_KkI.js","assets/Folha-CX0Ob3qi.js","assets/FormularioDaAnamnese-DtC9dqfC.js","assets/InicioDoConsultorio-BwmkUCJk.js","assets/Interruptor-CSxFwo3t.js","assets/IrParaOPainel-C6AtF8Ds.js","assets/MolduraComFoto-D8IQJiTM.js","assets/MolduraPainel-D_TU84xL.js","assets/PaginaAcompanhamento-Dqi46kcS.js","assets/PaginaAcompanhar-B7L3jrvy.js","assets/PaginaAgenda-C89hyerK.js","assets/PaginaAmostra-CdhDLW9N.js","assets/PaginaAnamnese-07pJ121j.js","assets/PaginaAnamneseGeral-C3X0QzlS.js","assets/PaginaBio-C250OR1E.js","assets/PaginaCadastro-C3yCpRFn.js","assets/PaginaConfiguracoes-CGAxWyA2.js","assets/PaginaConvite-ChyjVMt4.js","assets/PaginaCriarConta-CEqzknBd.js","assets/PaginaDoMemed-CoRi1ccS.js","assets/PaginaEntrar-DmdWvUiN.js","assets/PaginaEquipe-BP2UdI6T.js","assets/PaginaEsqueciSenha-DjibDEEw.js","assets/PaginaExcluirConta-Dzd_SJEg.js","assets/PaginaHoje-DR0w-w5l.js","assets/PaginaImprimirFicha-BOECwd4H.js","assets/PaginaInicio-DzAd4SE8.js","assets/PaginaInstalar-DWxYpnV_.js","assets/PaginaMarca-D1L56I2y.js","assets/PaginaMeuCadastro-DIJkMvw2.js","assets/PaginaMeusPedidos-Bxjln3Zx.js","assets/PaginaModeloAnamnese-DTUbT5Nb.js","assets/PaginaNatal-DJUunbNm.js","assets/PaginaNovaEvolucao-DawaRYQj.js","assets/PaginaNovaSenha-DgAatZ2G.js","assets/PaginaNovoPedido-CQxpCoYD.js","assets/PaginaPaciente-pbFPBaHN.js","assets/PaginaPacientes-BjafC6i3.js","assets/PaginaPedido-C388rvjn.js","assets/PaginaPlano-PUPnqQTa.js","assets/PaginaPrimeiroAcesso-DKIRM0as.js","assets/PaginaQuadro-DQIStElH.js","assets/PaginaRecebimentos-CZiBfTrQ.js","assets/PaginaRespostas-jmjEUqiW.js","assets/Pix-BvrXnA-j.js","assets/PrecoDoRemedio-lyjWbqYk.js","assets/Recorte-Cx3GaiMM.js","assets/Renovacoes-BmdrTT87.js","assets/SeletorDeArquivos-CZL-Saa8.js","assets/SeletorDeTema-Cu0p0Rcv.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-C_VDPdAM.js","assets/arrow-right-4uTzURSm.js","assets/arrow-up-Bs2TDwqJ.js","assets/bell-ring-CLqHl-QV.js","assets/busca-C8wqgrF8.js","assets/cadeado-DCbFxM94.js","assets/calendar-check-2-1jKQwFd8.js","assets/calendar-days-BVx3DLma.js","assets/calendar-plus-i1RnOvet.js","assets/calendar-sync-RDQ3cmuX.js","assets/check-mF7hrxgr.js","assets/chevron-down-By64vLJP.js","assets/chevron-right-IOyDVu8Z.js","assets/clipboard-list-CCPhJVWC.js","assets/clock-Dx8T8W8S.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BWwfPDwo.js","assets/consultorio-DMKmgVDR.js","assets/copy-f0alg2VE.js","assets/credit-card-Bg9my5QR.js","assets/cupom-Dtd27EEb.js","assets/dados-BN062v64.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-PWcF3_Pg.js","assets/datas-CEimQcrP.js","assets/datas-DG_PvKHU.js","assets/doSite-D70lehZ9.js","assets/download-f66sxNP0.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BnI2VkYb.js","assets/erros-BbF-xp0Y.js","assets/external-link-CuDHGiqd.js","assets/faceId-Q8tdTSnD.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-BDnuexwg.js","assets/flask-conical-C5-aFO62.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DV0KBUdz.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-ecuD31JT.js","assets/index-BrTRkCaA.js","assets/index-kibAfM-8.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B_6AjZTA.js","assets/linkDoPaciente-9KkTzXCp.js","assets/lock-keyhole-TiBXqlMO.js","assets/map-pin-C97WGHLM.js","assets/message-circle-DiGUvnkn.js","assets/minus-raCKMtsk.js","assets/modulo-D0QtjXWK.js","assets/origem-Cz7CGTqC.js","assets/pecas-BQyVUFt1.js","assets/pen-line-FY3H8oQu.js","assets/perguntas-Bic1ukDq.js","assets/phone-ChTKedKZ.js","assets/pill-DRYZfXR5.js","assets/planos-Ci2bNVZU.js","assets/plus-oyewqY_-.js","assets/precos-DasnqQ4p.js","assets/presente-C1sa4kcA.js","assets/rascunho-D7pfujWi.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-NvOqLowp.js","assets/saude-BagenA2I.js","assets/search-DpudUY9f.js","assets/search-x-BV4shwy4.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CUWBCBSF.js","assets/servidor-HPq3Mjel.js","assets/sessao-cUIvxRcK.js","assets/share-2-Czld-VWu.js","assets/share-B7yuM0pv.js","assets/shield-check-D_4gqZEX.js","assets/situacao-Duh8mrzp.js","assets/src-BPsCAnrf.js","assets/tipos-BjnhuzXN.js","assets/transicao-C5bnSDuX.js","assets/trash-tEY1mpte.js","assets/ufs-CNOcWzD_.js","assets/user-plus-ik-ilFDV.js","assets/user-round-Cxiogu4K.js","assets/users-round-CMOftxR-.js","assets/wallet-Ck8tcs3W.js","assets/x-BkyV5CpV.js"];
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
