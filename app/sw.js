// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "25f74ad5ce7e";
const ARQUIVOS = ["assets/AreaDaEquipe-BmwD_U7J.js","assets/Avatar-CDkO0HxL.js","assets/Baloes-wkC5YiKK.js","assets/BioDoMedico-gWju6zzV.js","assets/BlocoConferir-DVO2cAnt.js","assets/CaixaDePresente-DoKq58Ft.js","assets/Campo-BSDJM_eX.js","assets/CartaoDeAvisos-BOj2Ocop.js","assets/Contador-BvGqvb81.js","assets/Etapas-BlpilpoV.js","assets/FaixaDaSemana-BPIv4Z41.js","assets/FichaDoPedido-Dko6o2LC.js","assets/Folha-BcOYUhcT.js","assets/FormularioDaAnamnese-vxA0l1jq.js","assets/InicioDoConsultorio-BPrU_gWn.js","assets/Interruptor-COfprVE3.js","assets/IrParaOPainel-ABojMzwi.js","assets/MolduraComFoto-Dh94wzit.js","assets/MolduraPainel-z31PCLVY.js","assets/PaginaAcompanhamento-C3OMw9L3.js","assets/PaginaAcompanhar-XPLnek3t.js","assets/PaginaAgenda-CVg6DIqT.js","assets/PaginaAmostra-DmHlTIpL.js","assets/PaginaAnamnese-BiC1yJbB.js","assets/PaginaAnamneseGeral-DphkbtQg.js","assets/PaginaBio-Cvhv1dkx.js","assets/PaginaCadastro-BC-cFfvQ.js","assets/PaginaConfiguracoes-B1mkdWfl.js","assets/PaginaConvite-BIdBOs_5.js","assets/PaginaCriarConta-B6ZnKvW_.js","assets/PaginaDoMemed-CkglfYnX.js","assets/PaginaEntrar-_ErcHcvG.js","assets/PaginaEquipe-Cx7Y8-jU.js","assets/PaginaEsqueciSenha-BJ9s1ARv.js","assets/PaginaExcluirConta-tQ0QsCHq.js","assets/PaginaHoje-zS0llpqi.js","assets/PaginaImprimirFicha-Bdhu88fT.js","assets/PaginaInicio-Cve_3u2-.js","assets/PaginaInstalar-DQ71zgxX.js","assets/PaginaMarca-so7lOTQR.js","assets/PaginaMeuCadastro-NnVyEoMF.js","assets/PaginaMeusPedidos-Df4x2M4U.js","assets/PaginaModeloAnamnese-DRSqeGJO.js","assets/PaginaNatal-CoHbGgD-.js","assets/PaginaNovaEvolucao-29Z9Lo2f.js","assets/PaginaNovaSenha-Co2K-h0R.js","assets/PaginaNovoPedido-CqG65qA0.js","assets/PaginaPaciente-lUytOTcW.js","assets/PaginaPacientes-9HKmoy8N.js","assets/PaginaPedido-DfrbFQis.js","assets/PaginaPlano-BNIBvVpC.js","assets/PaginaPrimeiroAcesso-CzAEQJvb.js","assets/PaginaQuadro-12SeFZ80.js","assets/PaginaRecebimentos-CfvacwfX.js","assets/PaginaRespostas-CIdfKsp7.js","assets/Pix-D67zmywG.js","assets/PrecoDoRemedio-Cb8JKSug.js","assets/Recorte-BxuobVQC.js","assets/Renovacoes-kLATBFyB.js","assets/SeletorDeArquivos-fCLnEqpU.js","assets/SeletorDeTema-DOueP1gr.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-DdzsTYHN.js","assets/arrow-right-xng_62G4.js","assets/arrow-up-O5o0Nk8r.js","assets/bell-ring-95os7xBe.js","assets/browser-Dj0MFofn.js","assets/busca-C2c2ruE6.js","assets/cadeado-DxOmawR5.js","assets/calendar-check-2-bW-Zb8s3.js","assets/calendar-days-D_WUCVSg.js","assets/calendar-plus-BnUlP06E.js","assets/calendar-sync-CQQWuw-B.js","assets/check-DkNnjyT-.js","assets/chevron-down-C_8peVXY.js","assets/chevron-right-HSQnv3zT.js","assets/clipboard-list-DwUXU6dB.js","assets/clock-DeiJ-g-d.js","assets/consultas-D3MdAQJp.js","assets/consultorio-B1YzPX7q.js","assets/consultorio-CcNEmV-r.js","assets/copy-Db75cUNF.js","assets/credit-card-DmCLiNo4.js","assets/cupom-Dtd27EEb.js","assets/dados-BFz3d3DS.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-C_Wb2iwI.js","assets/dados-D4wso8eu.js","assets/dados-emphw9zq.js","assets/datas-DG_PvKHU.js","assets/datas-DgjERtxJ.js","assets/doSite-D70lehZ9.js","assets/documentos-DNrZb4V2.js","assets/download-BAtlQVgc.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BLMP_Nw_.js","assets/erros-BbF-xp0Y.js","assets/external-link-CDw5xc3a.js","assets/eye-off-COOMQqpD.js","assets/faceId-C0cReP8O.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-DKesQuAI.js","assets/flask-conical-DpfwZ_wA.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-DlFXL2O0.js","assets/hoje-o2UoSMqb.js","assets/image-CZ1pU1Qq.js","assets/imagem-Cw0ri5E6.js","assets/inbox-DQ7jKIK9.js","assets/index-ByRst8ni.js","assets/index-C9FimYsb.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Dw8Uv0ZC.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-CvfRyG6l.js","assets/linkDoPaciente-LLCCFBj2.js","assets/lock-keyhole-BXWEtiMW.js","assets/map-pin-BwovvlkA.js","assets/message-circle-CpiHz3g7.js","assets/minus-BeN8CWj3.js","assets/modulo-B_zMaLdy.js","assets/origem-Cz7CGTqC.js","assets/pecas-BjZRHqnD.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-BH2tcc68.js","assets/perguntas-Bic1ukDq.js","assets/phone-sCoO0fXO.js","assets/pill-_wjTqVba.js","assets/planos-Ci2bNVZU.js","assets/plus-CWnHmNNp.js","assets/precos-DasnqQ4p.js","assets/presente-DJ27vbVu.js","assets/rascunho-CnzPC2De.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-DUbIUgde.js","assets/saude-D2v3N4qT.js","assets/search-TMv8FHkS.js","assets/search-x-JVERDrPQ.js","assets/servidor-B_E1q3hY.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-CCJDuAgn.js","assets/sessao-Bhrfd10F.js","assets/share-2-HINKhbhH.js","assets/share-DYLlC_k0.js","assets/shield-check-BZQEdGTH.js","assets/situacao-Duh8mrzp.js","assets/src-D1Rqahwu.js","assets/tipos-BjnhuzXN.js","assets/transicao-BPTkpesl.js","assets/trash-BwL5YHxj.js","assets/ufs-CNOcWzD_.js","assets/upload-DC5U-Ctw.js","assets/user-plus-CsbI8jx0.js","assets/user-round-wKi989gT.js","assets/users-round-bZd3a_fT.js","assets/wallet-DjtQG_wi.js","assets/x-CzH4XeJQ.js"];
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

