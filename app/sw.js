// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "20af146f6f56";
const ARQUIVOS = ["assets/AreaDaEquipe-CX-zsssZ.js","assets/Avatar-BTCTzVS1.js","assets/AvisoDeAtraso-ClKPEEmd.js","assets/BioDoMedico-ikphkABj.js","assets/BlocoConferir-VANxgtzX.js","assets/CaixaDePresente-BQl7SX1c.js","assets/Campo-C0ArvpXV.js","assets/CartaoDeAvisos-CDGx_jNT.js","assets/CartaoVisual-DiyIQ8XD.js","assets/Contador-BvTMYXwz.js","assets/EditorDeDias-BKsJCteQ.js","assets/EquipeDaClinica-BLbQsD2i.js","assets/Etapas-DnPDUJjj.js","assets/FaixaDaSemana-ChZtUTi9.js","assets/FichaDoPedido-DYGcMHcU.js","assets/Folha-CrF76ix_.js","assets/FolhaDoGoogle-fHjmFEji.js","assets/FolhaDocumento-D7XOjP1y.js","assets/FormularioDaAnamnese-CVF_qY5u.js","assets/Graficos-O0OKpsee.js","assets/IconesDoMenu-C5ULJN_t.js","assets/InicioDoConsultorio-BBjQKkMt.js","assets/Interruptor-BsL4lxeR.js","assets/IrParaOPainel-cYLyBCsz.js","assets/JanelaDaAjuda-Bg1vVqlB.js","assets/LinkDireto-mcU345Md.js","assets/MarcaPassoAPasso-Dt5fIFYp.js","assets/MolduraDeEntrada-xSQGSbHl.js","assets/MolduraDoPasso-BbRg4waf.js","assets/MolduraPainel-B2YKBM7R.js","assets/PaginaAcompanhamento-sABvGxNy.js","assets/PaginaAcompanhar-BMZsK68G.js","assets/PaginaAgenda-gjI_D3tG.js","assets/PaginaAjuda-D5zY34Zk.js","assets/PaginaAmostra-Cv_Rmwtj.js","assets/PaginaAnamnese-DLWn_wg_.js","assets/PaginaAnamneseGeral-CYDwYyyy.js","assets/PaginaAssinar-CsyaVyvi.js","assets/PaginaBio-BUxTjPga.js","assets/PaginaCadastro-D0ZGVMlI.js","assets/PaginaCalculadoras-CKip9134.js","assets/PaginaCodigo-C43dhNIB.js","assets/PaginaCompartilhados-CHssoY9y.js","assets/PaginaConfiguracoes-D3qByXYW.js","assets/PaginaConvite-CyZZ-SUk.js","assets/PaginaCriarConta-DmDKafF4.js","assets/PaginaDoMemed-Ceof4YzE.js","assets/PaginaEntrar-CROXeaHm.js","assets/PaginaEquipe-Bhww0CuT.js","assets/PaginaEsqueciSenha-CJme3OG7.js","assets/PaginaExcluirConta-tgSVLnBc.js","assets/PaginaFarmacia-CaQLgkDQ.js","assets/PaginaHoje-D36M41E3.js","assets/PaginaImprimirFicha-DUF8VcNR.js","assets/PaginaImprimirRelatorio-D9RuO6Zt.js","assets/PaginaInicio-CHLnCw41.js","assets/PaginaInstalar-DEL1s4q-.js","assets/PaginaLocais-B3wHzCcj.js","assets/PaginaMarca-iLXVANu7.js","assets/PaginaMeuCadastro-Fi-WCa5c.js","assets/PaginaMeusPedidos-C58Qes8T.js","assets/PaginaModeloAnamnese-C6sy_ii8.js","assets/PaginaNatal-C0uCjkwk.js","assets/PaginaNovaClinica-BXMVXQ8A.js","assets/PaginaNovaEvolucao-BkA7hO8F.js","assets/PaginaNovaSenha-CXKEdGK5.js","assets/PaginaNovoPedido-6_012i7B.js","assets/PaginaPaciente-DLTPZBFE.js","assets/PaginaPacientes-BzFfCGep.js","assets/PaginaPedido-J5M28LGF.js","assets/PaginaPlano-BMvP8sAk.js","assets/PaginaPrimeiroAcesso-BfVgHSZL.js","assets/PaginaQuadro-CXBNdcQC.js","assets/PaginaRecebimentos-Bkc6WUrb.js","assets/PaginaRelatorios-KI4lnR5G.js","assets/PaginaRespostas-B2CTIDCA.js","assets/PaginaTestarGratis-DQ4-PKmY.js","assets/PaginaVisaoDaClinica-OMOsWiHH.js","assets/PassoDoCodigo-6-695GVJ.js","assets/Pix-DZw0VD_7.js","assets/PlanoDaClinica-CUd4u2XD.js","assets/PrecoDoRemedio-CHbMTVPx.js","assets/Recorte-CdnUlzlx.js","assets/Renovacoes-BWxlYNE2.js","assets/ResultadoDaEscala-Cs7Sp07N.js","assets/SeletorDeArquivos-Cj2vj2Lh.js","assets/SeletorDeTema-DFLuBpQw.js","assets/acesso-C6_tIbWZ.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Ay6Mm3x_.js","assets/arrow-left-AipvrgNO.js","assets/arrow-right-DwG8ea1V.js","assets/arrow-up-8c3gC318.js","assets/arrow-up-right-Wfiyo1hz.js","assets/badge-check-B8eWF2dm.js","assets/bell-ring-2-Z8H9VO.js","assets/browser-Dj0MFofn.js","assets/building-complex-BcESxQv-.js","assets/busca-T46nECxU.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BNAgOfEc.js","assets/cadeado-BkHX4L8A.js","assets/calendar-check-2-DRbJBoCG.js","assets/calendar-plus-D82wbHid.js","assets/caminhoNeutro-kwfrDqo-.js","assets/check-check-BNK8szdE.js","assets/check-lpLUzT4Y.js","assets/chevron-right-ClVlY294.js","assets/clipboard-list-pEhtng3W.js","assets/clock-BpXUdZ_l.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BKR6nWBp.js","assets/consultas-BvcqOrZT.js","assets/consultorio-DCSBpGO9.js","assets/consultorio-n5JdjiMD.js","assets/convite-D_dv9W3m.js","assets/copy-Xvdo6qOQ.js","assets/cores-sugeridas-CaaPJamG.js","assets/credit-card-QtjSqecg.js","assets/dados-CGuknJgH.js","assets/dados-CLwBDQJj.js","assets/dados-DHidtDX0.js","assets/dados-DYEsw6mL.js","assets/dados-DZOKDkEF.js","assets/dados-DaJN5j-r.js","assets/dados-DhwuRTFr.js","assets/dados-DlEX_NP7.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DkfruU3r.js","assets/documentosDoAparelho-7ZoUl3Ed.js","assets/download-1DUpjop2.js","assets/duasEtapas--82U6OiH.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CxhBhLKj.js","assets/escalas-u5i24vjB.js","assets/exportar-CwOyLNE5.js","assets/exportar-D_pyIyn5.js","assets/external-link-BSvoz2Ij.js","assets/eye-off-BGavvs4W.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-74jG1mHh.js","assets/file-text-B8FI8Piz.js","assets/flask-conical-CXKzYdON.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DbxcBaoF.js","assets/gift-BXFaZ-LT.js","assets/guardas-MDm5RZcb.js","assets/headphones-DcUHy_Z-.js","assets/hoje-o2UoSMqb.js","assets/image-DcZC8zqu.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Cl1Fm-VO.js","assets/index-Bqf_SaDp.css","assets/index-M1GblgVl.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Bs1CxqDa.js","assets/liberado-CRJ0l93P.js","assets/licenca-DUnilygy.js","assets/link-1DoEinYw.js","assets/link-horizontal-DeIhKN0s.js","assets/linkDoPaciente-sukHUftR.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lock-4cOCfJG5.js","assets/lock-keyhole-DrhBoBgy.js","assets/map-pin-D67M4z9e.js","assets/marcaNoPainel-DTmMy3Bf.js","assets/message-circle--hL8jEQa.js","assets/message-square-text-BDc8yrmX.js","assets/minus-CXnxolic.js","assets/modulo-BaDaPfLK.js","assets/notebook-pen-CwwpWu0d.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-CttRaYVP.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DM2rKyhQ.js","assets/pencil-CZ7Y85Cf.js","assets/perguntas-Bic1ukDq.js","assets/phone-BymeiLY5.js","assets/pill-CgyrgLqU.js","assets/planos-CYwG7Yzd.js","assets/plus-1hQ13VjV.js","assets/precos-DasnqQ4p.js","assets/presente-CjnAsY0e.js","assets/printer-6qrw757y.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DulCdEpo.js","assets/regras-CDCRG_hK.js","assets/regras-CEX1tTfy.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Bh1lM5GK.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-7ujwG8db.js","assets/search-x-D_GI8t_S.js","assets/servidor-Ba5g3clP.js","assets/servidor-BurjH7x3.js","assets/servidor-D9Jz1k97.js","assets/servidor-DR1u93hk.js","assets/sessao-CCyIluxj.js","assets/share-2-CoXPZaC6.js","assets/share-CUBuuqZi.js","assets/shield-check-HYhWmSwA.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BYUHbYl9.js","assets/smartphone-CrzsJ7EU.js","assets/square-CtgI71jc.js","assets/src-BjWiC6V8.js","assets/star-BpvGRFXH.js","assets/stethoscope-tRWlSdoP.js","assets/store-CGgcAC0-.js","assets/supabase-CbZLGV3Y.js","assets/tag-BL6xAgCq.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CRlA5t83.js","assets/trash-DVAnK3HF.js","assets/ufs-CNOcWzD_.js","assets/upload-3mKbEaew.js","assets/useDigitando-CYJiE3_K.js","assets/useLocais-DTzM5i5h.js","assets/useNovidades-q-jqVJ7W.js","assets/user-plus-S80yCp0Z.js","assets/x-CHG7JaUi.js","assets/xlsx-Cq9cFSVh.js"];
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
