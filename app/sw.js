// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "467fbd870f54";
const ARQUIVOS = ["assets/AreaDaEquipe-Cznj3xFi.js","assets/Avatar-P_jDmFnG.js","assets/Baloes-C8m4urTy.js","assets/BioDoMedico-DcYbE5oW.js","assets/BlocoConferir-CWnsaAH7.js","assets/CaixaDePresente-D7xiHela.js","assets/Campo-B7DoWmau.js","assets/CartaoDeAvisos-B-CsTNDk.js","assets/Contador-D2WncfnE.js","assets/Etapas-B8jTRlcS.js","assets/FaixaDaSemana-BW9vMiWD.js","assets/FichaDoPedido-D5qJWN5J.js","assets/Folha-DGhr3xdl.js","assets/FormularioDaAnamnese-BBJ87psk.js","assets/InicioDoConsultorio-CToTarqS.js","assets/Interruptor-DdylEO7r.js","assets/IrParaOPainel-BoxD0pU6.js","assets/MolduraComFoto-BglNxAzA.js","assets/MolduraPainel-uDj9erkt.js","assets/PaginaAcompanhamento-BbNQ_30o.js","assets/PaginaAcompanhar-BuRyVgOf.js","assets/PaginaAgenda-C3WqyiZj.js","assets/PaginaAmostra-BhFnnBhD.js","assets/PaginaAnamnese-CWPl8kvn.js","assets/PaginaAnamneseGeral-BMXd5_Ey.js","assets/PaginaAssinar-u5k24R0V.js","assets/PaginaBio-Cn9T_u8w.js","assets/PaginaCadastro-D2M-KI-I.js","assets/PaginaConfiguracoes-BeEQ6sBF.js","assets/PaginaConvite-CQHYqrUG.js","assets/PaginaCriarConta-B_OFumaH.js","assets/PaginaDoMemed-DRVOpyoY.js","assets/PaginaEntrar-Dg8RgUdV.js","assets/PaginaEquipe-CxxWgd8K.js","assets/PaginaEsqueciSenha-DXk_oz3k.js","assets/PaginaExcluirConta-T_9OPu7v.js","assets/PaginaHoje-C6sUhGKS.js","assets/PaginaImprimirFicha-rt6F-7wC.js","assets/PaginaInicio-DrITLImH.js","assets/PaginaInstalar-BkslWMuY.js","assets/PaginaMarca-BgVT36gz.js","assets/PaginaMeuCadastro-SzXATSBU.js","assets/PaginaMeusPedidos-DEaMR-XD.js","assets/PaginaModeloAnamnese-DxjV1A51.js","assets/PaginaNatal-DtMW6JqX.js","assets/PaginaNovaEvolucao-igJVC6-2.js","assets/PaginaNovaSenha-BIC_hZ6l.js","assets/PaginaNovoPedido-DF3RThUE.js","assets/PaginaPaciente-rnGOmeOt.js","assets/PaginaPacientes-CMPoRq1F.js","assets/PaginaPedido-CGaPmhXj.js","assets/PaginaPlano-CFZtYTeB.js","assets/PaginaPrimeiroAcesso-DBa3kuef.js","assets/PaginaQuadro-BV0PO6Ij.js","assets/PaginaRecebimentos-CPs0ovGf.js","assets/PaginaRespostas-BoktJFG0.js","assets/Pix-BSJF4xfi.js","assets/PrecoDoRemedio-DAguDu-f.js","assets/Recorte-Co20sRrO.js","assets/Renovacoes-C7o-QnEw.js","assets/SeletorDeArquivos-Bly7aWLR.js","assets/SeletorDeTema-lXEoewkY.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-XLIdqmNf.js","assets/arrow-right-zvX5BSE7.js","assets/arrow-up-BhqED8m2.js","assets/bell-ring-B5KQJVbl.js","assets/browser-Dj0MFofn.js","assets/busca-yyOhktl8.js","assets/cadeado-CLNOMieB.js","assets/calendar-check-2-CrJhLUie.js","assets/calendar-plus-Bjvd2nNn.js","assets/check-DXaQNb3M.js","assets/chevron-down-Bu1Tc2up.js","assets/chevron-right-JV5cnFsY.js","assets/clipboard-list-B7oKf4dI.js","assets/clock-BcpNeR9J.js","assets/consultas-D3MdAQJp.js","assets/consultorio-Ckk8qqLH.js","assets/consultorio-e4ZRtaGy.js","assets/copy-BDhcuotH.js","assets/credit-card-DpzvJYcv.js","assets/dados-BFz3d3DS.js","assets/dados-BdsgRItA.js","assets/dados-By0BUKtO.js","assets/dados-C4HIiLeT.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-C8NcPkvo.js","assets/documentos-DNrZb4V2.js","assets/download-EjXIj0b5.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CPKGpy4J.js","assets/erros-BbF-xp0Y.js","assets/external-link-r-tLzZQv.js","assets/eye-off-2BUP5ZeI.js","assets/faceId-BpcqBWpJ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-BbPKitv5.js","assets/flask-conical-DHc63XZg.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-BZdwZg6r.js","assets/guardas-DS4zhzxX.js","assets/hoje-o2UoSMqb.js","assets/image-DTo0K-7s.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Bvof_3iv.js","assets/index-Cd8OEbrP.js","assets/index-DFDLXQKv.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DCnHGIeE.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-DitpbgLy.js","assets/linkDoPaciente-BJWDz9lE.js","assets/lock-keyhole-BQorknkf.js","assets/map-pin-D7Jp48WI.js","assets/message-circle-CzuujiJP.js","assets/minus-CmIrr19X.js","assets/modulo-zZzjgH89.js","assets/origem-B2q1Y_YV.js","assets/pecas-652W61IG.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-BbS71Geq.js","assets/perguntas-Bic1ukDq.js","assets/phone-B1t5p5u2.js","assets/pill-CwD4aIdc.js","assets/planos-D7TXMdCM.js","assets/plus-Cd_hcGUw.js","assets/precos-DasnqQ4p.js","assets/presente-BEJEoQ4A.js","assets/rascunho-DPc-_Wc1.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CUR2ifuH.js","assets/rotate-ccw-BENw07kP.js","assets/saude-D2v3N4qT.js","assets/search-1W3fpIIv.js","assets/search-x-2LfrUBSE.js","assets/servidor-3Fmd65DR.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BmIqVgRj.js","assets/sessao-_AiymNGR.js","assets/share-2-DS7HMVCy.js","assets/share-BH7Ve-GE.js","assets/shield-check-D1IHYKIC.js","assets/situacao-Duh8mrzp.js","assets/smartphone-B51EoxG1.js","assets/src-Bezl9Ndw.js","assets/tag-Dqg8ryC0.js","assets/tipos-BjnhuzXN.js","assets/transicao-Bj7NEeNL.js","assets/trash-FUYAhLkz.js","assets/ufs-CNOcWzD_.js","assets/upload-CKH_vdWs.js","assets/user-plus-Ycr759kn.js","assets/x-BjbWv-fX.js"];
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
