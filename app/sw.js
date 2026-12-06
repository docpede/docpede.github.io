// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "38dec7af0ebf";
const ARQUIVOS = ["assets/AreaDaEquipe-Dd4hL7-w.js","assets/BioDoMedico-Bp1tS-hg.js","assets/BlocoConferir-vcEMfVbz.js","assets/Campo-W_u77ccw.js","assets/CampoRemedio-znXGbSSa.js","assets/CartaoDeAvisos-D17EW3-f.js","assets/Contador-CAlQc6K3.js","assets/Etapas-BkLcsyfL.js","assets/FaixaDaSemana-D8PhPj5V.js","assets/FichaDoPedido-ByeGIpPq.js","assets/Folha-DHjyM7KX.js","assets/FormularioDaAnamnese-CAKYKZlN.js","assets/InicioDoConsultorio-DslOZ-cK.js","assets/Interruptor-BYKFFXds.js","assets/LinhaDeImagem-82UYBfzR.js","assets/MolduraComFoto-VjuGhwEw.js","assets/MolduraPainel-Cm3o2J9o.js","assets/PaginaAcompanhar-S4dwCTEH.js","assets/PaginaAgenda-Buz3R9uq.js","assets/PaginaAmostra-B0kDINDA.js","assets/PaginaAnamnese-BsVuOGRF.js","assets/PaginaAnamneseGeral-WtzX1bZx.js","assets/PaginaBio-Djo3ubEk.js","assets/PaginaCadastro-Cf11gGn0.js","assets/PaginaConfiguracoes-xfk9qzvr.js","assets/PaginaConvite-B8MPpOj7.js","assets/PaginaCriarConta-CR416PRh.js","assets/PaginaEntrar-BcdjV_FM.js","assets/PaginaEquipe-hF11LKPa.js","assets/PaginaEsqueciSenha-Cvvx3OOS.js","assets/PaginaExcluirConta-fIahlPdu.js","assets/PaginaHoje-DqoOY_rJ.js","assets/PaginaImprimirFicha-vKfO5JA7.js","assets/PaginaInicio-Du1eVw2U.js","assets/PaginaInstalar-Dx8nKiUL.js","assets/PaginaMarca-Dnb2H1wJ.js","assets/PaginaMeuCadastro-CH6DPrZW.js","assets/PaginaMeusPedidos-Bz7ysDHu.js","assets/PaginaModeloAnamnese-CbxuNWoi.js","assets/PaginaNovaSenha-DZdr4Eeh.js","assets/PaginaNovoPedido-DvqyT_l4.js","assets/PaginaPaciente-CWQI7YXm.js","assets/PaginaPacientes-DZgz3w5k.js","assets/PaginaPedido-CuFZgUYg.js","assets/PaginaPlano-C_HP9km0.js","assets/PaginaPrimeiroAcesso-CeXymlwP.js","assets/PaginaQuadro-F2tvC6s3.js","assets/PaginaRespostas-DTOJ1RnY.js","assets/SeletorDeArquivos-CGwSEntY.js","assets/SeletorDeTema-D2-ZbKDK.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DFb6XiDZ.js","assets/arrow-right-Douy-9nZ.js","assets/arrow-up-ruM0OMNI.js","assets/bell-ring-CzclvgWV.js","assets/cadeado-C2XZXOJE.js","assets/calendar-days-DMSvylv-.js","assets/check-Do3kjcD9.js","assets/chevron-down-CWYrwkez.js","assets/chevron-right-TsS_DBPz.js","assets/clipboard-list-B1XUmbB1.js","assets/clock-CFS3bnYG.js","assets/consultas-neemXDQL.js","assets/consultorio-DvJNBDT0.js","assets/consultorio-UbJjtNXi.js","assets/copy-ByBJ-GP1.js","assets/credit-card-_FiyAY_H.js","assets/dados-DO5qdd9o.js","assets/dados-Dy5uXNUx.js","assets/dados-JnuePbrR.js","assets/datas-DG_PvKHU.js","assets/download-D6RmAVCP.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Btcc0gHJ.js","assets/erros-CDhn4sB2.js","assets/external-link-OJSUZu70.js","assets/faceId-Nwua3cSP.js","assets/ficha-9xsW7rXA.js","assets/file-text-BAFX1Qjk.js","assets/flask-conical-D6Asnfvm.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BidMiKqO.js","assets/imagem-Cw0ri5E6.js","assets/imagens-JSrodfx4.js","assets/inbox-DpwX2Exg.js","assets/index-CHB_TSAY.js","assets/index-DxOcwR5R.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-CW0NPpWj.js","assets/linkDoPaciente-CpQ5VKX-.js","assets/lock-keyhole-BsyySUJ1.js","assets/message-circle-Be9hoBpm.js","assets/minus-DxrwFHpQ.js","assets/modulo-fJUzNPyb.js","assets/pecas-BdnPSgvw.js","assets/pen-line-D1IWW10A.js","assets/perguntas-Bic1ukDq.js","assets/phone-zmyRRLz_.js","assets/pill-C5Qq09b2.js","assets/plus-BHJn43yY.js","assets/regras-B73oC93-.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-D8vuFHel.js","assets/saude-Dp51tj9N.js","assets/search-BcWuJgPc.js","assets/search-x-BHI2cnBx.js","assets/servidor-BVbCQ24F.js","assets/servidor-D4hONNIY.js","assets/sessao-BFo1akV3.js","assets/share-2-BhPsG1Hw.js","assets/share-BQ_UlzWP.js","assets/shield-check-DwxKlvdW.js","assets/situacao-Duh8mrzp.js","assets/tipos-BjnhuzXN.js","assets/transicao-C3nnH4Su.js","assets/trash-Dh6cjp86.js","assets/ufs-CNOcWzD_.js","assets/user-plus-CsY20SQy.js","assets/user-round-B5sSZShR.js","assets/users-round-BMn4vOKq.js","assets/x-CM_zvzPK.js"];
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
