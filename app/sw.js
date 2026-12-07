// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0b7244e771ae";
const ARQUIVOS = ["assets/AreaDaEquipe-DQqhWy5S.js","assets/Avatar-qb0t8B80.js","assets/BioDoMedico-DgPIS6IG.js","assets/BlocoConferir-JKa-fe9A.js","assets/Campo-t90NM9O4.js","assets/CampoRemedio-BmuWuD4D.js","assets/CartaoDeAvisos-BZy50StA.js","assets/Contador-C71dmzEw.js","assets/Etapas-0GkTW-gW.js","assets/FaixaDaSemana-KqBx_bTo.js","assets/FichaDoPedido-UxAaaQKD.js","assets/Folha-C7Ll8lks.js","assets/FormularioDaAnamnese-0zs1ptSK.js","assets/InicioDoConsultorio-DESZcV8c.js","assets/Interruptor-BaqVHcGX.js","assets/MolduraComFoto-B5OzWijY.js","assets/MolduraPainel-DjbueM6D.js","assets/PaginaAcompanhar-DMBrdeEt.js","assets/PaginaAgenda-wjs1sg5P.js","assets/PaginaAmostra-BzhPs8Cs.js","assets/PaginaAnamnese-CNxSfHO7.js","assets/PaginaAnamneseGeral-DKJ8xR1h.js","assets/PaginaBio-BdDpbqAx.js","assets/PaginaCadastro-Cqstq1sQ.js","assets/PaginaConfiguracoes-mR3owYkM.js","assets/PaginaConvite-CyEpMxYI.js","assets/PaginaCriarConta-4WpUad_p.js","assets/PaginaEntrar-xYcA3Qhu.js","assets/PaginaEquipe-pJLpZN4w.js","assets/PaginaEsqueciSenha-DyuFhN3-.js","assets/PaginaExcluirConta-B-mLinYe.js","assets/PaginaHoje-BUTi_ESi.js","assets/PaginaImprimirFicha-Dh24BPhP.js","assets/PaginaInicio-lA3ApvZA.js","assets/PaginaInstalar-yGLSZdUC.js","assets/PaginaMarca-C9JEnE0S.js","assets/PaginaMeuCadastro-Cqgt_-LH.js","assets/PaginaMeusPedidos-RJhKJUEG.js","assets/PaginaModeloAnamnese-BDjEgWw_.js","assets/PaginaNovaSenha-C9OrPeux.js","assets/PaginaNovoPedido-0YWKx9if.js","assets/PaginaPaciente-DbFJviko.js","assets/PaginaPacientes-B-gT-r_J.js","assets/PaginaPedido-WIDNmN_d.js","assets/PaginaPlano-xiarPAGR.js","assets/PaginaPrimeiroAcesso-CO6ha-JH.js","assets/PaginaQuadro-CXueYyrs.js","assets/PaginaRecebimentos-Bg1PzYkf.js","assets/PaginaRespostas-o2m4bBZ5.js","assets/Pix-oVfXN2XP.js","assets/Recorte-8IvSpeF4.js","assets/SeletorDeArquivos-5QuyaJkn.js","assets/SeletorDeTema-D-BgCufN.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-jf76MSPp.js","assets/arrow-right-jvCBSujB.js","assets/arrow-up-BywGzZFZ.js","assets/bell-ring-CfAy8ThZ.js","assets/busca-NjKz0y45.js","assets/cadeado-AMJWzluE.js","assets/calendar-days-BKIbosmj.js","assets/check-B3JZhBl4.js","assets/chevron-down-B2cIv9Ma.js","assets/chevron-right-iFXHNceQ.js","assets/clipboard-list-DMZ-tKRv.js","assets/clock-D9yP4mA6.js","assets/consultas-D3MdAQJp.js","assets/consultorio-B4X-2v-6.js","assets/consultorio-Bc0kdosP.js","assets/copy-C-Jpc7uv.js","assets/credit-card-Bo11f45G.js","assets/dados-BiSklSlD.js","assets/dados-Bznx8lWe.js","assets/dados-iZ7JFnng.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-eqQzL3bi.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C55Y7mnu.js","assets/erros-BbF-xp0Y.js","assets/external-link-CSsZWMft.js","assets/faceId-Dtgm8hu5.js","assets/ficha-CRUBQHz7.js","assets/file-text-HrOTNMdJ.js","assets/flask-conical-_e626Gs_.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Rl6-Xs9P.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DrpilSBt.js","assets/index-Cs5gQMPx.js","assets/index-D-YDt29e.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-8gdqcuRV.js","assets/linkDoPaciente-CLeeGchJ.js","assets/lock-keyhole-5WHfb2AE.js","assets/message-circle-B-dU3Xel.js","assets/minus-BF2ObNvE.js","assets/modulo-B7avQXJm.js","assets/pecas-Cq632l7s.js","assets/pen-line-DpOQGzTP.js","assets/perguntas-Bic1ukDq.js","assets/phone-BuJkR7iA.js","assets/pill-CiM_Ctvc.js","assets/planos-DlD7JrO1.js","assets/plus-ZyCNJ4lk.js","assets/regras-CKUUJ0Lu.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-bsy1fHJv.js","assets/saude-BaqmvvTb.js","assets/search-CPrHXUwk.js","assets/search-x-BpLjvesp.js","assets/servidor-3erWkEMR.js","assets/servidor-D3NNB6b0.js","assets/servidor-W0RP5AgY.js","assets/sessao-KCax1lCN.js","assets/share-2-Cu0mrlLV.js","assets/share-CvsLuFAp.js","assets/shield-check-C7lM9uTo.js","assets/situacao-Duh8mrzp.js","assets/src-IJFZ41N4.js","assets/tipos-BjnhuzXN.js","assets/transicao-BkoJmDg8.js","assets/trash-Cj_Rs1VR.js","assets/ufs-CNOcWzD_.js","assets/user-plus-QAGUpywu.js","assets/user-round-DLVNUsym.js","assets/users-round-BzbQadlp.js","assets/x-CiI6dCcx.js"];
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
