// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e7d003713d29";
const ARQUIVOS = ["assets/AreaDaEquipe--5_9wCTv.js","assets/Avatar-Ddpfmp0x.js","assets/Baloes-BVeauuTb.js","assets/BioDoMedico-BMThww94.js","assets/BlocoConferir-Ca1evYr0.js","assets/Campo-BK_FiEAm.js","assets/CampoRemedio-YD4aaHKn.js","assets/CartaoDeAvisos-BAhC4WKR.js","assets/Contador-h7MvQ71q.js","assets/Etapas-DbS3bAl8.js","assets/FaixaDaSemana-DfDPsGzi.js","assets/FichaDoPedido-__Jg8-T7.js","assets/Folha-CCMGYd7x.js","assets/FormularioDaAnamnese-BiE98sA4.js","assets/InicioDoConsultorio-B0jUdo9F.js","assets/Interruptor-wrD-cHgg.js","assets/MolduraComFoto-Bltmzf3r.js","assets/MolduraPainel-09urkHCx.js","assets/PaginaAcompanhamento-CI5r8n8d.js","assets/PaginaAcompanhar-C7Bn7EEe.js","assets/PaginaAgenda-CGSJrMra.js","assets/PaginaAmostra-BTY_x78_.js","assets/PaginaAnamnese-DfWUdnhQ.js","assets/PaginaAnamneseGeral-BBwUIwwS.js","assets/PaginaBio-C5PKG7XP.js","assets/PaginaCadastro-_R4Vx5p_.js","assets/PaginaConfiguracoes-Cel2w6Xb.js","assets/PaginaConvite-BLMrIkpd.js","assets/PaginaCriarConta-DnUMHCmk.js","assets/PaginaDoMemed-CVe5TKYh.js","assets/PaginaDocpede-BDCJ_NPu.js","assets/PaginaEntrar-vNe4idfl.js","assets/PaginaEquipe-Bza2unBI.js","assets/PaginaEsqueciSenha-CzYTvU4N.js","assets/PaginaExcluirConta-CJeLjzUu.js","assets/PaginaHoje-b7KM45sP.js","assets/PaginaImprimirFicha-9vsA7UGU.js","assets/PaginaInicio-C-91ZZts.js","assets/PaginaInstalar-BnJ3Y8e8.js","assets/PaginaMarca-C0OBcWmC.js","assets/PaginaMeuCadastro-alnzQJ8I.js","assets/PaginaMeusPedidos-B85C2X8v.js","assets/PaginaModeloAnamnese-DHwhz0U4.js","assets/PaginaNovaEvolucao-C7l9gSoq.js","assets/PaginaNovaSenha-Bo4lhqo3.js","assets/PaginaNovoPedido-BfkAuHwb.js","assets/PaginaPaciente-6jbXQIgB.js","assets/PaginaPacientes-C5sWSWbr.js","assets/PaginaPedido-RkKBU-OA.js","assets/PaginaPlano-BSWOdrlo.js","assets/PaginaPrimeiroAcesso-DxIKtprp.js","assets/PaginaQuadro-D8wmVHok.js","assets/PaginaRecebimentos-Bl5l_HHT.js","assets/PaginaRespostas--HMP2aNt.js","assets/Pix-Dv8ajPdG.js","assets/PrecoDoRemedio-CkKO35P-.js","assets/Recorte-BqZBpFbM.js","assets/Renovacoes-C8AACqYB.js","assets/SeletorDeArquivos-wrSzB0BX.js","assets/SeletorDeTema-Y2RNyXwD.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-C7iTMG88.js","assets/arrow-right-SkdhxUSg.js","assets/arrow-up-DpOAsjmW.js","assets/badge-check-C1LpmyCb.js","assets/bell-ring-BZjsMkaI.js","assets/busca-CRPOJIU1.js","assets/cadeado-DQ70WH7L.js","assets/calendar-check-2-DreQCn_7.js","assets/calendar-days-DbjPy8oN.js","assets/calendar-plus-DJVhe_ih.js","assets/calendar-sync-Crs2UoKP.js","assets/check-CbhWb4N0.js","assets/chevron-down-B7uh0obf.js","assets/chevron-right-CJRDC2Lg.js","assets/clipboard-list-DZZl064d.js","assets/clock-DKYKlN8I.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BmOWstjh.js","assets/consultorio-eFkCA4Jb.js","assets/copy-DfjLTMPV.js","assets/credit-card-QE2RKYHp.js","assets/cupom-BNqmkwRz.js","assets/dados-CQx87jyB.js","assets/dados-CkVB0IUh.js","assets/dados-D0ExdT8_.js","assets/dados-DWenCwEf.js","assets/dados-DZ1VkkyH.js","assets/dados-fbPuUYNj.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-DKfT3MWG.js","assets/download-DGQ9A7dM.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C8a94pXp.js","assets/erros-BbF-xp0Y.js","assets/external-link-wInwEmUa.js","assets/faceId-D6dZef9H.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-BMhZUKmH.js","assets/file-text-C8E0tM56.js","assets/flask-conical-eY67_36n.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-LznF8bG2.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BNd9N_A7.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BOmvMbB3.js","assets/index-CRzy-W9a.css","assets/index-xvPcwe5E.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-DssdBJQ9.js","assets/linkDoPaciente-DF2U3EFX.js","assets/lock-keyhole-BDi7LhQl.js","assets/mail-CPV8Ptmm.js","assets/map-pin-Cq70F-iZ.js","assets/message-circle-Be4s-F0P.js","assets/minus-CGE7JHc7.js","assets/modulo-CBejaZGk.js","assets/origem-DjewOOJf.js","assets/pecas-Mikcq2Ew.js","assets/pen-line-Btu2OZu4.js","assets/perguntas-Bic1ukDq.js","assets/phone-BXGI4TE7.js","assets/pill-Bjc0xZE4.js","assets/planos-mfBR-RoT.js","assets/play-DbumhGAo.js","assets/plus-KBwUmiBp.js","assets/precos-DasnqQ4p.js","assets/rascunho-D1ukUxTk.js","assets/regras-D27Nn1WW.js","assets/regras-do-pedido-Ctdd3og2.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-xTdY6pRO.js","assets/rotate-ccw-C0uUabkp.js","assets/saude-BagenA2I.js","assets/search-CT2GmsM3.js","assets/search-x-BZtPectD.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CCVXTqTu.js","assets/servidor-jytkkPS-.js","assets/sessao-B0OCtUcF.js","assets/share-2-Dhlyyex_.js","assets/share-zlcsqF6Y.js","assets/shield-check-BijNVRXP.js","assets/situacao-Duh8mrzp.js","assets/src-DFTR9oIX.js","assets/ticket-percent-8nUVJRMt.js","assets/tipos-BjnhuzXN.js","assets/transicao-B7JQAMP7.js","assets/trash-Ce_vV2JZ.js","assets/ufs-CNOcWzD_.js","assets/user-plus-2ZBlPIM4.js","assets/user-round-BLZt69B3.js","assets/users-round-B58FuxYT.js","assets/x-khjtmfmK.js"];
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
