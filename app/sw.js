// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "720793ad4429";
const ARQUIVOS = ["assets/AreaDaEquipe-K0Jn6Q76.js","assets/Avatar-CKna5ECE.js","assets/AvisoDeAtraso-DIbzxNpm.js","assets/AvisoDeMensagem-C5ru0Ba5.js","assets/BioDoMedico-Bvpnw0Mf.js","assets/BlocoConferir-D8bBSBgO.js","assets/CaixaDePresente-Bkt0EWUq.js","assets/Campo-DjS3Rp-b.js","assets/CartaoDeAvisos-Df84LGJY.js","assets/CartaoVisual-B2wbJRNG.js","assets/Contador-H7_CQiER.js","assets/EditorDeDias-DRHtd_1T.js","assets/EquipeDaClinica-IL2Ydm-v.js","assets/Etapas-Du6qol6I.js","assets/FaixaDaSemana-BGed3_mA.js","assets/FichaDoPedido-fK_vO6I2.js","assets/Folha-CjfZ0xWs.js","assets/FolhaDoGoogle-BuiSfn72.js","assets/FolhaDocumento-CktRE9Y_.js","assets/FormularioDaAnamnese-CZKRjloa.js","assets/Graficos-BZV7F6I2.js","assets/IconesDoMenu-xUiBqjnq.js","assets/InicioDoConsultorio-CfS24at9.js","assets/Interruptor-C8B7HW2q.js","assets/IrParaOPainel-WQCc5Eyz.js","assets/JanelaDaAjuda-D1vW5u60.js","assets/LinkDireto-DoEntw8K.js","assets/MarcaPassoAPasso-C7hZV4Wg.js","assets/MolduraDeEntrada-CsyvQzn8.js","assets/MolduraDoPasso-JZrwhJ45.js","assets/MolduraIphone-Cm1fasGu.js","assets/MolduraPainel-DgFCBK8V.js","assets/PaginaAcompanhamento-BywRv64u.js","assets/PaginaAcompanhar-B95mwaZ5.js","assets/PaginaAgenda-CFRgk4LT.js","assets/PaginaAjuda-UGGY2Nmp.js","assets/PaginaAmostra-Cgr4m3mk.js","assets/PaginaAnamnese-Dq4OzcQD.js","assets/PaginaAnamneseGeral-CmKlgI3S.js","assets/PaginaAssinar-B5hEsMy8.js","assets/PaginaBio-P_BMb0KF.js","assets/PaginaCadastro-BgmUM9ab.js","assets/PaginaCalculadoras-Cekfj8u8.js","assets/PaginaCodigo-XvOYXKNi.js","assets/PaginaCompartilhados-BivVXlAu.js","assets/PaginaConfiguracoes-DxHyqRcO.js","assets/PaginaConvite-BM96EZ5Z.js","assets/PaginaCriarConta-BGVytxoy.js","assets/PaginaDoMemed-NB2Ik33p.js","assets/PaginaEntrar-CJNQqhjO.js","assets/PaginaEquipe-C0hEkHwn.js","assets/PaginaEsqueciSenha-BJxHfZD3.js","assets/PaginaExcluirConta-DdAtLyGF.js","assets/PaginaFarmacia-BzSuYviN.js","assets/PaginaHoje-gCT3Ty0M.js","assets/PaginaImprimirFicha-BMvQqAbf.js","assets/PaginaImprimirRelatorio-CcJLBFOg.js","assets/PaginaInicio-B-KFoxLq.js","assets/PaginaInstalar-BVGdkuGa.js","assets/PaginaLocais-6zZu4mBp.js","assets/PaginaMarca-LO_vRq3f.js","assets/PaginaMeuCadastro-BiKJVayu.js","assets/PaginaMeusPedidos-CJzBnhYs.js","assets/PaginaModeloAnamnese-DqK1Kbur.js","assets/PaginaNatal-Dg0vYD-h.js","assets/PaginaNovaClinica-C2HDo_Jv.js","assets/PaginaNovaEvolucao-CLpkVumT.js","assets/PaginaNovaSenha-glt9HOWu.js","assets/PaginaNovoPedido-p7bBDxSK.js","assets/PaginaPaciente-eueS6HXs.js","assets/PaginaPacientes-C-XMpzwa.js","assets/PaginaPedido-C5tzk_BU.js","assets/PaginaPlano-CPoXWeWz.js","assets/PaginaPrimeiroAcesso-BEcOlbpB.js","assets/PaginaQuadro-BQ7T6Nqy.js","assets/PaginaRecebimentos-ChEu7UN6.js","assets/PaginaRelatorios-wMeNAPCz.js","assets/PaginaRespostas-CzIl4CjW.js","assets/PaginaTestarGratis-uinH55jE.js","assets/PaginaVisaoDaClinica-BRz-ia6U.js","assets/PassoDoCodigo-RPo2Gy1g.js","assets/PedidoDeTeste-Dl2SKUgW.js","assets/Pix-BnsyHeeY.js","assets/PlanoDaClinica-AqvyM2Ik.js","assets/PrecoDoRemedio-D7GdY2sT.js","assets/Recorte-_7EjOrGG.js","assets/Renovacoes-CbMKpOvx.js","assets/ResultadoDaEscala-DckKLVLB.js","assets/SeletorDeArquivos-DKk8TjB3.js","assets/SeletorDeTema-DPDap-lT.js","assets/acesso-BlH2QB2z.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CK7h518O.js","assets/arrow-left-DYSi6jcp.js","assets/arrow-right-lCNl3s1c.js","assets/arrow-up-DXtxa11M.js","assets/arrow-up-right-Bi1CCW7m.js","assets/badge-check-BT9R7Auy.js","assets/bell-CxGTuwqv.js","assets/bell-ring-D0yiE8z6.js","assets/browser-Dj0MFofn.js","assets/building-complex-DFBO2Md9.js","assets/busca-BMegI_eX.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BEfYDYC7.js","assets/cadeado-Dc_VjdbK.js","assets/calendar-check-2-CT3ghif2.js","assets/calendar-plus-CEBf8UxM.js","assets/caminhoNeutro-Hi0PUjFV.js","assets/check-BgDC0pWN.js","assets/check-check-Bsporwq5.js","assets/chevron-right-DLG7t6Kf.js","assets/clipboard-list-VWhwdc8q.js","assets/clock-D7nhjb7M.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C9eVRQOL.js","assets/consultas-BvcqOrZT.js","assets/consultorio-B5eh_r4-.js","assets/consultorio-tKujFrAI.js","assets/convite-DOfK_xmz.js","assets/copy-BNmvAVEo.js","assets/cores-sugeridas-B2q4Eki5.js","assets/credit-card-DJ_B3pRn.js","assets/dados-7wS-s2i4.js","assets/dados-BfEWW4y_.js","assets/dados-CJ4hhlzz.js","assets/dados-CUGboU9U.js","assets/dados-DAHIRQMJ.js","assets/dados-DEbxsMAO.js","assets/dados-gkYTWjVQ.js","assets/dados-ydbkXerL.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-Dyq3ay6Y.js","assets/documentosDoAparelho-B5cVm3pg.js","assets/download-D7Qmxonv.js","assets/duasEtapas-CQyRJ4i-.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BjOtwVg3.js","assets/escalas-u5i24vjB.js","assets/exportar-BYYo9fSI.js","assets/exportar-C6cY8OEd.js","assets/external-link-BXkMtylQ.js","assets/eye-off-B_6aMxWM.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-7xkbzD-F.js","assets/file-spreadsheet-DsdZnLJe.js","assets/file-text-Dx-TllDv.js","assets/flask-conical-BLuLvwpj.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-B8ApyXB_.js","assets/gift-pSAKfTLo.js","assets/guardas-D6-kaPYz.js","assets/headphones-DM6NOkpd.js","assets/hoje-o2UoSMqb.js","assets/image-74H8LkQp.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-CaDJFA3h.js","assets/index-BpvB15WB.css","assets/index-BrYJwv3g.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DJzTprmr.js","assets/liberado-DTnotsCl.js","assets/licenca-BPIkJ5l-.js","assets/link-1DoEinYw.js","assets/link-horizontal-eapmTpSp.js","assets/linkDoPaciente-Dtl0yY8F.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lipetto-cabeca-loop-CCQQ7niv.webp","assets/lipetto-estetoscopio-CdU-yMAG.webp","assets/lipetto-estetoscopio-loop-ClFTNfqO.webp","assets/lock-CJohHsFr.js","assets/lock-keyhole-D3gQA-DP.js","assets/map-pin-hf7oQGKF.js","assets/marcaNoPainel-CxqS7izU.js","assets/memedAtivo-65QW2ehV.js","assets/message-circle-rzJdit1A.js","assets/message-square-text-C6bXsFjv.js","assets/minus-BsFMVo2p.js","assets/modulo-CCwrKMNn.js","assets/notebook-pen-BQlGK95O.js","assets/origem-LY1LeSy4.js","assets/passos-CwG6YMP1.js","assets/pecas-6oPd3oAG.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BZ4Agu_J.js","assets/pencil-0_mzpJgv.js","assets/perguntas-Bic1ukDq.js","assets/phone-D83ldbMI.js","assets/pill-CLkWz-Gi.js","assets/planos-CYwG7Yzd.js","assets/plus-Dk9gFD4b.js","assets/precos-DasnqQ4p.js","assets/presente-31gha9Z-.js","assets/printer-BJ2WWbX_.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CIOyYuAB.js","assets/regras-BDloVK8C.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-Ch7q3vwG.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-RGVRzPKk.js","assets/search-x-DuPFEyoD.js","assets/send-DWodIZJQ.js","assets/servidor-ADt44eQy.js","assets/servidor-BurjH7x3.js","assets/servidor-C9BYlosV.js","assets/servidor-DnuiHRe7.js","assets/sessao-cSBz4cJE.js","assets/share-2-CAkl5vU-.js","assets/share-Si8brJHc.js","assets/shield-check-Bg107bdS.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CPAjFumQ.js","assets/smartphone-DLsWJOEh.js","assets/square-B0lXCVyx.js","assets/src-tTg8rOlC.js","assets/star-vqkR688h.js","assets/stethoscope-B5QiNmSR.js","assets/store-o-dw-MEg.js","assets/supabase-CbZLGV3Y.js","assets/tag-FWfKYHOs.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-IDUZhvpx.js","assets/trash-ik9VCtlP.js","assets/ufs-CNOcWzD_.js","assets/upload-8f-AbFmh.js","assets/useDigitando-CLuoiRvs.js","assets/useLocais-DppxC_rA.js","assets/user-plus-BOZiMO3n.js","assets/x-BiK5fwYy.js","assets/xlsx-Cq9cFSVh.js"];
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
