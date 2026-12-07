// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "50688bd8b308";
const ARQUIVOS = ["assets/AreaDaEquipe-DR8MjuyJ.js","assets/Avatar-DOdgwdoC.js","assets/BioDoMedico-yRIODobE.js","assets/BlocoConferir-B9Wak7nK.js","assets/Campo-CRMxsJEV.js","assets/CampoRemedio-DTSrUlqQ.js","assets/CartaoDeAvisos-BMme9fbK.js","assets/Contador-C2dHv_im.js","assets/Etapas-YsPjKWOk.js","assets/FaixaDaSemana-UaaGco1S.js","assets/FichaDoPedido-DM8ajDtB.js","assets/Folha-BsKEeufi.js","assets/FormularioDaAnamnese-h9lgdUic.js","assets/InicioDoConsultorio-DW4Vc4b8.js","assets/Interruptor-hy5z9tkT.js","assets/MolduraComFoto-C2ZEbr4q.js","assets/MolduraPainel-Ch0Qkfep.js","assets/PaginaAcompanhar-DRtIZ6SU.js","assets/PaginaAgenda-Cfdc_YMo.js","assets/PaginaAmostra-ISPVZoBp.js","assets/PaginaAnamnese-RXfLKid6.js","assets/PaginaAnamneseGeral-Ckto77x6.js","assets/PaginaBio-xmR32KCZ.js","assets/PaginaCadastro-B5Q796hm.js","assets/PaginaConfiguracoes-pLiq2cni.js","assets/PaginaConvite-Tup5UaXT.js","assets/PaginaCriarConta-BfJjCkym.js","assets/PaginaEntrar-BsGmBIjO.js","assets/PaginaEquipe-0aIf1LYi.js","assets/PaginaEsqueciSenha-BgTIB7YH.js","assets/PaginaExcluirConta-CkhlpsIt.js","assets/PaginaHoje-vZQ8KukG.js","assets/PaginaImprimirFicha-DZLBsdhs.js","assets/PaginaInicio-BMBUDToI.js","assets/PaginaInstalar-CEAauGfw.js","assets/PaginaMarca-Bcuy-T0p.js","assets/PaginaMeuCadastro-CdarLrDf.js","assets/PaginaMeusPedidos-HmAVGg4q.js","assets/PaginaModeloAnamnese-OEYUiAO8.js","assets/PaginaNovaSenha-Bh_A_r0j.js","assets/PaginaNovoPedido-290eGo-W.js","assets/PaginaPaciente-zKkrRcVv.js","assets/PaginaPacientes-3HOZZ98-.js","assets/PaginaPedido-CIoGXBkW.js","assets/PaginaPlano-Cqx5vZ-p.js","assets/PaginaPrimeiroAcesso-8yZyOF7x.js","assets/PaginaQuadro-DmSirajR.js","assets/PaginaRecebimentos-BCNDU8sJ.js","assets/PaginaRespostas-HCiReK66.js","assets/Pix-Brc97NHL.js","assets/Recorte-UhanWwOS.js","assets/SeletorDeArquivos-DTvr1EMo.js","assets/SeletorDeTema-CGsvfl47.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-45mtixmp.js","assets/arrow-right-Dyg-Rvdc.js","assets/arrow-up-D2tISmdU.js","assets/bell-ring-7Z2SeczG.js","assets/busca-BdwUkJGv.js","assets/cadeado-Kbm5fpY_.js","assets/calendar-days-BPIj0xZ7.js","assets/check-DjniRzSy.js","assets/chevron-down-BaPOMy3F.js","assets/chevron-right-ruhq1arO.js","assets/clipboard-list-D4Bf15nM.js","assets/clock-CIDHFz_O.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Cv_4MsWm.js","assets/consultorio-JL6CS3S4.js","assets/copy-BioAdtEw.js","assets/credit-card-B24BVF8Q.js","assets/dados-7QqIUdM_.js","assets/dados-Bznx8lWe.js","assets/dados-iZ7JFnng.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-COrkfKj4.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C6kAsw8P.js","assets/erros-BbF-xp0Y.js","assets/external-link-De1y6uy8.js","assets/faceId-DsepUBqj.js","assets/ficha-CRUBQHz7.js","assets/file-text-BxZgBGGv.js","assets/flask-conical-BofhFrzs.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-RVC45Iit.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BYy1iVvO.js","assets/index-1N6GlYNn.css","assets/index-Kl9kC_cw.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-D3PBzEym.js","assets/linkDoPaciente-D2MaBywQ.js","assets/lock-keyhole-Ee_nvxy0.js","assets/message-circle-BTBnjSc3.js","assets/minus-B3KCN1HX.js","assets/modulo-DfTHD9lI.js","assets/pecas-AWU2NA_X.js","assets/pen-line-BP03C8E7.js","assets/perguntas-Bic1ukDq.js","assets/phone-D6C6NKs6.js","assets/pill-6aaLB4C2.js","assets/planos-DlD7JrO1.js","assets/plus-ZkUd031-.js","assets/regras-CKUUJ0Lu.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-gUHQ3AGq.js","assets/saude-BaqmvvTb.js","assets/search-DnW-Xs1G.js","assets/search-x-DZ30ja91.js","assets/servidor-3erWkEMR.js","assets/servidor-BWgBLTfF.js","assets/servidor-DIkKkcFe.js","assets/sessao-ojklaUlQ.js","assets/share-2-kSD6r8F5.js","assets/share-D7NBxW39.js","assets/shield-check-CzM2jEln.js","assets/situacao-Duh8mrzp.js","assets/src-gRzP_saC.js","assets/tipos-BjnhuzXN.js","assets/transicao-BgUMXEeM.js","assets/trash-Dr85lTim.js","assets/ufs-CNOcWzD_.js","assets/user-plus-Cay7VBN_.js","assets/user-round-C6UjOlEq.js","assets/users-round-DvX7dc9T.js","assets/x-DXet9T9n.js"];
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
