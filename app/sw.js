// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a99ddd3a5ffb";
const ARQUIVOS = ["assets/AreaDaEquipe-BlkhWy4s.js","assets/BioDoMedico-CVgxwQJ-.js","assets/Campo-DMaFTk43.js","assets/CampoRemedio-XBBxsLCX.js","assets/CartaoDeAvisos-DOWmPsN-.js","assets/Codigo-DQLkO3DF.js","assets/Contador-YcVIkc7F.js","assets/Etapas-CLfQbqaS.js","assets/FichaDoPedido-DSDCTXIM.js","assets/Folha-CiuwFOHb.js","assets/FormularioDaAnamnese-C9nhfeqV.js","assets/InicioDoConsultorio-Brmph6cy.js","assets/Interruptor-B_W_MFwe.js","assets/LinhaDeImagem-B98RtXtm.js","assets/MolduraComFoto-DZJmSYXQ.js","assets/MolduraPainel-DCucmrsg.js","assets/PaginaAcompanhar-RdEOoCtq.js","assets/PaginaAmostra-FjYhytma.js","assets/PaginaAnamnese-Kr4pLpzW.js","assets/PaginaAnamneseGeral-F1ynY2L5.js","assets/PaginaBio-FNKRwKHu.js","assets/PaginaConfiguracoes-BeLiAlW7.js","assets/PaginaConvite-DwrQditD.js","assets/PaginaCriarConta-1PD8wmBQ.js","assets/PaginaEntrar-C3fS9-UV.js","assets/PaginaEquipe-YkgfC1RN.js","assets/PaginaEsqueciSenha-CdAg4eRC.js","assets/PaginaExcluirConta-BVTEFEfj.js","assets/PaginaHoje-DKbFObBr.js","assets/PaginaImprimirFicha-C_rGZIY3.js","assets/PaginaInicio-5fzuPB1S.js","assets/PaginaInstalar-B73If_PO.js","assets/PaginaMarca-BtGJ0rp2.js","assets/PaginaMeuCadastro-CjmTQvKX.js","assets/PaginaMeusPedidos-CzjsLyBT.js","assets/PaginaModeloAnamnese-CPrhDS1a.js","assets/PaginaNovaSenha-CMR6CYiC.js","assets/PaginaNovoPedido-C5MIvmlb.js","assets/PaginaPaciente-B3XRdPUX.js","assets/PaginaPacientes-CPtqLjhQ.js","assets/PaginaPedido-ai5OqAUI.js","assets/PaginaPlano-DeFCdUtu.js","assets/PaginaPrimeiroAcesso-fp7kH4Gb.js","assets/PaginaQuadro-C93L3Vam.js","assets/PaginaRespostas-Dt-Ruar6.js","assets/SeletorDeArquivos-Ca0wnXS2.js","assets/SeletorDeTema-BrFcynfP.js","assets/arrow-left-BTLj1JNE.js","assets/arrow-right-Bada2tef.js","assets/arrow-up-CKrL1fhi.js","assets/bell-ring-BAMJLTun.js","assets/cadeado-BLR6ZFWT.js","assets/check-BSKsXdpc.js","assets/chevron-down-CX7KqMAb.js","assets/chevron-right-Bec23yUa.js","assets/clipboard-list-9gbGIBp0.js","assets/clock-CEJYYlV5.js","assets/consultas-neemXDQL.js","assets/consultorio-C6pl_ZEO.js","assets/consultorio-CUY47__g.js","assets/copy-DWoQ5wGF.js","assets/credit-card-BnZYfuGq.js","assets/dados-C4DfDVYj.js","assets/dados-DO5qdd9o.js","assets/dados-mz9H4cc8.js","assets/datas-DG_PvKHU.js","assets/download-Mb4qPKxX.js","assets/entrarCom-DX1bKYiA.js","assets/erros-CDhn4sB2.js","assets/external-link-NhsZ6Hw2.js","assets/faceId-D2IaFOc2.js","assets/ficha-BKTgm8DA.js","assets/file-text-duN6N9EQ.js","assets/flask-conical-BCwxVS6Q.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Cyt0Bw5t.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-F81PEQaa.js","assets/index-BcUFJbzE.js","assets/index-COGWGfjc.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-BPJw359W.js","assets/lock-keyhole-BD-olyDj.js","assets/message-circle-BTPqFL2x.js","assets/minus-L73SzRvg.js","assets/modulo-BpEWXxKk.js","assets/pecas-C9pA4zay.js","assets/pen-line-DHTQxcaE.js","assets/perguntas-Bic1ukDq.js","assets/phone-DTEsWVbC.js","assets/pill-CQFT00R-.js","assets/plus-DzHaAwBd.js","assets/regras-B73oC93-.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-Dr6IQ4mw.js","assets/saude-Dp51tj9N.js","assets/search-hO6JCBoB.js","assets/search-x-D9YDIMdq.js","assets/servidor-Br5LwbMD.js","assets/servidor-D4hONNIY.js","assets/sessao-8q82lFtX.js","assets/share-2-U5ysAaRd.js","assets/share-BxiMhKkX.js","assets/shield-check-BEdEWyNu.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-DfYqb03B.js","assets/trash-B48edjpc.js","assets/ufs-CNOcWzD_.js","assets/user-round-TvTispn9.js","assets/users-round-Os4IC4an.js","assets/x-DbgcNU1S.js"];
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
