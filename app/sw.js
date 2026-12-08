// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "d43772dd7871";
const ARQUIVOS = ["assets/AreaDaEquipe-CBbmWlVo.js","assets/Avatar-Dmd6i9np.js","assets/Baloes-CMso3tSz.js","assets/BioDoMedico-C4G0cu2x.js","assets/BlocoConferir-DRywhTkQ.js","assets/Campo-BLWABp-C.js","assets/CampoRemedio-BXhO9MJx.js","assets/CartaoDeAvisos-CUx3VU9l.js","assets/Contador-X07LRcaI.js","assets/Etapas-BhbFq-vD.js","assets/FaixaDaSemana-Cvc2Yves.js","assets/FichaDoPedido-BCLBU9KW.js","assets/Folha-B-r5d80p.js","assets/FormularioDaAnamnese-DtFU14lb.js","assets/InicioDoConsultorio-DnCOqqgO.js","assets/Interruptor-DPNOAxaW.js","assets/MolduraComFoto-DeJ_cDbs.js","assets/MolduraPainel-DN6kefOD.js","assets/PaginaAcompanhar-DpFR2f_m.js","assets/PaginaAgenda-C7zBSmWA.js","assets/PaginaAmostra-llJn3xNe.js","assets/PaginaAnamnese-i7P7YljY.js","assets/PaginaAnamneseGeral-CGeDCpcO.js","assets/PaginaBio-BacvmMpf.js","assets/PaginaCadastro-COdNquIZ.js","assets/PaginaConfiguracoes-D0eXmrfT.js","assets/PaginaConvite-DK3qjW19.js","assets/PaginaCriarConta-UKFPC9ft.js","assets/PaginaDoMemed-tKTwsO91.js","assets/PaginaEntrar-Cwe1JLo6.js","assets/PaginaEquipe-D_97l6JP.js","assets/PaginaEsqueciSenha-BT7kg8zr.js","assets/PaginaExcluirConta-CUw2YqvJ.js","assets/PaginaHoje-Cy8b8rDt.js","assets/PaginaImprimirFicha-wzrTtD9_.js","assets/PaginaInicio-BWbbz7yS.js","assets/PaginaInstalar-CX9oyJnQ.js","assets/PaginaMarca-Ce-wvFOP.js","assets/PaginaMeuCadastro-CdxS5WCA.js","assets/PaginaMeusPedidos-lYwCAZ3S.js","assets/PaginaModeloAnamnese-Bnuuzoy1.js","assets/PaginaNovaEvolucao-VY0x0mZ5.js","assets/PaginaNovaSenha-DLBYzgkh.js","assets/PaginaNovoPedido-Cy_17cdn.js","assets/PaginaPaciente-oJNHlpwf.js","assets/PaginaPacientes-PcDr7zbf.js","assets/PaginaPedido-DTNlc2nl.js","assets/PaginaPlano-pCB_oCpq.js","assets/PaginaPrimeiroAcesso-CBBcTp40.js","assets/PaginaQuadro-CF75VM4-.js","assets/PaginaRecebimentos-Drzhys_1.js","assets/PaginaRespostas-Dc6EcrOA.js","assets/Pix-DumbntpG.js","assets/Recorte-5A755EvB.js","assets/SeletorDeArquivos-DsgaqDu-.js","assets/SeletorDeTema-DPLFgiyt.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-Dzrvlqi4.js","assets/arrow-right-d8w34XXc.js","assets/arrow-up-BOVrl73z.js","assets/bell-ring-C0UiRtEK.js","assets/busca-D5syRMxd.js","assets/cadeado-nQBVTQNt.js","assets/calendar-days-CXFLrZAl.js","assets/check-BqZYvjaj.js","assets/chevron-down--ilvHId6.js","assets/chevron-right-BOoIbM6y.js","assets/clipboard-list-CRKKuW_Z.js","assets/clock-D8aakUHB.js","assets/consultas-D3MdAQJp.js","assets/consultorio-B9DScdbl.js","assets/consultorio-DCbSwGke.js","assets/copy-BuCNe4p2.js","assets/credit-card-sVtwtzP_.js","assets/dados-BOtGc4D6.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-D37DyB-q.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C6jgND7k.js","assets/erros-BbF-xp0Y.js","assets/external-link-rqwWvHTa.js","assets/faceId-pVhgt0RT.js","assets/ficha-BJxNkrg9.js","assets/file-text-CJ0nj9V2.js","assets/flask-conical-DNIyoLoU.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BiBeQ6yC.js","assets/imagem-Cw0ri5E6.js","assets/inbox-ByFRnXDp.js","assets/index-D06JvK5i.css","assets/index-itsH7fb3.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B0qj2dH9.js","assets/linkDoPaciente-BdBzGzFn.js","assets/lock-keyhole-sKhMq6uC.js","assets/map-pin-B8S5lFI1.js","assets/message-circle-aGilmzEh.js","assets/minus-CXektlhU.js","assets/modulo-D1y5woWQ.js","assets/pecas-BzME4HRL.js","assets/pen-line-Bf3ieIVG.js","assets/perguntas-Bic1ukDq.js","assets/phone-D7Z7j-_i.js","assets/pill-CVaw1oHR.js","assets/planos-DlD7JrO1.js","assets/plus-CHwX5t5J.js","assets/rascunho-GuSz7T_I.js","assets/regras-DfGgYIg6.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-Mb028ymE.js","assets/saude-eip0VQNf.js","assets/search-CrOOuFwn.js","assets/search-x-CoCv-6EI.js","assets/servidor-BW58Eegd.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-Bu4-BsxT.js","assets/sessao-nXyP4OR8.js","assets/share-2-0GrnbSQb.js","assets/share-DbtDldxS.js","assets/shield-check-DpPOhdSX.js","assets/situacao-Duh8mrzp.js","assets/src-CfJHqoSc.js","assets/tipos-BjnhuzXN.js","assets/transicao-DfzmEIMp.js","assets/trash-tkYDLeQy.js","assets/ufs-CNOcWzD_.js","assets/user-plus-CDtjgUtW.js","assets/user-round-KsOGXzpu.js","assets/users-round-CSR0rrqg.js","assets/x-CkqSzbyT.js"];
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
