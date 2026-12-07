// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9871f68ba312";
const ARQUIVOS = ["assets/AreaDaEquipe-Dwpx4yeL.js","assets/Avatar-Brc3_wK0.js","assets/BioDoMedico-rdquqV14.js","assets/BlocoConferir-yQTs43Z6.js","assets/Campo-B696qpl1.js","assets/CampoRemedio-DX3shrPg.js","assets/CartaoDeAvisos-B-pVD-gZ.js","assets/Contador-DaNtMkLi.js","assets/Etapas-DT4Dmy0x.js","assets/FaixaDaSemana-B_tVgFm5.js","assets/FichaDoPedido-Uqs-LoU-.js","assets/Folha-BCCk9ON3.js","assets/FormularioDaAnamnese-DywSMfqU.js","assets/InicioDoConsultorio-fSdP4vym.js","assets/Interruptor-DUIj6StN.js","assets/MolduraComFoto-DBS68KuM.js","assets/MolduraPainel-TKF5Yyuv.js","assets/PaginaAcompanhar-LXkIsqHA.js","assets/PaginaAgenda-Bjgi87iH.js","assets/PaginaAmostra-Dt6PCdFM.js","assets/PaginaAnamnese-CDTHshB3.js","assets/PaginaAnamneseGeral-CZf9fMNi.js","assets/PaginaBio-BjmJ1xHz.js","assets/PaginaCadastro-m1LCDiCK.js","assets/PaginaConfiguracoes-D5c_5UIe.js","assets/PaginaConvite-BeP4TWku.js","assets/PaginaCriarConta-CGGAOIol.js","assets/PaginaEntrar-DXHJtLTL.js","assets/PaginaEquipe-DqWeOIhE.js","assets/PaginaEsqueciSenha-By5oyy3Z.js","assets/PaginaExcluirConta-7aQ8kTy-.js","assets/PaginaHoje-CXrcKLu6.js","assets/PaginaImprimirFicha-BX_mMivb.js","assets/PaginaInicio-trehwL2g.js","assets/PaginaInstalar-CFvAyzSl.js","assets/PaginaMarca-QEQWLeHO.js","assets/PaginaMeuCadastro-Cm1K0DJx.js","assets/PaginaMeusPedidos-DJzzTWrr.js","assets/PaginaModeloAnamnese-mrzoIihY.js","assets/PaginaNovaSenha-BLDElJyL.js","assets/PaginaNovoPedido-CvqjSOf7.js","assets/PaginaPaciente-C-3GEUxC.js","assets/PaginaPacientes-BNS-awsy.js","assets/PaginaPedido-C-7V_gd7.js","assets/PaginaPlano-Ckqb3LUK.js","assets/PaginaPrimeiroAcesso-DnPpPW-0.js","assets/PaginaQuadro-D3qAG-zm.js","assets/PaginaRespostas-BtgtJudf.js","assets/Recorte-CLvqd4vJ.js","assets/SeletorDeArquivos-BbBm6BgC.js","assets/SeletorDeTema-BR2XCmu4.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-CGLSxOvx.js","assets/arrow-right-UhdGkjBf.js","assets/arrow-up-B_hZdWMU.js","assets/bell-ring-D7yBnAdt.js","assets/busca-CqwCawsg.js","assets/cadeado-CqJFfJN7.js","assets/calendar-days-a_UEEyzl.js","assets/check-CyXlmO6q.js","assets/chevron-down-C4drREXV.js","assets/chevron-right-Cr2yV1RJ.js","assets/clipboard-list-l8OLoTFm.js","assets/clock-Bq8fs2Wb.js","assets/consultas-Cg1xvrcf.js","assets/consultorio-BSkLT_EM.js","assets/consultorio-BcrZ1yMa.js","assets/copy-D5o9zZ_k.js","assets/credit-card-CjI9N7q3.js","assets/dados-Brzr5g6e.js","assets/dados-C-v2xzzd.js","assets/dados-eYoC1muf.js","assets/datas-BLRQWKan.js","assets/datas-DG_PvKHU.js","assets/download-3gnA3ufA.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DnXDekDA.js","assets/erros-CwhUkoS1.js","assets/external-link-B7YEEPRt.js","assets/faceId-CnwtY95m.js","assets/ficha-Cs1nORik.js","assets/file-text-CmWXjQmi.js","assets/flask-conical-DHmrCpc9.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-7eMkNCDC.js","assets/imagem-Cw0ri5E6.js","assets/inbox-IMLyC6ni.js","assets/index-CzoqBWrK.js","assets/index-DOKqYigx.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Da4qWKZd.js","assets/lock-keyhole-BxFAfPYo.js","assets/message-circle-5JITQak4.js","assets/minus-BRdmlSWK.js","assets/modulo-eYEixs6x.js","assets/pecas-KtXsLHI9.js","assets/pen-line-C6pF-XR2.js","assets/perguntas-Bic1ukDq.js","assets/phone-DnPx39kZ.js","assets/pill-ggOT3zR7.js","assets/plus-DPZRRZAo.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-z9RWDCW9.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-DkXsQLuM.js","assets/saude-BeOs6lk1.js","assets/search-x-DU7FOVG0.js","assets/search-yD7ISNUI.js","assets/servidor-Ccx1KOCi.js","assets/servidor-CpHBpkKj.js","assets/servidor-D-twwAux.js","assets/sessao-Dba2ArJL.js","assets/share-2-A6ldgEUb.js","assets/share-B6AGmmIJ.js","assets/shield-check-Cri529V2.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-B4KFxdr6.js","assets/trash-DaeZoPGx.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DOfFXzzP.js","assets/user-round-BjmnCG83.js","assets/users-round-g37vq0Gu.js","assets/x-BrM97bM4.js"];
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
