// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "5521252014ae";
const ARQUIVOS = ["assets/AreaDaEquipe-DU9fb0iT.js","assets/BioDoMedico-Bpw9y9yX.js","assets/Campo-DwpTndPQ.js","assets/CampoRemedio-Gs3rBW5q.js","assets/CartaoDeAvisos-FFnH7DiI.js","assets/Codigo-DVKvo1_q.js","assets/Contador-q-rak1r-.js","assets/Etapas-CJBrxT9g.js","assets/FichaDoPedido-CvFn4mpS.js","assets/Folha-CkF7Ygdz.js","assets/FormularioDaAnamnese-pnNz9c3C.js","assets/InicioDoConsultorio-BYkiSCwc.js","assets/Interruptor-Bo0ysHzp.js","assets/LinhaDeImagem-CehKF-jd.js","assets/MolduraComFoto-BbPY5kPh.js","assets/MolduraPainel-BXjyDMio.js","assets/PaginaAcompanhar-CDtldq_w.js","assets/PaginaAmostra-BOE7atHJ.js","assets/PaginaAnamnese-CnJ_J0Rp.js","assets/PaginaAnamneseGeral-DW9Rl9Ax.js","assets/PaginaBio-CVm-NvGF.js","assets/PaginaConfiguracoes-CZeWEAjp.js","assets/PaginaConvite-C0K6s2H1.js","assets/PaginaCriarConta-ecAowSA1.js","assets/PaginaEntrar-BwQcJXR4.js","assets/PaginaEquipe-gp-8Tf_F.js","assets/PaginaEsqueciSenha-BTJi4P4c.js","assets/PaginaExcluirConta-mgWP17uh.js","assets/PaginaHoje-DsjQ0uw9.js","assets/PaginaImprimirFicha-hNTKL5cY.js","assets/PaginaInicio-2kpitrc-.js","assets/PaginaInstalar-DWS1xr9P.js","assets/PaginaMarca-Dt2np4xP.js","assets/PaginaMeuCadastro-BXOLPhDP.js","assets/PaginaMeusPedidos-BF2f9V7D.js","assets/PaginaModeloAnamnese-U3EYYtAB.js","assets/PaginaNovaSenha-Doe0rmNH.js","assets/PaginaNovoPedido-Bkh4Q8jh.js","assets/PaginaPaciente-fCr10vCo.js","assets/PaginaPacientes-zTeG2na4.js","assets/PaginaPedido-BX4XDlpQ.js","assets/PaginaPrimeiroAcesso-DpnhfMnb.js","assets/PaginaQuadro-ph1Q868P.js","assets/PaginaRespostas-UtVWjSJX.js","assets/SeletorDeArquivos-DAhZulSC.js","assets/SeletorDeTema-BKEH5Z7x.js","assets/arrow-left-DgREzgKn.js","assets/arrow-right-Dc8l5Wft.js","assets/arrow-up-BMQoWqgf.js","assets/bell-ring-DA5XQt9E.js","assets/cadeado-B_nfR1uO.js","assets/check-CZLt75V7.js","assets/chevron-down-CRh-iS61.js","assets/chevron-right-KM4q_wbK.js","assets/clipboard-list-CsyrhzKS.js","assets/consultorio-DBRKhrcv.js","assets/consultorio-FU4U-_sL.js","assets/copy-C25SAur7.js","assets/dados-CUS-TPtn.js","assets/dados-DaPfr-vR.js","assets/dados-I9nfSVVb.js","assets/datas-DG_PvKHU.js","assets/download-CJXvpVbL.js","assets/entrarCom-BQSwpr5S.js","assets/erros-CDhn4sB2.js","assets/faceId-C06_AS89.js","assets/ficha-D26xxNR5.js","assets/file-text-DYNtJqa-.js","assets/flask-conical-CV2dyRLK.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-C8AyPYlu.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-CA54xdJU.js","assets/index-CAL4F7vd.css","assets/index-c_k27uak.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-ny-u0ylp.js","assets/message-circle-CI3siQQA.js","assets/minus-DDYGfO_p.js","assets/modulo-BOJLUBKN.js","assets/pecas-hG5u85O3.js","assets/pen-line-DXIR91vg.js","assets/perguntas-BvukxdVv.js","assets/phone-BCSDmu7O.js","assets/pill-DK-ZwuNb.js","assets/plus-BJuNUsh2.js","assets/regras-DPcmUyE_.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-DE_u50kL.js","assets/saude-BH_X3dac.js","assets/search-CvDs-SDF.js","assets/search-x-DqS6-pZi.js","assets/servidor-D4hONNIY.js","assets/servidor-mn8a68Vp.js","assets/sessao-caAObr6f.js","assets/share-2-7kPP-1Qr.js","assets/share-CgsD4EjP.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-CoS3OMkT.js","assets/trash-CcFJzfXK.js","assets/ufs-CNOcWzD_.js","assets/user-round-CkpMVxZ0.js","assets/users-round-wvb-RijB.js","assets/x-BK_u4khY.js"];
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
