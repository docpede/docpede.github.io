// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "9986d61a23f5";
const ARQUIVOS = ["assets/AreaDaEquipe-BFiqMv8n.js","assets/Avatar-DFiPuKhS.js","assets/AvisoDeAtraso-BGl8OyJ5.js","assets/BioDoMedico-BnTuWv75.js","assets/BlocoConferir-C4cUT3pt.js","assets/CaixaDePresente-CeJkEIVu.js","assets/Campo-DSIibba-.js","assets/CartaoDeAvisos-DcvLoqpt.js","assets/CartaoVisual-10qjkoBB.js","assets/Contador-DUvhBn9K.js","assets/EditorDeDias-BcFZFv72.js","assets/EquipeDaClinica-B5msGOYv.js","assets/Etapas-Bkl6f4EW.js","assets/FaixaDaSemana-CGuZDh-J.js","assets/FichaDoPedido--DXHC0mE.js","assets/Folha-I94pucL1.js","assets/FolhaDoGoogle-DgIygR_n.js","assets/FolhaDocumento-Bmo62JD1.js","assets/FormularioDaAnamnese-nzCUdAf4.js","assets/Graficos-CHkdC7uR.js","assets/IconesDoMenu-DD5rpEM6.js","assets/InicioDoConsultorio-DUvlGzSw.js","assets/Interruptor-_F3Xe02t.js","assets/IrParaOPainel-BtdXAQY3.js","assets/JanelaDaAjuda-BElvj54z.js","assets/LinkDireto-CYKoExU2.js","assets/MarcaPassoAPasso-BscwLvWj.js","assets/MolduraDeEntrada-DoNE0Srq.js","assets/MolduraDoPasso-CXiD6M2b.js","assets/MolduraPainel-6Qz_GXN_.js","assets/PaginaAcompanhamento-DxXnmTlR.js","assets/PaginaAcompanhar-BhWLwI60.js","assets/PaginaAgenda-CWCNtVKA.js","assets/PaginaAjuda-zkOSzW69.js","assets/PaginaAmostra-DrftgV8Z.js","assets/PaginaAnamnese-SSXWXitR.js","assets/PaginaAnamneseGeral-DJEug8I6.js","assets/PaginaAssinar-DJX3H_C7.js","assets/PaginaBio-Stp7fHB-.js","assets/PaginaCadastro-DIhZujVD.js","assets/PaginaCalculadoras-C_j6z9uG.js","assets/PaginaCodigo-DN7ZBfXS.js","assets/PaginaCompartilhados-BFjtD1J3.js","assets/PaginaConfiguracoes-DrfTWTar.js","assets/PaginaConvite-DPrdN33j.js","assets/PaginaCriarConta-BQNzLHLe.js","assets/PaginaDoMemed-Bo9ZQue-.js","assets/PaginaEntrar-GS4_aXFo.js","assets/PaginaEquipe-Dd4FjXGE.js","assets/PaginaEsqueciSenha-uohAHjRk.js","assets/PaginaExcluirConta-DDRBOp7h.js","assets/PaginaFarmacia-D6oxuEQO.js","assets/PaginaHoje-c57lQXYR.js","assets/PaginaImprimirFicha-BFonSOYO.js","assets/PaginaImprimirRelatorio-Dt8wI7Es.js","assets/PaginaInicio-D-fU7k8Q.js","assets/PaginaInstalar-g83IgSXr.js","assets/PaginaLocais-CR-E_C3j.js","assets/PaginaMarca-ZXAEcULQ.js","assets/PaginaMeuCadastro-CmJoo4bA.js","assets/PaginaMeusPedidos-gh5aioMU.js","assets/PaginaModeloAnamnese-DG53cps1.js","assets/PaginaNatal-CePoqjTc.js","assets/PaginaNovaClinica-BHsuE0D-.js","assets/PaginaNovaEvolucao-cv80msbu.js","assets/PaginaNovaSenha-C9-JnbVb.js","assets/PaginaNovoPedido-BXxzFQ8t.js","assets/PaginaPaciente-PehBgk3I.js","assets/PaginaPacientes-BAtX6CXL.js","assets/PaginaPedido-COgaBAMT.js","assets/PaginaPlano-BW-q3NN6.js","assets/PaginaPrimeiroAcesso-DALjC0JA.js","assets/PaginaQuadro-ClADPLYs.js","assets/PaginaRecebimentos-ptJPE2wF.js","assets/PaginaRelatorios-KnctlTc9.js","assets/PaginaRespostas-CHeNvn0W.js","assets/PaginaTestarGratis-R0SPS1kH.js","assets/PaginaVisaoDaClinica-CKU6dT2k.js","assets/PassoDoCodigo-Dle-44ij.js","assets/Pix-C9Ixz80g.js","assets/PlanoDaClinica-yvNNrNJv.js","assets/PrecoDoRemedio-Cuz6bqrp.js","assets/Recorte-DL8O2VeH.js","assets/Renovacoes-CmvB3BDd.js","assets/ResultadoDaEscala-CwiypgT9.js","assets/SeletorDeArquivos-De0Tw3oX.js","assets/SeletorDeTema-B4v50bbD.js","assets/acesso-C2Mx6djM.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BF2BEDZf.js","assets/arrow-left-CC9TboTC.js","assets/arrow-right-DGkXubSa.js","assets/arrow-up-6Jv1DfKO.js","assets/arrow-up-right-DAx821hz.js","assets/badge-check-xDWoT8pk.js","assets/bell-ring-sEh-vw_T.js","assets/browser-Dj0MFofn.js","assets/building-complex-BFrJ7pt6.js","assets/busca-BnspDhK_.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DOqiCd6a.js","assets/cadeado-B5wusefF.js","assets/calendar-check-2-0ftzE0wQ.js","assets/calendar-plus-DGoFAltI.js","assets/caminhoNeutro-Bhqmh3Rw.js","assets/check-C-qWGoBh.js","assets/check-check-0hb6xrST.js","assets/chevron-right-pwCyusu6.js","assets/clipboard-list-CzzehP0Z.js","assets/clock-DIPnZ_PF.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CsffdFNA.js","assets/consultas-BvcqOrZT.js","assets/consultorio-C6m0Pi2W.js","assets/consultorio-ynVK-2vH.js","assets/convite-DEtZHf1N.js","assets/copy-DJi6KVVa.js","assets/cores-sugeridas-DQ7Woxr5.js","assets/credit-card-C9pepFLY.js","assets/dados-0VmbvFwV.js","assets/dados-BM--4cH7.js","assets/dados-BPFWx8HT.js","assets/dados-CILHCFRd.js","assets/dados-CIR64QsG.js","assets/dados-CRCqcF36.js","assets/dados-DfNq3yt3.js","assets/dados-QAWt3OEN.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CRPNV-u4.js","assets/documentosDoAparelho-BNDxCsE8.js","assets/download-NX98379P.js","assets/duasEtapas-BXHf4D4d.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-COz7a_ZU.js","assets/escalas-u5i24vjB.js","assets/exportar-BAzM7-Cs.js","assets/exportar-Bof-jX4M.js","assets/external-link-BXJqfBlz.js","assets/eye-off-Dp_MdezC.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-Cn_cjUMW.js","assets/file-text-blbBuH7V.js","assets/flask-conical-15uIBDNG.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-HLhlP8ei.js","assets/gift-C3-7Kw5-.js","assets/guardas-dc_iN1En.js","assets/headphones-BlSNUngl.js","assets/hoje-o2UoSMqb.js","assets/image-DqhKk0p9.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-BnIAIAHG.js","assets/index-CcQ079sX.css","assets/index-HZGHt6Kf.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-B1z8Xgx4.js","assets/liberado-BD7EZ4cj.js","assets/licenca--eLUtIeE.js","assets/link-1DoEinYw.js","assets/link-horizontal-DGWqaamu.js","assets/linkDoPaciente-BXWGjjhk.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lock-CW7_uHjr.js","assets/lock-keyhole-CYfz7t1x.js","assets/map-pin-DhvNrplq.js","assets/marcaNoPainel-Cfab8gys.js","assets/message-circle-66M5r4yL.js","assets/message-square-text-uSI9J2Su.js","assets/minus-C6dz4n7s.js","assets/modulo-DLjak-za.js","assets/notebook-pen-D7eb0KKn.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-CZ1A4Mu6.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-xaNtvsos.js","assets/pencil-_YMfbxWr.js","assets/perguntas-Bic1ukDq.js","assets/phone-DA6bPU0D.js","assets/pill-cM1sSF8z.js","assets/planos-CYwG7Yzd.js","assets/plus-DkPzZ8SD.js","assets/precos-DasnqQ4p.js","assets/presente-7B89RXVV.js","assets/printer-D0MCz8L1.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-VkmZSwii.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/regras-gMfzL6Nz.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-TEei9BLm.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-Bi3RUJsQ.js","assets/search-x-D-oDN6Td.js","assets/servidor-B1LV3qkU.js","assets/servidor-BurjH7x3.js","assets/servidor-CMrw-KHe.js","assets/servidor-COpEK5rO.js","assets/sessao-DPLe2Rlp.js","assets/share-2-DzzELQiP.js","assets/share-DUywiaxz.js","assets/shield-check-CDjL2m1a.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DQuFyKWh.js","assets/smartphone-B4PGRn1A.js","assets/square-mIOtVEMm.js","assets/src-CVYy3hKB.js","assets/star--UHT3tMO.js","assets/stethoscope-CMCpAqzq.js","assets/store-DtxpvtAv.js","assets/supabase-CbZLGV3Y.js","assets/tag-BYe56jZI.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-D59qfhQi.js","assets/trash-BSZM4diP.js","assets/ufs-CNOcWzD_.js","assets/upload-C7Yix2pn.js","assets/useDigitando-B-Q1wx2G.js","assets/useLocais-Bum73_Ch.js","assets/useNovidades-Wmohc17g.js","assets/user-plus-C8szQWhc.js","assets/x-BZH73C3j.js","assets/xlsx-Cq9cFSVh.js"];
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
