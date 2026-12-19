// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "303480011512";
const ARQUIVOS = ["assets/AreaDaEquipe-B76SL0NV.js","assets/Avatar-S701Nt8x.js","assets/AvisoDeAtraso-CJQCoQ6i.js","assets/BioDoMedico-CRX3Y2EW.js","assets/BlocoConferir-BVXZsQtQ.js","assets/CaixaDePresente-BlR4T-SC.js","assets/Campo-XCw6Bk-c.js","assets/CartaoDeAvisos-Cjw2of4n.js","assets/CartaoVisual-BufNq651.js","assets/Contador-BEowcGyu.js","assets/EditorDeDias-DSXWeOFm.js","assets/EquipeDaClinica-BuPuJQ7I.js","assets/Etapas-Bxm-Qr9S.js","assets/FaixaDaSemana-wWwiR4GD.js","assets/FichaDoPedido-H3VxuGaW.js","assets/Folha-DLhKFJfa.js","assets/FolhaDoGoogle-BQJ5yEn5.js","assets/FolhaDocumento-OryLF-2W.js","assets/FormularioDaAnamnese-BFr79WbL.js","assets/Graficos-BT7bxhVf.js","assets/IconesDoMenu-CkGJHQYB.js","assets/InicioDoConsultorio-ChWyrUI_.js","assets/Interruptor-k8oCWUby.js","assets/IrParaOPainel-DkbnK6Af.js","assets/JanelaDaAjuda-C32SxHrx.js","assets/LinkDireto-B97PMqzw.js","assets/MolduraDeEntrada-DDXpoGsJ.js","assets/MolduraPainel-Dg0IUX5-.js","assets/PaginaAcompanhamento-Ch2DL8HW.js","assets/PaginaAcompanhar-D9xMpy-e.js","assets/PaginaAgenda-D1wkZV3t.js","assets/PaginaAjuda-reIvvkgN.js","assets/PaginaAmostra-CXsXpPcT.js","assets/PaginaAnamnese-DRfwDnEa.js","assets/PaginaAnamneseGeral-CIDlOEKR.js","assets/PaginaAssinar-BILoXmcw.js","assets/PaginaBio-2fiAm3iY.js","assets/PaginaCadastro-BNAIRi2i.js","assets/PaginaCalculadoras-BFfTBYx5.js","assets/PaginaCodigo-CSm2TVGU.js","assets/PaginaCompartilhados-_8_YFiym.js","assets/PaginaConfiguracoes-Bjdi-Pwv.js","assets/PaginaConvite-c4UNSWm0.js","assets/PaginaCriarConta-CwdShhqf.js","assets/PaginaDoMemed-Dlpdkt7L.js","assets/PaginaEntrar-XDZav9gu.js","assets/PaginaEquipe-DZESLnx0.js","assets/PaginaEsqueciSenha-BZXYKHLH.js","assets/PaginaExcluirConta-UAGjCyjW.js","assets/PaginaFarmacia-BUhuBTj7.js","assets/PaginaHoje-Z6Qlfb0l.js","assets/PaginaImprimirFicha-BYU4XFvN.js","assets/PaginaImprimirRelatorio-C5GooGFa.js","assets/PaginaInicio-Cm2VI5iD.js","assets/PaginaInstalar-DgStKEQW.js","assets/PaginaLocais-B5MI8SoO.js","assets/PaginaMarca-Bz2d1_SA.js","assets/PaginaMeuCadastro-BOQB5I5N.js","assets/PaginaMeusPedidos-CPgYssn1.js","assets/PaginaModeloAnamnese-C6245k3u.js","assets/PaginaNatal-Bkt0f3PS.js","assets/PaginaNovaClinica-xYMlg7OY.js","assets/PaginaNovaEvolucao-BCnCXW9c.js","assets/PaginaNovaSenha-CB6lWFW7.js","assets/PaginaNovoPedido-C9iWNH8q.js","assets/PaginaPaciente-C4ipdIh3.js","assets/PaginaPacientes-B1-XGoQP.js","assets/PaginaPedido-6jIf0DCu.js","assets/PaginaPlano-dnmCE6k9.js","assets/PaginaPrimeiroAcesso-BnaemsFT.js","assets/PaginaQuadro-C9zw7deG.js","assets/PaginaRecebimentos-Byj2UIfg.js","assets/PaginaRelatorios-G0hl8y2k.js","assets/PaginaRespostas-Drhf8vsg.js","assets/PaginaVisaoDaClinica-B2GdKD2b.js","assets/PassoDoCodigo-5bw1gwrP.js","assets/Pix-CNMD0U_M.js","assets/PlanoDaClinica-CzQf47mk.js","assets/PrecoDoRemedio-BB2N94td.js","assets/Recorte-CuU0Hhx4.js","assets/Renovacoes-BK_kMvZQ.js","assets/ResultadoDaEscala-Uj_aGZ7z.js","assets/SeletorDeArquivos-uXagJuvJ.js","assets/SeletorDeTema-CO669MF5.js","assets/acesso-DgqTnyO3.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DDeI_RLf.js","assets/arrow-left-CG0x4kPt.js","assets/arrow-right-DdpW4-WR.js","assets/arrow-up-BhsQfxpk.js","assets/arrow-up-right-iWJ6IABU.js","assets/badge-check-B_y591Ip.js","assets/bell-ring-BHLBfRc0.js","assets/browser-Dj0MFofn.js","assets/building-complex-D6FVD0u0.js","assets/busca-CrXpQ8Ks.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Pi0U2GPx.js","assets/cadeado-fHWPkKfa.js","assets/calendar-check-2-BBOAoLTV.js","assets/calendar-plus-O3yGz3vz.js","assets/caminhoNeutro--JmLILH5.js","assets/check-D1XdGAue.js","assets/check-check-DBFIix2x.js","assets/chevron-right-EvaLeJdL.js","assets/clipboard-list-D35r6HXC.js","assets/clock-ad1R4r7W.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-5OHjfwfb.js","assets/consultas-BvcqOrZT.js","assets/consultorio-0WpgdYh1.js","assets/consultorio-PEWg6yB3.js","assets/convite-BGWhwMlR.js","assets/copy-ENMMgeoZ.js","assets/cores-sugeridas-C67T9k0x.js","assets/credit-card-C8V05Nd8.js","assets/dados-BK7AqYT1.js","assets/dados-C8MyQQ4v.js","assets/dados-DMG0Iv_U.js","assets/dados-DZw97-io.js","assets/dados-Di6wgDyV.js","assets/dados-DxwgTLnr.js","assets/dados-ifWAYaQh.js","assets/dados-uk0NLkhq.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-a0VR3sQJ.js","assets/documentosDoAparelho-yX87bixh.js","assets/download-D4ia3ih5.js","assets/duasEtapas-WaHewwHf.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CTJs9uaN.js","assets/escalas-u5i24vjB.js","assets/exportar-CX7446P4.js","assets/exportar-Ch9RIaeC.js","assets/external-link-BFTd9ySm.js","assets/eye-off-T3ay4A5h.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-ZmwSi_D4.js","assets/file-text-Cvll6Cv0.js","assets/flask-conical-CPtkCheC.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BRJR-2Mo.js","assets/gift-BwulA1H7.js","assets/guardas-Z9YsUqXV.js","assets/headphones-he3aoBmP.js","assets/hoje-o2UoSMqb.js","assets/image-3zpLIpko.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CSayv_f1.js","assets/index-DTOTqGtj.js","assets/index-PSQOTRBu.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DyOCF-9B.js","assets/licenca-B2Cpz80j.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BhSlwTvh.js","assets/linkDoPaciente-CcdPJFYc.js","assets/lock-C1QSAx4v.js","assets/lock-keyhole-D3ufwc_O.js","assets/map-pin-DS_LYRQu.js","assets/marcaNoPainel-DCxvkdO7.js","assets/message-circle-DgjuW_CP.js","assets/message-square-text-BIkhBjEZ.js","assets/minus-kt1G4yhC.js","assets/modulo-BNyw3XhZ.js","assets/notebook-pen-FZ7HhEOE.js","assets/origem-LY1LeSy4.js","assets/pecas-D2PPWyMs.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-CxYvOdoh.js","assets/pencil-5iH7Ouf9.js","assets/perguntas-Bic1ukDq.js","assets/phone-C11KQX3r.js","assets/pill-CQpT2ams.js","assets/planos-CYwG7Yzd.js","assets/plus-ByeNDQew.js","assets/precos-DasnqQ4p.js","assets/presente-x3E5YGDX.js","assets/printer-SulFQY-k.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CFjywddv.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DtFAHpZ6.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DJ8VdRb-.js","assets/saude-7r0syGUH.js","assets/search-Fp8hfjYP.js","assets/search-x-CL7LuzQ_.js","assets/servidor-BurjH7x3.js","assets/servidor-CK295uTY.js","assets/servidor-Ddw22_jk.js","assets/sessao-5gR5VwS9.js","assets/share-2-BwfA-oQU.js","assets/share-DqWfgGMv.js","assets/shield-check-CTfD4E6E.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Drz8BeC7.js","assets/smartphone-CIrxzLyb.js","assets/sparkles-C_8VyzaW.js","assets/square-2YkaF-c2.js","assets/src-DTVjWEAE.js","assets/star-C_YJ5U83.js","assets/stethoscope-dQ_zasID.js","assets/store-DSP4-wPz.js","assets/supabase-CbZLGV3Y.js","assets/tag-ByleIkvm.js","assets/tipos-BjnhuzXN.js","assets/transicao-aUfhEpK7.js","assets/trash-CT0wr7_X.js","assets/ufs-CNOcWzD_.js","assets/upload-Pc8lr4m6.js","assets/useDigitando-Ca8pe6Ex.js","assets/useLocais-BJ4J7cAR.js","assets/useNovidades-C34YsLYt.js","assets/user-plus-CEq5A7sI.js","assets/x-BRbc99Iv.js","assets/xlsx-Cq9cFSVh.js"];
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
