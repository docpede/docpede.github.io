// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "90327cd73ee2";
const ARQUIVOS = ["assets/AreaDaEquipe-DPRs_iLV.js","assets/Avatar-DVpMywhX.js","assets/AvisoDeAtraso-20YPyL5v.js","assets/BioDoMedico-CtK0tE58.js","assets/BlocoConferir-B9NYjx2_.js","assets/CaixaDePresente-CU8szRQr.js","assets/Campo-CyygBL3V.js","assets/CartaoDeAvisos-CKQxSRzK.js","assets/CartaoVisual-C57axaNa.js","assets/Contador-BAHJ5_XR.js","assets/EditorDeDias-ksCzm2Av.js","assets/EquipeDaClinica-nSoqAoZc.js","assets/Etapas-C1431tmK.js","assets/FaixaDaSemana-LmZysHOi.js","assets/FichaDoPedido-BI7S1wg1.js","assets/Folha-Cw6Z6cJ7.js","assets/FolhaDoGoogle-Dt1dz6TH.js","assets/FolhaDocumento--eYwGhD0.js","assets/FormularioDaAnamnese-DcrIjVNa.js","assets/Graficos-Ciad1TBv.js","assets/IconesDoMenu-CE7bArT7.js","assets/InicioDoConsultorio-14QintWo.js","assets/Interruptor-5tdnBi4M.js","assets/IrParaOPainel-C3XdTkEw.js","assets/JanelaDaAjuda-CSGVFVLx.js","assets/LinkDireto-BAkTbG6s.js","assets/MolduraDeEntrada-D2ZX_pX9.js","assets/MolduraPainel-BVj56fHw.js","assets/PaginaAcompanhamento-DFLv4ei5.js","assets/PaginaAcompanhar-DBVIQPRZ.js","assets/PaginaAgenda-BcZHJsd9.js","assets/PaginaAjuda-CtuQCKcH.js","assets/PaginaAmostra-DBB3M-as.js","assets/PaginaAnamnese-1wFQwdDc.js","assets/PaginaAnamneseGeral-DnMumdMi.js","assets/PaginaAssinar-BV0sT1VU.js","assets/PaginaBio-DqqVcdQw.js","assets/PaginaCadastro-BRANKCmh.js","assets/PaginaCalculadoras-BGre_KNA.js","assets/PaginaCodigo-Bdk0Z00W.js","assets/PaginaCompartilhados-DnadwY7n.js","assets/PaginaConfiguracoes-BS0WlQo_.js","assets/PaginaConvite-CBTvuBna.js","assets/PaginaCriarConta-IlM8LSWV.js","assets/PaginaDoMemed-Bud-Dfoi.js","assets/PaginaEntrar-Cj0XJIkW.js","assets/PaginaEquipe-CreiCu8R.js","assets/PaginaEsqueciSenha-CwOEvy9X.js","assets/PaginaExcluirConta-BQn4mRX4.js","assets/PaginaFarmacia-CKipJd2o.js","assets/PaginaHoje-BMDfOfcd.js","assets/PaginaImprimirFicha-BK6qk6r5.js","assets/PaginaImprimirRelatorio-cj-hWIHe.js","assets/PaginaInicio-Dj_ZZ_Vt.js","assets/PaginaInstalar-DUMO8l8-.js","assets/PaginaLocais-_bzCC_8l.js","assets/PaginaMarca-NIQ62JKx.js","assets/PaginaMeuCadastro-Bl9x-B6v.js","assets/PaginaMeusPedidos-CxY0TG5V.js","assets/PaginaModeloAnamnese-Bl9CmjLo.js","assets/PaginaNatal-B_Ty0rlM.js","assets/PaginaNovaClinica-9UHhO1Ti.js","assets/PaginaNovaEvolucao-kQVD_Vx_.js","assets/PaginaNovaSenha-C9QeGHpL.js","assets/PaginaNovoPedido-BdLlA4LU.js","assets/PaginaPaciente-BnjDHMar.js","assets/PaginaPacientes-CcO_o4zI.js","assets/PaginaPedido-BCsk8r8A.js","assets/PaginaPlano-BLIHmuFK.js","assets/PaginaPrimeiroAcesso-Cn-2cr3G.js","assets/PaginaQuadro-nXFxkCE7.js","assets/PaginaRecebimentos-DkbhpKbu.js","assets/PaginaRelatorios-jcfTyr3d.js","assets/PaginaRespostas-BR2MjhSf.js","assets/PaginaVisaoDaClinica-B0ckvLO8.js","assets/PassoDoCodigo-B9g5xdkz.js","assets/Pix-Cj8plHp9.js","assets/PlanoDaClinica-CQvhdoU-.js","assets/PrecoDoRemedio-Bv7ftddn.js","assets/Recorte-CpgKSfAr.js","assets/Renovacoes-BZPaLsdn.js","assets/ResultadoDaEscala-CEqfJbkR.js","assets/SeletorDeArquivos-7yOK9wDn.js","assets/SeletorDeTema-D9Me08NB.js","assets/acesso-B3nHNjEK.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-nE2iZdVo.js","assets/arrow-left-D3_T4XhV.js","assets/arrow-right-BEN_Ur9D.js","assets/arrow-up-DOgrVOAK.js","assets/arrow-up-right-EKwSbFXk.js","assets/badge-check-BuTVJ14g.js","assets/bell-ring-DogKqOoy.js","assets/browser-Dj0MFofn.js","assets/building-complex-pJ4VSvBo.js","assets/busca-DRvS2s7K.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-D4SZbwLo.js","assets/cadeado-uEdU_Y4K.js","assets/calendar-check-2-CKzJhU40.js","assets/calendar-plus-DlBh2xrY.js","assets/caminhoNeutro-CoN3Q4NA.js","assets/check-CiNbpHt0.js","assets/check-check-y47GdjRg.js","assets/chevron-right-DULA4-Ij.js","assets/clipboard-list-DOghvuvP.js","assets/clock-BmB1eHGO.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DUErt0OO.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BAtQVXGW.js","assets/consultorio-BXaXERxK.js","assets/convite-DOGvwJWH.js","assets/copy-CgsxzSTh.js","assets/cores-sugeridas-GDQNBT7K.js","assets/credit-card-CJWv5Nef.js","assets/dados-B-vraq68.js","assets/dados-B45qVBvg.js","assets/dados-BSpZgEHz.js","assets/dados-BtuWxief.js","assets/dados-CSdIuEC5.js","assets/dados-Dkblgusl.js","assets/dados-aLBI06ds.js","assets/dados-kkm4hekt.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-BxIs_FBi.js","assets/documentosDoAparelho-D3WUu6f6.js","assets/download-D3YP3ZmP.js","assets/duasEtapas-AS2QKVXt.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CnW31pn1.js","assets/escalas-u5i24vjB.js","assets/exportar-9hOr3s26.js","assets/exportar-D4UuvoQv.js","assets/external-link-Dgc6cnWA.js","assets/eye-off-Nt49CeRh.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-BKK8PDPS.js","assets/file-text-CwMYcKL9.js","assets/flask-conical-R_fj2FUH.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-69yw01KC.js","assets/gift-D0m-5iIT.js","assets/guardas-DdNQat-Y.js","assets/headphones-CoiYqPqG.js","assets/hoje-o2UoSMqb.js","assets/image-pYDwLn0z.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CUjVskjx.js","assets/index-DabMh-ed.css","assets/index-zZ_IKkvj.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C6z13pg1.js","assets/licenca-DGawC1FN.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-C-VcdTGp.js","assets/linkDoPaciente-CSwrM3HD.js","assets/lipetto-B0e7LGrQ.webp","assets/lock-BFRveyGZ.js","assets/lock-keyhole-CQSaQQ0D.js","assets/map-pin-DpsGW432.js","assets/marcaNoPainel-QhAW5ocJ.js","assets/message-circle-BGb4n6Du.js","assets/message-square-text-e0Xr-g4H.js","assets/minus-D9oorYfE.js","assets/modulo-ChDrSBl4.js","assets/notebook-pen-uVj4Sk4y.js","assets/origem-LY1LeSy4.js","assets/pecas-B6lIDU_u.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-Ci8e4nSe.js","assets/pencil-Cmwm87aP.js","assets/perguntas-Bic1ukDq.js","assets/phone-DYvr73qu.js","assets/pill-Cbjvf2S-.js","assets/planos-CYwG7Yzd.js","assets/plus-BKGmntdx.js","assets/precos-DasnqQ4p.js","assets/presente-BrPbFn5A.js","assets/printer-Cn-97QTk.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Cri3P0Wo.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DpIJ_P3c.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-COLvlMEj.js","assets/saude-7r0syGUH.js","assets/search-UFFq0vCA.js","assets/search-x-DN9XzdHG.js","assets/servidor-BurjH7x3.js","assets/servidor-DKZ_gZvY.js","assets/servidor-O2t4r7sV.js","assets/sessao-DeVk31WG.js","assets/share-2-BWp3FV9n.js","assets/share-BuB6Bf7w.js","assets/shield-check-Bmpa0mi5.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-102SPjQG.js","assets/smartphone-BzVpY9Px.js","assets/sparkles-8MnKH76-.js","assets/square-BAMbjqV0.js","assets/src-BGbDwls1.js","assets/star-CnVWMDJx.js","assets/stethoscope-DaMax0G-.js","assets/store-Dhw4LkUx.js","assets/supabase-CbZLGV3Y.js","assets/tag-jESJtk8M.js","assets/tipos-BjnhuzXN.js","assets/transicao-lIRvPTl4.js","assets/trash-B0Uvo9hL.js","assets/ufs-CNOcWzD_.js","assets/upload-BPOOsm8L.js","assets/useDigitando-LCHnzeNY.js","assets/useLocais-ChXMdseB.js","assets/useNovidades-ClU0aDMh.js","assets/user-plus-Dx9t8OXn.js","assets/x-tzGd1XTm.js","assets/xlsx-Cq9cFSVh.js"];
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
