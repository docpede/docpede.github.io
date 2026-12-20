// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9db10b94d173";
const ARQUIVOS = ["assets/AreaDaEquipe-NwHO_TwX.js","assets/Avatar-DkOO0vKW.js","assets/AvisoDeAtraso-CTQ65yO_.js","assets/AvisoDeMensagem-elq_tS8w.js","assets/BioDoMedico-DlDRawzf.js","assets/BlocoConferir-CtR0cZ1b.js","assets/CaixaDePresente-HCp-vtn5.js","assets/Campo-Dixn-3k2.js","assets/CartaoDeAvisos-FbQIr3-C.js","assets/CartaoVisual-B4fl13Rd.js","assets/Contador-D2OaFfBH.js","assets/EditorDeDias-BzERYR3c.js","assets/EquipeDaClinica-CW2nMdYO.js","assets/Etapas-VtVGVVG4.js","assets/FaixaDaSemana-CLsxp6fd.js","assets/FichaDoPedido-DGM5KvO3.js","assets/Folha-dlG-TaZS.js","assets/FolhaDoGoogle-BO2AYAJA.js","assets/FolhaDocumento-Cmw7gP7p.js","assets/FormularioDaAnamnese-AkS22nS-.js","assets/Graficos-C7-AbO-q.js","assets/IconesDoMenu-VUGRrYqM.js","assets/InicioDoConsultorio-BqRk40M-.js","assets/Interruptor-BKVL4O-a.js","assets/IrParaOPainel-Dx5Z6O1N.js","assets/JanelaDaAjuda-BN2uDeBq.js","assets/LinkDireto-aqRcowtL.js","assets/MarcaPassoAPasso-B_Z5NOXQ.js","assets/MolduraDeEntrada-BKozZUyX.js","assets/MolduraDoPasso-iV4BAUog.js","assets/MolduraIphone-BEpHMfNM.js","assets/MolduraPainel-Cx0_VYYD.js","assets/PaginaAcompanhamento-CKyPn4Hb.js","assets/PaginaAcompanhar-BSZ0Q2Wf.js","assets/PaginaAgenda-BTVKlVbH.js","assets/PaginaAjuda-C2kgqen1.js","assets/PaginaAmostra-C0JYyj5e.js","assets/PaginaAnamnese-DK6JTKAa.js","assets/PaginaAnamneseGeral-DZgwVPIn.js","assets/PaginaAssinar-D3s9E9up.js","assets/PaginaBio-CV6crZ_w.js","assets/PaginaCadastro-Dydh2tmu.js","assets/PaginaCalculadoras-DdjbXM8C.js","assets/PaginaCodigo-D4iJDyAA.js","assets/PaginaCompartilhados-igudXfI4.js","assets/PaginaConfiguracoes-CCO1trry.js","assets/PaginaConvite-DB5IdXND.js","assets/PaginaCriarConta-DS9pY8_-.js","assets/PaginaDoMemed-DYiAkCgP.js","assets/PaginaEntrar-P-xmF3Fr.js","assets/PaginaEquipe-B1iwz1jV.js","assets/PaginaEsqueciSenha-DpqsOO2X.js","assets/PaginaExcluirConta-CuAFkQ86.js","assets/PaginaFarmacia-D-m_5wK7.js","assets/PaginaHoje-GqSruE9o.js","assets/PaginaImprimirFicha-CbmLYG4q.js","assets/PaginaImprimirRelatorio-CkVWfY4k.js","assets/PaginaInicio-BGRivJQu.js","assets/PaginaInstalar-C4TewIRl.js","assets/PaginaLocais-CMy_jXk-.js","assets/PaginaMarca-Bzcs-Ck8.js","assets/PaginaMeuCadastro-Cdd762-c.js","assets/PaginaMeusPedidos-KGJIAloD.js","assets/PaginaModeloAnamnese-5FB_w0ch.js","assets/PaginaNatal-CeApaxUs.js","assets/PaginaNovaClinica-DAIiA33_.js","assets/PaginaNovaEvolucao-Bh35j-eT.js","assets/PaginaNovaSenha-DUYS2qc3.js","assets/PaginaNovoPedido-BP7xNPuF.js","assets/PaginaPaciente-CD8f7lGX.js","assets/PaginaPacientes-ClQB506q.js","assets/PaginaPedido-KitgRlv5.js","assets/PaginaPlano-BUqImP_P.js","assets/PaginaPrimeiroAcesso-Cq66-S4f.js","assets/PaginaQuadro-2dxyKUc_.js","assets/PaginaRecebimentos-TVKdShLZ.js","assets/PaginaRelatorios-DAoHDCjV.js","assets/PaginaRespostas-CqeZIV_1.js","assets/PaginaTestarGratis-DwZLT1H7.js","assets/PaginaVisaoDaClinica-v_OYFdAP.js","assets/PassoDoCodigo-CL2DZb28.js","assets/PedidoDeTeste-FQGRs0eK.js","assets/Pix-DjF46YI0.js","assets/PlanoDaClinica-CdYB5K8V.js","assets/PrecoDoRemedio-CdMO0zSL.js","assets/Recorte-k7H-AOQc.js","assets/Renovacoes-DPOlsdmu.js","assets/ResultadoDaEscala-TRfEU79o.js","assets/SeletorDeArquivos-CCUNm1C2.js","assets/SeletorDeTema-CF7oIkVH.js","assets/_virtual_textos-da-tela-oeNalznf.js","assets/acesso-DGiPwz1u.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Dl3tgiqW.js","assets/arrow-left-BFR8yDoT.js","assets/arrow-right-CzFjn9i5.js","assets/arrow-up-ZoUtZOHX.js","assets/arrow-up-right-ubXwDeim.js","assets/at-sign-DvBHrZ-Y.js","assets/badge-check-BSIFuwtz.js","assets/bell-DJ4Cf-6r.js","assets/bell-ring-Dfl8ENlI.js","assets/browser-Dj0MFofn.js","assets/building-complex-B2F0LHzn.js","assets/busca-BlkB9BtH.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-uTuHnxvW.js","assets/cadeado-CI9_jeL-.js","assets/calendar-check-2-CuGPw4OB.js","assets/calendar-plus-RABvGLQ2.js","assets/caminhoNeutro-qOnSrzVx.js","assets/check-CxoExddq.js","assets/check-check-CK3dAEJf.js","assets/chevron-right-Bnafk-xI.js","assets/clipboard-list-CXx4oLyc.js","assets/clock-B5cyl9HX.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-Biya2xBc.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BYGOFlUj.js","assets/consultorio-Bx7WVYBu.js","assets/convite-QlpM0pIx.js","assets/copy-WUxIJ5Jb.js","assets/cores-sugeridas-CGoMxxjH.js","assets/credit-card-Cm2sM81j.js","assets/dados-BPdZZS3g.js","assets/dados-CZ6EH6E9.js","assets/dados-D4cJ6y0h.js","assets/dados-D4wKi25O.js","assets/dados-DJoP3uaG.js","assets/dados-Dm0KIewP.js","assets/dados-HJOK-AN3.js","assets/dados-Y8JQvxDt.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-B17tBg0b.js","assets/documentosDoAparelho-D1fUyz4V.js","assets/download-Bmn4NPFv.js","assets/duasEtapas-CF3gN4LZ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Cdpq2AmV.js","assets/escalas-u5i24vjB.js","assets/exportar-B-4bUhYP.js","assets/exportar-DwVbt7Ad.js","assets/external-link-jPkag9IX.js","assets/eye-C1p95AfI.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-De-arqD2.js","assets/file-spreadsheet-93xfxDsr.js","assets/file-text-Dcr12Mq4.js","assets/flask-conical-DKYG1Ven.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BzzfhMbx.js","assets/gift-Bgkpjbu4.js","assets/guardas-DiBrnuQW.js","assets/headphones-Be4fzoLq.js","assets/hoje-o2UoSMqb.js","assets/image-B6PtbUa_.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-C16qrOI0.js","assets/index-DHUdaA1X.css","assets/index-a6Z9YzDh.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-BTPxavVX.js","assets/liberado-DS4_pVW-.js","assets/licenca-Bp6t5T5O.js","assets/link-1DoEinYw.js","assets/link-horizontal-D4zsYH9A.js","assets/linkDoPaciente-DL9VbwOL.js","assets/list-checks-B7kqB3aL.js","assets/lock-RnPrQNdm.js","assets/lock-keyhole-D6fKuT8I.js","assets/map-pin-BOV4vLFk.js","assets/marcaNoPainel-BiT2FIbY.js","assets/memedAtivo-DHqoOSoZ.js","assets/message-circle-iUke8LX0.js","assets/message-square-text-Cz2oIW17.js","assets/minus-C4X05n4G.js","assets/modulo-lGxCeq60.js","assets/notebook-pen-IqBctg48.js","assets/origem-LY1LeSy4.js","assets/party-popper-CDHQrsiv.js","assets/passos-U4wg9Rrx.js","assets/pecas-BkYBlXtq.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-Wh2bNW2G.js","assets/pencil-BpL6P91J.js","assets/perguntas-Bic1ukDq.js","assets/phone-BqNe4pxK.js","assets/pill-BjluPeZN.js","assets/planos-CYwG7Yzd.js","assets/plus-CXZg675X.js","assets/precos-DasnqQ4p.js","assets/presente-DnBxm-Np.js","assets/printer-o7JNhD71.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DwN8hPmG.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-DYZacQTe.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-Cv3ZQx0u.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DnJ0UIp9.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-D2qEE-DR.js","assets/search-x-CSB-Z9GU.js","assets/send-FTFXMcTR.js","assets/servidor-BTps-0LS.js","assets/servidor-BurjH7x3.js","assets/servidor-CPP4F3cd.js","assets/servidor-DqAifKQi.js","assets/servidor-tujCjHGV.js","assets/sessao-DUaz-nQk.js","assets/share-2-cC7FU8QY.js","assets/share-DvJ9mfgK.js","assets/shield-check-CkscYf0Y.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-1wqlWZpS.js","assets/smartphone-BSzc74if.js","assets/square-BbOWxKpJ.js","assets/src-CHXE-Z52.js","assets/star-COXotZu6.js","assets/stethoscope-CLwFADIL.js","assets/store-CkRyOicq.js","assets/supabase-CbZLGV3Y.js","assets/tag-DZaS8zmz.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-L4-nODIs.js","assets/trash-EZejwS3l.js","assets/ufs-CNOcWzD_.js","assets/upload-DA0T2YHU.js","assets/useDigitando-BEpymaCB.js","assets/useLocais-BXU8e66m.js","assets/user-plus-B03aSPJ9.js","assets/x-fdsARCrM.js","assets/xlsx-Cq9cFSVh.js"];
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
