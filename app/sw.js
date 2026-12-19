// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "ca3f8d730a9b";
const ARQUIVOS = ["assets/AreaDaEquipe-CrqkZE4T.js","assets/Avatar-BDnxQ2ZY.js","assets/AvisoDeAtraso-BYBJ7IKl.js","assets/BioDoMedico-DksWBrsv.js","assets/BlocoConferir-Czv6lWI2.js","assets/CaixaDePresente-DNj-f8Ag.js","assets/Campo-DF2SA69w.js","assets/CartaoDeAvisos-DlC70CW_.js","assets/CartaoVisual-DhpXRpdl.js","assets/Contador-Cgbb1qaE.js","assets/EditorDeDias-Brgjx5HB.js","assets/EquipeDaClinica-BgVkDRaO.js","assets/Etapas-Dkm5oVXA.js","assets/FaixaDaSemana-BqBV984H.js","assets/FichaDoPedido-CA8nJh4q.js","assets/Folha-5arS1kfO.js","assets/FolhaDoGoogle-BsX6tyrY.js","assets/FolhaDocumento-BZKxTGXn.js","assets/FormularioDaAnamnese-CUkOl8rh.js","assets/Graficos-D1-dGs00.js","assets/IconesDoMenu-DHw9U2nh.js","assets/InicioDoConsultorio-D5zkiZfD.js","assets/Interruptor-14RB5xDY.js","assets/IrParaOPainel-C-IE9DZP.js","assets/JanelaDaAjuda-D-bxAEVa.js","assets/LinkDireto-BItPJOe0.js","assets/MolduraDeEntrada-C0vUMmPg.js","assets/MolduraPainel-CoFhfyKb.js","assets/PaginaAcompanhamento-Dm3q1jCY.js","assets/PaginaAcompanhar-Dkuqjle2.js","assets/PaginaAgenda-LSIPTea2.js","assets/PaginaAjuda-D-nRhejJ.js","assets/PaginaAmostra-CrAYZyEX.js","assets/PaginaAnamnese-D3f4_pMI.js","assets/PaginaAnamneseGeral-9NJEpcjk.js","assets/PaginaAssinar-DzqHpOxL.js","assets/PaginaBio-_0lLN-Lb.js","assets/PaginaCadastro-BKbNJdTY.js","assets/PaginaCalculadoras-B9ZS-19d.js","assets/PaginaCodigo-Cwlhtcv1.js","assets/PaginaCompartilhados-BRhSRASO.js","assets/PaginaConfiguracoes-y3zHd0Qc.js","assets/PaginaConvite-DXNiQWFq.js","assets/PaginaCriarConta-ClLN9Iod.js","assets/PaginaDoMemed-ClSRr4qq.js","assets/PaginaEntrar-BdNXWbxj.js","assets/PaginaEquipe-BcZjiFSO.js","assets/PaginaEsqueciSenha-Bkv3BGJc.js","assets/PaginaExcluirConta-BMH1l3WU.js","assets/PaginaFarmacia-Dzjrg_QB.js","assets/PaginaHoje-B3alcGxO.js","assets/PaginaImprimirFicha-QvcIQL2K.js","assets/PaginaImprimirRelatorio-C2o43z9h.js","assets/PaginaInicio-BIoKueu6.js","assets/PaginaInstalar-B_RNWruE.js","assets/PaginaLocais-BAo0rR5W.js","assets/PaginaMarca-C2Xm1LHQ.js","assets/PaginaMeuCadastro-2OlvmKBC.js","assets/PaginaMeusPedidos-D9uQqgX7.js","assets/PaginaModeloAnamnese-DW50wTtK.js","assets/PaginaNatal-BXvxCiaS.js","assets/PaginaNovaClinica-Z5GEq8NU.js","assets/PaginaNovaEvolucao-G9o1bvg-.js","assets/PaginaNovaSenha-BXsr_Xsa.js","assets/PaginaNovoPedido-Cm1YqCFT.js","assets/PaginaPaciente-Be3aq76W.js","assets/PaginaPacientes-DaCTTR59.js","assets/PaginaPedido-B7D9bRBm.js","assets/PaginaPlano-zGy_qjAB.js","assets/PaginaPrimeiroAcesso-z4cLR1kY.js","assets/PaginaQuadro-BheAVRu4.js","assets/PaginaRecebimentos-Cy3MHXxo.js","assets/PaginaRelatorios-Bs05sVfP.js","assets/PaginaRespostas-Do0zI2-S.js","assets/PaginaVisaoDaClinica-DI8jyyp1.js","assets/PassoDoCodigo-D3X-2f8d.js","assets/Pix-DoOh6hMe.js","assets/PlanoDaClinica-CwEde3-g.js","assets/PrecoDoRemedio-eYniVGgr.js","assets/Recorte-DAE7CaCy.js","assets/Renovacoes-CZnw1A4l.js","assets/ResultadoDaEscala-BTgn9V0g.js","assets/SeletorDeArquivos-DopZ1zWV.js","assets/SeletorDeTema-CiaiXWXx.js","assets/acesso-DcW-dymn.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-C0X0Npc8.js","assets/arrow-left-Cp97BENo.js","assets/arrow-right-n2UpjHXm.js","assets/arrow-up-BLrcWhze.js","assets/arrow-up-right-DzTjFnKO.js","assets/badge-check-BXGRvM6_.js","assets/bell-ring-Bch4beWa.js","assets/browser-Dj0MFofn.js","assets/building-complex-JhwEns2C.js","assets/busca-B5O4rPuU.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-1azDdXW_.js","assets/cadeado-BC3Z0WaD.js","assets/calendar-check-2-CKgS0JQd.js","assets/calendar-plus-BTkSTuWB.js","assets/caminhoNeutro-BcBDE0Fp.js","assets/check-check-C6Oe42Zt.js","assets/check-lNVtDErW.js","assets/chevron-right-CD9sqaLw.js","assets/clipboard-list-BOPO3P2I.js","assets/clock-DquTLlXe.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B-ekfSub.js","assets/consultas-DjAoeSnm.js","assets/consultorio-BUyyZiC-.js","assets/consultorio-Pt7gYr43.js","assets/convite-MUKiHAEc.js","assets/copy-Djv4Dfr7.js","assets/cores-sugeridas-DPlBNRUy.js","assets/credit-card-9cAXW5Hc.js","assets/dados-BVUlh8i2.js","assets/dados-Bcdjy-Iq.js","assets/dados-CIPzmwpv.js","assets/dados-CPrBtX0v.js","assets/dados-D0UrC8Wp.js","assets/dados-DuXZz2oz.js","assets/dados-ScjdvZwv.js","assets/dados-dxld9JSK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-tlfvPrwj.js","assets/documentosDoAparelho-C3OhxARz.js","assets/download-22j8e_VS.js","assets/duasEtapas-DSdwqXLo.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BHMD1D_N.js","assets/erros-DIwoxDdv.js","assets/escalas-u5i24vjB.js","assets/exportar-DMdLhghg.js","assets/exportar-MPg27NAX.js","assets/external-link-DdBWEUR_.js","assets/eye-off-BAtICT3F.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-rG8GoG7q.js","assets/file-text-kwjB69J2.js","assets/flask-conical-DhVIBQYM.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-ByBfZMPe.js","assets/gift-Cuxv1KsZ.js","assets/guardas-3GIB5ykm.js","assets/headphones-31_1XGqX.js","assets/hoje-o2UoSMqb.js","assets/image-Dsf1y-dX.js","assets/imagem-Cw0ri5E6.js","assets/imagens-sDrj9gIb.js","assets/inbox-kPTuSgKZ.js","assets/index-BzPMZyG4.js","assets/index-DiXrBBT6.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BIGWMUHJ.js","assets/licenca-Djq3TRp3.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-D0MRrB9S.js","assets/linkDoPaciente-BA4RsgKx.js","assets/lock-B4c6htTE.js","assets/lock-keyhole-TwfxGp-z.js","assets/map-pin-dgE5jCKH.js","assets/marcaNoPainel-D0SjX3M3.js","assets/message-circle-Ca-8KKyl.js","assets/message-square-text-BTfmrYbL.js","assets/minus-uw73oWee.js","assets/modulo-C47ELJgP.js","assets/notebook-pen-DG8r03q9.js","assets/origem-LY1LeSy4.js","assets/pecas-BzuKztHo.js","assets/pedirConferenciaDeCpf-BAMMKFjV.js","assets/pen-line-BGghk3OS.js","assets/pencil-ncYTXlTm.js","assets/perguntas-Bic1ukDq.js","assets/phone-I-XtQGJC.js","assets/pill-CqLRYeIj.js","assets/planos-CYwG7Yzd.js","assets/plus-CE8EhxgK.js","assets/precos-DasnqQ4p.js","assets/presente-CeQOQ-s0.js","assets/printer-V7g8cvO-.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BTCexkOT.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DYPPt7js.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CCaFUxe-.js","assets/saude-7r0syGUH.js","assets/search-DhIIG98z.js","assets/search-x-CCuEz6vg.js","assets/servidor-BUEBwzRz.js","assets/servidor-BshjgV85.js","assets/servidor-Zivs9wIu.js","assets/sessao-Bqofp-eX.js","assets/share-2-BAbV7MiS.js","assets/share-BJH24KLW.js","assets/shield-check-KuYAlBE5.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BZ0IcXnT.js","assets/smartphone-B4SchAR-.js","assets/sparkles-CaxsjYB3.js","assets/square-BgC7Kx9w.js","assets/src-CIDuaG6U.js","assets/star-C3Wd2-m9.js","assets/stethoscope-DAHqeZFQ.js","assets/store-BNzIoazw.js","assets/tag-DGxd02ws.js","assets/tipos-BjnhuzXN.js","assets/transicao-A_PSfqAQ.js","assets/trash-D3GjBrBt.js","assets/ufs-CNOcWzD_.js","assets/upload-CuSrywFP.js","assets/useDigitando-BHR4QWhF.js","assets/useLocais-Br1BKtRG.js","assets/useNovidades-BD-3bpWl.js","assets/user-plus-Bd-PGRfX.js","assets/x-BuPG9Zj6.js","assets/xlsx-Cq9cFSVh.js"];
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
