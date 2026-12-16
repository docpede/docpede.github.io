// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "860a2215a853";
const ARQUIVOS = ["assets/AreaDaEquipe-BGILsLbI.js","assets/Avatar-BuHxGCN9.js","assets/AvisoDeAtraso-WJ46Cnaa.js","assets/Baloes-CFjzY-aJ.js","assets/BioDoMedico-GxxlFate.js","assets/BlocoConferir-DAvP8nzM.js","assets/CaixaDePresente-CsBwy-5u.js","assets/Campo-Cw3HTWz6.js","assets/CartaoDeAvisos-BErffdk-.js","assets/CartaoVisual-DxBlgPe2.js","assets/Contador-Bzy7_vE2.js","assets/EditorDeDias-Xt3HUPkX.js","assets/EquipeDaClinica-4eivw_XR.js","assets/Etapas--KKTNoeZ.js","assets/FaixaDaSemana-B2RfkfnR.js","assets/FichaDoPedido-DjBCwA7P.js","assets/Folha-D_-lqSPz.js","assets/FormularioDaAnamnese-KRJmY7Xk.js","assets/Graficos-S3jESjZM.js","assets/IconesDoMenu-DIqTUdgP.js","assets/InicioDoConsultorio-CtXYkNgT.js","assets/Interruptor-DdUTQvXd.js","assets/IrParaOPainel-Baf-cwWc.js","assets/LinkDireto-CPhrOQWT.js","assets/MolduraComFoto-DTisiTSd.js","assets/MolduraPainel-DOjhH7Cm.js","assets/PaginaAcompanhamento-B1HcideQ.js","assets/PaginaAcompanhar-DTHWkan0.js","assets/PaginaAgenda-DpOdo7Dv.js","assets/PaginaAmostra-C3YRZqe1.js","assets/PaginaAnamnese-BzHwsI0x.js","assets/PaginaAnamneseGeral-BtK1tNJc.js","assets/PaginaAssinar-DTqCw9FD.js","assets/PaginaBio-BxxtLfx0.js","assets/PaginaCadastro-86UNKTDI.js","assets/PaginaCodigo-CjHnQP4l.js","assets/PaginaCompartilhados-D5ThQZoa.js","assets/PaginaConfiguracoes-Ctpsx-Lp.js","assets/PaginaConvite-B9SCBGpc.js","assets/PaginaCriarConta-DfIVXqNg.js","assets/PaginaDoMemed-BrHhc-W7.js","assets/PaginaEntrar-CY_1vJ_e.js","assets/PaginaEquipe-DKebKw8j.js","assets/PaginaEsqueciSenha-Bfox24V7.js","assets/PaginaExcluirConta-BY1uuOOv.js","assets/PaginaHoje-CWU7Za_r.js","assets/PaginaImprimirFicha-DujwIiDB.js","assets/PaginaImprimirRelatorio-DEXgyATt.js","assets/PaginaInicio-DIkKjEYQ.js","assets/PaginaInstalar-DKjog3an.js","assets/PaginaLocais-CJk4XbPV.js","assets/PaginaMarca-C3AGIKDr.js","assets/PaginaMeuCadastro-BGpL-3xs.js","assets/PaginaMeusPedidos-CB4i_ndS.js","assets/PaginaModeloAnamnese-CS3JEBoP.js","assets/PaginaNatal-Bwx6K4ts.js","assets/PaginaNovaClinica-Dx4QZQt6.js","assets/PaginaNovaEvolucao-khPjcZ9E.js","assets/PaginaNovaSenha-DLjc906c.js","assets/PaginaNovoPedido-6Fbz3CdR.js","assets/PaginaPaciente-XLmREyrR.js","assets/PaginaPacientes-uYSC7gDK.js","assets/PaginaPedido-qPNV6yCs.js","assets/PaginaPlano-CH0N3QYX.js","assets/PaginaPrimeiroAcesso-C1EAAqMF.js","assets/PaginaQuadro-KZNPUEdj.js","assets/PaginaRecebimentos-B4DULLN7.js","assets/PaginaRelatorios-jgQYFjDt.js","assets/PaginaRespostas-DwC1GN8A.js","assets/PaginaVisaoDaClinica-CgGsHocp.js","assets/Pix-DvzVtuM5.js","assets/PlanoDaClinica-BxQpho_i.js","assets/PrecoDoRemedio-B60GrZ3K.js","assets/Recorte-CYd3o9Fk.js","assets/Renovacoes-CB47Gy7b.js","assets/SeletorDeArquivos-BXjEKicu.js","assets/SeletorDeTema-p5kviFgs.js","assets/anamnese-CRAiF1Cy.js","assets/arrow-left-CGB_oqB9.js","assets/arrow-right-Dp0AbwCN.js","assets/arrow-up-54V-Cv7-.js","assets/arrow-up-right-CRe2T65P.js","assets/badge-check-_OH5KJzF.js","assets/bell-ring-DvvR2GBn.js","assets/browser-CkiREuY8.js","assets/building-complex-PmdER3Iv.js","assets/busca-Bj0DUqAo.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-COA2zs0z.js","assets/calendar-check-2-BPzdn70z.js","assets/calendar-plus-DT2f1N7R.js","assets/caminhoNeutro-RdPHpDsO.js","assets/check-CIBqinLP.js","assets/chevron-right-CAiwt9OF.js","assets/clipboard-list-DKSxIij-.js","assets/clock-B71_BLXL.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-CuAgtNk9.js","assets/consultorio-Ki-V6zEa.js","assets/convite-DtECArLE.js","assets/copy-D18B7w0R.js","assets/cores-sugeridas-U_EFFSvY.js","assets/credit-card-CLUD3Ass.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BZzpydHI.js","assets/dados-BxZVOrtm.js","assets/dados-DWPy6f5W.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/download-DXfOkycG.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Do1ZRag_.js","assets/erros-CIgPVkxQ.js","assets/exportar-37eoV2Yz.js","assets/exportar-CdFiHUHD.js","assets/external-link-BhlmpDzp.js","assets/eye-off-Pv_PqFJL.js","assets/faceId-ZDRo2EPL.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CQ7a17I1.js","assets/file-spreadsheet-L3voG2jg.js","assets/file-text-DDv2ylMd.js","assets/flask-conical-BUMxNT0y.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CiRH_W18.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-Ea6Srazu.js","assets/guardas-Bgp_-EOS.js","assets/hoje-o2UoSMqb.js","assets/image-zn3Fn58L.js","assets/imagem-Cw0ri5E6.js","assets/inbox-N2JIEihr.js","assets/index-BtwD2Bo8.css","assets/index-IJo-mAUz.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-lgNh2EI7.js","assets/licenca-CQb2gh4Q.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-C7t6ezRa.js","assets/linkDoPaciente-BL3M4L1I.js","assets/lock-DpAbpp7M.js","assets/lock-keyhole-CJiKyzjS.js","assets/map-pin-DKPdzxtf.js","assets/message-circle-RaALhAF1.js","assets/minus-RLzPpuX9.js","assets/modulo-DMYF8cGc.js","assets/origem-B2q1Y_YV.js","assets/pecas-_G8RMbJh.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-HoIHkHsj.js","assets/pencil-BJ99Djzu.js","assets/perguntas-Bhsod3Fp.js","assets/phone-B7Y4ASe7.js","assets/pill-DcbFUvkZ.js","assets/planos-CYwG7Yzd.js","assets/plus-50loPjJv.js","assets/precos-DasnqQ4p.js","assets/presente-BDihgB71.js","assets/printer-UMCnseM3.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-C6LaKYTO.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CLMblsbg.js","assets/saude-BmaKjp_w.js","assets/search-x-CH7hdgE3.js","assets/search-zw1V4VFn.js","assets/servidor-DXreEqqU.js","assets/servidor-Zum0VwST.js","assets/servidor-nZ4LOeul.js","assets/sessao-BQYhZiye.js","assets/share-2-BjBh9bzV.js","assets/share-COZSdA3n.js","assets/shield-check-Djmn2Zc_.js","assets/situacao-Duh8mrzp.js","assets/sliders-horizontal-2IAHUiTB.js","assets/smartphone-BSb0yyPJ.js","assets/src-EsNRV4-k.js","assets/star-CUow_dg-.js","assets/stethoscope-D9hn1noe.js","assets/supabase-Bfq9DPGd.js","assets/tag-QC63x3ld.js","assets/tipos-BjnhuzXN.js","assets/transicao-DaPJ0KWL.js","assets/trash-BGAiwBpJ.js","assets/ufs-CNOcWzD_.js","assets/upload-DmfEMY1N.js","assets/useLocais-CMwClldR.js","assets/user-plus-DU2zJJWQ.js","assets/x-BgZeG0td.js","assets/xlsx-Cq9cFSVh.js"];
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
