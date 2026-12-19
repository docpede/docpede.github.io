// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "a6d624b166df";
const ARQUIVOS = ["assets/AreaDaEquipe-Dk93hJ7d.js","assets/Avatar-BsoDJ2aL.js","assets/AvisoDeAtraso-D6WQ7ODI.js","assets/BioDoMedico-rAhK1h9s.js","assets/BlocoConferir-OgbBlmyu.js","assets/CaixaDePresente-N-Sw9ndh.js","assets/Campo-5BFeK_jP.js","assets/CartaoDeAvisos-B70zpFck.js","assets/CartaoVisual-BDZhjeXu.js","assets/Contador-X33T3ljt.js","assets/EditorDeDias-WS1Bl1EK.js","assets/EquipeDaClinica-Dl5lZqK9.js","assets/Etapas-DrgLTjvQ.js","assets/FaixaDaSemana-CO5C4SYZ.js","assets/FichaDoPedido-BbmgHcnY.js","assets/Folha-CJJiOGeP.js","assets/FolhaDoGoogle-DmCmQi_V.js","assets/FolhaDocumento-7fB6onDI.js","assets/FormularioDaAnamnese-DSDb2yCm.js","assets/Graficos-CopZ1eWr.js","assets/IconesDoMenu-BH9ew_D_.js","assets/InicioDoConsultorio-C6KUblsT.js","assets/Interruptor-DjVE5pDG.js","assets/IrParaOPainel-DKHt5lZU.js","assets/JanelaDaAjuda-D_zjF23d.js","assets/LinkDireto-CUQnIhAT.js","assets/MolduraDeEntrada-Cq51mIO3.js","assets/MolduraPainel-0sVL_KSc.js","assets/PaginaAcompanhamento-znlgtg00.js","assets/PaginaAcompanhar-59LQ8XoQ.js","assets/PaginaAgenda-DssIo4Cq.js","assets/PaginaAjuda-D90QFBDP.js","assets/PaginaAmostra-UFF67TdA.js","assets/PaginaAnamnese-2Kp2StdN.js","assets/PaginaAnamneseGeral--ukFvF62.js","assets/PaginaAssinar-CJrkfm8H.js","assets/PaginaBio-C7uFvEak.js","assets/PaginaCadastro-DwtQDIeA.js","assets/PaginaCalculadoras-BOWlUigY.js","assets/PaginaCodigo-BOZ93yiy.js","assets/PaginaCompartilhados-CD1bHdBG.js","assets/PaginaConfiguracoes--HSEv5rI.js","assets/PaginaConvite-BFuQ4hvz.js","assets/PaginaCriarConta-CgLixtiW.js","assets/PaginaDoMemed-DHRBcQWt.js","assets/PaginaEntrar-xMHcIsno.js","assets/PaginaEquipe-BoplMY_x.js","assets/PaginaEsqueciSenha-B3eMrsKl.js","assets/PaginaExcluirConta-DkWhZ3Vv.js","assets/PaginaFarmacia-iMZWPNVs.js","assets/PaginaHoje-DWEKEruC.js","assets/PaginaImprimirFicha-DJlTCQfK.js","assets/PaginaImprimirRelatorio-Be0IjN2a.js","assets/PaginaInicio-BtTLT3im.js","assets/PaginaInstalar-CalnsZLz.js","assets/PaginaLocais-955NVo8b.js","assets/PaginaMarca-DNikdsQ5.js","assets/PaginaMeuCadastro-BF7Sr3jx.js","assets/PaginaMeusPedidos-DutLRQYh.js","assets/PaginaModeloAnamnese-r6ehzXaq.js","assets/PaginaNatal-DNhiiug-.js","assets/PaginaNovaClinica-D_DG2QLc.js","assets/PaginaNovaEvolucao-D3S3O-h6.js","assets/PaginaNovaSenha-BFttnofs.js","assets/PaginaNovoPedido-HmZhBgUA.js","assets/PaginaPaciente-BZgPRstg.js","assets/PaginaPacientes-gYPHHshu.js","assets/PaginaPedido-CKSTUdpZ.js","assets/PaginaPlano-BEcsfWZm.js","assets/PaginaPrimeiroAcesso-Cswx-vVm.js","assets/PaginaQuadro-BvtX3Hp2.js","assets/PaginaRecebimentos-DU-XTJSq.js","assets/PaginaRelatorios-B148iBWy.js","assets/PaginaRespostas-CGS9b6Gx.js","assets/PaginaVisaoDaClinica-CXOf7mEY.js","assets/PassoDoCodigo-C6Ru-npj.js","assets/Pix-B4Dea2Cz.js","assets/PlanoDaClinica-dms6fGK1.js","assets/PrecoDoRemedio-DC4its70.js","assets/Recorte-BxLRvxUo.js","assets/Renovacoes-DmNspJG6.js","assets/ResultadoDaEscala-CHZioWpP.js","assets/SeletorDeArquivos-XEaI0ce4.js","assets/SeletorDeTema-BfGkQCqj.js","assets/acesso-ZapMMoDv.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DPKWQ4KZ.js","assets/arrow-left-Cm_dE-C8.js","assets/arrow-right-B832Hkk5.js","assets/arrow-up-DPgPhBjN.js","assets/arrow-up-right-TRBQ4W1r.js","assets/badge-check-wCUOw-xQ.js","assets/bell-ring-DfhrWV0Q.js","assets/browser-Dj0MFofn.js","assets/building-complex-DmawEvn0.js","assets/busca-CABbLEZ5.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DBa0NTc4.js","assets/cadeado-BGjrM-Ik.js","assets/calendar-check-2-DvdxjoIE.js","assets/calendar-plus-C1mNuO0n.js","assets/caminhoNeutro-sdTfsPPc.js","assets/check-LfOSo8QA.js","assets/check-check-CfU_Ed7l.js","assets/chevron-right-B5n2eYlL.js","assets/clipboard-list-iwUpqBWe.js","assets/clock-V2y4pMFM.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CQlSUz5V.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BCGCXKmJ.js","assets/consultorio-BD6x0_v_.js","assets/convite-CnM6bdA7.js","assets/copy-DTLcXCYe.js","assets/cores-sugeridas-DQUI_jlh.js","assets/credit-card-CPn-_ela.js","assets/dados-0unUpuoK.js","assets/dados-BTMVwaB1.js","assets/dados-BZrIzvn9.js","assets/dados-C_DY4Afw.js","assets/dados-CzCVWVdZ.js","assets/dados-D5cAUB7b.js","assets/dados-EhKotENH.js","assets/dados-LFBbmoMe.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DKRiMUMU.js","assets/documentosDoAparelho-CsH8_X-t.js","assets/download-zkc7eMNC.js","assets/duasEtapas-D1VmgX3R.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CwhKF09c.js","assets/escalas-u5i24vjB.js","assets/exportar-B1zRmxUA.js","assets/exportar-DwhZlPYC.js","assets/external-link-CV9DwGoj.js","assets/eye-off-CpxIQ71x.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-S9Dq6ePX.js","assets/file-text-CPEJiFbv.js","assets/flask-conical-B2N8d13w.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DiX-AMGT.js","assets/gift-DwNSBuWW.js","assets/guardas-CT4VFPad.js","assets/headphones-Cq_Mz-QI.js","assets/hoje-o2UoSMqb.js","assets/image-D2Nsxa2v.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-BG5_xTph.js","assets/index-BpMN1rhX.css","assets/index-IuVmfgn1.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DJWsHk_7.js","assets/licenca-BT4cksEa.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-oocgKqKk.js","assets/linkDoPaciente-CkHotDNC.js","assets/lipetto-4qwwNX2q.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lock-DECilcRG.js","assets/lock-keyhole-CzSVAPP0.js","assets/map-pin-By0Lespi.js","assets/marcaNoPainel-DRbs6O89.js","assets/message-circle-DeB3nvIA.js","assets/message-square-text-D3mk0O5d.js","assets/minus-DxkOpPLK.js","assets/modulo-BSsr7171.js","assets/notebook-pen-CMV2GXZ6.js","assets/origem-LY1LeSy4.js","assets/pecas-C3E3Wuoa.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-DchzaeyW.js","assets/pencil-DdQSpD3P.js","assets/perguntas-Bic1ukDq.js","assets/phone-BhL5e8sW.js","assets/pill-Ba2i63oT.js","assets/planos-CYwG7Yzd.js","assets/plus-Mmc61T1e.js","assets/precos-DasnqQ4p.js","assets/presente-Dg1ScCCB.js","assets/printer-DguH7h3e.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Cvo9wJ4I.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/regras-i3qXGYYK.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-9EuyZan1.js","assets/saude-7r0syGUH.js","assets/search-CkOh666d.js","assets/search-x-CrY2SKeM.js","assets/servidor-BurjH7x3.js","assets/servidor-Dpx5HYw6.js","assets/servidor-RqovGv13.js","assets/sessao-C9VnE_E4.js","assets/share-2-DJvQp-ti.js","assets/share-DCryCtP-.js","assets/shield-check-B7AEMXQ-.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DV2tW6ei.js","assets/smartphone-Cryrt9AO.js","assets/sparkles-D5dsOFYN.js","assets/square-De-BYTEE.js","assets/src-_4rENLpF.js","assets/star-C36ze4A3.js","assets/stethoscope-CXTEuzu3.js","assets/store-Dk9ojP22.js","assets/supabase-CbZLGV3Y.js","assets/tag-B186o1R1.js","assets/tipos-BjnhuzXN.js","assets/transicao-Bi5DS62T.js","assets/trash-RU3uSoQO.js","assets/ufs-CNOcWzD_.js","assets/upload-Q_yTgDms.js","assets/useDigitando-C4_Giwuw.js","assets/useLocais-BWqDK9nF.js","assets/user-plus-BjSlcF5g.js","assets/x-DS7NM8n0.js","assets/xlsx-Cq9cFSVh.js"];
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
