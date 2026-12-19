// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "3622731ae0b8";
const ARQUIVOS = ["assets/AreaDaEquipe-B-u2KriR.js","assets/Avatar-aa-ukOqO.js","assets/AvisoDeAtraso-DIZPCvLW.js","assets/BioDoMedico--Nsg9jPh.js","assets/BlocoConferir-BKcPOwVn.js","assets/CaixaDePresente-Dm3nP_Ia.js","assets/Campo-B42AfWf2.js","assets/CartaoDeAvisos-B6eZem97.js","assets/CartaoVisual-DoxuB-8I.js","assets/Contador-RqYnFYxz.js","assets/EditorDeDias-XFmYYcJY.js","assets/EquipeDaClinica-BlPj0XC0.js","assets/Etapas-A0BdJBkS.js","assets/FaixaDaSemana-gysCZraH.js","assets/FichaDoPedido-CAsK8Y8d.js","assets/Folha-u-2Hnxv4.js","assets/FolhaDoGoogle-D5aOblIz.js","assets/FolhaDocumento-7GRJ8aqq.js","assets/FormularioDaAnamnese-BGvWIHr0.js","assets/Graficos-GbqZ4DpP.js","assets/IconesDoMenu-BM2NuB7G.js","assets/InicioDoConsultorio-D3sXG60b.js","assets/Interruptor-BYqdgjbV.js","assets/IrParaOPainel-BQEXZaWk.js","assets/JanelaDaAjuda-BqQ8rwJ1.js","assets/LinkDireto-DMYBoUcG.js","assets/MolduraDeEntrada-CtL45dqw.js","assets/MolduraPainel-Czhi6MXV.js","assets/PaginaAcompanhamento-BHa9Ti5g.js","assets/PaginaAcompanhar-VyX3gl2l.js","assets/PaginaAgenda-L1lR8E8D.js","assets/PaginaAjuda-ejVc4Eis.js","assets/PaginaAmostra-BMFx9Lg6.js","assets/PaginaAnamnese-DImNbI5M.js","assets/PaginaAnamneseGeral-BUieCaWe.js","assets/PaginaAssinar-D7TRU-Ah.js","assets/PaginaBio-DAUx5apT.js","assets/PaginaCadastro-M5IIWDMh.js","assets/PaginaCalculadoras-BS9W7AhX.js","assets/PaginaCodigo-DH5gnxd8.js","assets/PaginaCompartilhados-D2T2udFo.js","assets/PaginaConfiguracoes-K2oCHu98.js","assets/PaginaConvite-CgxPvZ7P.js","assets/PaginaCriarConta-XuM86qc-.js","assets/PaginaDoMemed-CSTg0mnu.js","assets/PaginaEntrar-BPjuvRSK.js","assets/PaginaEquipe-B9MuD8B1.js","assets/PaginaEsqueciSenha-DAz5CBzM.js","assets/PaginaExcluirConta-BgxmWB3d.js","assets/PaginaFarmacia-Ch5N_V6k.js","assets/PaginaHoje-C8BCB4xO.js","assets/PaginaImprimirFicha-_fhyc8Lx.js","assets/PaginaImprimirRelatorio-C3xeZcQH.js","assets/PaginaInicio-DkCEL-f5.js","assets/PaginaInstalar-BrngHCPj.js","assets/PaginaLocais-B317pc0Z.js","assets/PaginaMarca-Dl3b0_HI.js","assets/PaginaMeuCadastro-CLvXkGAa.js","assets/PaginaMeusPedidos-Dr5-5tVU.js","assets/PaginaModeloAnamnese-SNtxIP2L.js","assets/PaginaNatal-D3nlQ3Yl.js","assets/PaginaNovaClinica-DXZDuWrf.js","assets/PaginaNovaEvolucao-BdHZiXMX.js","assets/PaginaNovaSenha-DzHD32N4.js","assets/PaginaNovoPedido-DZMvX5xT.js","assets/PaginaPaciente-C1YvHHWn.js","assets/PaginaPacientes-Btev9jiY.js","assets/PaginaPedido-CkCVgaVi.js","assets/PaginaPlano-A1zdZd9O.js","assets/PaginaPrimeiroAcesso-FbNpP1dH.js","assets/PaginaQuadro-CobZ1uqC.js","assets/PaginaRecebimentos-p0rH5tA4.js","assets/PaginaRelatorios-Ci0hIpAj.js","assets/PaginaRespostas-C_RrwJAQ.js","assets/PaginaVisaoDaClinica-F9ugygoM.js","assets/PassoDoCodigo-BeaZBgyJ.js","assets/Pix-DWygI8lB.js","assets/PlanoDaClinica-DSM8vDyn.js","assets/PrecoDoRemedio-BjKs33jD.js","assets/Recorte-BOc5CE0Q.js","assets/Renovacoes-Vgyunylu.js","assets/ResultadoDaEscala-Dj5Qy3BP.js","assets/SeletorDeArquivos-Dvtn2BSV.js","assets/SeletorDeTema-CcYvQPHR.js","assets/acesso-1H7pvIXU.js","assets/agendarComOMedico-BMxTZQlk.js","assets/ajudaFlutuante-DSEG9yZK.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DZBujBWF.js","assets/arrow-left-C3tjnqQ0.js","assets/arrow-right-Cp5QHFrW.js","assets/arrow-up-D5U_aK4G.js","assets/arrow-up-right-qnfJ4IN_.js","assets/badge-check-CYC_ErCA.js","assets/bell-ring-SF5Xl1QW.js","assets/browser-Dj0MFofn.js","assets/building-complex-CtOnUvmV.js","assets/busca-CgqsoIzk.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-1azDdXW_.js","assets/cadeado-CuNQh42-.js","assets/calendar-check-2-Bod-l9Mx.js","assets/calendar-plus-BuJKo2uU.js","assets/caminhoNeutro-BdX-0GFz.js","assets/check-CvEeOjcE.js","assets/chevron-right-B8F5mdA2.js","assets/clipboard-list-Dsyl-32I.js","assets/clock-BwUwqKaN.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B-ekfSub.js","assets/consultas-DjAoeSnm.js","assets/consultorio-CInsz7UK.js","assets/consultorio-D5WiqvcP.js","assets/convite-DtZJCThR.js","assets/copy-C-YSQkBX.js","assets/cores-sugeridas-LulRB-L_.js","assets/credit-card-CD6jlMKE.js","assets/dados-4mmLLqvp.js","assets/dados-BVUlh8i2.js","assets/dados-Bcdjy-Iq.js","assets/dados-CIPzmwpv.js","assets/dados-Dscu8eyb.js","assets/dados-DuXZz2oz.js","assets/dados-ScjdvZwv.js","assets/dados-dxld9JSK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-tlfvPrwj.js","assets/documentosDoAparelho-BADDmwQT.js","assets/download-CUQU6OCJ.js","assets/duasEtapas-CuvSZ3X7.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-lT9Qbhct.js","assets/erros-DIwoxDdv.js","assets/escalas-u5i24vjB.js","assets/exportar-DBmfMWZ8.js","assets/exportar-Del5HD3D.js","assets/external-link-Bu15n2n9.js","assets/eye-off-C0x19wW-.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-oP5TBVRa.js","assets/file-text-DIfMdrt-.js","assets/flask-conical-D-Qemubl.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-COwYvZyJ.js","assets/gift--MjXgruu.js","assets/guardas-DQS9c7WT.js","assets/headphones-pnYrwry2.js","assets/hoje-o2UoSMqb.js","assets/image-C2v7ISOr.js","assets/imagem-Cw0ri5E6.js","assets/imagens-sDrj9gIb.js","assets/inbox-Ba8ZJmnL.js","assets/index-CPQLetuh.css","assets/index-aNQ48hM7.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-8YKyR257.js","assets/licenca-CK6EqaKr.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-9mVs2gyf.js","assets/linkDoPaciente-D8U0IB7S.js","assets/lock-DGDp0cdy.js","assets/lock-keyhole-CUWVFlBb.js","assets/map-pin-C6-l2DIV.js","assets/marcaNoPainel-BsKxkbJj.js","assets/message-circle-5WPMirzd.js","assets/message-square-text-BKnZ-JI6.js","assets/minus-u73KyPQi.js","assets/modulo-CmWpayX1.js","assets/notebook-pen-CxOaJTLE.js","assets/origem-LY1LeSy4.js","assets/pecas-MPwCJaG4.js","assets/pedirConferenciaDeCpf-BAMMKFjV.js","assets/pen-line-D5011yZr.js","assets/pencil-B8F6t_IC.js","assets/perguntas-Bic1ukDq.js","assets/phone-nDuJLXHj.js","assets/pill-BJAaw-C5.js","assets/planos-CYwG7Yzd.js","assets/plus-r4tXGm--.js","assets/precos-DasnqQ4p.js","assets/presente-BGzreYlU.js","assets/printer-WmtoUT0G.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-tlNzhvVi.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DYPPt7js.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-DnHkkocI.js","assets/saude-7r0syGUH.js","assets/search-3KShzZpS.js","assets/search-x-BGhiDMkG.js","assets/servidor-BEMlBff9.js","assets/servidor-BshjgV85.js","assets/servidor-CnyDlt16.js","assets/sessao-B4pEdc5o.js","assets/share-2-DxFUFYjc.js","assets/share-CJr8y00e.js","assets/shield-check-DU3u6jUV.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BYFdd8JE.js","assets/smartphone-DZs07XIT.js","assets/square-mWwwIUBs.js","assets/src-BpLtHv8J.js","assets/star-BCTkUagn.js","assets/stethoscope-facPm3NL.js","assets/store-S2ONrrAO.js","assets/tag-Bv34HVTj.js","assets/tipos-BjnhuzXN.js","assets/transicao-C0Sjrktr.js","assets/trash-CKGa76W7.js","assets/ufs-CNOcWzD_.js","assets/upload-DHNrytRU.js","assets/useLocais-BtH-KPxW.js","assets/user-plus-BDv7w2jr.js","assets/x-CAwUqbju.js","assets/xlsx-Cq9cFSVh.js"];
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
