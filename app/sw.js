// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9e20d8b5e6ea";
const ARQUIVOS = ["assets/AreaDaEquipe-NgX-nbJW.js","assets/Avatar-CM7sFNA0.js","assets/Baloes-lNhWhTlf.js","assets/BioDoMedico--5LUuFmV.js","assets/BlocoConferir-CG3QEY2g.js","assets/CaixaDePresente-DbdBdYUy.js","assets/Campo-D_bB9Yqw.js","assets/CartaoDeAvisos-DuNj81Qh.js","assets/CartaoVisual-CWk65DDZ.js","assets/Contador-CV-NLmQz.js","assets/Etapas-CtZzqAE5.js","assets/FaixaDaSemana-CEUSHqXJ.js","assets/FichaDoPedido-VQZhgZiD.js","assets/Folha-rcyDAMF3.js","assets/FormularioDaAnamnese-oW08HPTJ.js","assets/Gaveta-BolPRMmG.js","assets/IconesDoMenu-DEO1Mkns.js","assets/InicioDoConsultorio-Dkjm-Yrw.js","assets/Interruptor-CiS6V-ZW.js","assets/IrParaOPainel-DV_W59Yx.js","assets/MolduraComFoto-D-9klh9-.js","assets/MolduraPainel-BFrtKWAG.js","assets/PaginaAcompanhamento-6VxkxwMa.js","assets/PaginaAcompanhar-DN9J39E1.js","assets/PaginaAgenda-Cq5Xk-c6.js","assets/PaginaAmostra-CJgYWTsi.js","assets/PaginaAnamnese-Bygw7zrA.js","assets/PaginaAnamneseGeral-D0R9EOhj.js","assets/PaginaAssinar-DUbPJJ3M.js","assets/PaginaBio-RMRgp0mQ.js","assets/PaginaCadastro-CFGMyG1n.js","assets/PaginaConfiguracoes-CQX8fBdA.js","assets/PaginaConvite-C2JKah6H.js","assets/PaginaCriarConta-DafA29L_.js","assets/PaginaDoMemed-pJCCe1Y5.js","assets/PaginaEntrar-G04LXS3K.js","assets/PaginaEquipe-D-jILF4R.js","assets/PaginaEsqueciSenha-Dsf3LSma.js","assets/PaginaExcluirConta-D5SVfPo9.js","assets/PaginaHoje-Bpjrz1J6.js","assets/PaginaImprimirFicha-BJUBWF6Z.js","assets/PaginaInicio-eH7Pykp7.js","assets/PaginaInstalar-CB1z3B6g.js","assets/PaginaInstitucionalSus-IJrh5Cli.js","assets/PaginaMarca-Cjvjnq3o.js","assets/PaginaMeuCadastro-BBMvN2yF.js","assets/PaginaMeusPedidos-DvZ_y1u5.js","assets/PaginaModeloAnamnese-ETuGGR6A.js","assets/PaginaNatal-DPCM2Xsm.js","assets/PaginaNovaEvolucao-Ca_H3iH6.js","assets/PaginaNovaSenha-Ck_0ggZ-.js","assets/PaginaNovoPedido-DjNO7qJV.js","assets/PaginaPaciente-CVaBs7fw.js","assets/PaginaPacientes-B8cX-f6y.js","assets/PaginaPedido-tO9jxxV5.js","assets/PaginaPlano-DpApWqKC.js","assets/PaginaPrimeiroAcesso-msTe8Emg.js","assets/PaginaQuadro-CcsDOsGO.js","assets/PaginaRecebimentos-Cdt-6unv.js","assets/PaginaRespostas-CTH4njfu.js","assets/PaginaSus-BKbnI6OI.js","assets/PaginaSusOperacao-trTN8HoY.js","assets/PortaoSus-DoGkzZGk.js","assets/PrecoDoRemedio-CCJKBh7O.js","assets/Recorte-nxyK6rI3.js","assets/Renovacoes-DMeE_lA_.js","assets/SeletorDeArquivos-DSPiADf7.js","assets/SeletorDeTema-Bf61QYCU.js","assets/TelaDoCadeado-RHZ23EU4.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-C8431TLO.js","assets/arrow-right-DQ-djKPc.js","assets/arrow-up-Cj25Q-ZJ.js","assets/bell-CDOxT7JU.js","assets/bell-ring-CaQMVRnu.js","assets/browser-Dj0MFofn.js","assets/busca-BCcndPPZ.js","assets/cadeado-BdFSE3Cx.js","assets/calendar-check-2-4UJVx6QE.js","assets/calendar-check-Cjn3farD.js","assets/calendar-days-BTw0uMZq.js","assets/calendar-plus-Ch3Vk7jt.js","assets/check-BY-9Kvlv.js","assets/chevron-down-BJPZQt3O.js","assets/chevron-left-CBT6VaO5.js","assets/chevron-right-BOLuKxVR.js","assets/clipboard-list-B6PEdYOD.js","assets/clock-adV0FtBk.js","assets/consultas-Dykki_wI.js","assets/consultorio-BUhjqEcL.js","assets/consultorio-DyaFkoXO.js","assets/copy-Dje888Bz.js","assets/credit-card-D56B7CcL.js","assets/dados-B9HH-EyE.js","assets/dados-CTnylwDA.js","assets/dados-D61hkaEb.js","assets/dados-DUI_DoIe.js","assets/dados-DhBFax1p.js","assets/dados-WXIn97fG.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/dist-CvFWsudI.js","assets/doSite-C8NcPkvo.js","assets/documentos-CzLI3qit.js","assets/download-BWyodQYb.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DiwokynI.js","assets/erros-Cmj4Qi98.js","assets/external-link-DyVqYAfe.js","assets/eye-off-BHO6lH0N.js","assets/faceId-DmsVqqxY.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CSPSQ46G.js","assets/file-text-BBbi7Yzr.js","assets/flask-conical-CmGQr3os.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/foto-nwFNT5G4.js","assets/gift-CbAKqSi3.js","assets/guardas-BI90cJsQ.js","assets/hoje-o2UoSMqb.js","assets/image-jZdpSn7e.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Bb_HYwxd.js","assets/index-DCXVk3c1.js","assets/index-lDoSlFjP.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/landmark-B-yMzcyp.js","assets/lerReceita-dLjWugyI.js","assets/link-horizontal-Bn5qhPGz.js","assets/link-yBjO4_Pb.js","assets/linkDoPaciente-DTWuM0xw.js","assets/lock-BXhcyleh.js","assets/lock-keyhole-B1Sg4tgS.js","assets/log-out-mLvAguX5.js","assets/map-pin-D2SA13md.js","assets/message-circle-CBx7LWaq.js","assets/minus-Nym7GZ2g.js","assets/modulo-CU7jkQFw.js","assets/origem-B2q1Y_YV.js","assets/pecas-Cj2tOLKO.js","assets/pedirConferenciaDeCpf-BwbNcAt9.js","assets/pen-line-DSsPX7d5.js","assets/perguntas-Bic1ukDq.js","assets/phone-CBgpAeSL.js","assets/pill-0c7j7S04.js","assets/planos-D7TXMdCM.js","assets/play-5FLBu-Mf.js","assets/plus-BPdr_SdI.js","assets/precos-DasnqQ4p.js","assets/presente-BqtAZrdI.js","assets/printer-Bvp0pP3M.js","assets/rascunho-DnBWg_nG.js","assets/regras-0mciDAUX.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-duUIOFOV.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-D2NALSTU.js","assets/rotate-ccw-CrC5OxFj.js","assets/saude-B1J61NLe.js","assets/search-DensptkH.js","assets/search-x-Dyq3DRFd.js","assets/servidor-BEje2JGu.js","assets/servidor-DW3Pih38.js","assets/servidor-lwUWNNwB.js","assets/sessao-6KCvuER9.js","assets/share-2-F7O3Xrq1.js","assets/share-CqfXDU-0.js","assets/shield-check-CHvMbw5q.js","assets/situacao-Duh8mrzp.js","assets/smartphone-CCkvxi43.js","assets/src-CDKyRnYg.js","assets/stethoscope-BhzTAoLv.js","assets/supabaseSus-UkgI8jIh.js","assets/tag-dBTnCxRg.js","assets/tipos-BjnhuzXN.js","assets/transicao-BsacwcfV.js","assets/trash-CjOesrip.js","assets/ufs-CNOcWzD_.js","assets/upload-Bo-y6Tnp.js","assets/user-plus-BJM8DmOh.js","assets/x-Cxbz3dja.js"];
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
