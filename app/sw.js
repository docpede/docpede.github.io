// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a8956228463f";
const ARQUIVOS = ["assets/AreaDaEquipe-CBTGx6Rv.js","assets/Avatar-BRe-0TBd.js","assets/BioDoMedico-CVEqs3T6.js","assets/BlocoConferir-CBmCYfhS.js","assets/Campo-DDg8xO9R.js","assets/CampoRemedio-CdYUJX6p.js","assets/CartaoDeAvisos-CXx-5yhh.js","assets/Contador-c31KkXDN.js","assets/Etapas-DC8CR9iW.js","assets/FaixaDaSemana-H4YFb9Rv.js","assets/FichaDoPedido-BVHYUDsS.js","assets/Folha-A5IeF-rt.js","assets/FormularioDaAnamnese-BSH2olIk.js","assets/InicioDoConsultorio-CxeQ9Lkz.js","assets/Interruptor-syXRh-Pv.js","assets/MolduraComFoto-DGL0QWud.js","assets/MolduraPainel-MlGU64tC.js","assets/PaginaAcompanhar-BrFoAVt-.js","assets/PaginaAgenda-CvpudBFs.js","assets/PaginaAmostra-C6NEwQuB.js","assets/PaginaAnamnese-CkisqaV_.js","assets/PaginaAnamneseGeral-nk_XVAGy.js","assets/PaginaBio-Hp6mr3AM.js","assets/PaginaCadastro-BZwjCQ_j.js","assets/PaginaConfiguracoes-B77dOOJC.js","assets/PaginaConvite-CPvS8arj.js","assets/PaginaCriarConta-BOefLPYo.js","assets/PaginaEntrar-BIbPrhYm.js","assets/PaginaEquipe-D4muGznv.js","assets/PaginaEsqueciSenha-BaMpJVxF.js","assets/PaginaExcluirConta-Duolk1vc.js","assets/PaginaHoje-Bag1GChB.js","assets/PaginaImprimirFicha-DE0w9wXZ.js","assets/PaginaInicio-CREypFmp.js","assets/PaginaInstalar-Ced33nNl.js","assets/PaginaMarca-qSUIyTvm.js","assets/PaginaMeuCadastro-B3Ae9dJj.js","assets/PaginaMeusPedidos-CxKodmtG.js","assets/PaginaModeloAnamnese-Dr9FaHVH.js","assets/PaginaNovaSenha-Cwo1xycF.js","assets/PaginaNovoPedido-D_fpJtCc.js","assets/PaginaPaciente-CfmkJTW2.js","assets/PaginaPacientes-PHC47uvS.js","assets/PaginaPedido-DvFJWKW5.js","assets/PaginaPlano-BHlMBXop.js","assets/PaginaPrimeiroAcesso-Bv2O_GI3.js","assets/PaginaQuadro-Dge7BBSc.js","assets/PaginaRespostas-DqsKLc3r.js","assets/Recorte-Drq3T4t-.js","assets/SeletorDeArquivos-BpF7fya7.js","assets/SeletorDeTema-BdpBeQXL.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-mj3M-mxC.js","assets/arrow-right-BQTmrxXM.js","assets/arrow-up-DL6iB9sO.js","assets/bell-ring-RBHoNCw_.js","assets/busca-Djyd4BPl.js","assets/cadeado-CKztZdCN.js","assets/calendar-days-BHvw3DFa.js","assets/check-CfrzOrN6.js","assets/chevron-down-Be0JNQse.js","assets/chevron-right-DiS6Mdjv.js","assets/clipboard-list-Bcej6O9u.js","assets/clock-DVY-WiGv.js","assets/consultas-Cg1xvrcf.js","assets/consultorio-BalcOToy.js","assets/consultorio-C-xJFDgj.js","assets/copy-CcEiCsZ2.js","assets/credit-card-zJS-hxGW.js","assets/dados-Brzr5g6e.js","assets/dados-D6rKiUD_.js","assets/dados-eYoC1muf.js","assets/datas-BLRQWKan.js","assets/datas-DG_PvKHU.js","assets/download-BiTtIq3q.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BSnwRwln.js","assets/erros-CwhUkoS1.js","assets/external-link-CQuFVB64.js","assets/faceId-Rr3sgLD_.js","assets/ficha-Cs1nORik.js","assets/file-text-Ih-yxr43.js","assets/flask-conical-BO8WZD5p.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CT6ohdXi.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CQpEx5yo.js","assets/index-CmkmI-kV.css","assets/index-DASFhS76.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-Dbb3R5xn.js","assets/lock-keyhole-ddi1_95e.js","assets/message-circle-Bm8u21iS.js","assets/minus-50OqQCAk.js","assets/modulo-DFqc2BLR.js","assets/pecas-CcVkq5bA.js","assets/pen-line-Cx9OKTi3.js","assets/perguntas-Bic1ukDq.js","assets/phone-Dmi5UAPs.js","assets/pill-DPLFkj52.js","assets/plus-CRUFIe0A.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-z9RWDCW9.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-DO6zFbo6.js","assets/saude-BeOs6lk1.js","assets/search-DKVevn0E.js","assets/search-x-BBXDfXcH.js","assets/servidor-BernCwci.js","assets/servidor-CpHBpkKj.js","assets/sessao-BIZX8foJ.js","assets/share-2-Cx2y0hmA.js","assets/share-CfIgHB7M.js","assets/shield-check-C--4u62x.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-CjdLo9bE.js","assets/trash-d96DLwCM.js","assets/ufs-CNOcWzD_.js","assets/user-plus-LbPg2fUv.js","assets/user-round-D2EiNz8g.js","assets/users-round-pbEseJas.js","assets/x-BhaO74Sv.js"];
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
