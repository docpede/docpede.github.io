// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "6c823e055e13";
const ARQUIVOS = ["assets/AreaDaEquipe-uboHtQom.js","assets/Avatar-CBvr6r_H.js","assets/AvisoDeAtraso-C66Uoupu.js","assets/BioDoMedico-DVM4dXjI.js","assets/BlocoConferir-DOEpu9u9.js","assets/CaixaDePresente-Diw7j0gp.js","assets/Campo-BmYAAuxc.js","assets/CartaoDeAvisos-D_HfuZBP.js","assets/CartaoVisual-DVa0w86Y.js","assets/Contador-BgCtq6TO.js","assets/EditorDeDias-lMyX9Sri.js","assets/EquipeDaClinica-z5iw0JJZ.js","assets/Etapas-CmwDIMNQ.js","assets/FaixaDaSemana-C4mqKNKZ.js","assets/FichaDoPedido-L5VGmCTK.js","assets/Folha-BYxMM2Bi.js","assets/FolhaDoGoogle-DsfLTpLY.js","assets/FolhaDocumento-DJBXHTES.js","assets/FormularioDaAnamnese-DKmIt5um.js","assets/Graficos-tjYXFqdo.js","assets/IconesDoMenu-WSNQRCP4.js","assets/InicioDoConsultorio-DG_QR4W2.js","assets/Interruptor-DqUG8Zlw.js","assets/IrParaOPainel-Cp-NCFGW.js","assets/JanelaDaAjuda-C8ZWUJkw.js","assets/LinkDireto-RjNGSSDd.js","assets/MolduraDeEntrada-BhTnLaRO.js","assets/MolduraPainel-B5sm0WoN.js","assets/PaginaAcompanhamento-B11DgVWA.js","assets/PaginaAcompanhar-C2A6R6iC.js","assets/PaginaAgenda-B0uq5Kbv.js","assets/PaginaAjuda-nCBHW3WE.js","assets/PaginaAmostra-CtmxHwGa.js","assets/PaginaAnamnese-XCz3xdJR.js","assets/PaginaAnamneseGeral-CmzHhRMp.js","assets/PaginaAssinar-BkNqQ4Nz.js","assets/PaginaBio-BcXnVT5I.js","assets/PaginaCadastro-CI7EJz5-.js","assets/PaginaCalculadoras-UFBZDi8A.js","assets/PaginaCodigo-CAw9-Gtz.js","assets/PaginaCompartilhados-C0SgVv3R.js","assets/PaginaConfiguracoes-CLJdXYOT.js","assets/PaginaConvite-BkKHe05m.js","assets/PaginaCriarConta-CzhN1phS.js","assets/PaginaDoMemed-nPmRIKeZ.js","assets/PaginaEntrar-Dlu7d26T.js","assets/PaginaEquipe-DoegapPY.js","assets/PaginaEsqueciSenha-BZQNzciW.js","assets/PaginaExcluirConta-DlbFYZ_-.js","assets/PaginaFarmacia-D1W97lEf.js","assets/PaginaHoje-CCnLpOgI.js","assets/PaginaImprimirFicha-Bkpcys1i.js","assets/PaginaImprimirRelatorio-Bq_GZ-lm.js","assets/PaginaInicio-CL0I5f0Q.js","assets/PaginaInstalar-6HAYP4QR.js","assets/PaginaLocais-DrTyH94a.js","assets/PaginaMarca-CznYJN5G.js","assets/PaginaMeuCadastro-Bb1uZmoW.js","assets/PaginaMeusPedidos-R9Ce7WXW.js","assets/PaginaModeloAnamnese-BIZ4oNzv.js","assets/PaginaNatal-DYkLGfiH.js","assets/PaginaNovaClinica-D9vvXDWi.js","assets/PaginaNovaEvolucao-yDi0VV1T.js","assets/PaginaNovaSenha-A_VuZwad.js","assets/PaginaNovoPedido-vb-pK0Tx.js","assets/PaginaPaciente-Bv1Sj03Y.js","assets/PaginaPacientes-1aKGQnfN.js","assets/PaginaPedido-w5Tvcmbz.js","assets/PaginaPlano-Dj48wnJg.js","assets/PaginaPrimeiroAcesso-xWX_zBx3.js","assets/PaginaQuadro-DlGBYjP1.js","assets/PaginaRecebimentos-DE5uiDNo.js","assets/PaginaRelatorios-BRSZbc2B.js","assets/PaginaRespostas-ClFAPTPZ.js","assets/PaginaVisaoDaClinica-CoyHogEY.js","assets/PassoDoCodigo-Bksxhh4M.js","assets/Pix-DQ6R7j00.js","assets/PlanoDaClinica-dBWZXPp_.js","assets/PrecoDoRemedio-CPR5j3HB.js","assets/Recorte-u_VEfRqT.js","assets/Renovacoes-3KepOZdI.js","assets/ResultadoDaEscala-DBclPz7l.js","assets/SeletorDeArquivos-BxCFRYE1.js","assets/SeletorDeTema-DjfoECeN.js","assets/acesso-CtxCzprF.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-Dcj7RPct.js","assets/arrow-left-C1zO2qSl.js","assets/arrow-right-E9gHwlNM.js","assets/arrow-up-CZZGlzHg.js","assets/arrow-up-right-n6HJdjld.js","assets/badge-check-D7B01O_0.js","assets/bell-ring-COxFqrJa.js","assets/browser-Dj0MFofn.js","assets/building-complex-CgwGA12M.js","assets/busca-DWCWFe2U.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-DvSA4Pk_.js","assets/cadeado-CDvijZjk.js","assets/calendar-check-2-CZkPqJNQ.js","assets/calendar-plus-C15Cq1K6.js","assets/caminhoNeutro-t9oOBZ4m.js","assets/check-Cwq0X4sK.js","assets/check-check-CyMkoTVu.js","assets/chevron-right-BapUZqDA.js","assets/clipboard-list-BTW0yjWM.js","assets/clock-CMKfABmc.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CG7sdMWo.js","assets/consultas-BvcqOrZT.js","assets/consultorio-CPthennA.js","assets/consultorio-DSFsNhw6.js","assets/convite-D97nydI4.js","assets/copy-BBEQK-LQ.js","assets/cores-sugeridas-CeaZM7fS.js","assets/credit-card-CKDk8_Qv.js","assets/dados-B-jLWUFY.js","assets/dados-B4bOspNh.js","assets/dados-BKsAH2x9.js","assets/dados-BNbwPi8X.js","assets/dados-Bc0J40Uu.js","assets/dados-C08ayR8f.js","assets/dados-DCIlJY2H.js","assets/dados-yzJlO3uy.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CU8HSkzG.js","assets/documentosDoAparelho-7M1nob-t.js","assets/download-DDKrfEK3.js","assets/duasEtapas-BqVn2knB.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Cj0i1wfa.js","assets/escalas-u5i24vjB.js","assets/exportar-DZPYw5z2.js","assets/exportar-smE1ihYX.js","assets/external-link-CsbUQvQE.js","assets/eye-off-BChwoRZG.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-B0QnDVKu.js","assets/file-text-CMuaK3mB.js","assets/flask-conical-BqQuECpA.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-Cwud2ezF.js","assets/gift-BPUTO-42.js","assets/guardas-vmPGMES8.js","assets/headphones-D1P1u_AW.js","assets/hoje-o2UoSMqb.js","assets/image-CjgGTd6d.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-C_0J8ERU.js","assets/index-B-aeDc_Y.js","assets/index-CD2lK596.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Rh6BbyRx.js","assets/licenca-Dj38A3rS.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BRENTUdV.js","assets/linkDoPaciente-Dcit6Cle.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-D3_EOLf7.js","assets/lipetto-acenando-BxnUND_J.webp","assets/lock-Dl-FF1EA.js","assets/lock-keyhole-ChVPfCJU.js","assets/map-pin-DWOinYYj.js","assets/marcaNoPainel-DHv73OFE.js","assets/message-circle-DBxGe4Rq.js","assets/message-square-text-CpdAen0H.js","assets/minus-CszMfxmS.js","assets/modulo-B2jB-tXb.js","assets/notebook-pen-Di2wl1NL.js","assets/origem-LY1LeSy4.js","assets/pecas-D4uUQbvq.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-BIani2kn.js","assets/pencil-DMydloB3.js","assets/perguntas-Bic1ukDq.js","assets/phone-CdthjLHo.js","assets/pill-Oo2L95Um.js","assets/planos-CYwG7Yzd.js","assets/plus-CIFTZwAd.js","assets/precos-DasnqQ4p.js","assets/presente-s2KrzMsG.js","assets/printer-zrjhRDCA.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DASY3t8L.js","assets/regras-BzqEKkX1.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Kl_D9ENZ.js","assets/saude-7r0syGUH.js","assets/search-C1m1Pkeb.js","assets/search-x-zf_un-BI.js","assets/servidor-BUtfEjys.js","assets/servidor-BurjH7x3.js","assets/servidor-Cw_oR4RA.js","assets/sessao-CdleQGho.js","assets/share-2-CHKDseYl.js","assets/share-BlLLc6TP.js","assets/shield-check-DgjWtODJ.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-ByKO1Akj.js","assets/smartphone-3A12wyrz.js","assets/sparkles-DyIy_nkG.js","assets/square-BdfMpDCZ.js","assets/src-D_prOyvs.js","assets/star-CKIdkoHH.js","assets/stethoscope-CaviNyH3.js","assets/store-BgK3p-rH.js","assets/supabase-CbZLGV3Y.js","assets/tag-BzWbE2cg.js","assets/tipos-BjnhuzXN.js","assets/transicao-HhFowaRQ.js","assets/trash-BH8S6q22.js","assets/ufs-CNOcWzD_.js","assets/upload-J6CQU7ol.js","assets/useDigitando-BHasE5WO.js","assets/useLocais-CN2GuKP5.js","assets/user-plus-BM0UCBKI.js","assets/x-uutPNUqT.js","assets/xlsx-Cq9cFSVh.js"];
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
