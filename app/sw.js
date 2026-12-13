// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "15c9322c5978";
const ARQUIVOS = ["assets/AreaDaEquipe-DJn_xEQg.js","assets/Avatar-B6sKt1EN.js","assets/Baloes-B8he3wrM.js","assets/BioDoMedico-S1t005Vk.js","assets/BlocoConferir-DNVDmTww.js","assets/CaixaDePresente-DkrInmvV.js","assets/Campo-CuGi9YG8.js","assets/CampoRemedio-eYn6oM3p.js","assets/CartaoDeAvisos-Djdpd4mJ.js","assets/Contador-dQce_eFP.js","assets/Etapas-C6R3LbnC.js","assets/FaixaDaSemana-CcPrHm1i.js","assets/FichaDoPedido-oLAx0fHu.js","assets/Folha-DDwCjaBI.js","assets/FormularioDaAnamnese-BpC8MCpx.js","assets/InicioDoConsultorio-CUE2sQFZ.js","assets/Interruptor-f9VuL8zY.js","assets/IrParaOPainel-C3QxLkQo.js","assets/MolduraComFoto-CZ8nspWt.js","assets/MolduraPainel-DTjap9G0.js","assets/PaginaAcompanhamento-R9hg-pLr.js","assets/PaginaAcompanhar-DGaa51Jl.js","assets/PaginaAgenda-BwaxYRDO.js","assets/PaginaAmostra-Cvh6HFim.js","assets/PaginaAnamnese-DbAcHW7c.js","assets/PaginaAnamneseGeral-CTk07LC2.js","assets/PaginaBio-uvTjSeqM.js","assets/PaginaCadastro-7zNvAG73.js","assets/PaginaConfiguracoes-JQN_lD1U.js","assets/PaginaConvite-Bmc56nJC.js","assets/PaginaCriarConta-hfj91JAi.js","assets/PaginaDoMemed-MnbeoSSC.js","assets/PaginaEntrar-Cs6lbLDF.js","assets/PaginaEquipe-BGrij-wl.js","assets/PaginaEsqueciSenha-Bbj8SJoI.js","assets/PaginaExcluirConta-DM0_fM1m.js","assets/PaginaHoje-YMKssnSH.js","assets/PaginaImprimirFicha-Bgf2p1nK.js","assets/PaginaInicio-C9pRDIoM.js","assets/PaginaInstalar-V9qOoGN1.js","assets/PaginaMarca-Di1_Q0GS.js","assets/PaginaMeuCadastro-C0JGmPdE.js","assets/PaginaMeusPedidos-BUIlN7oV.js","assets/PaginaModeloAnamnese-CqWhGepB.js","assets/PaginaNatal-CrjfCjnL.js","assets/PaginaNovaEvolucao-Ce2y1ZSv.js","assets/PaginaNovaSenha-UA-gWB75.js","assets/PaginaNovoPedido-B3JjLE9k.js","assets/PaginaPaciente-z1hln_ab.js","assets/PaginaPacientes-C1-o0Yhw.js","assets/PaginaPedido-ChlDxrOV.js","assets/PaginaPlano-CntxKGDY.js","assets/PaginaPrimeiroAcesso-D-4nHx7y.js","assets/PaginaQuadro-DehFjFCs.js","assets/PaginaRecebimentos-D358ZIBM.js","assets/PaginaRespostas-BltKcasQ.js","assets/Pix-DLncAI_z.js","assets/PrecoDoRemedio-40ZFIgDM.js","assets/Recorte-Cxbgy3Zv.js","assets/Renovacoes-D5nwITJG.js","assets/SeletorDeArquivos-BYLDdAmv.js","assets/SeletorDeTema-Dr-Y-Fhu.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-Dhd_zB_H.js","assets/arrow-right-B2fAgpou.js","assets/arrow-up-yG4BjQyV.js","assets/bell-ring-ByOK-3ph.js","assets/busca-y-FVWyKs.js","assets/cadeado-BUjilatG.js","assets/calendar-check-2-DRTWuFUV.js","assets/calendar-days-BQNnmEeo.js","assets/calendar-plus-ija7A0bx.js","assets/calendar-sync-CXsEDpLb.js","assets/check-C7FqLJu3.js","assets/chevron-down-DpLKA9Qr.js","assets/chevron-right-CqvTtmMc.js","assets/clipboard-list-Cq_NcgaO.js","assets/clock-BqgTCHIZ.js","assets/consultas-D3MdAQJp.js","assets/consultorio-CwEs3brR.js","assets/consultorio-DD6ZOy3f.js","assets/copy-Bwn-1dVo.js","assets/credit-card-BrXJ4g1W.js","assets/cupom-Dtd27EEb.js","assets/dados-By0BUKtO.js","assets/dados-CIYqd2Ru.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-qZzDYIDf.js","assets/dados-vxOfwT6O.js","assets/datas-DG_PvKHU.js","assets/datas-New8AKK2.js","assets/doSite-D70lehZ9.js","assets/download-o5UzN2J5.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CPEfj4dg.js","assets/erros-BbF-xp0Y.js","assets/external-link-BvpvhJ7u.js","assets/faceId-DfNALsf7.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-C-lmRnwi.js","assets/flask-conical-Bc11zhiy.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-C0dbwh-Z.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BIIdUrZr.js","assets/index-C2umTHRN.js","assets/index-J08OuHuW.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BKse403D.js","assets/linkDoPaciente-0IF3WjO2.js","assets/lock-keyhole-BLSOV_Fq.js","assets/map-pin-Cep09ksD.js","assets/message-circle-BGDhM77j.js","assets/minus-BK5sgUOw.js","assets/modulo-BmxPIHdQ.js","assets/origem-Cz7CGTqC.js","assets/pecas-CtoRTj6K.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-YkQySu07.js","assets/perguntas-Bic1ukDq.js","assets/phone-CN9bdX8O.js","assets/pill-DbPMPXlm.js","assets/planos-Ci2bNVZU.js","assets/plus-CIeFly_Q.js","assets/precos-DasnqQ4p.js","assets/presente-BgEeEw3E.js","assets/rascunho-BeeVO96d.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-BJqj6yU3.js","assets/saude-DtCozBG5.js","assets/search-Bi1FJECL.js","assets/search-x-vIy8Iuiu.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DJshPyRp.js","assets/servidor-Z5oKNtiS.js","assets/sessao-CDIyyasS.js","assets/share-2-2RFqidFS.js","assets/share-DSpeto8G.js","assets/shield-check-CHdnjqHH.js","assets/situacao-Duh8mrzp.js","assets/src-B7l5nD2B.js","assets/tipos-BjnhuzXN.js","assets/transicao-BfxprRqp.js","assets/trash-DLg5YnX1.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DhksCDMD.js","assets/user-round-DGHyBxlw.js","assets/users-round-CSthQW_a.js","assets/wallet-Cl3cCWVC.js","assets/x-EnfC2swx.js"];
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
