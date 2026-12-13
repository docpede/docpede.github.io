// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "7e8fe65dca02";
const ARQUIVOS = ["assets/AreaDaEquipe-gaALVvyH.js","assets/Avatar-Be0LVx0J.js","assets/Baloes-DEgrAHcR.js","assets/BioDoMedico-DJadX1Hj.js","assets/BlocoConferir-DNapPM9_.js","assets/CaixaDePresente-CXJdPO3B.js","assets/Campo-CeQ7rKp4.js","assets/CartaoDeAvisos-e0e97UcA.js","assets/Contador-meuS6QLd.js","assets/Etapas-yRNBcUgJ.js","assets/FaixaDaSemana-CqQa6uZr.js","assets/FichaDoPedido-CVmC7P6U.js","assets/Folha-Bu2o6Km3.js","assets/FormularioDaAnamnese-zTBw7fcs.js","assets/InicioDoConsultorio-kPL2Nxxz.js","assets/Interruptor-Oh-JkIZO.js","assets/IrParaOPainel-FF88GdT_.js","assets/MolduraComFoto-as9dNwjM.js","assets/MolduraPainel-E4hpLwh-.js","assets/PaginaAcompanhamento-CCOihK2N.js","assets/PaginaAcompanhar-BO7XBzT8.js","assets/PaginaAgenda-Ce6omUA4.js","assets/PaginaAmostra-bCxVamOP.js","assets/PaginaAnamnese-B5m60S_h.js","assets/PaginaAnamneseGeral-tcbnqvsu.js","assets/PaginaBio-CPZL361-.js","assets/PaginaCadastro-CoxhtP4G.js","assets/PaginaConfiguracoes-DdHylp_J.js","assets/PaginaConvite-CW9i8HGQ.js","assets/PaginaCriarConta-CMYKlKQB.js","assets/PaginaDoMemed-DqJlD504.js","assets/PaginaEntrar-DQIg5QCN.js","assets/PaginaEquipe-BfhilsPk.js","assets/PaginaEsqueciSenha-Mjpmv2Bb.js","assets/PaginaExcluirConta-_U8b30kU.js","assets/PaginaHoje-BMOZg_ym.js","assets/PaginaImprimirFicha-COAH1-0U.js","assets/PaginaInicio-CpCzBntI.js","assets/PaginaInstalar-DzJGFNJI.js","assets/PaginaMarca-Ca0FK8RA.js","assets/PaginaMeuCadastro-D6sOy_3X.js","assets/PaginaMeusPedidos-TIp3twgX.js","assets/PaginaModeloAnamnese-BilVR6b2.js","assets/PaginaNatal-508Kx9OR.js","assets/PaginaNovaEvolucao-BWz36aJ2.js","assets/PaginaNovaSenha-DkAit88w.js","assets/PaginaNovoPedido-2tFpvqM8.js","assets/PaginaPaciente-CboDC1YA.js","assets/PaginaPacientes-DCHnydAO.js","assets/PaginaPedido-aMmp4dIu.js","assets/PaginaPlano-CjC__5-s.js","assets/PaginaPrimeiroAcesso-BDcmQ_vL.js","assets/PaginaQuadro-CF3rJoj7.js","assets/PaginaRecebimentos-CRMy8uPg.js","assets/PaginaRespostas-D1MzZ8Np.js","assets/Pix-OfnjxO6_.js","assets/PrecoDoRemedio-CwC1WgLd.js","assets/Recorte-CiKITQgx.js","assets/Renovacoes-CUqzjwD5.js","assets/SeletorDeArquivos--ioecsoI.js","assets/SeletorDeTema-CtwSnKij.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-CAiLXoK8.js","assets/arrow-right-DNSeYkXf.js","assets/arrow-up-CWN-dYPA.js","assets/bell-ring-CngrUJA3.js","assets/browser-Dj0MFofn.js","assets/busca-Dkau886y.js","assets/cadastroNovo-Cf26xDDz.js","assets/cadeado-BlLEeJkW.js","assets/calendar-check-2-CAJBEyke.js","assets/calendar-days-I7G3BvW4.js","assets/calendar-plus-DCsQ_P_J.js","assets/calendar-sync-C0QqQIIG.js","assets/check-CZa869D5.js","assets/chevron-down-BSIrfpjC.js","assets/chevron-right-BiatfO_5.js","assets/clipboard-list-iWmwOB5i.js","assets/clock-CrxhU59v.js","assets/consultas-D3MdAQJp.js","assets/consultorio-DIo1wNrr.js","assets/consultorio-I9W_bTIl.js","assets/copy-DcK1pOAv.js","assets/credit-card-B4I99Nj4.js","assets/cupom-Dtd27EEb.js","assets/dados-BFz3d3DS.js","assets/dados-BMx7Cd1t.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-Clfkgww-.js","assets/dados-D4wso8eu.js","assets/datas-CWI6KNB4.js","assets/datas-DG_PvKHU.js","assets/documentos-DNrZb4V2.js","assets/download-D9Psu1bL.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bw6evf6C.js","assets/erros-BbF-xp0Y.js","assets/external-link-B7lNHpey.js","assets/faceId-BoCmi3yC.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-uDccHqcq.js","assets/flask-conical-B6NUKg88.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-B40au_h7.js","assets/hoje-o2UoSMqb.js","assets/image-CpuAz33M.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CMcGoYNC.js","assets/index-DtBvMMYF.js","assets/index-PsiBz_y7.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-5-jg89E9.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-BlKq1Ppi.js","assets/linkDoPaciente-Bi6EvT19.js","assets/lock-keyhole-Dbl2uOi2.js","assets/map-pin-MyLR1WeH.js","assets/message-circle-Cb8bUhzr.js","assets/minus--LfeBhgJ.js","assets/modulo-BwUJD3jQ.js","assets/origem-Cz7CGTqC.js","assets/pecas-Ce5gpzfI.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-CD_lm4dK.js","assets/perguntas-Bic1ukDq.js","assets/phone-D1Exi5Yg.js","assets/pill-Cm6E_NHF.js","assets/planos-Ci2bNVZU.js","assets/plus-BFznARul.js","assets/precos-DasnqQ4p.js","assets/presente-Bqn2cO6V.js","assets/rascunho-DcW-Xnbj.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-BF6skbA2.js","assets/saude-D2v3N4qT.js","assets/search-Dz4gNqYm.js","assets/search-x-D7BQoQZC.js","assets/servidor-5SBOKL3e.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CntcNugz.js","assets/sessao-DK25fpUm.js","assets/share-2-B2JbglZc.js","assets/share-KJl7U1W4.js","assets/shield-check-1g2jzKDU.js","assets/situacao-Duh8mrzp.js","assets/src-CfQCG9CH.js","assets/tipos-BjnhuzXN.js","assets/transicao-D1e4Qsjv.js","assets/trash-Dt63ybR7.js","assets/ufs-CNOcWzD_.js","assets/upload-BmHk4gcw.js","assets/user-plus-DZ3o-04k.js","assets/user-round-CBYdDUW4.js","assets/users-round-D3J9xxed.js","assets/wallet-CAy02DBB.js","assets/x-B0UJA4GR.js"];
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
