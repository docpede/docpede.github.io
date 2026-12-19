// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "dfe83b8b41c2";
const ARQUIVOS = ["assets/AreaDaEquipe-DGC93Rn0.js","assets/Avatar-Zz_4twId.js","assets/AvisoDeAtraso-BgLic-X7.js","assets/BioDoMedico-CKDKCrch.js","assets/BlocoConferir-D8spotLl.js","assets/CaixaDePresente-DfgPZd3o.js","assets/Campo-Cj3Rrv6N.js","assets/CartaoDeAvisos-C1YZCmp7.js","assets/CartaoVisual-CfchQP-B.js","assets/Contador-oOyIVD61.js","assets/EditorDeDias-BiyOjlZh.js","assets/EquipeDaClinica-Ckvy8k3D.js","assets/Etapas-D4OCV_gB.js","assets/FaixaDaSemana-CzDruNFj.js","assets/FichaDoPedido-Btp5B17g.js","assets/Folha-B4l2Jh_u.js","assets/FolhaDoGoogle-CaVHlEZG.js","assets/FolhaDocumento-wg-MRpos.js","assets/FormularioDaAnamnese-Bm6zfoSs.js","assets/Graficos-BpHvL7gE.js","assets/IconesDoMenu-BRUkBH5M.js","assets/InicioDoConsultorio-DQoWSvq-.js","assets/Interruptor-fDChVZ-Y.js","assets/IrParaOPainel-F2DlRDiw.js","assets/JanelaDaAjuda-BbB0nOQb.js","assets/LinkDireto-C2HXZ1XQ.js","assets/MarcaPassoAPasso-BPcvyyJz.js","assets/MolduraDeEntrada-D52vO-Ks.js","assets/MolduraDoPasso-BHi1ZIaL.js","assets/MolduraPainel-R8SoCNCb.js","assets/PaginaAcompanhamento-CvpGD1fJ.js","assets/PaginaAcompanhar-nGjzWB3g.js","assets/PaginaAgenda-COX2jSGC.js","assets/PaginaAjuda-DdJJqfqA.js","assets/PaginaAmostra-D3qD5ws2.js","assets/PaginaAnamnese-BOeeE_Ei.js","assets/PaginaAnamneseGeral-DeOsl_s-.js","assets/PaginaAssinar-B3-ulQ3k.js","assets/PaginaBio-Gg5bt_2o.js","assets/PaginaCadastro-BM3KexxF.js","assets/PaginaCalculadoras-CS4fMuUf.js","assets/PaginaCodigo-vJo8gYkn.js","assets/PaginaCompartilhados-DUU2kGLd.js","assets/PaginaConfiguracoes-BeJ35yZ5.js","assets/PaginaConvite-C4FAQPtw.js","assets/PaginaCriarConta-D63ps96M.js","assets/PaginaDoMemed-BRU1-zlG.js","assets/PaginaEntrar-zekdFNGs.js","assets/PaginaEquipe-WHx9S4zb.js","assets/PaginaEsqueciSenha-C_JZUxPO.js","assets/PaginaExcluirConta-CikF0dhX.js","assets/PaginaFarmacia-DX7Z9U5s.js","assets/PaginaHoje-D2er1z0Q.js","assets/PaginaImprimirFicha-D2MerCNZ.js","assets/PaginaImprimirRelatorio-kocIpgyn.js","assets/PaginaInicio-DGiF_z2s.js","assets/PaginaInstalar-Dap15xDS.js","assets/PaginaLocais-_uiNbQH5.js","assets/PaginaMarca-NjeW77hw.js","assets/PaginaMeuCadastro-waEaE2Nj.js","assets/PaginaMeusPedidos-CeZ3Rgt5.js","assets/PaginaModeloAnamnese-DAUJNTDr.js","assets/PaginaNatal-m-9UHLc7.js","assets/PaginaNovaClinica-BjkCcLio.js","assets/PaginaNovaEvolucao-CryP3Plj.js","assets/PaginaNovaSenha-CQLFm_dW.js","assets/PaginaNovoPedido-DcWaCuFO.js","assets/PaginaPaciente-BrU5dY95.js","assets/PaginaPacientes-DzlT9NWM.js","assets/PaginaPedido-C6KjgQWh.js","assets/PaginaPlano-C8hl2FbY.js","assets/PaginaPrimeiroAcesso-LHwudAXq.js","assets/PaginaQuadro-DxdLV-bI.js","assets/PaginaRecebimentos-Do2K3AbS.js","assets/PaginaRelatorios-C_AAzCKM.js","assets/PaginaRespostas-CVkXdjhc.js","assets/PaginaTestarGratis-DTjwgW1h.js","assets/PaginaVisaoDaClinica-BBFJMElN.js","assets/PassoDoCodigo-BX8rICnh.js","assets/Pix-xkj5tv7y.js","assets/PlanoDaClinica-CMndiexh.js","assets/PrecoDoRemedio-Dp_II4Y-.js","assets/Recorte-Cvwo06Cl.js","assets/Renovacoes-CQVRbqdb.js","assets/ResultadoDaEscala-cneWuGWl.js","assets/SeletorDeArquivos-D0FSF-FB.js","assets/SeletorDeTema-84AtutnV.js","assets/acesso-Bn6IJTGa.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-C6G2fKQs.js","assets/arrow-left-DDDITGEg.js","assets/arrow-right-CEC9HlbK.js","assets/arrow-up-BFXohsXO.js","assets/arrow-up-right-UMlyK_KI.js","assets/badge-check--6L_PdxB.js","assets/bell-ring-DrooNtCc.js","assets/browser-Dj0MFofn.js","assets/building-complex-DHZnMcWS.js","assets/busca-B0BVHeav.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-q8kh3BF0.js","assets/cadeado-BQaF2s42.js","assets/calendar-check-2-BX_WhmvX.js","assets/calendar-plus-2rXukFIf.js","assets/caminhoNeutro-DU1GTAs_.js","assets/check-B4hhRnsq.js","assets/check-check-DVfMJz11.js","assets/chevron-right-DaMs7Qeh.js","assets/clipboard-list-BGimZ3LZ.js","assets/clock-BjN3MGce.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BOQP_viy.js","assets/consultas-BvcqOrZT.js","assets/consultorio-0QX8RlBY.js","assets/consultorio-BAPrb9gE.js","assets/convite-DuHmTGOC.js","assets/copy-CsA4T16E.js","assets/cores-sugeridas-D4QG9uHK.js","assets/credit-card-CW1utTq9.js","assets/dados-BDOk8nWG.js","assets/dados-C7LGBef-.js","assets/dados-C_BqVq4I.js","assets/dados-D2n-3Mj2.js","assets/dados-D7xZHs6p.js","assets/dados-DZZNqi9-.js","assets/dados-Dh256AXA.js","assets/dados-troqgpma.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BSm5wopG.js","assets/documentosDoAparelho-CqOoDBn9.js","assets/download-D2e47aYJ.js","assets/duasEtapas-Deg71PbA.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DC0BTIXH.js","assets/escalas-u5i24vjB.js","assets/exportar-BAp_vklH.js","assets/exportar-Zr-agWby.js","assets/external-link-CL_p6uRU.js","assets/eye-off-B7N901LZ.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-DmfKUJ9L.js","assets/file-text-C6LkgGTM.js","assets/flask-conical-DXvcibXJ.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BtbmKAEY.js","assets/gift-Cv9yLes3.js","assets/guardas-C0SXZkb9.js","assets/headphones-B7Ji3N0A.js","assets/hoje-o2UoSMqb.js","assets/image-CFozFdzt.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Dh2Ndype.js","assets/index-CcQ079sX.css","assets/index-DwYgA8j3.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-bb2MhwTy.js","assets/liberado-ZI_-roLM.js","assets/licenca-BU54Re5d.js","assets/link-1DoEinYw.js","assets/link-horizontal-D-y-OiGg.js","assets/linkDoPaciente-o-qNigvT.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lock-3F9K61Ke.js","assets/lock-keyhole-Bxn-In0o.js","assets/map-pin-7MvC3-BS.js","assets/marcaNoPainel-Cu-5rKpe.js","assets/message-circle-QT690ikh.js","assets/message-square-text-Dnp4G3DO.js","assets/minus-DwB14GpS.js","assets/modulo-BHBXNEOe.js","assets/notebook-pen--7XnyJJ1.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-BB0XF0rJ.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DJVMByKZ.js","assets/pencil-CwKTWmzb.js","assets/perguntas-Bic1ukDq.js","assets/phone-DFKnxZiO.js","assets/pill-4TJlT-DO.js","assets/planos-CYwG7Yzd.js","assets/plus-qrxeFRfA.js","assets/precos-DasnqQ4p.js","assets/presente-DqfS1kgA.js","assets/printer-CJ2CzEOP.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-TPrWiuQT.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-Cv4xWA8f.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Bihkl2VZ.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DBCZhqdG.js","assets/search-x-C6t9nOMx.js","assets/servidor-BurjH7x3.js","assets/servidor-DONGkd-H.js","assets/servidor-DgFR8wno.js","assets/servidor-Dp2dwdVB.js","assets/sessao-lvzBAsh5.js","assets/share-2-D77Df_Ov.js","assets/share-B-Aii-yx.js","assets/shield-check-mY_cuGvZ.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BM02XE4r.js","assets/smartphone-CrIud3MP.js","assets/square-CuqVyj-f.js","assets/src-CIOFvhS2.js","assets/star-Dt4D-X8D.js","assets/stethoscope-CTBUCjIm.js","assets/store-DTdodFKK.js","assets/supabase-CbZLGV3Y.js","assets/tag-P3iOXwPh.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-B3ZzD39U.js","assets/trash-PwWYwNLD.js","assets/ufs-CNOcWzD_.js","assets/upload-DP_Q7kMS.js","assets/useDigitando-B4S-y2dl.js","assets/useLocais-Ci5OWuul.js","assets/useNovidades-Dzp6KWXu.js","assets/user-plus-ChfC3Pur.js","assets/x-Cxw31XSb.js","assets/xlsx-Cq9cFSVh.js"];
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
