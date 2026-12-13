// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "18cb88e7bb5e";
const ARQUIVOS = ["assets/AreaDaEquipe-DPzD3ee2.js","assets/Avatar-C50OLABQ.js","assets/Baloes-BbQ6bIuk.js","assets/BioDoMedico-Bp-Xj9Un.js","assets/BlocoConferir-B_mTxmw9.js","assets/CaixaDePresente-DH4e2ZEO.js","assets/Campo-CDaspkfo.js","assets/CampoRemedio-Cok1Og2e.js","assets/CartaoDeAvisos-Cv5PBLCl.js","assets/Contador-BELOYY2Z.js","assets/Etapas-BpGEIgc1.js","assets/FaixaDaSemana-DtwiiZPW.js","assets/FichaDoPedido-Bh134UKZ.js","assets/Folha-coQzsPtf.js","assets/FormularioDaAnamnese-C9dj1XNo.js","assets/InicioDoConsultorio-DzBlEr58.js","assets/Interruptor-D02dJ2Zb.js","assets/IrParaOPainel-IqxQ2kg4.js","assets/MolduraComFoto-DOh-QVhH.js","assets/MolduraPainel-CM9Kg8s-.js","assets/PaginaAcompanhamento-BFXoz-N2.js","assets/PaginaAcompanhar-BI4hK8M5.js","assets/PaginaAgenda-CNinvIEq.js","assets/PaginaAmostra-C4qj9inP.js","assets/PaginaAnamnese-tqjoiRjG.js","assets/PaginaAnamneseGeral-DF-ipe7l.js","assets/PaginaBio-B0PDL6Q0.js","assets/PaginaCadastro-C-mNpazK.js","assets/PaginaConfiguracoes-B1dp9RMn.js","assets/PaginaConvite-CDSOLT5Q.js","assets/PaginaCriarConta-DCaUX68h.js","assets/PaginaDoMemed--QLUn2fh.js","assets/PaginaEntrar-BCPpd8J7.js","assets/PaginaEquipe-CnYSMm_m.js","assets/PaginaEsqueciSenha-w8gHgL-s.js","assets/PaginaExcluirConta-CVaf080Y.js","assets/PaginaHoje-pMR4caeN.js","assets/PaginaImprimirFicha-D5TcrLGu.js","assets/PaginaInicio-CGLbR9pk.js","assets/PaginaInstalar-CoQrN075.js","assets/PaginaMarca-RqtuV3Bc.js","assets/PaginaMeuCadastro-CZFMyRbJ.js","assets/PaginaMeusPedidos-BMbRFb7-.js","assets/PaginaModeloAnamnese-DfJyQN5a.js","assets/PaginaNatal-CM6W6YKq.js","assets/PaginaNovaEvolucao-DOs9T4Jq.js","assets/PaginaNovaSenha-B6O0wDAL.js","assets/PaginaNovoPedido-D-pQynna.js","assets/PaginaPaciente-SE-kD6br.js","assets/PaginaPacientes-BkKbU40n.js","assets/PaginaPedido-BNGBB9wp.js","assets/PaginaPlano-BuuSoFqb.js","assets/PaginaPrimeiroAcesso-DjZMqF0V.js","assets/PaginaQuadro-CpfjdHzG.js","assets/PaginaRecebimentos-w_eFs6WZ.js","assets/PaginaRespostas-Bd_D9wOw.js","assets/Pix-DdCrNFYk.js","assets/PrecoDoRemedio-BRD-t56e.js","assets/Recorte-D130vbUl.js","assets/Renovacoes-1Mdeu0-j.js","assets/SeletorDeArquivos--9rYAEPc.js","assets/SeletorDeTema-DSzrJYPs.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-BgiCMKsn.js","assets/arrow-right-_kv4Naip.js","assets/arrow-up-Ca2DSd0W.js","assets/bell-ring-r7BRD75D.js","assets/busca-B9LfzMqJ.js","assets/cadeado-VcvsXWIY.js","assets/calendar-check-2-DsqaFvl9.js","assets/calendar-days-BryUY3rb.js","assets/calendar-plus-TKwpTW04.js","assets/calendar-sync-DFQMwSGk.js","assets/check-C0yQTLzz.js","assets/chevron-down-BQE22LGy.js","assets/chevron-right-CefFpaTU.js","assets/clipboard-list-DpZgtBXr.js","assets/clock-DYa1Gr87.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BDC_tFeU.js","assets/consultorio-Dn-jvZSy.js","assets/copy-D3g0NxYK.js","assets/credit-card-CJfAURU1.js","assets/cupom-Dtd27EEb.js","assets/dados-By0BUKtO.js","assets/dados-CJ0rZuSa.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-DqseuDZh.js","assets/dados-vxOfwT6O.js","assets/datas-DG_PvKHU.js","assets/datas-ch4NwaIZ.js","assets/doSite-D70lehZ9.js","assets/download-HHoA2RKQ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Df7fswoo.js","assets/erros-BbF-xp0Y.js","assets/external-link-DHM0t7kd.js","assets/faceId-BND_PA4J.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-XalLzKcC.js","assets/flask-conical-DuX-exVF.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-_WXTbZYl.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-rXM6_RCR.js","assets/index-DwA3grXW.js","assets/index-J08OuHuW.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-Dg19KbJU.js","assets/linkDoPaciente-U-fyyf7Q.js","assets/lock-keyhole-D6H405zA.js","assets/map-pin-CnjRi0Js.js","assets/message-circle-OMEeDfrl.js","assets/minus-BhL7cEF1.js","assets/modulo-CQuUa0ay.js","assets/origem-Cz7CGTqC.js","assets/pecas-g6CSyglT.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-U08S4V_e.js","assets/perguntas-Bic1ukDq.js","assets/phone-BPNZLmmG.js","assets/pill-AT8h_uPF.js","assets/planos-Ci2bNVZU.js","assets/plus-COpdoCs2.js","assets/precos-DasnqQ4p.js","assets/presente-Dfayq62u.js","assets/rascunho-DcSoAFAq.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-cp9NBPK-.js","assets/saude-DtCozBG5.js","assets/search-BiE7Vp6W.js","assets/search-x-Do9vD18-.js","assets/servidor-BPXyfpXr.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-zAgjYpAe.js","assets/sessao-Ce3SmEfC.js","assets/share-2-C2YU1vNj.js","assets/share-Q2tyVR6o.js","assets/shield-check-Dow4vsPn.js","assets/situacao-Duh8mrzp.js","assets/src-D-Txy7GA.js","assets/tipos-BjnhuzXN.js","assets/transicao-B32IymZX.js","assets/trash-Bl_UczL2.js","assets/ufs-CNOcWzD_.js","assets/user-plus-BUHQ7R1a.js","assets/user-round-ILx9rxLh.js","assets/users-round-CkKY3Ica.js","assets/wallet-BnfRkpHv.js","assets/x-DD-aVOPa.js"];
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
