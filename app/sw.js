// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "e11c37b9475a";
const ARQUIVOS = ["assets/AreaDaEquipe-DjVQZwEP.js","assets/Avatar-BNnIoa6S.js","assets/AvisoDeAtraso-BSgJ9w2w.js","assets/BioDoMedico-BkhdasM9.js","assets/BlocoConferir-CTUGJNYy.js","assets/CaixaDePresente-KH-0h81z.js","assets/Campo-BJ56TB5l.js","assets/CartaoDeAvisos-DyZ69epz.js","assets/CartaoVisual-Bx7CkNyD.js","assets/Contador-Dvb4mZmQ.js","assets/EditorDeDias-CghHDGBn.js","assets/EquipeDaClinica-DHUafF8J.js","assets/Etapas-C4TxKLQU.js","assets/FaixaDaSemana-DOiu9-rd.js","assets/FichaDoPedido-BbpX6J8o.js","assets/Folha-BsT3Hg3a.js","assets/FolhaDoGoogle-DIvmeaTc.js","assets/FolhaDocumento-C-Rs7eYg.js","assets/FormularioDaAnamnese-a7rj5JFX.js","assets/Graficos-CJbxLiGN.js","assets/IconesDoMenu-BKLtE33O.js","assets/InicioDoConsultorio-B0xlnMIC.js","assets/Interruptor-SS8dXBSv.js","assets/IrParaOPainel-CvAfHdCy.js","assets/JanelaDaAjuda-ZaN4DMFE.js","assets/LinkDireto-QdP-lucH.js","assets/MolduraDeEntrada-B8QvtI7T.js","assets/MolduraPainel-_e95_A_8.js","assets/PaginaAcompanhamento-B3LSEk08.js","assets/PaginaAcompanhar-B55Wam_S.js","assets/PaginaAgenda-C6VPz-Rd.js","assets/PaginaAjuda-BJKZimt5.js","assets/PaginaAmostra-DOwFvPJc.js","assets/PaginaAnamnese-C98EDX2Q.js","assets/PaginaAnamneseGeral-CFd3LP3b.js","assets/PaginaAssinar-BUJrrEtu.js","assets/PaginaBio-Du-wr2Fs.js","assets/PaginaCadastro-fK0BV7Eh.js","assets/PaginaCalculadoras-CyiXvKJn.js","assets/PaginaCodigo-BC0aUey3.js","assets/PaginaCompartilhados-D--XDyur.js","assets/PaginaConfiguracoes-J2StNm2f.js","assets/PaginaConvite-BPZIW1S5.js","assets/PaginaCriarConta-CsWQOrEU.js","assets/PaginaDoMemed-CSJ1ILQN.js","assets/PaginaEntrar-DvnBBTin.js","assets/PaginaEquipe-C0QzfM0B.js","assets/PaginaEsqueciSenha-C2fZAEHr.js","assets/PaginaExcluirConta-NeB-Oooc.js","assets/PaginaFarmacia-Dnrzus8V.js","assets/PaginaHoje-KJ9dAXQA.js","assets/PaginaImprimirFicha-C3zmkmon.js","assets/PaginaImprimirRelatorio-CXsHbwKt.js","assets/PaginaInicio-Bms0RU5l.js","assets/PaginaInstalar-t1N4cRTk.js","assets/PaginaLocais-fDV-0G6V.js","assets/PaginaMarca-D6NN2N67.js","assets/PaginaMeuCadastro-WghP8uPs.js","assets/PaginaMeusPedidos-J4LTIKhB.js","assets/PaginaModeloAnamnese-D5I-gzXz.js","assets/PaginaNatal-DZmLuWrq.js","assets/PaginaNovaClinica-Bz3Pb3on.js","assets/PaginaNovaEvolucao-Drc7FO4l.js","assets/PaginaNovaSenha-DcF50CTx.js","assets/PaginaNovoPedido-iCV7O_XB.js","assets/PaginaPaciente-DvzxTiCu.js","assets/PaginaPacientes-BTCEnwlC.js","assets/PaginaPedido-CcGUzv7v.js","assets/PaginaPlano-BrrQSqBi.js","assets/PaginaPrimeiroAcesso-CtPzP34Z.js","assets/PaginaQuadro-C9AvtOXk.js","assets/PaginaRecebimentos-IVThZfai.js","assets/PaginaRelatorios-BoshyLQy.js","assets/PaginaRespostas-DMgRZ2e1.js","assets/PaginaVisaoDaClinica-PEAfQOrA.js","assets/PassoDoCodigo-BHZe5ssA.js","assets/Pix-BZKwSJhD.js","assets/PlanoDaClinica-C8PPxxOf.js","assets/PrecoDoRemedio-DrucoPyY.js","assets/Recorte-BQ2upQ6i.js","assets/Renovacoes-B8jhn40E.js","assets/ResultadoDaEscala-ddUevPZs.js","assets/SeletorDeArquivos-CIWNuMQW.js","assets/SeletorDeTema-DbV7sSrb.js","assets/acesso-QyGBPfgI.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-F_HkvaZS.js","assets/arrow-left-BkS3IW3X.js","assets/arrow-right-eEhr9bx2.js","assets/arrow-up-BQ9ntFSv.js","assets/arrow-up-right-C4QS2_XA.js","assets/badge-check-CRFDLRTX.js","assets/bell-ring-Djb47nEb.js","assets/browser-Dj0MFofn.js","assets/building-complex-1jer7Kql.js","assets/busca-DIXZcDss.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BMI2wnhm.js","assets/cadeado-C8Qvin85.js","assets/calendar-check-2-DNNXtNhR.js","assets/calendar-plus-ByL4IWS0.js","assets/caminhoNeutro-IX7cdmCu.js","assets/check-CH9txB0M.js","assets/check-check-B2xfqroJ.js","assets/chevron-right-BKbR97Nf.js","assets/clipboard-list-CDG5-F1d.js","assets/clock-BzAVgxRY.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-D1HPRsc0.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BVym2M44.js","assets/consultorio-BuGIHufD.js","assets/convite-XAX-BgMh.js","assets/copy-D6DwJW9g.js","assets/cores-sugeridas-B46Gg-JP.js","assets/credit-card-DaV2bV0-.js","assets/dados-BLZ4QRUU.js","assets/dados-CJafgf4L.js","assets/dados-DmdDjSsn.js","assets/dados-DtBXJE9G.js","assets/dados-TK2ZP_Ew.js","assets/dados-a3qby8Qd.js","assets/dados-c0-edLhq.js","assets/dados-yREqWk4o.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-7qsX3tTS.js","assets/documentosDoAparelho-ChNuvIlI.js","assets/download-CpJlRP48.js","assets/duasEtapas-DniEH3GJ.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-C59-BQe7.js","assets/escalas-u5i24vjB.js","assets/exportar-B93NriHW.js","assets/exportar-CO__iTaL.js","assets/external-link-DeaCjNml.js","assets/eye-off-DCL9dNz7.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-B4AlVhdD.js","assets/file-text-BLqMzINi.js","assets/flask-conical-ohA4dAn5.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-C0xnBGiv.js","assets/gift-C39OkdpD.js","assets/guardas-BNLkfkF7.js","assets/headphones-GSOlvXe0.js","assets/hoje-o2UoSMqb.js","assets/image-Dbf7TvEg.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-asDxmZTw.js","assets/index-Ct5w0mnl.js","assets/index-DEgyVwWP.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-C5mXMDQ-.js","assets/licenca-TCvt2P_u.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-CgYMTEQY.js","assets/linkDoPaciente-Bhn9P0em.js","assets/lock-bznomG0S.js","assets/lock-keyhole-BwxyDXbd.js","assets/map-pin-BkfUCkLA.js","assets/marcaNoPainel-CQkGGthV.js","assets/message-circle-i-zKNEap.js","assets/message-square-text-CV2hdm47.js","assets/minus-BVnos29_.js","assets/modulo-DcQgvZVl.js","assets/notebook-pen-BAQy28T-.js","assets/origem-LY1LeSy4.js","assets/pecas-DI5REO6y.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pen-line-8LhVIXdH.js","assets/pencil-C-W8cvrC.js","assets/perguntas-Bic1ukDq.js","assets/phone-Dr3n5DPI.js","assets/pill-BGEh4Izb.js","assets/planos-CYwG7Yzd.js","assets/plus-B8lEEMdr.js","assets/precos-DasnqQ4p.js","assets/presente-CqsahHeH.js","assets/printer-CUTfG2Xc.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Dt8hiKGz.js","assets/regras-BMxsvmWO.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BJUjbchM.js","assets/saude-7r0syGUH.js","assets/search-BCFfsMmN.js","assets/search-x-C0TPPcDn.js","assets/servidor-0qSkoHgL.js","assets/servidor-5e3kZnIC.js","assets/servidor-BurjH7x3.js","assets/sessao-Cwce4G7L.js","assets/share-2-B7UovN9S.js","assets/share-MdWv8OFZ.js","assets/shield-check-BFxOlkI-.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Bz_0vG_C.js","assets/smartphone-DHJHyXCr.js","assets/sparkles-s_vmVMNq.js","assets/square-y4HBkezv.js","assets/src-BephVGZH.js","assets/star-Bv5zy37J.js","assets/stethoscope-BbzNWnoO.js","assets/store-gfoDBmBF.js","assets/supabase-CbZLGV3Y.js","assets/tag-xyOsBjhV.js","assets/tipos-BjnhuzXN.js","assets/transicao-DM-z9Z-J.js","assets/trash-BJHz3Vyu.js","assets/ufs-CNOcWzD_.js","assets/upload-C___EYB8.js","assets/useDigitando-BZDw19sl.js","assets/useLocais-Cb7002Pi.js","assets/useNovidades-CtKN8aFJ.js","assets/user-plus-DDjAUSNP.js","assets/x-DYxurFZK.js","assets/xlsx-Cq9cFSVh.js"];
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
