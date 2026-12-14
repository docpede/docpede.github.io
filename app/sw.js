// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "3dbb86cdc8d7";
const ARQUIVOS = ["assets/AreaDaEquipe-BEXJlTOs.js","assets/Avatar-CmJaV6gl.js","assets/Baloes-Bz4SYBVe.js","assets/BioDoMedico-D2Hk_8ib.js","assets/BlocoConferir-DoefW5v9.js","assets/CaixaDePresente-DAt6R3Mj.js","assets/Campo-BI_lAbQh.js","assets/CartaoDeAvisos-BbSIbTFK.js","assets/Contador-HAFgld1M.js","assets/Etapas-CJO9zD0M.js","assets/FaixaDaSemana-RouiaVKV.js","assets/FichaDoPedido-Cnj1ISdA.js","assets/Folha-BhArju2_.js","assets/FormularioDaAnamnese-Dwg6AduU.js","assets/InicioDoConsultorio-BzlnT3cX.js","assets/Interruptor-lySXHAQv.js","assets/IrParaOPainel-DvH3agLl.js","assets/MolduraComFoto-BsokbSCY.js","assets/MolduraPainel-D8yEj8FP.js","assets/PaginaAcompanhamento-B3TBX_Pi.js","assets/PaginaAcompanhar-h5FP3Mxn.js","assets/PaginaAgenda-C7zhegEs.js","assets/PaginaAmostra-DETmOqiy.js","assets/PaginaAnamnese-GGWdCycO.js","assets/PaginaAnamneseGeral-CgCdu4Er.js","assets/PaginaBio-xNY8vN54.js","assets/PaginaCadastro-BaRNIfyI.js","assets/PaginaConfiguracoes-uKoeApka.js","assets/PaginaConvite-CM8ghfYs.js","assets/PaginaCriarConta-DLm4oLcH.js","assets/PaginaDoMemed-zDGO7u8K.js","assets/PaginaEntrar-DeCHLRRO.js","assets/PaginaEquipe-DuWe3tCW.js","assets/PaginaEsqueciSenha-BTZB2LgG.js","assets/PaginaExcluirConta-DN3f-vOe.js","assets/PaginaHoje-CiN08JOJ.js","assets/PaginaImprimirFicha-z73mI-70.js","assets/PaginaInicio-CLRMcSxJ.js","assets/PaginaInstalar-DPiARHDx.js","assets/PaginaMarca-CqJuBcQM.js","assets/PaginaMeuCadastro-0y1sKkJ6.js","assets/PaginaMeusPedidos-DUhugkhI.js","assets/PaginaModeloAnamnese-D-GPj0IQ.js","assets/PaginaNatal-BZOse1yD.js","assets/PaginaNovaEvolucao-Dbfk8BHI.js","assets/PaginaNovaSenha-BPiEp4j-.js","assets/PaginaNovoPedido-DTVMaKn3.js","assets/PaginaPaciente-CFhcToVK.js","assets/PaginaPacientes-BCHACrvU.js","assets/PaginaPedido-BAgp4ayl.js","assets/PaginaPlano-CKDGodbp.js","assets/PaginaPrimeiroAcesso-7q-dRUXI.js","assets/PaginaQuadro-B6hG10tS.js","assets/PaginaRecebimentos-QNYAw4jd.js","assets/PaginaRespostas-Xo3z-nh0.js","assets/Pix-Ck2avuHj.js","assets/PrecoDoRemedio-CVhTl397.js","assets/Recorte-_tL48MVw.js","assets/Renovacoes-B76x_Z03.js","assets/SeletorDeArquivos-DCcunEw8.js","assets/SeletorDeTema-BAMSyy2Z.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-BXkEE6hN.js","assets/arrow-right-BMupdHMh.js","assets/arrow-up-CUJlOiMe.js","assets/bell-ring-qU9JFHQe.js","assets/browser-Dj0MFofn.js","assets/busca-jreGJY_P.js","assets/cadeado-C2gVOXLi.js","assets/calendar-check-2-ClexzNP-.js","assets/calendar-days-CLLwpPoq.js","assets/calendar-plus-CLTXQoQw.js","assets/calendar-sync-B_43FzLr.js","assets/check-C89Lr_Gc.js","assets/chevron-down-D5gT6QZ6.js","assets/chevron-right-DktvZJwo.js","assets/clipboard-list-dnjJgxUJ.js","assets/clock-CLSwqR9x.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BKJgqEkn.js","assets/consultorio-BeXJiUKR.js","assets/copy-xXxpmRql.js","assets/credit-card-D5TGwoWb.js","assets/cupom-Dtd27EEb.js","assets/dados-BFz3d3DS.js","assets/dados-Bu9TII_9.js","assets/dados-By0BUKtO.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-DSFN1Hdw.js","assets/datas-CbWQtC_2.js","assets/datas-DG_PvKHU.js","assets/doSite-D70lehZ9.js","assets/documentos-DNrZb4V2.js","assets/download-CIMcHTjs.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C4kS2raH.js","assets/erros-BbF-xp0Y.js","assets/external-link-Bk3CPsjl.js","assets/eye-off-D8uTt5u-.js","assets/faceId-DdilbRvm.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-CP0Mzv99.js","assets/flask-conical-BySxePQc.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CfxX8eFP.js","assets/hoje-o2UoSMqb.js","assets/image-CLc_WrvJ.js","assets/imagem-Cw0ri5E6.js","assets/inbox-bpdn3ncZ.js","assets/index-8K1Ek_g2.js","assets/index-o3GwUDRk.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DczMELM2.js","assets/link-AI6dq2Bn.js","assets/link-horizontal-CnJtldSd.js","assets/linkDoPaciente-CDJ20j20.js","assets/lock-keyhole-BGBH5NMV.js","assets/map-pin-BOOswpYY.js","assets/message-circle-BHQZ8DIV.js","assets/minus-B67nr0VV.js","assets/modulo-CcVr1U6L.js","assets/origem-Cz7CGTqC.js","assets/pecas-BG6LalSd.js","assets/pedirConferenciaDeCpf-DKAsS1Fb.js","assets/pen-line-BNOd2RG_.js","assets/perguntas-Bic1ukDq.js","assets/phone-Cun7VpHT.js","assets/pill-Bka0QtOU.js","assets/planos-Ci2bNVZU.js","assets/plus-1k0HhL6n.js","assets/precos-DasnqQ4p.js","assets/presente-D2slTARl.js","assets/rascunho-DZLjHY49.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-ClFqpfT3.js","assets/saude-D2v3N4qT.js","assets/search-gmOfoxtq.js","assets/search-x-Cc3JzwD_.js","assets/servidor-8Cf7QErH.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-D8jHzELx.js","assets/sessao-DCLydqJn.js","assets/share-2-Cp7bWps1.js","assets/share-LeY03jEx.js","assets/shield-check-PCcTH86G.js","assets/situacao-Duh8mrzp.js","assets/src-BoqJwmdI.js","assets/tipos-BjnhuzXN.js","assets/transicao-ERES_1ZS.js","assets/trash-D5Ingu4w.js","assets/ufs-CNOcWzD_.js","assets/upload-BTKKDTEt.js","assets/user-plus-DmOqPPU5.js","assets/user-round-BdBjWBwc.js","assets/users-round-BtVGSGwG.js","assets/wallet-BagY1mqW.js","assets/x-BACYwegx.js"];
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

