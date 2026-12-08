// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "115487ae74a8";
const ARQUIVOS = ["assets/AreaDaEquipe-C6JemiP6.js","assets/Avatar-SqU5uJxg.js","assets/BioDoMedico-7BRem-eI.js","assets/BlocoConferir-BkEPa9n7.js","assets/Campo-BVwpEDAv.js","assets/CampoRemedio-Ce73RfHR.js","assets/CartaoDeAvisos-Baylwvnv.js","assets/Contador-BRXdjLQ3.js","assets/Etapas-DgCed5Ch.js","assets/FaixaDaSemana-DGvnDdHy.js","assets/FichaDoPedido-CzA-N8WW.js","assets/Folha-DnHLPoQI.js","assets/FormularioDaAnamnese-CBK2N5yA.js","assets/InicioDoConsultorio-BuGID8-8.js","assets/Interruptor-CaOpkZvI.js","assets/MolduraComFoto-DsiViK7W.js","assets/MolduraPainel-F8apyxjN.js","assets/PaginaAcompanhar-CRBL4MO5.js","assets/PaginaAgenda-Dorm_nZi.js","assets/PaginaAmostra-DcUik6jx.js","assets/PaginaAnamnese-DBBRRo9o.js","assets/PaginaAnamneseGeral-DgJviYS3.js","assets/PaginaBio-BbosAdqs.js","assets/PaginaCadastro-CGKjSnqd.js","assets/PaginaConfiguracoes-CHQ5sC-B.js","assets/PaginaConvite-YDPh43DV.js","assets/PaginaCriarConta-CLCU1e_B.js","assets/PaginaDoMemed-B-C8SHy4.js","assets/PaginaEntrar-CP49M5CD.js","assets/PaginaEquipe-BZ3Ntt5Y.js","assets/PaginaEsqueciSenha-BrYCBWxY.js","assets/PaginaExcluirConta-Bg9Tx-SY.js","assets/PaginaHoje-DQj0dtTI.js","assets/PaginaImprimirFicha-Rr0PkGcZ.js","assets/PaginaInicio-Ihhxdmzz.js","assets/PaginaInstalar-DBCKtbmq.js","assets/PaginaMarca-HbvcTEm2.js","assets/PaginaMeuCadastro-9XFZsWq3.js","assets/PaginaMeusPedidos-D_8_Tryu.js","assets/PaginaModeloAnamnese-CEHieSBy.js","assets/PaginaNovaEvolucao-va-A3Wxi.js","assets/PaginaNovaSenha-CIOqE98j.js","assets/PaginaNovoPedido-Cj-0rTr_.js","assets/PaginaPaciente-CqX9pNry.js","assets/PaginaPacientes-GACayXA_.js","assets/PaginaPedido-D-98tu_5.js","assets/PaginaPlano-szDh2uEf.js","assets/PaginaPrimeiroAcesso-z7RVX297.js","assets/PaginaQuadro-CUxn-Abs.js","assets/PaginaRecebimentos-CORF3WpZ.js","assets/PaginaRespostas-Bv6mwgn4.js","assets/Pix-DpwmAJQ9.js","assets/Recorte-DpFQ9NND.js","assets/SeletorDeArquivos-BNZL11yo.js","assets/SeletorDeTema-CgH_A6Sz.js","assets/anamnese-DcJodR5s.js","assets/arrow-left-DtaZ6ZYv.js","assets/arrow-right-DoxwW_5_.js","assets/arrow-up-S1VHzJh_.js","assets/bell-ring-CKzO1yyC.js","assets/busca-DMVDa8d_.js","assets/cadeado-olnJBX25.js","assets/calendar-days-DIlqdvxr.js","assets/check-BHM-hxKX.js","assets/chevron-down-BwJdq_yY.js","assets/chevron-right-Bl8YzYsQ.js","assets/clipboard-list-CsbAVUxo.js","assets/clock-BXGqHUC8.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BJuTVfQr.js","assets/consultorio-DIQle_5w.js","assets/copy-r522yQ5e.js","assets/credit-card-eyYkzdQR.js","assets/dados-Bznx8lWe.js","assets/dados-C204sCia.js","assets/dados-CFV5xGnL.js","assets/dados-D1u6lilK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-D16U2BDR.js","assets/download-CModW1Wh.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-bMJk2x0T.js","assets/erros-BbF-xp0Y.js","assets/external-link-Beg2xE4L.js","assets/faceId-Dui7r2CV.js","assets/ficha-BJxNkrg9.js","assets/file-text-B7idDo_v.js","assets/flask-conical-17H83WBg.js","assets/formatos-BtBqghzE.js","assets/formatos-Ci7J4nY_.js","assets/formulario-CRVaqI19.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-Cn8HeAm4.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DXSS0xWj.js","assets/index-CGccgVgq.js","assets/index-sUfik3Vu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-KzyoeSzj.js","assets/linkDoPaciente-CaiInrr-.js","assets/lock-keyhole-qthX8gZL.js","assets/map-pin-DIfuKcCJ.js","assets/message-circle-BCvG-nd4.js","assets/minus-Cey53kQw.js","assets/modulo-BJ7XaRx0.js","assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","assets/pecas-D1DBcQho.js","assets/pen-line-GnER3ElV.js","assets/perguntas-Bic1ukDq.js","assets/phone-DvJ6UDuG.js","assets/pill-Bes2vK06.js","assets/planos-DlD7JrO1.js","assets/plus-CGU73N_D.js","assets/regras-DfGgYIg6.js","assets/regras-Dtkp0m0S.js","assets/regras-do-pedido-BEsREczf.js","assets/remedios-ColipOB_.js","assets/resumo-B4TpitdH.js","assets/rotate-ccw-BUeuko9T.js","assets/saude-eip0VQNf.js","assets/search-DY4FlS49.js","assets/search-x-B7N5A5xN.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-C3zFYvvJ.js","assets/servidor-nPBk-NQh.js","assets/sessao-oPFm7V9O.js","assets/share-2-9REwDctp.js","assets/share-HnTVtQfp.js","assets/shield-check-CBQTYB-W.js","assets/situacao-Duh8mrzp.js","assets/src-BvKwJlzg.js","assets/tipos-BjnhuzXN.js","assets/transicao-DVCViDDl.js","assets/trash-BcqvbAxq.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DbjyzcIS.js","assets/user-round-7rBjMsZd.js","assets/users-round-BGzL4yzg.js","assets/x-DevCu07c.js"];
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
