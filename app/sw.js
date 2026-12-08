// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4927262a7f50";
const ARQUIVOS = ["assets/AreaDaEquipe-Be6DNqCt.js","assets/Avatar-D7Jg49yr.js","assets/BioDoMedico-CvmMArx4.js","assets/BlocoConferir-BWSAKFc4.js","assets/Campo-BMAC66XC.js","assets/CampoRemedio-DqafZnFk.js","assets/CartaoDeAvisos-B-nb-1pf.js","assets/Contador-HMEW3dv9.js","assets/Etapas-DVeE5-NM.js","assets/FaixaDaSemana-CuHL81ku.js","assets/FichaDoPedido-DaP83-16.js","assets/Folha-CEylyM6X.js","assets/FormularioDaAnamnese-BGkCxRPz.js","assets/InicioDoConsultorio-eq7Tkjw2.js","assets/Interruptor-ga3eSHOR.js","assets/MolduraComFoto-DGpm01DK.js","assets/MolduraPainel-DV-DEba5.js","assets/PaginaAcompanhar-cvj37GPg.js","assets/PaginaAgenda-bv8_eEfk.js","assets/PaginaAmostra-C7SUzaVk.js","assets/PaginaAnamnese-DjNnWedM.js","assets/PaginaAnamneseGeral-LZyGIgxi.js","assets/PaginaBio-CBCMU3IC.js","assets/PaginaCadastro-DleThaQA.js","assets/PaginaConfiguracoes-BwrmcIIJ.js","assets/PaginaConvite-Bj3gftDV.js","assets/PaginaCriarConta-P_8_Epsk.js","assets/PaginaDoMemed-uTcxQEQa.js","assets/PaginaEntrar-Dww-24UK.js","assets/PaginaEquipe-ijX3pOS1.js","assets/PaginaEsqueciSenha-cifrb2pM.js","assets/PaginaExcluirConta-lgm56uno.js","assets/PaginaHoje-DoLn99Q0.js","assets/PaginaImprimirFicha-BqK02XjW.js","assets/PaginaInicio-D-B613EG.js","assets/PaginaInstalar-BSTEYIUk.js","assets/PaginaMarca-fanjyU23.js","assets/PaginaMeuCadastro-QZ2U4cEY.js","assets/PaginaMeusPedidos-BwJJFmwM.js","assets/PaginaModeloAnamnese-BykJbT5k.js","assets/PaginaNovaEvolucao-BxuJUZ8R.js","assets/PaginaNovaSenha-D_p61qZH.js","assets/PaginaNovoPedido-DNbTIRfG.js","assets/PaginaPaciente-_6wMZmJe.js","assets/PaginaPacientes-BLZSXuQ5.js","assets/PaginaPedido-DEXVZfPE.js","assets/PaginaPlano-BlVEfllK.js","assets/PaginaPrimeiroAcesso-Bstz8WNX.js","assets/PaginaQuadro-BQFOdsWh.js","assets/PaginaRecebimentos-BQfAfD8X.js","assets/PaginaRespostas-BxhW11bj.js","assets/Pix-C3YX3QNS.js","assets/Recorte-B8X06eyz.js","assets/SeletorDeArquivos-9mjJfIjJ.js","assets/SeletorDeTema-DcqpwSAe.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DqS1rW8Z.js","assets/arrow-right-BQnoeIlx.js","assets/arrow-up-BeXZskY3.js","assets/bell-ring-DwOYPg8J.js","assets/busca-DwrQwiuz.js","assets/cadeado-DozXJma0.js","assets/calendar-days-DAblIave.js","assets/check-45kAKYyX.js","assets/chevron-down-yybZolvj.js","assets/chevron-right-DcrMS1lz.js","assets/clipboard-list-BK21sNrO.js","assets/clock-Cbej94V6.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Rx-1wFIT.js","assets/consultorio-aLDByeYT.js","assets/copy-Bun2L_lU.js","assets/credit-card-Dy1X_fAg.js","assets/dados-Bznx8lWe.js","assets/dados-CFV5xGnL.js","assets/dados-COGAR71w.js","assets/dados-D1u6lilK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-DoZ_WTC3.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-8FfS7tuQ.js","assets/erros-BbF-xp0Y.js","assets/external-link-Cv3SsAox.js","assets/faceId-BkQqZqQ4.js","assets/ficha-BJxNkrg9.js","assets/file-text-DEvsry2a.js","assets/flask-conical-D29Afn82.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BumV_ngH.js","assets/imagem-Cw0ri5E6.js","assets/inbox-pQ91urdS.js","assets/index-DiXnHvSW.js","assets/index-DlX1R28t.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-2C2hdYKZ.js","assets/linkDoPaciente-DI2BfGUC.js","assets/lock-keyhole-CxduCIGL.js","assets/map-pin-hqcOCeHH.js","assets/message-circle-DMZ5cH0g.js","assets/minus-Bys8Z-mZ.js","assets/modulo-DFYm-ZxL.js","assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","assets/pecas-DRYODqoT.js","assets/pen-line-B5lngn_6.js","assets/perguntas-Bic1ukDq.js","assets/phone-CrIS0wzA.js","assets/pill-D9xnejrU.js","assets/planos-DlD7JrO1.js","assets/plus-Dwa-Zg_D.js","assets/regras-DfGgYIg6.js","assets/regras-Dtkp0m0S.js","assets/regras-do-pedido-BEsREczf.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-B0lk1RH1.js","assets/saude-eip0VQNf.js","assets/search-CS4mOSpz.js","assets/search-x-FG9doEPM.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CH9YlZ_K.js","assets/servidor-D-eezHHr.js","assets/sessao-D8HRgSBS.js","assets/share-2-CKFBEFAl.js","assets/share-DwvJyrSk.js","assets/shield-check-DVKVsqlc.js","assets/situacao-Duh8mrzp.js","assets/src-CmA9L0AS.js","assets/tipos-BjnhuzXN.js","assets/transicao-NqRLBudH.js","assets/trash-BpBb6unX.js","assets/ufs-CNOcWzD_.js","assets/user-plus-CfDYvLCk.js","assets/user-round-BRWzg2PK.js","assets/users-round-DKAXnK6O.js","assets/x-DFP9yP3l.js"];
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
