// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "65fabd7b58fd";
const ARQUIVOS = ["assets/AreaDaEquipe-DGWvUpVX.js","assets/Avatar-1Y95YLBj.js","assets/Baloes-BBkLIXjy.js","assets/BioDoMedico-BZR6fDPU.js","assets/BlocoConferir-B4aC_JhK.js","assets/CaixaDePresente-CwMkUtPo.js","assets/Campo-DciX6PbB.js","assets/CartaoDeAvisos-BAis3E8l.js","assets/CartaoVisual-D5mKjuB3.js","assets/Contador-Bit1IjyB.js","assets/Etapas-D1zw3a0O.js","assets/FaixaDaSemana-CbVVEgtG.js","assets/FichaDoPedido-ocCvbDIL.js","assets/Folha-m9IcAd1r.js","assets/FormularioDaAnamnese-CJWHTyC9.js","assets/IconesDoMenu-B4VPBH7N.js","assets/InicioDoConsultorio-UUnRH8lc.js","assets/Interruptor-R3qBRZbo.js","assets/IrParaOPainel-Dzwf7VFo.js","assets/MolduraComFoto-BcCjfIzc.js","assets/MolduraPainel-tQot0jFN.js","assets/PaginaAcompanhamento-BCcnZxKI.js","assets/PaginaAcompanhar-CD4IpbJw.js","assets/PaginaAgenda-DB7UIZeR.js","assets/PaginaAmostra-CpcD3Tk_.js","assets/PaginaAnamnese-JCGWGAIn.js","assets/PaginaAnamneseGeral-Ds0iDi_Q.js","assets/PaginaAssinar-BZu4C3YJ.js","assets/PaginaBio-Db2g3shb.js","assets/PaginaCadastro-z128V-Cu.js","assets/PaginaConfiguracoes-BNaHEyI9.js","assets/PaginaConvite-BpOSgzvn.js","assets/PaginaCriarConta-nwwrvrnG.js","assets/PaginaDoMemed-B9qdfFHb.js","assets/PaginaEntrar-BP-qMyP6.js","assets/PaginaEquipe-DvzGfoPd.js","assets/PaginaEsqueciSenha-cQWRHXTP.js","assets/PaginaExcluirConta-Cvw4PRZi.js","assets/PaginaHoje-DgCrizAA.js","assets/PaginaImprimirFicha-_SfFN4ji.js","assets/PaginaInicio-CMBaOKG-.js","assets/PaginaInstalar-xKWchcNv.js","assets/PaginaMarca-DmHbRzmw.js","assets/PaginaMeuCadastro-Dzby47CX.js","assets/PaginaMeusPedidos-BEjGU664.js","assets/PaginaModeloAnamnese-B7CuQl6I.js","assets/PaginaNatal-BXCSClte.js","assets/PaginaNovaEvolucao-6SDZpiqY.js","assets/PaginaNovaSenha-DrSrtaK0.js","assets/PaginaNovoPedido-B4jOytk-.js","assets/PaginaPaciente-Ctn-qdWV.js","assets/PaginaPacientes-BrBFo9sa.js","assets/PaginaPedido-CT8BPFPv.js","assets/PaginaPlano-4019A97p.js","assets/PaginaPrimeiroAcesso-BTlyr6me.js","assets/PaginaQuadro-CfbV3bRY.js","assets/PaginaRecebimentos-UxiXOey1.js","assets/PaginaRespostas-nKOrpkhv.js","assets/PrecoDoRemedio-2lXduCLA.js","assets/Recorte-CTb8tRcX.js","assets/Renovacoes-ouyla5LS.js","assets/SeletorDeArquivos-aTriRX0P.js","assets/SeletorDeTema-DvC1ASfP.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-KT5tb0Xu.js","assets/arrow-right-DrkKgqFL.js","assets/arrow-up-xijngPeM.js","assets/bell-ring-CoCgfTiq.js","assets/browser-Dj0MFofn.js","assets/busca-MkdpFUNM.js","assets/cadeado-msE8It6d.js","assets/calendar-check-2-CRjGJ8ds.js","assets/calendar-plus-9R6kydum.js","assets/check-3on9eU7k.js","assets/chevron-down-CV7OJ2e-.js","assets/chevron-right-DWnNdhlt.js","assets/clipboard-list-Cx6HhbEr.js","assets/clock-CNmHoPTo.js","assets/consultas-D3MdAQJp.js","assets/consultorio-AbgTNKW0.js","assets/consultorio-CakLlMsK.js","assets/copy-r6NO4Ges.js","assets/credit-card-z6ht9y8h.js","assets/dados-BFz3d3DS.js","assets/dados-Bq7eSRXn.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-Kt3pBCVn.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-C8NcPkvo.js","assets/documentos-DNrZb4V2.js","assets/download-Cfuh4n0y.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BbjM_q2G.js","assets/erros-BbF-xp0Y.js","assets/external-link-Hv9ziRSm.js","assets/eye-off-YuoRzzXz.js","assets/faceId-CacytYtf.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-DW9SWVG1.js","assets/flask-conical-DTD8X6IE.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-BmJtaJtU.js","assets/guardas-DUb9pnJI.js","assets/hoje-o2UoSMqb.js","assets/image-wsIWzNPb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-CZiItF8H.js","assets/index-CD5e1hEs.js","assets/index-DkMNJj_k.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BxZ2bsVw.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-DYj7jtar.js","assets/linkDoPaciente-DTcwQmiH.js","assets/lock-Kc31d28P.js","assets/lock-keyhole-DFGikl4f.js","assets/map-pin-tjfzdjE6.js","assets/message-circle-5L3k6x-F.js","assets/minus-D62pVkhO.js","assets/modulo-OHTudLcQ.js","assets/origem-B2q1Y_YV.js","assets/pecas-DQjWEnv_.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-DsKtE3oY.js","assets/perguntas-Bic1ukDq.js","assets/phone-BzVit2Bp.js","assets/pill-C894nxkI.js","assets/planos-D7TXMdCM.js","assets/plus-CZeVKo2o.js","assets/precos-DasnqQ4p.js","assets/presente-G3gn0L9l.js","assets/rascunho-Ss68kGEP.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-D2NALSTU.js","assets/rotate-ccw-C0qNURpx.js","assets/saude-D2v3N4qT.js","assets/search-B4eS9MYe.js","assets/search-x-89QRxTLU.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-PtUcajS4.js","assets/servidor-yjHwKPSm.js","assets/sessao-DfVdoPo8.js","assets/share-2-DdII7TYS.js","assets/share-DQekO4Li.js","assets/shield-check-BICaYsjX.js","assets/situacao-Duh8mrzp.js","assets/smartphone-RJLo50em.js","assets/src-sO8j1Nuv.js","assets/tag-C0zgJpRV.js","assets/tipos-BjnhuzXN.js","assets/transicao-DlqFQHgH.js","assets/trash-BeEjw-DH.js","assets/ufs-CNOcWzD_.js","assets/upload-CIKFPdVv.js","assets/user-plus-CgVU1TFC.js","assets/x-pQud5y2g.js"];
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
