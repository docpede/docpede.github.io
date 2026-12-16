// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "0e89093e3605";
const ARQUIVOS = ["assets/AreaDaEquipe-CjpejKDx.js","assets/Avatar-5b6ocrHN.js","assets/AvisoDeAtraso-C_Dgof4F.js","assets/Baloes-B0LmCI0U.js","assets/BioDoMedico-Dq-uL1hN.js","assets/BlocoConferir-CWFR8Hmi.js","assets/CaixaDePresente-LDdDp9QR.js","assets/Campo-BArqbM7A.js","assets/CartaoDeAvisos-kxaRThOj.js","assets/CartaoVisual-B2dyCMQ7.js","assets/Contador-D0fOqCAq.js","assets/EditorDeDias-Dnde0dE9.js","assets/EquipeDaClinica-BmwALV4N.js","assets/Etapas-Dor2X_cA.js","assets/FaixaDaSemana-6RvFa8-v.js","assets/FichaDoPedido-BzsP0eGD.js","assets/Folha-DyoV_R8V.js","assets/FolhaDocumento-CpOqsPUD.js","assets/FormularioDaAnamnese-CaHSxl6L.js","assets/Graficos-ndTExYi3.js","assets/IconesDoMenu-B2MFwp3u.js","assets/InicioDoConsultorio-6lxS2ft0.js","assets/Interruptor-BcTCYnun.js","assets/IrParaOPainel-Ch2WWtSv.js","assets/LinkDireto-CILrXSjl.js","assets/MolduraComFoto-BRAUabQT.js","assets/MolduraPainel-Buui0o3J.js","assets/PaginaAcompanhamento-Ck9s7ZhS.js","assets/PaginaAcompanhar-BdFVZ25m.js","assets/PaginaAgenda-CM7NONe9.js","assets/PaginaAmostra-CsweJni9.js","assets/PaginaAnamnese-CzAX6pOb.js","assets/PaginaAnamneseGeral-CjaK4K9d.js","assets/PaginaAssinar-BDyE8Sly.js","assets/PaginaBio-NTpt8PFm.js","assets/PaginaCadastro-BVmM6ziT.js","assets/PaginaCodigo-DSplGwYk.js","assets/PaginaCompartilhados-Cdy763lJ.js","assets/PaginaConfiguracoes-S6H04tSs.js","assets/PaginaConvite-CXyp30Eb.js","assets/PaginaCriarConta-DEOAWHhP.js","assets/PaginaDoMemed-BBvlgU5E.js","assets/PaginaEntrar-2-ljfS9i.js","assets/PaginaEquipe-Cbr-YSnj.js","assets/PaginaEsqueciSenha-B1GRbtjl.js","assets/PaginaExcluirConta-BZSRmApM.js","assets/PaginaFarmacia-BhZ6Ef7t.js","assets/PaginaHoje-BLJO7Oeq.js","assets/PaginaImprimirFicha-BRNUhiip.js","assets/PaginaImprimirRelatorio-DMqJmVzd.js","assets/PaginaInicio-CMTqEgzr.js","assets/PaginaInstalar-DyRnDDJC.js","assets/PaginaLocais-DqRQ-UzW.js","assets/PaginaMarca-nfOU_Y_r.js","assets/PaginaMeuCadastro-C4tbXnA1.js","assets/PaginaMeusPedidos-DlH3vRbd.js","assets/PaginaModeloAnamnese-II3QuGzs.js","assets/PaginaNatal-BjPT70FA.js","assets/PaginaNovaClinica-DhmLoTNC.js","assets/PaginaNovaEvolucao-9nEMd1_-.js","assets/PaginaNovaSenha-C7ndyL56.js","assets/PaginaNovoPedido-DIKASdeA.js","assets/PaginaPaciente-kId_DcmN.js","assets/PaginaPacientes-CLYAspQp.js","assets/PaginaPedido-Dor7rEGq.js","assets/PaginaPlano-CxPBhRiD.js","assets/PaginaPrimeiroAcesso-BxuPn4Wi.js","assets/PaginaQuadro-B6RH825L.js","assets/PaginaRecebimentos-CXTm1B4X.js","assets/PaginaRelatorios-DAeHkrjD.js","assets/PaginaRespostas-DkhY5yJ1.js","assets/PaginaVisaoDaClinica-BTkCbubB.js","assets/Pix-BtdKWVMW.js","assets/PlanoDaClinica-B8WYVoSG.js","assets/PrecoDoRemedio-buPTlrLs.js","assets/Recorte-DDxq8YEM.js","assets/Renovacoes-CWC8ja0I.js","assets/SeletorDeArquivos-FLDj5M8h.js","assets/SeletorDeTema-DlTnJqk9.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-CRAiF1Cy.js","assets/arrow-left-B5SmZH5l.js","assets/arrow-right-9lyuSgvr.js","assets/arrow-up-r9F_KoZn.js","assets/arrow-up-right-C2Cj162z.js","assets/badge-check-LBGPVvV5.js","assets/bell-ring-Co_Wzlnb.js","assets/browser-CkiREuY8.js","assets/building-complex-Cc4moGwo.js","assets/busca-D5XdgxZU.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-D1_03NEK.js","assets/calendar-check-2-xWeViaEZ.js","assets/calendar-plus-CQFWhoz4.js","assets/caminhoNeutro-Bqn-53xk.js","assets/check-Bynad14A.js","assets/chevron-right-DUB9snGR.js","assets/clipboard-list-CtjaYk2O.js","assets/clock-Cc0-9T9L.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-BOOM84yE.js","assets/consultorio-DGnjtEfI.js","assets/convite-Dq3w5uLe.js","assets/copy-Cc43uUj3.js","assets/cores-sugeridas-Byz7qRdb.js","assets/credit-card-DbvwHneS.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BS5vb0vf.js","assets/dados-BxZVOrtm.js","assets/dados-Dlyn-j7H.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-An94-7v6.js","assets/download-CnUpJWiY.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-UM7dFUgj.js","assets/erros-CIgPVkxQ.js","assets/exportar-CNGuBTe5.js","assets/exportar-DCHIDkTt.js","assets/external-link-DkUXNuvz.js","assets/eye-off-BS_mi-6E.js","assets/faceId-MgX92S53.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-DIdbP12f.js","assets/file-text-BO6IDdHt.js","assets/flask-conical--FX_YlrB.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-Di20QWw8.js","assets/guardas-CvGQGo0g.js","assets/hoje-o2UoSMqb.js","assets/image-YJMT06w5.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-BAsHX2je.js","assets/index-B2h9AqRQ.css","assets/index-CknBbbNj.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-D2k2hMmm.js","assets/licenca-Cj4Boya2.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BuSNo7fA.js","assets/linkDoPaciente-CRRaJrTD.js","assets/lock-CM3KQOTb.js","assets/lock-keyhole-CnsrEz5H.js","assets/map-pin-DnvIUxVQ.js","assets/marcaNoPainel-B_lxQS9W.js","assets/message-circle-DyFI5tR2.js","assets/minus-B8hLvQgG.js","assets/modulo-ByfRpMcV.js","assets/origem-B2q1Y_YV.js","assets/pecas-kTCM23Hr.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-CYw3GPsU.js","assets/pencil-CKYWwVJx.js","assets/perguntas-Bhsod3Fp.js","assets/phone-1pIdr3GN.js","assets/pill-up4TpqZg.js","assets/planos-CYwG7Yzd.js","assets/plus-CcHX7G5b.js","assets/precos-DasnqQ4p.js","assets/presente-DRBCjevW.js","assets/printer-BiPWqX8Q.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-CYLD2uKd.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Bz0tWhDp.js","assets/saude-BmaKjp_w.js","assets/search-Bk6GfxIB.js","assets/search-x-Dyiqt9lK.js","assets/servidor-QSufaBY2.js","assets/servidor-jEOanHZK.js","assets/servidor-nZ4LOeul.js","assets/sessao-sVQGO1Zz.js","assets/share-2-DSAeBExY.js","assets/share-Bn6Zqdd-.js","assets/shield-check-Bim0j3NG.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BE0_lysI.js","assets/smartphone-B39-eZaj.js","assets/src-BsaMNHcl.js","assets/star-C1KhMGH4.js","assets/stethoscope-BhzfxlMP.js","assets/store-CFmN7yM8.js","assets/supabase-Bfq9DPGd.js","assets/tag-BThAPGuQ.js","assets/tipos-BjnhuzXN.js","assets/transicao-BpmnKfQm.js","assets/trash-D1__gJci.js","assets/ufs-CNOcWzD_.js","assets/upload-DsrtFptk.js","assets/useLocais-BIyu7qB_.js","assets/user-plus-Diw_x4uR.js","assets/x-D4ZQ7wUm.js","assets/xlsx-Cq9cFSVh.js"];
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
