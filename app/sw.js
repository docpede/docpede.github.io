// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "517f7e847cde";
const ARQUIVOS = ["assets/AreaDaEquipe-B1pVkq2c.js","assets/Avatar-CTQNBAYP.js","assets/Baloes-CHS4cxag.js","assets/BioDoMedico-BGtRMeqT.js","assets/BlocoConferir-ByPPxNnL.js","assets/CaixaDePresente-DWgLTt4O.js","assets/Campo-DLutWuft.js","assets/CartaoDeAvisos-Bra2i-xI.js","assets/Contador-CkNhbO4z.js","assets/Etapas-SjKQGVY1.js","assets/FaixaDaSemana-CO8bdQv0.js","assets/FichaDoPedido-CbvGweJx.js","assets/Folha-DMWi6_lk.js","assets/FormularioDaAnamnese-CMYG29Ln.js","assets/InicioDoConsultorio-DMF0zeit.js","assets/Interruptor-ByI8DxkW.js","assets/IrParaOPainel-DfYHu3uU.js","assets/MolduraComFoto-TcC6jkPG.js","assets/MolduraPainel-B3sOstSJ.js","assets/PaginaAcompanhamento-DRP4JFeW.js","assets/PaginaAcompanhar-CMAVyv18.js","assets/PaginaAgenda-PKwkXJeR.js","assets/PaginaAmostra-OuByXPbx.js","assets/PaginaAnamnese-OeCDUTbw.js","assets/PaginaAnamneseGeral-O8OifPdO.js","assets/PaginaBio-N1jZSdZI.js","assets/PaginaCadastro-BSTb8BcL.js","assets/PaginaConfiguracoes-BE6hQVDy.js","assets/PaginaConvite-549okfIc.js","assets/PaginaCriarConta-CvsxyZoQ.js","assets/PaginaDoMemed-yOwnzZSv.js","assets/PaginaEntrar-xkpb1coZ.js","assets/PaginaEquipe-DYdfrSvS.js","assets/PaginaEsqueciSenha-C2NBPJ0z.js","assets/PaginaExcluirConta-Dlyki7TV.js","assets/PaginaHoje-DswqOz7a.js","assets/PaginaImprimirFicha-_8cXOmxl.js","assets/PaginaInicio-BiE4uvaQ.js","assets/PaginaInstalar-DkDb9uXx.js","assets/PaginaMarca-BVRMLqnn.js","assets/PaginaMeuCadastro-BtdQgAR3.js","assets/PaginaMeusPedidos-CF-L6EBp.js","assets/PaginaModeloAnamnese-i7xrMN8c.js","assets/PaginaNatal-BS1SEFP1.js","assets/PaginaNovaEvolucao-7Ps11zL_.js","assets/PaginaNovaSenha-DirK8VjZ.js","assets/PaginaNovoPedido-DIRyPfPC.js","assets/PaginaPaciente-ihdyHngN.js","assets/PaginaPacientes-3oTkSjfp.js","assets/PaginaPedido-B_W169Wv.js","assets/PaginaPlano-BDhnBORr.js","assets/PaginaPrimeiroAcesso-CdqtwXl1.js","assets/PaginaQuadro-e1NxwGgf.js","assets/PaginaRecebimentos-h9vHz22v.js","assets/PaginaRespostas-CXc48juz.js","assets/Pix-DefuwEYn.js","assets/PrecoDoRemedio-BEr3nVox.js","assets/Recorte-DhrmsX1P.js","assets/Renovacoes-DE25DGLa.js","assets/SeletorDeArquivos-DkRH247M.js","assets/SeletorDeTema-Dn1YE12_.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-DB18wIJg.js","assets/arrow-right-DfUAZY0R.js","assets/arrow-up-d5Nt6G9L.js","assets/bell-ring-DXDVZEp8.js","assets/browser-Dj0MFofn.js","assets/busca-CS9WzQrP.js","assets/cadastroNovo-Cf26xDDz.js","assets/cadeado-BeFpK3VD.js","assets/calendar-check-2-CZSnqmMr.js","assets/calendar-days-B2KW1wPd.js","assets/calendar-plus-Bp53Xhzn.js","assets/calendar-sync-4VyRQxcJ.js","assets/check-6MJFBnLy.js","assets/chevron-down-ku6m6HG6.js","assets/chevron-right-BZtlxkyO.js","assets/clipboard-list-D4l6zQ0R.js","assets/clock-BWLcttfN.js","assets/consultas-D3MdAQJp.js","assets/consultorio-D229c-ND.js","assets/consultorio-DYX8plPK.js","assets/copy-D-Z1HrrB.js","assets/credit-card-CxPC1_7h.js","assets/cupom-Dtd27EEb.js","assets/dados-BFz3d3DS.js","assets/dados-B_gfoGXk.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-D373fvqs.js","assets/dados-D4wso8eu.js","assets/datas-BvlSwblk.js","assets/datas-DG_PvKHU.js","assets/documentos-DNrZb4V2.js","assets/download-D-JuMZ_x.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BFH3QnqJ.js","assets/erros-BbF-xp0Y.js","assets/external-link-5vlgfJ2n.js","assets/faceId-CiMuQ91L.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-Dk-ikj46.js","assets/flask-conical-C_BjyBNk.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-C-VMqq-u.js","assets/hoje-o2UoSMqb.js","assets/image-D5m5LiGE.js","assets/imagem-Cw0ri5E6.js","assets/inbox-BF63_BZJ.js","assets/index-DuZIYRjl.js","assets/index-PsiBz_y7.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DWTPoCbM.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dd5eaYk2.js","assets/linkDoPaciente-DOSymNY6.js","assets/lock-keyhole-QkACwuLw.js","assets/map-pin-OvIA7-Rb.js","assets/message-circle-IXdr3xOJ.js","assets/minus-CQCeYCq3.js","assets/modulo-C5p9zprv.js","assets/origem-Cz7CGTqC.js","assets/pecas-DNNBM3gu.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-BHuowLtr.js","assets/perguntas-Bic1ukDq.js","assets/phone-cJDfAvhF.js","assets/pill-Duw6_q7L.js","assets/planos-Ci2bNVZU.js","assets/plus-B2Qiqxmi.js","assets/precos-DasnqQ4p.js","assets/presente-DbqCUljY.js","assets/rascunho-C8xrwzr1.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-YXb6VIpN.js","assets/saude-D2v3N4qT.js","assets/search-CkJ_w8Rn.js","assets/search-x-BVi42rhN.js","assets/servidor-B5DJkXqU.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-DbggW1Al.js","assets/sessao-DpG6hG7E.js","assets/share-2-C0o7qd8g.js","assets/share-DGaph4u9.js","assets/shield-check-CXWdGkyl.js","assets/situacao-Duh8mrzp.js","assets/src-Bs1yG1Fz.js","assets/tipos-BjnhuzXN.js","assets/transicao-B-EG25hL.js","assets/trash-nLwlJa0i.js","assets/ufs-CNOcWzD_.js","assets/upload-B6qOifzG.js","assets/user-plus-BNZDD7f_.js","assets/user-round-CG2E6WaK.js","assets/users-round-C6ICOOE0.js","assets/wallet-B85U5yk4.js","assets/x-Dx6Y2inV.js"];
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
