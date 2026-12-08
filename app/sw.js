// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "27ce1981d964";
const ARQUIVOS = ["assets/AreaDaEquipe-BjO7GW6h.js","assets/Avatar-DP2GGm1a.js","assets/Baloes-CnX853Dz.js","assets/BioDoMedico-DzkYny1o.js","assets/BlocoConferir-FjUgxYiN.js","assets/Campo-DDrh1Fh6.js","assets/CampoRemedio-DP16B0lq.js","assets/CartaoDeAvisos-dk3ATiZ4.js","assets/Contador-BtgzHf1o.js","assets/Etapas-C4_mdH0c.js","assets/FaixaDaSemana-BpZLJiZj.js","assets/FichaDoPedido-DeEfeZGX.js","assets/Folha-Cn8QY15I.js","assets/FormularioDaAnamnese-CnzVUS4U.js","assets/InicioDoConsultorio-CPzQE37N.js","assets/Interruptor-8P1j5EXU.js","assets/MolduraComFoto-Ca6k_zC0.js","assets/MolduraPainel-BFNndlJ8.js","assets/PaginaAcompanhar-D7P9B2vy.js","assets/PaginaAgenda-DABpJVZ_.js","assets/PaginaAmostra-BdOtVW8o.js","assets/PaginaAnamnese-CxgQjgN4.js","assets/PaginaAnamneseGeral-B4JPwvuI.js","assets/PaginaBio-B9gVUzVV.js","assets/PaginaCadastro-BTZVcdWG.js","assets/PaginaConfiguracoes-D-8f6cVp.js","assets/PaginaConvite-CHketdvk.js","assets/PaginaCriarConta-BkgAG1N1.js","assets/PaginaDoMemed-DZx35m2T.js","assets/PaginaEntrar-CsjFJKTA.js","assets/PaginaEquipe-B3t3zi2P.js","assets/PaginaEsqueciSenha-D0f3MPFj.js","assets/PaginaExcluirConta-vALDPut8.js","assets/PaginaHoje-COr9oB1-.js","assets/PaginaImprimirFicha-CBu_8bZw.js","assets/PaginaInicio-BzV5h1qo.js","assets/PaginaInstalar-R3pG9heP.js","assets/PaginaMarca-BeWy-y8_.js","assets/PaginaMeuCadastro-C-J0sc96.js","assets/PaginaMeusPedidos-BHvneOD0.js","assets/PaginaModeloAnamnese-DGg61dc8.js","assets/PaginaNovaEvolucao-BT2T6Nx4.js","assets/PaginaNovaSenha-ezuKnmMa.js","assets/PaginaNovoPedido-DaVqH0gP.js","assets/PaginaPaciente-DvC_BBn8.js","assets/PaginaPacientes-BQf2HM0f.js","assets/PaginaPedido-Cj0yBpO5.js","assets/PaginaPlano-Dxa3IfMD.js","assets/PaginaPrimeiroAcesso-o5Nrs88Z.js","assets/PaginaQuadro-vb24nzVR.js","assets/PaginaRecebimentos-MXpzrr8i.js","assets/PaginaRespostas-B2lP0YC1.js","assets/Pix-CDvwa9gY.js","assets/PrecoDoRemedio-CqPP6Fiy.js","assets/Recorte-DVthOYeA.js","assets/Renovacoes-D2k_8LM0.js","assets/SeletorDeArquivos-Dx7tX6xM.js","assets/SeletorDeTema-Cz9aAlkZ.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DyGX5HEV.js","assets/arrow-right-Q9zFnwhM.js","assets/arrow-up-Bh-EpqFp.js","assets/bell-ring-BTLizI0z.js","assets/busca-CCIu2C85.js","assets/cadeado-aAShdGfx.js","assets/calendar-days-DlXZ7xNc.js","assets/calendar-plus-DOYKFSLF.js","assets/check-D_AkEaOz.js","assets/chevron-down-CNvVbPNU.js","assets/chevron-right-Djrd4uuO.js","assets/clipboard-list-pXM__Fvw.js","assets/clock-B-0RExc1.js","assets/consultas-D3MdAQJp.js","assets/consultorio-C1yo3CHp.js","assets/consultorio-CLFmv25q.js","assets/copy-Dg0Z9-UE.js","assets/credit-card-CmnVTfaS.js","assets/dados-CmsdtoVU.js","assets/dados-D1u6lilK.js","assets/dados-Djel75VV.js","assets/dados-DtGV0X1c.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-BgyOgdKc.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BJ3U5sEV.js","assets/erros-BbF-xp0Y.js","assets/external-link-36YUxPlG.js","assets/faceId-7ADIKo8n.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CGZRh3IM.js","assets/file-text-otf_2oGD.js","assets/flask-conical-TA1Cu8yy.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-B1I0jgB1.js","assets/imagem-Cw0ri5E6.js","assets/inbox-D-n_KHzI.js","assets/index-CYJqe21I.css","assets/index-DNDhu_dZ.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B9ywrZ81.js","assets/linkDoPaciente-CH7P6BRH.js","assets/lock-keyhole-BYbAQcvX.js","assets/map-pin-b8JIt0yz.js","assets/message-circle-ToX_zyII.js","assets/minus-CIe_rmXm.js","assets/modulo-2ubbwecj.js","assets/pecas-BAxxs_4R.js","assets/pen-line-fjl9OCad.js","assets/perguntas-Bic1ukDq.js","assets/phone-cBrq7fZc.js","assets/pill-DtBgj1yj.js","assets/planos-DlD7JrO1.js","assets/plus-BKutjHti.js","assets/rascunho-DNpoHrxE.js","assets/regras-Cgw5QmYi.js","assets/regras-do-pedido-BEsREczf.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-B6ibeW4C.js","assets/saude-CJHN6lOM.js","assets/search-D2RzFiXf.js","assets/search-x-DvSNcOpI.js","assets/servidor-BBZ8KbNu.js","assets/servidor-BSy8Qn2z.js","assets/servidor-Bc2ZLd6z.js","assets/sessao-DURswv2H.js","assets/share-2-BhiYVjdJ.js","assets/share-DwquNx7a.js","assets/shield-check-DAao1DZE.js","assets/situacao-Duh8mrzp.js","assets/src-BNiG_vPp.js","assets/tipos-BjnhuzXN.js","assets/transicao-zdzked_z.js","assets/trash-otPAmGSI.js","assets/ufs-CNOcWzD_.js","assets/user-plus-D9-lvoaO.js","assets/user-round-Bsk8Lr12.js","assets/users-round-BBQE1ijI.js","assets/x-heqFaD6P.js"];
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
