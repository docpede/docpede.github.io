// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "81967cdeecbc";
const ARQUIVOS = ["assets/AreaDaEquipe-Wi9bQDzC.js","assets/Avatar-BrJ7T0bE.js","assets/BioDoMedico-C2PapmhB.js","assets/BlocoConferir-BTcsh9TG.js","assets/Campo-Bci4nR8k.js","assets/CampoRemedio-PriycPiN.js","assets/CartaoDeAvisos-BvJbWiZk.js","assets/Contador-DaZ06vpW.js","assets/Etapas-xmw19nPV.js","assets/FaixaDaSemana-CbE8umxP.js","assets/FichaDoPedido-CzFXytJn.js","assets/Folha-DuP8amws.js","assets/FormularioDaAnamnese-C5r7r_pK.js","assets/InicioDoConsultorio-DfFAgRuM.js","assets/Interruptor-HSIt50kq.js","assets/MolduraComFoto-BX5fQhs5.js","assets/MolduraPainel-Dsf1QF58.js","assets/PaginaAcompanhar-wmM8BF9f.js","assets/PaginaAgenda-BhwdhKbd.js","assets/PaginaAmostra-n8m3KI4K.js","assets/PaginaAnamnese-BpY7qc9r.js","assets/PaginaAnamneseGeral-SDebic0F.js","assets/PaginaBio-Bker14re.js","assets/PaginaCadastro-CcMOlhaQ.js","assets/PaginaConfiguracoes-D9XC8KDa.js","assets/PaginaConvite-CulOCvG9.js","assets/PaginaCriarConta-DHTTnYJH.js","assets/PaginaDoMemed-3oddKK3E.js","assets/PaginaEntrar-cB9Ohz7U.js","assets/PaginaEquipe-C5FnHak2.js","assets/PaginaEsqueciSenha-BagBGyKf.js","assets/PaginaExcluirConta-BcwgxGtf.js","assets/PaginaHoje-a8XDmt2M.js","assets/PaginaImprimirFicha-89RmHv6v.js","assets/PaginaInicio-B4O9G3V-.js","assets/PaginaInstalar-2FMER7rk.js","assets/PaginaMarca-BZXZLu4j.js","assets/PaginaMeuCadastro-CqulXbdx.js","assets/PaginaMeusPedidos-DU6230fS.js","assets/PaginaModeloAnamnese-adxwC8na.js","assets/PaginaNovaSenha-D6MROuid.js","assets/PaginaNovoPedido-DuF5t8JW.js","assets/PaginaPaciente-BF6j0xxo.js","assets/PaginaPacientes-DCQjtv_N.js","assets/PaginaPedido-BGlrmkfy.js","assets/PaginaPlano-CVJ1hNHW.js","assets/PaginaPrimeiroAcesso-DYDj9peT.js","assets/PaginaQuadro-DeFWlEzY.js","assets/PaginaRecebimentos-DsYK7Ytr.js","assets/PaginaRespostas-DLuPiuWa.js","assets/Pix-D4OHJ8Fk.js","assets/Recorte-t4NRwS2w.js","assets/SeletorDeArquivos-COkeWRsa.js","assets/SeletorDeTema-B7foivn8.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-kSC8pCuD.js","assets/arrow-right-m8Yqwtm4.js","assets/arrow-up-Cc50cRZ3.js","assets/bell-ring-D-oTd4eT.js","assets/busca-QIVi2VCj.js","assets/cadeado-Cx4mQOhT.js","assets/calendar-days-D_SYRLPv.js","assets/check-C-v3FuId.js","assets/chevron-down-DvQBF5W2.js","assets/chevron-right-CAYPyrpx.js","assets/clipboard-list-QnbAbLBv.js","assets/clock-DzA4CCte.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Dd7sVF-2.js","assets/consultorio-Xh17gCKn.js","assets/copy-DC-Y7w7x.js","assets/credit-card-Z44E5YqU.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/dados-Db-2tMoM.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-B3bAnJMI.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C7im7CMz.js","assets/erros-BbF-xp0Y.js","assets/external-link-Csnc-iWc.js","assets/faceId-BDyr0Vkj.js","assets/ficha-DIapF-tW.js","assets/file-text-Dy4HCFKp.js","assets/flask-conical-PH7vEEJa.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DK6Lb48Y.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CAJkyB-e.js","assets/index-DFpTUvYu.css","assets/index-DtbhYGRy.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-BeciGwGS.js","assets/linkDoPaciente-DCgfBSgG.js","assets/lock-keyhole-RqX9oXQS.js","assets/message-circle-DmPoBlw2.js","assets/minus-Cp11j91w.js","assets/modulo-DgG5eHHi.js","assets/pecas-L32icnRv.js","assets/pen-line-CMElfZ_l.js","assets/perguntas-Bic1ukDq.js","assets/phone-BmJ4LWJE.js","assets/pill-B_Gabhlz.js","assets/planos-DlD7JrO1.js","assets/plus-BSCoU5ho.js","assets/regras-DfGgYIg6.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-CrqZhQeb.js","assets/saude-BaqmvvTb.js","assets/search-DITV3iFl.js","assets/search-x-BiceNTHs.js","assets/servidor-B0w_cHWv.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-COKN0WGC.js","assets/sessao-DYddFp-6.js","assets/share-2-C7nyAHrp.js","assets/share-BAY11GEc.js","assets/shield-check-CEaOFTQr.js","assets/situacao-Duh8mrzp.js","assets/src-DoNDWDyu.js","assets/tipos-BjnhuzXN.js","assets/transicao-CU9-_dJ4.js","assets/trash-KlqevyF4.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Ro3uU6jF.js","assets/user-round-B6dBSBNy.js","assets/users-round-CbTAVzZs.js","assets/x-DPJLbMBT.js"];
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
