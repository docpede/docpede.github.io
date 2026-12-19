// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "809e544cd247";
const ARQUIVOS = ["assets/AreaDaEquipe-B2g2HqT3.js","assets/Avatar-C_4X30Sj.js","assets/AvisoDeAtraso-Dabwbwjz.js","assets/BioDoMedico-CyDSJ3ej.js","assets/BlocoConferir-DbOIE2-l.js","assets/CaixaDePresente-DP5U6DXa.js","assets/Campo-3OEABdlL.js","assets/CartaoDeAvisos-CZeN33qP.js","assets/CartaoVisual-BlGAzeA2.js","assets/Contador-Cm4m3mnA.js","assets/EditorDeDias-O9Xm_NRq.js","assets/EquipeDaClinica-BeKLH6RS.js","assets/Etapas-CltosXsC.js","assets/FaixaDaSemana-C63iF3iR.js","assets/FichaDoPedido-C4FFIf5a.js","assets/Folha-CS5ZpD11.js","assets/FolhaDoGoogle-Cut7zxDm.js","assets/FolhaDocumento-eXw7-MiL.js","assets/FormularioDaAnamnese-DkNWFKss.js","assets/Graficos-Bt73JJ0i.js","assets/IconesDoMenu-DElc3Ca3.js","assets/InicioDoConsultorio-D0G1fkFu.js","assets/Interruptor-CA88eytL.js","assets/IrParaOPainel-DN_DwUMt.js","assets/JanelaDaAjuda-CChUXj-s.js","assets/LinkDireto-B8hxZJLN.js","assets/MarcaPassoAPasso-MTFE310P.js","assets/MolduraDeEntrada-C-J0wiKL.js","assets/MolduraDoPasso-BK59mBQn.js","assets/MolduraIphone-B0fMZ3Vf.js","assets/MolduraPainel-Bsfn1dMI.js","assets/PaginaAcompanhamento-DPnsXndc.js","assets/PaginaAcompanhar-CgEnRKGg.js","assets/PaginaAgenda-C3NE3jOA.js","assets/PaginaAjuda-Driyzm3T.js","assets/PaginaAmostra-DqMXPI8-.js","assets/PaginaAnamnese-FIeOhZ1L.js","assets/PaginaAnamneseGeral-D87lw-XX.js","assets/PaginaAssinar-B0eoexTm.js","assets/PaginaBio-B_Mx6JFE.js","assets/PaginaCadastro-C-WyhzD7.js","assets/PaginaCalculadoras-DSRAel0o.js","assets/PaginaCodigo-m4jKAqw-.js","assets/PaginaCompartilhados-BFZIXh8O.js","assets/PaginaConfiguracoes-C9cFzzWg.js","assets/PaginaConvite-DlcBo8Pz.js","assets/PaginaCriarConta-cEDG--R7.js","assets/PaginaDoMemed-DBDuakED.js","assets/PaginaEntrar-GUZPn5-1.js","assets/PaginaEquipe-Cj0r8a6h.js","assets/PaginaEsqueciSenha-DJMbch2B.js","assets/PaginaExcluirConta-CKAB3emM.js","assets/PaginaFarmacia--c0a4jhP.js","assets/PaginaHoje-B0Fq9vbL.js","assets/PaginaImprimirFicha-BGp2FnBf.js","assets/PaginaImprimirRelatorio-CQdRWODp.js","assets/PaginaInicio-BwGznWCF.js","assets/PaginaInstalar-CBlJcwgK.js","assets/PaginaLocais-B87mJ8hK.js","assets/PaginaMarca-Cne0-1j5.js","assets/PaginaMeuCadastro-BId8PlRp.js","assets/PaginaMeusPedidos-C53mDT82.js","assets/PaginaModeloAnamnese-6KwXswb4.js","assets/PaginaNatal-Dwi1afO3.js","assets/PaginaNovaClinica-BYy9nLRH.js","assets/PaginaNovaEvolucao-Du8rz5Yo.js","assets/PaginaNovaSenha-B7xgjSoQ.js","assets/PaginaNovoPedido-DSeEqKrp.js","assets/PaginaPaciente-CMkI67KG.js","assets/PaginaPacientes-DF_EDwGH.js","assets/PaginaPedido-j3qzcBDR.js","assets/PaginaPlano-CkhXICAI.js","assets/PaginaPrimeiroAcesso-CDK2-lZo.js","assets/PaginaQuadro-Cm4DBYum.js","assets/PaginaRecebimentos-av458_qb.js","assets/PaginaRelatorios-BzSdI_o9.js","assets/PaginaRespostas-CGt7Wh9l.js","assets/PaginaTestarGratis-CDFMbk63.js","assets/PaginaVisaoDaClinica-CBp0rlgK.js","assets/PassoDoCodigo-Dqav1YBz.js","assets/PedidoDeTeste-Bo7nJiXZ.js","assets/Pix-B1OOVNSS.js","assets/PlanoDaClinica-9GVjVjky.js","assets/PrecoDoRemedio-DeJH0SF6.js","assets/Recorte-CmY5mjX_.js","assets/Renovacoes-D9tVuxw0.js","assets/ResultadoDaEscala-DJJPpgCs.js","assets/SeletorDeArquivos-CuefnB-L.js","assets/SeletorDeTema-CwFARZBY.js","assets/acesso-Bn-Ag0XZ.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CZ5FX5ba.js","assets/arrow-left-CQUo4VKb.js","assets/arrow-right-COBF7JZ2.js","assets/arrow-up-gENlJsBc.js","assets/arrow-up-right-h02u8lHl.js","assets/badge-check-DBkxOfqw.js","assets/bell-BsSaj3Lg.js","assets/bell-ring-Bajs0zWh.js","assets/browser-Dj0MFofn.js","assets/building-complex-YKVzwrYi.js","assets/busca-B4o3aHdC.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BecgSSmY.js","assets/cadeado-C8_S6PNY.js","assets/calendar-check-2-CkUXIgcQ.js","assets/calendar-plus-4o6dCYoD.js","assets/caminhoNeutro-CDiGKh4N.js","assets/check-OO4f2Gpm.js","assets/check-check-C5WP_znT.js","assets/chevron-right-C32vyEbL.js","assets/clipboard-list-BOeoZUtT.js","assets/clock-Dzy-v86s.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-qykm9hpK.js","assets/consultas-BvcqOrZT.js","assets/consultorio-Bx9HZX_w.js","assets/consultorio-CsWwHg1j.js","assets/convite-C7B3sB_4.js","assets/copy-B6py6uPY.js","assets/cores-sugeridas-Uhy3i3nt.js","assets/credit-card-Cg5PpWCL.js","assets/dados-BXRxqE3c.js","assets/dados-BrbXCR64.js","assets/dados-BsGDjtQO.js","assets/dados-DE4-KH-N.js","assets/dados-DlS7fVwG.js","assets/dados-Dth2Zn83.js","assets/dados-Vk_11nfj.js","assets/dados-yw6ttgOR.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-Ded1P1a7.js","assets/documentosDoAparelho-Dbv8Flua.js","assets/download-B7iQDNmI.js","assets/duasEtapas-CQmp5B1M.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CzpvtSlC.js","assets/escalas-u5i24vjB.js","assets/exportar-BO70plJ1.js","assets/exportar-CAJSzfHg.js","assets/external-link-DnH5c0ox.js","assets/eye-off-5XQQ1Zib.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-BsKXReyE.js","assets/file-text-Bo4nGmgc.js","assets/flask-conical-C5GNWFG4.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-gR99w39N.js","assets/gift-X9eXkOp9.js","assets/guardas-DTkZ0BY0.js","assets/headphones-CcSj4kN5.js","assets/hoje-o2UoSMqb.js","assets/image-BwbfwOlQ.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-G3-3hDDj.js","assets/index-DMTq3aw1.css","assets/index-Dr4w9wOy.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DBqSJQnF.js","assets/liberado-DeHe6-vF.js","assets/licenca-Do_i9SuN.js","assets/link-1DoEinYw.js","assets/link-horizontal-9QFMKYbe.js","assets/linkDoPaciente-DqPi65C-.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lock-hNLnzGUm.js","assets/lock-keyhole-BGgInOuz.js","assets/map-pin-CEqdXPu0.js","assets/marcaNoPainel-CHTixv4Y.js","assets/message-circle-CHDn7dE1.js","assets/message-square-text-mnF5-h8K.js","assets/minus-1EB7yC_r.js","assets/modulo-D6qQn1Nu.js","assets/notebook-pen-D8_JEAgd.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-CcsOyAYr.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-CHGsbqMm.js","assets/pencil-DzdLTTdW.js","assets/perguntas-Bic1ukDq.js","assets/phone-DODSmWh5.js","assets/pill-DnWfRrB8.js","assets/planos-CYwG7Yzd.js","assets/plus-D4CY07zx.js","assets/precos-DasnqQ4p.js","assets/presente-DDTlTIR6.js","assets/printer-BEBJrXAt.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-BrVRNhs5.js","assets/regras-BN9P49GU.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CB0FvGnS.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search--tdXUwqw.js","assets/search-x-CiFFY2eG.js","assets/send-Cp9mHoG7.js","assets/servidor-BurjH7x3.js","assets/servidor-CQV07ZkH.js","assets/servidor-DJUn8OfX.js","assets/servidor-DS-R4xPH.js","assets/sessao-C-HV0N04.js","assets/share-2-DaNjlHii.js","assets/share-D9YImTW6.js","assets/shield-check-gtp0K-Uf.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BU4_-vqQ.js","assets/smartphone-D6prQjQ8.js","assets/square-CDjANXGO.js","assets/src-DbyPmGZs.js","assets/star-ZDTY3Mbj.js","assets/stethoscope-Bpb7EgUo.js","assets/store-BdLCLNOg.js","assets/supabase-CbZLGV3Y.js","assets/tag-Bq4S30Ds.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-qDgokiBo.js","assets/trash-DjLCZ8vr.js","assets/ufs-CNOcWzD_.js","assets/upload-C7AcwbVJ.js","assets/useDigitando-MN9MgMwc.js","assets/useLocais-C_I1GoE2.js","assets/useNovidades-BykITQPt.js","assets/user-plus-Dsk7jg-F.js","assets/x-CgmPFYGs.js","assets/xlsx-Cq9cFSVh.js"];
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
