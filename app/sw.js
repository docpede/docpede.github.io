// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "136ee76134bb";
const ARQUIVOS = ["assets/AreaDaEquipe-CwqRtPvI.js","assets/Avatar-CM6Aaie1.js","assets/Baloes-ji82w9TJ.js","assets/BioDoMedico-nu_B_pBR.js","assets/BlocoConferir-Dhvn6lga.js","assets/Campo-A0eS3ZBV.js","assets/CampoRemedio-CoFOo7KW.js","assets/CartaoDeAvisos-OorjhHaV.js","assets/Contador-azka9Ld-.js","assets/Etapas-CGjNe54T.js","assets/FaixaDaSemana-Baaevv4a.js","assets/FichaDoPedido-Dj10pV19.js","assets/Folha-DW8gxc0w.js","assets/FormularioDaAnamnese-BLeJEGOt.js","assets/InicioDoConsultorio-BsK6y_8z.js","assets/Interruptor-D5ukFu4g.js","assets/MolduraComFoto-DxknUdFE.js","assets/MolduraPainel-C4aPTxeL.js","assets/PaginaAcompanhamento-MbNXFTeA.js","assets/PaginaAcompanhar-CpOzcD1N.js","assets/PaginaAgenda-ChdgB7ku.js","assets/PaginaAmostra-GQCQbb6W.js","assets/PaginaAnamnese-CCSsXzjA.js","assets/PaginaAnamneseGeral-C3ug0WyE.js","assets/PaginaBio-Cbv3xpEd.js","assets/PaginaCadastro-DiQlBWMP.js","assets/PaginaConfiguracoes-CJ6qFY2d.js","assets/PaginaConvite-BGHlUUSI.js","assets/PaginaCriarConta-B22H2an9.js","assets/PaginaDoMemed-D41X4_CJ.js","assets/PaginaDocpede-Dg9fXJ3_.js","assets/PaginaEntrar-Cc8KG3tz.js","assets/PaginaEquipe-CktQ3w1v.js","assets/PaginaEsqueciSenha-CErN3hp0.js","assets/PaginaExcluirConta-JrBMUUWN.js","assets/PaginaHoje-DQqIgQ3d.js","assets/PaginaImprimirFicha-Dyq41rVr.js","assets/PaginaInicio-bWKHoPiI.js","assets/PaginaInstalar-B5267kDM.js","assets/PaginaMarca-BWm3NIt6.js","assets/PaginaMeuCadastro-C9kzP8uZ.js","assets/PaginaMeusPedidos-C4aDPZmt.js","assets/PaginaModeloAnamnese-TL4Jufxl.js","assets/PaginaNovaEvolucao-e-kwN54u.js","assets/PaginaNovaSenha-BxlTKFuh.js","assets/PaginaNovoPedido-BYBfzyoD.js","assets/PaginaPaciente-tA8JXuwy.js","assets/PaginaPacientes-DIBxblNN.js","assets/PaginaPedido-JfkR12G9.js","assets/PaginaPlano-y9RCeALj.js","assets/PaginaPrimeiroAcesso-CK-PqrCQ.js","assets/PaginaQuadro-DnyIcCqt.js","assets/PaginaRecebimentos-DmaMwyub.js","assets/PaginaRespostas-Cc2v1AD5.js","assets/Pix-C5oJbUNr.js","assets/PrecoDoRemedio-DH-sddiD.js","assets/Recorte-BLeato3j.js","assets/Renovacoes-CVmkMLTx.js","assets/SeletorDeArquivos-C-q-JT8q.js","assets/SeletorDeTema-DJIPMR1_.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-EBS7Ps0r.js","assets/arrow-right-DqBSCvyw.js","assets/arrow-up-p0XE7TOH.js","assets/badge-check-AkTfVjk0.js","assets/bell-ring-B1ItKNhE.js","assets/busca-DuL683Q_.js","assets/cadeado-BZ9Sndfz.js","assets/calendar-check-2-M13xO8-4.js","assets/calendar-days-vT8XbLqs.js","assets/calendar-plus-DwWZzn3v.js","assets/calendar-sync-C1IqYDRV.js","assets/check-DuobVoRj.js","assets/chevron-down-XU_wHQ40.js","assets/chevron-right-nbykRowi.js","assets/clipboard-list-BAWTo8cN.js","assets/clock-CiUrM-OV.js","assets/consultas-D3MdAQJp.js","assets/consultorio-B2K7XQsb.js","assets/consultorio-Dqdy2nsE.js","assets/copy-ColZFLsM.js","assets/credit-card-CEo08OZl.js","assets/cupom-BNqmkwRz.js","assets/dados-CQx87jyB.js","assets/dados-CbY1a7Uh.js","assets/dados-CkVB0IUh.js","assets/dados-D9VdArAA.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/datas-DG_PvKHU.js","assets/datas-sAY-05lE.js","assets/doSite-DKfT3MWG.js","assets/download-CubjBYFP.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-gJEsvfdG.js","assets/erros-BbF-xp0Y.js","assets/external-link-ByvcUcjw.js","assets/faceId-5Ts7W-hG.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-B6NZRHEM.js","assets/flask-conical-CJ6YbQpt.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BHGk8DUn.js","assets/imagem-Cw0ri5E6.js","assets/inbox-D8-vFq9I.js","assets/index-BSShJnTC.js","assets/index-DNNyTbxm.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B9MfpuM4.js","assets/linkDoPaciente-DOqJKHxn.js","assets/lock-keyhole-sCQSwLoU.js","assets/mail-zfFfjjBX.js","assets/map-pin-DlGQWREh.js","assets/message-circle-BXLl2K55.js","assets/minus-rvcSDf4p.js","assets/modulo-EWpx9hlm.js","assets/origem-DjewOOJf.js","assets/pecas-CwiTSWqB.js","assets/pen-line-C-J9YGA3.js","assets/perguntas-Bic1ukDq.js","assets/phone-BOhUIEBe.js","assets/pill-BTPG836i.js","assets/planos-mfBR-RoT.js","assets/play-CgyveoMa.js","assets/plus-CbqVlexG.js","assets/precos-DasnqQ4p.js","assets/rascunho-CWCdm9Wh.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-CapyrF_5.js","assets/saude-BagenA2I.js","assets/search-D4dQcjRD.js","assets/search-x-BleH9NhK.js","assets/servidor-B4GkHuTB.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-D4czI_N2.js","assets/sessao-E-fKJNSY.js","assets/share-2-C2QMW-n0.js","assets/share-BBaNpWME.js","assets/shield-check-DQi297OE.js","assets/situacao-Duh8mrzp.js","assets/src-Dzy1O2bS.js","assets/ticket-percent-Du18KnUz.js","assets/tipos-BjnhuzXN.js","assets/transicao-DfRZhXJU.js","assets/trash-CmeVq-eu.js","assets/ufs-CNOcWzD_.js","assets/user-plus-2XdDjM1a.js","assets/user-round-DiszEYyC.js","assets/users-round-CoAk2gRJ.js","assets/wallet-DD2Dn7f6.js","assets/x-UPGMi3gv.js"];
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
