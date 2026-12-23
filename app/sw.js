// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "b404f8518a60";
const ARQUIVOS = ["assets/AreaDaEquipe-DddhubT9.js","assets/Avatar-zazdGSZL.js","assets/AvisoDeAtraso-B0eW4L9-.js","assets/AvisoDeMensagem-9jIXz5H6.js","assets/BioDoMedico-Bd8qupQo.js","assets/BlocoConferir-WwGPGRMM.js","assets/CaixaDePresente-Bcr1lVd4.js","assets/Campo-DkWTmRJ0.js","assets/CartaoDeAvisos-BytxTGZ6.js","assets/CartaoVisual-DuSrt-nQ.js","assets/Contador-BjWnPPkL.js","assets/Diagnosticos-DIUIT_55.js","assets/EditorDeDias-CaP9RkvQ.js","assets/EquipeDaClinica-DRVrS7uX.js","assets/Etapas-BCVJpDyr.js","assets/FaixaDaSemana-Bq2JJFNs.js","assets/FichaDoPedido-Bps5sz7u.js","assets/Folha-DT8hoLYr.js","assets/FolhaCid-Dkj506KX.js","assets/FolhaDoGoogle-Dcm9spyn.js","assets/FolhaDocumento-JqG_4AOz.js","assets/FormularioDaAnamnese-CqNUekxy.js","assets/Graficos-DAFU65Z3.js","assets/IconesDoMenu-BhjnqbFg.js","assets/InicioDoConsultorio-MihNlkm4.js","assets/Interruptor-BHs_hcei.js","assets/IrParaOPainel-t2YsmsiP.js","assets/JanelaDaAjuda-CTokrZAQ.js","assets/LinkDireto-Fs6rSFiI.js","assets/Lipetto-DkHZBGUV.js","assets/MarcaPassoAPasso-PmqUCJYM.js","assets/MemedPassoAPasso-SeYND_Su.js","assets/MolduraDeEntrada-CECjnOhT.js","assets/MolduraDoPasso-DPnxVin-.js","assets/MolduraPainel-Bl4uDN9M.js","assets/PaginaAcompanhamento-DDs-ZyiK.js","assets/PaginaAcompanhar-wEJJEkw8.js","assets/PaginaAgenda-HXDTWEjD.js","assets/PaginaAjuda-ChMYTn4u.js","assets/PaginaAmostra-B6_1qFhL.js","assets/PaginaAnamnese-DL-trYpq.js","assets/PaginaAnamneseGeral-BGxwrkN3.js","assets/PaginaAssinar-CgWcUA21.js","assets/PaginaBio-Dn1gVONh.js","assets/PaginaCadastro-C_CwFVee.js","assets/PaginaCalculadoras-DRo65SRN.js","assets/PaginaCodigo-CQbu67Y3.js","assets/PaginaCompartilhados-DIbv97rH.js","assets/PaginaConfiguracoes-B5Ntr3tQ.js","assets/PaginaConvite-BiVVdful.js","assets/PaginaCriarConta-nYbBEDVR.js","assets/PaginaDoMemed-B00paNzp.js","assets/PaginaEntrar-B2Wzwf00.js","assets/PaginaEquipe-DILl5wO2.js","assets/PaginaEsqueciSenha-BFIBx7BX.js","assets/PaginaExcluirConta-C4p9Nl96.js","assets/PaginaFarmacia-DschgarJ.js","assets/PaginaHoje-CSTELJY0.js","assets/PaginaImprimirFicha-BWZYiP7W.js","assets/PaginaImprimirRelatorio-BCgbYP7m.js","assets/PaginaInicio-BwsaIKU3.js","assets/PaginaInstalar-D-svnd9R.js","assets/PaginaLocais-iZCFikQI.js","assets/PaginaMarca-Dt87tszL.js","assets/PaginaMeuCadastro-CSRHGrnB.js","assets/PaginaMeusPedidos-D4tY2RzX.js","assets/PaginaModeloAnamnese-CBPifOV_.js","assets/PaginaModulos-BPZ-vW9h.js","assets/PaginaNatal-VhzGzlj2.js","assets/PaginaNovaClinica-6SYLA7HW.js","assets/PaginaNovaEvolucao-D1ZDGXNt.js","assets/PaginaNovaSenha-CLtXVk4F.js","assets/PaginaNovoPedido-DOddURTD.js","assets/PaginaPaciente-dcJ3XKYn.js","assets/PaginaPacientes-CAEE0k0i.js","assets/PaginaPedido-C5vU9dPV.js","assets/PaginaPlano-B3eBT2Xl.js","assets/PaginaPrimeiroAcesso-PXQdfG7-.js","assets/PaginaQuadro-DYZWc9cd.js","assets/PaginaRecebimentos-DkYJLo2P.js","assets/PaginaRelatorios-tkSzDn3n.js","assets/PaginaRespostas-CFsyAQBX.js","assets/PaginaTestarGratis-BblVfrKO.js","assets/PaginaVisaoDaClinica-n0Gfryp7.js","assets/PassoDoCodigo-DvNCEtM_.js","assets/PedidoDeTeste-D4l-tshe.js","assets/Pix-Byw2WoXs.js","assets/PlanoDaClinica-Ciu1SSSP.js","assets/PrecoDoRemedio-t1-J06HY.js","assets/QuemIndicou-B0wC2nif.js","assets/Recorte-cAk88S2U.js","assets/Renovacoes-kHgJOOp9.js","assets/SeletorDeArquivos-BLRtxAbR.js","assets/SeletorDeTema-LIFQL-LF.js","assets/Tutor-CzT9vxcs.js","assets/WhatsappConfirmado-CLn7oM-n.js","assets/_virtual_textos-da-tela-CflUFuR0.js","assets/acesso-Ykj6FOfl.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BMGWfOzi.js","assets/arrow-down-78AJCZuH.js","assets/arrow-left-D8boj9AQ.js","assets/arrow-right-C2W10FbZ.js","assets/arrow-up-D46cvqFv.js","assets/arrow-up-right-l89tHwtA.js","assets/at-sign-Dgs9axfG.js","assets/badge-check-B7LrjXfe.js","assets/ban-DApZL8os.js","assets/bell-89DyXKo6.js","assets/bell-ring-5uKNshgv.js","assets/browser-Dj0MFofn.js","assets/building-complex-DHKfeib5.js","assets/busca-ClyhoSzK.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-fe9GWD4p.js","assets/cadeado-CsEHPtrG.js","assets/calendar-check-2-MZ-HPPKy.js","assets/calendar-plus-CblC0bl_.js","assets/caminhoNeutro-BTl17XCY.js","assets/caminhos-D3Kz-rud.js","assets/check-DDwBGwD7.js","assets/check-check-Bx4rV2gf.js","assets/chevron-right-DRkwhuyT.js","assets/chevron-up-N9NqATXS.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-sqjIwu6T.js","assets/clock-BvmQ148E.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DJgDGVEu.js","assets/consultas-CXmKDLW4.js","assets/consultorio-B-Bntoqj.js","assets/consultorio-_gdyE-QS.js","assets/convite-o8xgXMnz.js","assets/copy-DyeYvmsf.js","assets/cores-sugeridas-YJmCs4Ct.js","assets/credit-card-BBjE46z0.js","assets/dados-Bhac86Xe.js","assets/dados-CHIrGZsz.js","assets/dados-CiUVEveL.js","assets/dados-D9QE2vXX.js","assets/dados-DNZB-ajn.js","assets/dados-Dc3NSvd0.js","assets/dados-DkcTA88_.js","assets/dados-Dmgjo9iO.js","assets/dados-DyzpabDb.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BCwPoRci.js","assets/documentosDoAparelho-BVsG_y4I.js","assets/download-wlRKbLZu.js","assets/duasEtapas-3QhGxDTZ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CArPjdkP.js","assets/escalas-u5i24vjB.js","assets/exportar-0T_gQ8Fr.js","assets/exportar-jQOnCnZG.js","assets/external-link-DtRKKgfc.js","assets/eye-Bzf2LvIU.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-Bm7M3qLX.js","assets/file-spreadsheet-N5cmXarB.js","assets/file-text-DDeCVqJe.js","assets/file-up-Bmi3-MyI.js","assets/flask-conical-DT0oZ2f2.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CnLhYfHQ.js","assets/formulario-CpxEOP48.js","assets/foto-dKa2VCVL.js","assets/gift-B8kT93Xh.js","assets/guardas-y2tNu0Z1.js","assets/headphones-DkOXEIb3.js","assets/hoje-o2UoSMqb.js","assets/image-DcxQMMLB.js","assets/imagem-Cw0ri5E6.js","assets/imagens-QuEZM_RK.js","assets/inbox-C2OLb0iZ.js","assets/index-BhMfUHkK.css","assets/index-CvEntdXW.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-QdJcfqi3.js","assets/liberado-K8v3zDLP.js","assets/licenca-CjdtiXsD.js","assets/link-1DoEinYw.js","assets/link-horizontal-Dt7khxcE.js","assets/linkDoPaciente-DGxiCVhq.js","assets/list-checks-BYy9NREQ.js","assets/lock-CsXb4pPp.js","assets/lock-keyhole-BLXAQvnx.js","assets/map-pin-DOgE2b8_.js","assets/marcaNoPainel-BEwlvR3H.js","assets/memedAtivo-B4S89Rpq.js","assets/message-circle-DsVXap-a.js","assets/message-square-text-DLPrRj6I.js","assets/minus-CQa8uNgP.js","assets/modulo-hlbWcml0.js","assets/notebook-pen-D18reR3K.js","assets/origem-B_NhcF9d.js","assets/party-popper-B7hfsVKJ.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-nwQ2kqYr.js","assets/pedirMedicaoDoCadastro-CLB0kLAi.js","assets/pen-line-D4vLICxO.js","assets/pencil-fJzkWFhh.js","assets/perguntas-Bic1ukDq.js","assets/phone-C41o0rVA.js","assets/pill-CeNUQ9P-.js","assets/planos-CYwG7Yzd.js","assets/play-Ccm-i_vn.js","assets/plus-RmsNB34y.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-_X-KiUi4.js","assets/printer-BkVbIwgH.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-xe_U7pgW.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-do-pedido-WIHldnkS.js","assets/regras-kKtxLiHn.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-CBnIuudD.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BatHbV9t.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-BLxrs_ft.js","assets/search-x-AHm7K2gL.js","assets/servidor-BgL1tPRw.js","assets/servidor-BifPDV8G.js","assets/servidor-C9e9HUOx.js","assets/servidor-CFSvlvH6.js","assets/servidor-D46b4CAA.js","assets/share-2-D3YP8ews.js","assets/share-CELpsQyE.js","assets/shield-check-ByOJCpvD.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DndwzKft.js","assets/smartphone-DU54N84x.js","assets/sparkles-BzOrRCxQ.js","assets/square-o-k3r6P_.js","assets/src-DEWiYwVY.js","assets/star-BMH3OK3G.js","assets/stethoscope-C-c7TJb6.js","assets/store-RVOrQabt.js","assets/tag-CHbjSr0v.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-Rr0p6fPg.js","assets/trash-CJjN6uYq.js","assets/ufs-CNOcWzD_.js","assets/upload-BXXRH42q.js","assets/useDigitando-C2LtjzlL.js","assets/useLocais-Cy5X3yew.js","assets/useNomeDaTela-09sG7ulT.js","assets/user-plus-C-F4_JHs.js","assets/x-BIysnujz.js","assets/xlsx-Cq9cFSVh.js"];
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
