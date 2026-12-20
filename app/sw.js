// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4a62ee315409";
const ARQUIVOS = ["assets/AreaDaEquipe-CPuxz-um.js","assets/Avatar-D4EVg9Ew.js","assets/AvisoDeAtraso--XDW7LWl.js","assets/AvisoDeMensagem-Bh1_Kjwx.js","assets/BioDoMedico-Cu7GrtyX.js","assets/BlocoConferir-BGBpuGgW.js","assets/CaixaDePresente-DcpYB4Mv.js","assets/Campo-DcKyzDQF.js","assets/CartaoDeAvisos-uW2LGDT8.js","assets/CartaoVisual-D83uJfTj.js","assets/Contador-DvtA0rs_.js","assets/EditorDeDias-JN7Fy4Vl.js","assets/EquipeDaClinica-CaYWFWlh.js","assets/Etapas-C0K5dsGa.js","assets/FaixaDaSemana-CXb71O1n.js","assets/FichaDoPedido-BQsyIZR5.js","assets/Folha-BCN2YrHt.js","assets/FolhaDoGoogle-BXsPAEhX.js","assets/FolhaDocumento-DN1NtmSu.js","assets/FormularioDaAnamnese-DGlPNaAG.js","assets/Graficos-v6AbVoKU.js","assets/IconesDoMenu-DuCf5iW7.js","assets/InicioDoConsultorio-Xv_yWhCH.js","assets/Interruptor-p506W-cZ.js","assets/IrParaOPainel-COg1C7sQ.js","assets/JanelaDaAjuda-BtgU2QMo.js","assets/LinkDireto-ChmZgxaK.js","assets/MarcaPassoAPasso-txqWt7_o.js","assets/MolduraDeEntrada-D5uZ23De.js","assets/MolduraDoPasso-BhnwetNL.js","assets/MolduraIphone-CK0N8XLj.js","assets/MolduraPainel-Cw_7ag6h.js","assets/PaginaAcompanhamento-Cqa2veg0.js","assets/PaginaAcompanhar-BMt9da_p.js","assets/PaginaAgenda-BAEeTwAG.js","assets/PaginaAjuda-BdciJHIK.js","assets/PaginaAmostra-D_m-QqAc.js","assets/PaginaAnamnese-BEs1uWWV.js","assets/PaginaAnamneseGeral-C9LgOS7p.js","assets/PaginaAssinar-Z9abxbPw.js","assets/PaginaBio-DQrQhYn-.js","assets/PaginaCadastro-DbjrPirl.js","assets/PaginaCalculadoras-gaCaQdpC.js","assets/PaginaCodigo-Cap5LuTN.js","assets/PaginaCompartilhados-DumBpaFq.js","assets/PaginaConfiguracoes-CozH-Fzf.js","assets/PaginaConvite-CUKtP5ST.js","assets/PaginaCriarConta-CkS-OA2t.js","assets/PaginaDoMemed-Cd1CI8G5.js","assets/PaginaEntrar-NEOVoY2u.js","assets/PaginaEquipe-Cl75lcpe.js","assets/PaginaEsqueciSenha-BBx7Msr0.js","assets/PaginaExcluirConta--a5dm6D_.js","assets/PaginaFarmacia-Bqz0ipm6.js","assets/PaginaHoje-DlSVrGZb.js","assets/PaginaImprimirFicha-CPK3lEUb.js","assets/PaginaImprimirRelatorio-Bl7S_Ud4.js","assets/PaginaInicio-CEkX4Rf-.js","assets/PaginaInstalar-ZcMIlAXA.js","assets/PaginaLocais-q8K6MK2G.js","assets/PaginaMarca-DuuDRBbm.js","assets/PaginaMeuCadastro-BD79-Ol1.js","assets/PaginaMeusPedidos-BmxM2LwL.js","assets/PaginaModeloAnamnese-BOfhrm9a.js","assets/PaginaNatal-BL5RRq1N.js","assets/PaginaNovaClinica-dsep6XwU.js","assets/PaginaNovaEvolucao-CoDDTlW9.js","assets/PaginaNovaSenha-CMIF0H7a.js","assets/PaginaNovoPedido-zJJinmlX.js","assets/PaginaPaciente-BZ9xHc8b.js","assets/PaginaPacientes-B8HECnlC.js","assets/PaginaPedido-D4tOhvWh.js","assets/PaginaPlano-BX133wNi.js","assets/PaginaPrimeiroAcesso-BG7atOI0.js","assets/PaginaQuadro-DN0JN_L8.js","assets/PaginaRecebimentos-DwNYWJp8.js","assets/PaginaRelatorios-BDXSv0zb.js","assets/PaginaRespostas-DfA3y3Rg.js","assets/PaginaTestarGratis-DrcDpi6v.js","assets/PaginaVisaoDaClinica-DGYUeChQ.js","assets/PassoDoCodigo-BAUaSPWo.js","assets/PedidoDeTeste-Cu7fEO85.js","assets/Pix-BXH-26zQ.js","assets/PlanoDaClinica-CHRvWyGZ.js","assets/PrecoDoRemedio-DS8xkfwc.js","assets/Recorte-wc8Ol-yN.js","assets/Renovacoes-BQQh4HzB.js","assets/ResultadoDaEscala-BA9LLph0.js","assets/SeletorDeArquivos-DST7vOni.js","assets/SeletorDeTema-DqEzl2Eh.js","assets/acesso-BNnsRz07.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CnFBZQkz.js","assets/arrow-left-C6FTsT5u.js","assets/arrow-right-DDcRPTg3.js","assets/arrow-up-BQ4XOT4M.js","assets/arrow-up-right-BqdQYAH1.js","assets/badge-check-R4iuqMeh.js","assets/bell-0H-Q3apu.js","assets/bell-ring-Cm5_bIq9.js","assets/browser-Dj0MFofn.js","assets/building-complex-z6ru6T02.js","assets/busca-BddgyaxP.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-4cj103qf.js","assets/cadeado-BysBtEh8.js","assets/calendar-check-2-D93VM0ha.js","assets/calendar-plus-CwTYShJh.js","assets/caminhoNeutro-B-xmf2dL.js","assets/check-Bb1GlX6a.js","assets/check-check-Dw68W4M7.js","assets/chevron-right-CJI-rvMH.js","assets/clipboard-list-o_Zmk4lX.js","assets/clock-CJRedzX3.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-ZM3LVGxE.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BZNAopHz.js","assets/consultorio-DIL59fts.js","assets/convite-BlpcbKN5.js","assets/copy-1Kbnze71.js","assets/cores-sugeridas-gm3FHBVD.js","assets/credit-card-SxN5ixgT.js","assets/dados-B9VWBWdm.js","assets/dados-BEcCAEBj.js","assets/dados-BiXQ6fhv.js","assets/dados-BmFtBFoi.js","assets/dados-CHGWPMyi.js","assets/dados-C_J4JRZ8.js","assets/dados-CvtQ2h1M.js","assets/dados-VmoEsdD2.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DZnseTSI.js","assets/documentosDoAparelho-CvjCebHY.js","assets/download-CwflvSEt.js","assets/duasEtapas-CnXxgHRu.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bg24udv1.js","assets/escalas-u5i24vjB.js","assets/exportar-B62G1zFC.js","assets/exportar-q_2XTsYg.js","assets/external-link-D4BjlVbC.js","assets/eye-BMTqiZ7P.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CTd6GE4I.js","assets/file-pen-line-mll2-Fvq.js","assets/file-spreadsheet-Bp3jbt0z.js","assets/file-text-BLyW8vmc.js","assets/flask-conical-BUBXacvv.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DdTuAgoY.js","assets/gift-B-LGClMA.js","assets/guardas-aFM3D9l3.js","assets/headphones-C_BItXsF.js","assets/hoje-o2UoSMqb.js","assets/image-DbZhThmd.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-Cfq4A6S7.js","assets/index-BDiyw_tX.css","assets/index-fG_Yjk9Z.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-B62Jbryn.js","assets/liberado-StwXpJhU.js","assets/licenca-CLKs1WR0.js","assets/link-1DoEinYw.js","assets/link-horizontal-Dp2EDk9q.js","assets/linkDoPaciente-DTD1ELLO.js","assets/list-checks-CaktVXwN.js","assets/lock-D5TFPPFF.js","assets/lock-keyhole-C8X26Kzo.js","assets/map-pin-DA0RSY5A.js","assets/marcaNoPainel-BGfMX1hW.js","assets/memedAtivo-Bg_iCSlF.js","assets/message-circle-Bp8opxdE.js","assets/message-square-text-CfPi1pEh.js","assets/minus-D8gdIbg6.js","assets/modulo-CA2Bj5tW.js","assets/notebook-pen-BlSWGWEM.js","assets/origem-LY1LeSy4.js","assets/party-popper-DCuQ_CXK.js","assets/passos-B5cHxfwq.js","assets/pecas-C-XQjDR4.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-C3vZZbEf.js","assets/pencil-Dpt9FIPT.js","assets/perguntas-Bic1ukDq.js","assets/phone-Co6tFTJV.js","assets/pill-Bff7x6e1.js","assets/planos-CYwG7Yzd.js","assets/plus-B5AyM5Wq.js","assets/precos-DasnqQ4p.js","assets/presente-RmKbCcdN.js","assets/printer-CM8uoCp-.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-qCieCr54.js","assets/regras-BsNas-C1.js","assets/regras-C56EAb6q.js","assets/regras-DIHPOhnt.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/repeat-BHyeC6FR.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-ClaxthB8.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-Gyiwqf5S.js","assets/search-CMATk-rh.js","assets/search-x-Bp7k4Aw3.js","assets/send-BxlKwQjx.js","assets/servidor-B3zW8Vzs.js","assets/servidor-Bfi9FtPz.js","assets/servidor-BurjH7x3.js","assets/servidor-DaOX5F6c.js","assets/servidor-mIOg8Max.js","assets/sessao-MnXYxtO2.js","assets/share-2-D1qJz4WC.js","assets/share-5GVVYMOH.js","assets/shield-check-w4ouXinF.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-B84orix4.js","assets/smartphone-DWgQGuck.js","assets/square-B8hLPe5j.js","assets/src-DVv3lT_8.js","assets/star-AxxC-wQg.js","assets/stethoscope-BAVxeAc5.js","assets/store-BBBG9Vo0.js","assets/supabase-CbZLGV3Y.js","assets/tag-BSVqf38B.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-BiCUesJR.js","assets/trash-C6h6NKy7.js","assets/ufs-CNOcWzD_.js","assets/upload-vdW0WsJd.js","assets/useDigitando-DuMLn_Cp.js","assets/useLocais-C9sODgOp.js","assets/user-plus-CrJzvVnF.js","assets/x-D1qbjsBg.js","assets/xlsx-Cq9cFSVh.js"];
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
