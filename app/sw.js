// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4aad97ff91b8";
const ARQUIVOS = ["assets/AreaDaEquipe-DR-AmRo2.js","assets/Avatar-BnV2XZWe.js","assets/AvisoDeAtraso-D93WnKzJ.js","assets/BioDoMedico-BJ_u0mJn.js","assets/BlocoConferir-CeA-oae6.js","assets/CaixaDePresente-DvcwJdjl.js","assets/Campo-CE2W6bmn.js","assets/CartaoDeAvisos-DacoJQ9L.js","assets/CartaoVisual-tY6W1lEM.js","assets/Contador-D_HTLIh5.js","assets/EditorDeDias-dsw5uJ6k.js","assets/EquipeDaClinica-Dq0V1pVe.js","assets/Etapas-CiNFSD6Z.js","assets/FaixaDaSemana-CDVd-qPP.js","assets/FichaDoPedido-DCOf7k_s.js","assets/Folha-C77lJG0g.js","assets/FolhaDoGoogle-BzH_TnoA.js","assets/FolhaDocumento-BQj29dIV.js","assets/FormularioDaAnamnese-BAFPYPA9.js","assets/Graficos-ct1TRZze.js","assets/IconesDoMenu-DB7GP7me.js","assets/InicioDoConsultorio-BZHbkqyP.js","assets/Interruptor-Cp26Ii78.js","assets/IrParaOPainel-BU7tAYyL.js","assets/JanelaDaAjuda-CoU4az9Y.js","assets/LinkDireto-msPoZgr-.js","assets/MarcaPassoAPasso-DALLHfd_.js","assets/MolduraDeEntrada-Bl6syC60.js","assets/MolduraDoPasso-Cpw0SONt.js","assets/MolduraIphone-CUb4hRYs.js","assets/MolduraPainel-D-2TsMx4.js","assets/PaginaAcompanhamento-QtpwEmLE.js","assets/PaginaAcompanhar-CgHeXnx5.js","assets/PaginaAgenda-_YMiDHqc.js","assets/PaginaAjuda-Dtf3LkzH.js","assets/PaginaAmostra-8Eiw63e_.js","assets/PaginaAnamnese-BmXAKGoF.js","assets/PaginaAnamneseGeral-BD83At5R.js","assets/PaginaAssinar-DBhLiISL.js","assets/PaginaBio-BwqkcBo6.js","assets/PaginaCadastro-CiFToH64.js","assets/PaginaCalculadoras-DEFmkmmW.js","assets/PaginaCodigo-DyXOd0jl.js","assets/PaginaCompartilhados-DVwkW1hk.js","assets/PaginaConfiguracoes-jhxvvPMS.js","assets/PaginaConvite-2PGSBcF4.js","assets/PaginaCriarConta-T8CnCyl1.js","assets/PaginaDoMemed-B7HZNPe_.js","assets/PaginaEntrar-KiPqz6-D.js","assets/PaginaEquipe-C95HtbrQ.js","assets/PaginaEsqueciSenha-CRd_GQ-F.js","assets/PaginaExcluirConta-BejDwXc6.js","assets/PaginaFarmacia-C_5tVzFJ.js","assets/PaginaHoje-BdHV2XpZ.js","assets/PaginaImprimirFicha-Cj1des4R.js","assets/PaginaImprimirRelatorio-qCyYrxtQ.js","assets/PaginaInicio-BLgw6wTu.js","assets/PaginaInstalar-D0zfdUkF.js","assets/PaginaLocais-DbFC0y_K.js","assets/PaginaMarca-D4ksUdbx.js","assets/PaginaMeuCadastro-BDk9AjM7.js","assets/PaginaMeusPedidos-15GvWdmh.js","assets/PaginaModeloAnamnese-CibOKyEs.js","assets/PaginaNatal-CY7Dc7rO.js","assets/PaginaNovaClinica-BCLnaMhg.js","assets/PaginaNovaEvolucao-DA8v3GEY.js","assets/PaginaNovaSenha-DFlvr61c.js","assets/PaginaNovoPedido-ClfUQp9H.js","assets/PaginaPaciente-Xqm5L2y4.js","assets/PaginaPacientes-BeD7_9Vl.js","assets/PaginaPedido-DGMhYU_6.js","assets/PaginaPlano-CyStcMZ7.js","assets/PaginaPrimeiroAcesso-D2Kk0eN0.js","assets/PaginaQuadro-bKUW_OJY.js","assets/PaginaRecebimentos-CMjFqde7.js","assets/PaginaRelatorios-Ry71bEGo.js","assets/PaginaRespostas-g77lXiCD.js","assets/PaginaTestarGratis-Ba-K8wQB.js","assets/PaginaVisaoDaClinica-BPeaet_u.js","assets/PassoDoCodigo-BcURM52d.js","assets/PedidoDeTeste-BlcQxDKc.js","assets/Pix-DlNBW9XK.js","assets/PlanoDaClinica-BVTeHReb.js","assets/PrecoDoRemedio-BfxhMGak.js","assets/Recorte-B_rBn2MI.js","assets/Renovacoes-hwOxSRSv.js","assets/ResultadoDaEscala-CS0xIZP4.js","assets/SeletorDeArquivos-CIsqO4Le.js","assets/SeletorDeTema-7STawaO9.js","assets/acesso-DjFo_HF1.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-pFjoXmgS.js","assets/arrow-left-CvNQqeW3.js","assets/arrow-right-BVhjQKq2.js","assets/arrow-up-5g12Juvh.js","assets/arrow-up-right-CtpRCusw.js","assets/badge-check-DL1RPVEn.js","assets/bell-5VVAIVwt.js","assets/bell-ring-Bnfntyat.js","assets/browser-Dj0MFofn.js","assets/building-complex-BGrscXDH.js","assets/busca-Cckhft9A.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BgfUeZmx.js","assets/cadeado-Dkj8QQxk.js","assets/calendar-check-2-Dn1Xd_qY.js","assets/calendar-plus-qb547WGR.js","assets/caminhoNeutro-DER7qPtJ.js","assets/check-C1yk0Qkm.js","assets/check-check-BPTr6GGt.js","assets/chevron-right-DS5TtaPO.js","assets/clipboard-list-COEXUpbN.js","assets/clock-BtWi_2Gw.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DYywoS-z.js","assets/consultas-BvcqOrZT.js","assets/consultorio--UGXMfkD.js","assets/consultorio-D0tFdTfV.js","assets/convite-Pq6SN6MG.js","assets/copy-DL-VGXKa.js","assets/cores-sugeridas-CHji3Hbp.js","assets/credit-card-pQmra10T.js","assets/dados-B1v4HIU1.js","assets/dados-BCrC6bxZ.js","assets/dados-BPKNodUe.js","assets/dados-C2dDNne_.js","assets/dados-Co9f_4tk.js","assets/dados-CpRZVXoT.js","assets/dados-De9benPz.js","assets/dados-GdiXNTMe.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-nmrMLKfc.js","assets/documentosDoAparelho-D2ovTRwI.js","assets/download-8JRMgWM8.js","assets/duasEtapas-Z8q2ZLQt.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BndXZj-T.js","assets/escalas-u5i24vjB.js","assets/exportar-Fx38wARp.js","assets/exportar-x7Kk9A6V.js","assets/external-link-D9gvFIvr.js","assets/eye-off-DrR-LNXy.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-Dcpw-dP1.js","assets/file-text-BBbsPgXH.js","assets/flask-conical-yjva6q6-.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-B2CIshgx.js","assets/gift-DUfMRbrQ.js","assets/guardas-BczKstGt.js","assets/headphones-C9GTqL72.js","assets/hoje-o2UoSMqb.js","assets/image-C_yf3ikk.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-g4_TVWHU.js","assets/index-B367hPBf.js","assets/index-DMTq3aw1.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CFTWY7Z5.js","assets/liberado-C8o3r1XE.js","assets/licenca-CndWpact.js","assets/link-1DoEinYw.js","assets/link-horizontal-BfrH8zc8.js","assets/linkDoPaciente-B9rqqKo8.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lock-B952tXyy.js","assets/lock-keyhole-BIFBi4G2.js","assets/map-pin-D5wG9LNh.js","assets/marcaNoPainel-BtNGZFJ3.js","assets/message-circle-C24sRZDJ.js","assets/message-square-text-idWz8EOA.js","assets/minus-BT8hzqk8.js","assets/modulo-BuLAnH5H.js","assets/notebook-pen-Bz8_sPJW.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-Czpc7spN.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DDvtDFkJ.js","assets/pencil-DlSTG1Qu.js","assets/perguntas-Bic1ukDq.js","assets/phone-BoSWBlHK.js","assets/pill-riWfwBGm.js","assets/planos-CYwG7Yzd.js","assets/plus-w2ZuNqyI.js","assets/precos-DasnqQ4p.js","assets/presente-Bpge8BEe.js","assets/printer-DspoihaY.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CL_ypp17.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-D3waZrwf.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CeUTvnzb.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DCz50ZXQ.js","assets/search-x-C_I_e_qU.js","assets/send-B4JHJpL4.js","assets/servidor-BurjH7x3.js","assets/servidor-Bzpko_0O.js","assets/servidor-CdD4Jxeu.js","assets/servidor-XHbxDa4_.js","assets/sessao-DI9GW0ec.js","assets/share-2-B-xZLgel.js","assets/share-NZhPspsE.js","assets/shield-check-CQwXNWKt.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BzJMN49X.js","assets/smartphone-C46F2gYw.js","assets/square-ndIy-X-j.js","assets/src-ha3-duDZ.js","assets/star-D3f_aFsh.js","assets/stethoscope-C6ESHPFp.js","assets/store-CGub3dZg.js","assets/supabase-CbZLGV3Y.js","assets/tag-D7eXD_uO.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-_RIAsIoM.js","assets/trash-CXEWNvIK.js","assets/ufs-CNOcWzD_.js","assets/upload-DeBzyRKn.js","assets/useDigitando-BeNS27Ab.js","assets/useLocais-hbDSi6H9.js","assets/useNovidades-B4Lb2FVq.js","assets/user-plus-c-OEtuwB.js","assets/x-Cad4xmbA.js","assets/xlsx-Cq9cFSVh.js"];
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
