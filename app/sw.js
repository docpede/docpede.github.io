// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "df9604595987";
const ARQUIVOS = ["assets/AreaDaEquipe-gydkdxan.js","assets/Avatar-D_AqmZuj.js","assets/BioDoMedico-CRDxMAEW.js","assets/BlocoConferir-O9XHZGg2.js","assets/Campo-CdoOFEOX.js","assets/CampoRemedio-B_pFJk-j.js","assets/CartaoDeAvisos-BP5akQrp.js","assets/Contador-B4Zn7liy.js","assets/Etapas-cN-k0rQB.js","assets/FaixaDaSemana-DthrHA_b.js","assets/FichaDoPedido-CA98yV7f.js","assets/Folha-B9mmwWQx.js","assets/FormularioDaAnamnese-DIqNAY88.js","assets/InicioDoConsultorio-y8WicK9k.js","assets/Interruptor-ps2_jrtS.js","assets/MolduraComFoto-BJrTrciM.js","assets/MolduraPainel-JTXRnhmu.js","assets/PaginaAcompanhar-XGXfTWLh.js","assets/PaginaAgenda-B_qUgrRo.js","assets/PaginaAmostra-DYT2h86E.js","assets/PaginaAnamnese-CLqpUpqm.js","assets/PaginaAnamneseGeral-9S9ljR8p.js","assets/PaginaBio-oEeS08F_.js","assets/PaginaCadastro-3xQ6XfuK.js","assets/PaginaConfiguracoes-_Aj-Fp3s.js","assets/PaginaConvite-AuMcGd40.js","assets/PaginaCriarConta-D3Isk4wt.js","assets/PaginaEntrar-DTUaZJyY.js","assets/PaginaEquipe-B1YGVhdz.js","assets/PaginaEsqueciSenha-CVM6DOIA.js","assets/PaginaExcluirConta-qwGQ_ZyF.js","assets/PaginaHoje-DPOlHPK0.js","assets/PaginaImprimirFicha-ZI72LFWE.js","assets/PaginaInicio-DtwLUB-R.js","assets/PaginaInstalar-BWxsGYBh.js","assets/PaginaMarca-DxPOUoPA.js","assets/PaginaMeuCadastro-Cn9hpY-9.js","assets/PaginaMeusPedidos-a7pY8T4O.js","assets/PaginaModeloAnamnese-CGa8lQ99.js","assets/PaginaNovaSenha-BIVG6dvC.js","assets/PaginaNovoPedido-BCNe7fbw.js","assets/PaginaPaciente-Dk9l4E89.js","assets/PaginaPacientes-UoqwIfs3.js","assets/PaginaPedido-CX5UfoNn.js","assets/PaginaPlano-COTKKln-.js","assets/PaginaPrimeiroAcesso-ChmQzVYW.js","assets/PaginaQuadro-D9P6TZdi.js","assets/PaginaRecebimentos-B25uOc7w.js","assets/PaginaRespostas-SF4rfBRD.js","assets/Pix-DnRx3fqy.js","assets/Recorte-Ck34hjCT.js","assets/SeletorDeArquivos-Bgsqx_Yb.js","assets/SeletorDeTema-CsMTg6fD.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-C5W1sTTA.js","assets/arrow-right-BXTfBEX1.js","assets/arrow-up-B0GNKQIh.js","assets/bell-ring-BUmzGHCt.js","assets/busca-DECBTPy1.js","assets/cadeado--B7sHQ8k.js","assets/calendar-days-CohbZjZr.js","assets/check-C-F9_-C8.js","assets/chevron-down-BjGD2UvD.js","assets/chevron-right-Bl53YhN3.js","assets/clipboard-list-CfCN6AMo.js","assets/clock-CmbNmR2T.js","assets/consultas-D3MdAQJp.js","assets/consultorio-DsQZHjI4.js","assets/consultorio-DsUU3He-.js","assets/copy-D5aubnlb.js","assets/credit-card-Bjm_7XFH.js","assets/dados-Bznx8lWe.js","assets/dados-C8rREq9C.js","assets/dados-iZ7JFnng.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/download-jzvqW1Ym.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BivJ7f7z.js","assets/erros-BbF-xp0Y.js","assets/external-link-D8wYSqfe.js","assets/faceId-DwUBC9Gv.js","assets/ficha-CRUBQHz7.js","assets/file-text-O1A-zpQG.js","assets/flask-conical-BK-FDMtD.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-Dw2uMGjW.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-BCyXIFBD.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BbUdgrdh.js","assets/index-B1qdvK53.css","assets/index-Cjyau4A7.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-B9V6aMHw.js","assets/linkDoPaciente-BHtGlqy5.js","assets/lock-keyhole-DKeKAdYu.js","assets/message-circle-I7_fU3h-.js","assets/minus-DM8Mflpo.js","assets/modulo-oKkXdXZB.js","assets/pecas-BMqH5I3l.js","assets/pen-line-Cxl7Kulq.js","assets/perguntas-Bic1ukDq.js","assets/phone-CVRQk8cx.js","assets/pill-DtPO6Q7b.js","assets/planos-BTZhA36y.js","assets/plus-Cr6ZN-vY.js","assets/regras-CKUUJ0Lu.js","assets/regras-do-pedido-ZHZRGvfa.js","assets/remedios-ColipOB_.js","assets/rotate-ccw-DvYdjEUa.js","assets/saude-BaqmvvTb.js","assets/search-UNFJiC2q.js","assets/search-x-BrLj2xIE.js","assets/servidor-3erWkEMR.js","assets/servidor-BE1pm84l.js","assets/servidor-BEmjrekW.js","assets/sessao-BjgozxFY.js","assets/share-2-qaS-l4So.js","assets/share-Tqzj-vmu.js","assets/shield-check-ueQSLslY.js","assets/situacao-Duh8mrzp.js","assets/src-CSI3xSTt.js","assets/tipos-BjnhuzXN.js","assets/transicao-CtDp7NgD.js","assets/trash-ChKbKDyz.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BEJEMurl.js","assets/user-round-w8pH-7kp.js","assets/users-round-DT3ET5Ui.js","assets/x-B0jZYS2j.js"];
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
