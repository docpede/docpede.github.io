// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "ef5d1e7c98ca";
const ARQUIVOS = ["assets/AreaDaEquipe-CgMokhwt.js","assets/Avatar-Bx2_ReOb.js","assets/AvisoDeAtraso-ohuNYyRj.js","assets/AvisoDeMensagem-CgCkwvt3.js","assets/BioDoMedico-B9s-ML_D.js","assets/BlocoConferir-BfFk6Xrq.js","assets/CaixaDePresente-BSNCJoEV.js","assets/Campo-1W4Vf2O5.js","assets/CartaoDeAvisos-CN2fqFYs.js","assets/CartaoVisual-CUqAInN4.js","assets/Contador-DNn3HTpj.js","assets/EditorDeDias-C804DsQY.js","assets/EquipeDaClinica-FQalR7az.js","assets/Etapas-ChSAazre.js","assets/FaixaDaSemana-Dwezl6Xh.js","assets/FichaDoPedido-CQ9sxbtM.js","assets/Folha-DdiqewFq.js","assets/FolhaDoGoogle-CpCQDeX-.js","assets/FolhaDocumento-C6QWFdlD.js","assets/FormularioDaAnamnese-DW0js7-l.js","assets/Graficos-CNMwmq9E.js","assets/IconesDoMenu-BXLNdL11.js","assets/InicioDoConsultorio-BAD7kscn.js","assets/Interruptor-fgM3ceGP.js","assets/IrParaOPainel-oUSw1ni1.js","assets/JanelaDaAjuda-BWDPjCDV.js","assets/LinkDireto-neZsxPmP.js","assets/MarcaPassoAPasso-CUxMvtNw.js","assets/MolduraDeEntrada-CrL60hjs.js","assets/MolduraDoPasso-E2NG3e02.js","assets/MolduraIphone-C9fH9Zek.js","assets/MolduraPainel-CP6umK4W.js","assets/PaginaAcompanhamento-Cggrf3qb.js","assets/PaginaAcompanhar-DIMR_8n4.js","assets/PaginaAgenda-x_qAyFZa.js","assets/PaginaAjuda-DeIAV8v-.js","assets/PaginaAmostra-CZX7--28.js","assets/PaginaAnamnese-B8jn20ei.js","assets/PaginaAnamneseGeral-DkJXqvyX.js","assets/PaginaAssinar-DQ-6DUiZ.js","assets/PaginaBio-D7eusdDp.js","assets/PaginaCadastro-6cM2I1be.js","assets/PaginaCalculadoras-DzpoOlzN.js","assets/PaginaCodigo-BxWj1ZJj.js","assets/PaginaCompartilhados-C4AMwoZS.js","assets/PaginaConfiguracoes-DSqTs40T.js","assets/PaginaConvite-Dv2qr6FH.js","assets/PaginaCriarConta-CJSAIBzt.js","assets/PaginaDoMemed-C16-fdfM.js","assets/PaginaEntrar-BXhcKDJp.js","assets/PaginaEquipe-ykQKHjh8.js","assets/PaginaEsqueciSenha-NG_dQq-f.js","assets/PaginaExcluirConta-Da4nsQXz.js","assets/PaginaFarmacia-D1lMcFsN.js","assets/PaginaHoje-CMNGjb0t.js","assets/PaginaImprimirFicha-DuGKMFNj.js","assets/PaginaImprimirRelatorio-BO6md0B_.js","assets/PaginaInicio-CzGXeA06.js","assets/PaginaInstalar-DBnffwPK.js","assets/PaginaLocais-DNynqATN.js","assets/PaginaMarca-tWP3JVcR.js","assets/PaginaMeuCadastro-BMnaGv5w.js","assets/PaginaMeusPedidos-rwY8DpbI.js","assets/PaginaModeloAnamnese-CNFtcZHH.js","assets/PaginaNatal-C0pvQAND.js","assets/PaginaNovaClinica-B0PxAqop.js","assets/PaginaNovaEvolucao-DV2twVG7.js","assets/PaginaNovaSenha-CcdpnmRZ.js","assets/PaginaNovoPedido-BQEsfasL.js","assets/PaginaPaciente-D6JEJFG7.js","assets/PaginaPacientes-BrPbCXHC.js","assets/PaginaPedido-C_hgPs2I.js","assets/PaginaPlano-j_Adl2gP.js","assets/PaginaPrimeiroAcesso-D_-wDNk_.js","assets/PaginaQuadro-DuBdGqC_.js","assets/PaginaRecebimentos-DypvqKzo.js","assets/PaginaRelatorios-CWYr3VTq.js","assets/PaginaRespostas-DJo8ZV4o.js","assets/PaginaTestarGratis-D0sRfdjU.js","assets/PaginaVisaoDaClinica-Dp5JugPf.js","assets/PassoDoCodigo-Bpc6NUG_.js","assets/PedidoDeTeste-XGqK_nfH.js","assets/Pix-CrEogmwG.js","assets/PlanoDaClinica-B3SgvuA7.js","assets/PrecoDoRemedio-DxO_6lW9.js","assets/Recorte-BlkSSdiI.js","assets/Renovacoes-BuFAZIbM.js","assets/ResultadoDaEscala-7blMH6RP.js","assets/SeletorDeArquivos-8hbbctN2.js","assets/SeletorDeTema-B6emqUrx.js","assets/acesso-B7UVAqiE.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Cw-9gyJf.js","assets/arrow-left-B7DBv9kZ.js","assets/arrow-right-Be9Plt6b.js","assets/arrow-up-D_zIcHiu.js","assets/arrow-up-right-DIMe2Gu2.js","assets/badge-check-C-pS1rNV.js","assets/bell-Bms2J6Wc.js","assets/bell-ring-Bm3xLrd4.js","assets/browser-Dj0MFofn.js","assets/building-complex-BB2wGDea.js","assets/busca-BbRFyTlG.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Bc_9044E.js","assets/cadeado-BcX5HDXt.js","assets/calendar-check-2-gC9CaIxC.js","assets/calendar-plus-CVEp3x8t.js","assets/caminhoNeutro-CCnwQDTS.js","assets/check-BEKcLDw-.js","assets/check-check-ByB-hUBi.js","assets/chevron-right-CPIzq21y.js","assets/clipboard-list-DE6xMdra.js","assets/clock-D0hBpJ1p.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CgLMmMJm.js","assets/consultas-CM3uI3_t.js","assets/consultorio-CkS65JkH.js","assets/consultorio-y71_VHA9.js","assets/convite-DwEOZfMn.js","assets/copy-D8Xe2fFK.js","assets/cores-sugeridas-D1tANlgA.js","assets/credit-card-drbb7olU.js","assets/dados-BSoNJMaA.js","assets/dados-BciebsGb.js","assets/dados-BmCCx3ln.js","assets/dados-C4v6rYGY.js","assets/dados-DFbJd70-.js","assets/dados-DK6YJtQ9.js","assets/dados-DdyNXS0_.js","assets/dados-ih1BHg81.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-7_si7JJC.js","assets/documentosDoAparelho-BWbToM7k.js","assets/download-DZ0ojQVE.js","assets/duasEtapas-v9YD840C.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C8-ob2Jj.js","assets/escalas-u5i24vjB.js","assets/exportar-CLfSEaqa.js","assets/exportar-CZCx43-h.js","assets/external-link--RO_GzbD.js","assets/eye-off-Cohveo7f.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-BtJAXd8T.js","assets/file-text-CQciGxlx.js","assets/flask-conical-DY3BkGIF.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-C77xFPJ1.js","assets/gift-BwfJaxk2.js","assets/guardas-DoCZXlX2.js","assets/headphones-BnVQmScp.js","assets/hoje-o2UoSMqb.js","assets/image-DkzqPx-0.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BC6LU0ah.js","assets/inbox-CCw9f3HD.js","assets/index-CBye6z3R.js","assets/index-CrodEpSS.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BeacczO-.js","assets/liberado-D5nUROks.js","assets/licenca-CgCWNAG9.js","assets/link-1DoEinYw.js","assets/link-horizontal-CaM0Ahuo.js","assets/linkDoPaciente-Dt0MfLft.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-airpods-ef9DW61h.webp","assets/lipetto-airpods-loop-CLMsId__.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-DeTQzfLk.js","assets/lock-keyhole-BPxK6Sui.js","assets/map-pin-7lxJpitU.js","assets/marcaNoPainel-BCyTy7KK.js","assets/memedAtivo-BhPKISZQ.js","assets/message-circle-Bg30kCSV.js","assets/message-square-text-CFVZ_r3w.js","assets/minus-Bzm8LtyQ.js","assets/modulo-BCJUrM5b.js","assets/notebook-pen-BgcAgx99.js","assets/origem-LY1LeSy4.js","assets/passos-OkIAC74B.js","assets/pecas-eXoEdxRg.js","assets/pedirConferenciaDeCpf-Dig0-gOG.js","assets/pedirMedicaoDoCadastro-BmTwJ6LF.js","assets/pen-line-Cc74_EfL.js","assets/pencil-kB0ifdDo.js","assets/perguntas-Bic1ukDq.js","assets/phone-emgG_v6z.js","assets/pill-BlIZcr2m.js","assets/planos-CYwG7Yzd.js","assets/plus-Dg2cRNBi.js","assets/precos-DasnqQ4p.js","assets/presente-VvFeQc7h.js","assets/printer-B_KJraEq.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CvgZySWz.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/regras-ljXsTviR.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DBuIiVYU.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DvBnWDiu.js","assets/search-x-Dprtr9LG.js","assets/send-BgdwgtUc.js","assets/servidor-CU9S4G-d.js","assets/servidor-CaAGhQ-R.js","assets/servidor-Cy3f-wbf.js","assets/servidor-DaDkG17n.js","assets/sessao-CrtHAHt7.js","assets/share-2-BgWaX6kB.js","assets/share-BhBpCanx.js","assets/shield-check-Be0vuen8.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BNFYz1S-.js","assets/smartphone-D4NWvme6.js","assets/square-BCqHY_8p.js","assets/src-D-upSa4J.js","assets/star-BwTJS_-P.js","assets/stethoscope-0yqQcPP8.js","assets/store-CuqPXVpp.js","assets/supabase-CvExNMmX.js","assets/tag-B3JgsEmm.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-b__mkWfI.js","assets/trash-vZehMeti.js","assets/ufs-CNOcWzD_.js","assets/upload-B5anm85P.js","assets/useDigitando-7skWgJZR.js","assets/useLocais-B6gi_pjV.js","assets/user-plus-DmP5g4R8.js","assets/x-C2DkIaZj.js","assets/xlsx-Cq9cFSVh.js"];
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
