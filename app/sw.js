// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "227cddb06a61";
const ARQUIVOS = ["assets/AreaDaEquipe-Cc3A6n1f.js","assets/BioDoMedico-BYLXpgfj.js","assets/Campo-CShdWl8t.js","assets/CampoRemedio-BkMaYvoh.js","assets/CartaoDeAvisos-d-MgepGc.js","assets/Codigo-DxSld8jE.js","assets/Contador-CL0PKpwZ.js","assets/Etapas-EaMfvTSe.js","assets/FichaDoPedido-BthHgPok.js","assets/Folha-B5F1PxqG.js","assets/FormularioDaAnamnese-BtTRFt2_.js","assets/InicioDoConsultorio-Dd81sJG-.js","assets/Interruptor-CjiCJmlL.js","assets/LinhaDeImagem-CuOTvFgJ.js","assets/MolduraComFoto-CJB5G4LB.js","assets/MolduraPainel-UHZCs0mu.js","assets/PaginaAcompanhar-BdcQtoIc.js","assets/PaginaAmostra-Ca6fILkT.js","assets/PaginaAnamnese-C0-iNnNU.js","assets/PaginaAnamneseGeral-C9EP1xd5.js","assets/PaginaBio-CCGh0-5H.js","assets/PaginaConfiguracoes-CZUzuwZH.js","assets/PaginaConvite-DuVmQSzD.js","assets/PaginaCriarConta-D98i-0fD.js","assets/PaginaEntrar-wyPkc4So.js","assets/PaginaEquipe-BFhGaPdb.js","assets/PaginaEsqueciSenha-DaHRpoSX.js","assets/PaginaExcluirConta-DRWWXIfM.js","assets/PaginaHoje-BnZ_CVMv.js","assets/PaginaImprimirFicha-DgVb4SCl.js","assets/PaginaInicio-DTDnjbFM.js","assets/PaginaInstalar-BRoJO2WS.js","assets/PaginaMarca-Dj_WKTtY.js","assets/PaginaMeuCadastro-C5jUzfn8.js","assets/PaginaMeusPedidos-lMD4oH5-.js","assets/PaginaModeloAnamnese-CR9B24MR.js","assets/PaginaNovaSenha-CweUykmc.js","assets/PaginaNovoPedido-BzwbtX7U.js","assets/PaginaPaciente-zNma4ByK.js","assets/PaginaPacientes-DEYkZaDa.js","assets/PaginaPedido-BeCgw85L.js","assets/PaginaPlano-BHNA135K.js","assets/PaginaPrimeiroAcesso-BHqoNYsk.js","assets/PaginaQuadro-BuMbDzTP.js","assets/PaginaRespostas-DP_T0PpM.js","assets/SeletorDeArquivos-Bd1FKvDz.js","assets/SeletorDeTema-CYABYAOK.js","assets/arrow-left-CVckpwnL.js","assets/arrow-right-DFx9jkbS.js","assets/arrow-up-CATFnsMF.js","assets/bell-ring-Dy0PkVvD.js","assets/cadeado-C8I2Oz92.js","assets/check-1GtHJtK-.js","assets/chevron-down-Cj9pNkfG.js","assets/chevron-right-DXlSvtm4.js","assets/clipboard-list-D7i1Wf44.js","assets/consultas-neemXDQL.js","assets/consultorio-DDV3W4iT.js","assets/consultorio-DJbFzItl.js","assets/copy-OQy5X8OZ.js","assets/credit-card-D27vQHCw.js","assets/dados-Btut3zd_.js","assets/dados-D-2qxas2.js","assets/dados-DIQV891H.js","assets/datas-DG_PvKHU.js","assets/download-fG_odtXe.js","assets/entrarCom-65PdnqJp.js","assets/erros-CDhn4sB2.js","assets/external-link-GzRHr3u3.js","assets/faceId-Bd0fciUV.js","assets/ficha-BA6LKAjZ.js","assets/file-text-DQoHqkQ0.js","assets/flask-conical-BrDpOmQg.js","assets/formatos-BtBqghzE.js","assets/formatos-Dzoh09Ee.js","assets/formulario-BIrpIs_p.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CPltUF-S.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-BccvdU-V.js","assets/index-BBzyBJFo.js","assets/index-D2qznI3b.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-oDzLbpvE.js","assets/lock-keyhole-DKf2XkhB.js","assets/message-circle-Bld5y5yq.js","assets/minus-Ck-ZXYTq.js","assets/modulo-Bzp5ufc-.js","assets/pecas-C7XTrefs.js","assets/pen-line-DaoUne9P.js","assets/perguntas-BvukxdVv.js","assets/phone-C5IdeLFM.js","assets/pill-BoeUMz0b.js","assets/plus-DcZq8D7J.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/regras-xUqxoF86.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-QAe5GVU5.js","assets/saude-C7s51yY7.js","assets/search-BuxZ4Kx8.js","assets/search-x-YWUfr63h.js","assets/servidor-D4hONNIY.js","assets/servidor-Dps5cOpp.js","assets/sessao-BUtNxRNe.js","assets/share-2-D4UKshzd.js","assets/share-_PV4mIWF.js","assets/shield-check-D8JJ0lnk.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-CSoMsiIl.js","assets/trash-9DCrlKGp.js","assets/ufs-CNOcWzD_.js","assets/user-round-DswTlgVf.js","assets/users-round-BUrgbrIg.js","assets/x-C7rm0hDO.js"];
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
