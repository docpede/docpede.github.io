// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4e903bbb43f1";
const ARQUIVOS = ["assets/AreaDaEquipe-DPwEjzxZ.js","assets/Avatar-Cmi609H6.js","assets/AvisoDeAtraso-BE0SnLZT.js","assets/BioDoMedico-BtwYobzY.js","assets/BlocoConferir-DHtuxTha.js","assets/CaixaDePresente-DFtw661v.js","assets/Campo-DPaAj2B5.js","assets/CartaoDeAvisos-CkKZlWvx.js","assets/CartaoVisual-KPdkoeco.js","assets/Contador-dWnfwZ6-.js","assets/EditorDeDias-DFmGwzcA.js","assets/EquipeDaClinica-BnqGP4i3.js","assets/Etapas-Bh9mGhZ9.js","assets/FaixaDaSemana-McTpAv47.js","assets/FichaDoPedido-DjPuTtRt.js","assets/Folha-Cg_R-mft.js","assets/FolhaDoGoogle-Dl7pgFUO.js","assets/FolhaDocumento-DLon1Kb5.js","assets/FormularioDaAnamnese-BXFJa98H.js","assets/Graficos-iQ8VVRH8.js","assets/IconesDoMenu-DDKqExDm.js","assets/InicioDoConsultorio-CdPtnUW-.js","assets/Interruptor-BPtEW16K.js","assets/IrParaOPainel-BvDYBQlE.js","assets/JanelaDaAjuda-eSqdtSje.js","assets/LinkDireto-CqBEd0UL.js","assets/MolduraDeEntrada-DaMtBWf3.js","assets/MolduraPainel-j-Te96d9.js","assets/PaginaAcompanhamento-CzX_OBUQ.js","assets/PaginaAcompanhar-DEwQ8Ykp.js","assets/PaginaAgenda-BS36BQnk.js","assets/PaginaAjuda-BcdhAP4_.js","assets/PaginaAmostra-Yydv34K4.js","assets/PaginaAnamnese-v24Kqfia.js","assets/PaginaAnamneseGeral-CLTjomec.js","assets/PaginaAssinar-lL-n-J5f.js","assets/PaginaBio-65nn9n_P.js","assets/PaginaCadastro-CL7SABlb.js","assets/PaginaCalculadoras-C5KJFWiG.js","assets/PaginaCodigo-Bv6TGClS.js","assets/PaginaCompartilhados-bsR6sMor.js","assets/PaginaConfiguracoes-CYdu3Xrf.js","assets/PaginaConvite-B392dWSZ.js","assets/PaginaCriarConta-D2tUusZj.js","assets/PaginaDoMemed-DCvwXLmO.js","assets/PaginaEntrar-OUizue0v.js","assets/PaginaEquipe-C7PzCDf5.js","assets/PaginaEsqueciSenha-CeuiNZ8M.js","assets/PaginaExcluirConta-slzAFAYQ.js","assets/PaginaFarmacia-CPb6Gta_.js","assets/PaginaHoje-Dung3uxI.js","assets/PaginaImprimirFicha-DLHRkELc.js","assets/PaginaImprimirRelatorio-zmuUMQC6.js","assets/PaginaInicio-CIalf6uj.js","assets/PaginaInstalar-DtKLYcCE.js","assets/PaginaLocais-DI99CJb_.js","assets/PaginaMarca-t484RXNy.js","assets/PaginaMeuCadastro-C8yLkvEc.js","assets/PaginaMeusPedidos-Bz4fopGY.js","assets/PaginaModeloAnamnese-DF1QWdVr.js","assets/PaginaNatal-BXS3CQMe.js","assets/PaginaNovaClinica-CgTLeYmC.js","assets/PaginaNovaEvolucao-Y58ArDjo.js","assets/PaginaNovaSenha-BkvMlTM4.js","assets/PaginaNovoPedido-Cxbi0kqN.js","assets/PaginaPaciente-B8oUlVdn.js","assets/PaginaPacientes-zdoz3Sx0.js","assets/PaginaPedido-BQjkLdQ0.js","assets/PaginaPlano-_6vtDEIg.js","assets/PaginaPrimeiroAcesso-CUbOlq43.js","assets/PaginaQuadro-BVepb7hX.js","assets/PaginaRecebimentos-CidSQ0t8.js","assets/PaginaRelatorios-CLSGyz-u.js","assets/PaginaRespostas-Mc8v4PWm.js","assets/PaginaVisaoDaClinica-yAE8ngRp.js","assets/PassoDoCodigo-DBKoY4Un.js","assets/Pix-Cl5g-wOU.js","assets/PlanoDaClinica-BzP7x0yd.js","assets/PrecoDoRemedio-WBB5foFP.js","assets/Recorte-BkYUoXOS.js","assets/Renovacoes-CI7H4M3J.js","assets/ResultadoDaEscala-thKsgOfQ.js","assets/SeletorDeArquivos-DuqUQ_xe.js","assets/SeletorDeTema-B1GMnAgF.js","assets/acesso-CsPzZV3P.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-7TIRvoOj.js","assets/arrow-left-DJk30NDZ.js","assets/arrow-right-3YgpwzWy.js","assets/arrow-up-BxcQY7ug.js","assets/arrow-up-right-B00tD1eo.js","assets/badge-check-BF4KNz3F.js","assets/bell-ring-xtQtPwJ9.js","assets/browser-Dj0MFofn.js","assets/building-complex-BOe-VvoB.js","assets/busca-DwxWNc3u.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-1azDdXW_.js","assets/cadeado-Br4HUxVz.js","assets/calendar-check-2-DT1UKmOQ.js","assets/calendar-plus-CYP9123H.js","assets/caminhoNeutro-BLRfQXMF.js","assets/check-D9CJxrzm.js","assets/check-check-DwzwDnzT.js","assets/chevron-right-CRS_SdRM.js","assets/clipboard-list-g5XuhdF_.js","assets/clock-DyCZH9Bv.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B-ekfSub.js","assets/consultas-DjAoeSnm.js","assets/consultorio-D21Ri7ss.js","assets/consultorio-r4H7HeE0.js","assets/convite-C8-z7iFg.js","assets/copy-_zmJJMQ4.js","assets/cores-sugeridas-BMEidogn.js","assets/credit-card-DJIIaPAg.js","assets/dados-BVUlh8i2.js","assets/dados-Bcdjy-Iq.js","assets/dados-CIPzmwpv.js","assets/dados-DPEF6x8Z.js","assets/dados-DfxLI7ku.js","assets/dados-DuXZz2oz.js","assets/dados-ScjdvZwv.js","assets/dados-dxld9JSK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-tlfvPrwj.js","assets/documentosDoAparelho-BBjXvk5I.js","assets/download-DGRm1b9i.js","assets/duasEtapas-Dgq4hkK-.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-cZ7PpSBC.js","assets/erros-DIwoxDdv.js","assets/escalas-u5i24vjB.js","assets/exportar-CYg54AkF.js","assets/exportar-DXv3IpXW.js","assets/external-link-B4ty7_cv.js","assets/eye-off-CkCS7WnY.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-C7Lsg3Ap.js","assets/file-text-AoSMOzJA.js","assets/flask-conical-DoJa9cNY.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-BPtoIWvU.js","assets/gift-DgKLGG3c.js","assets/guardas-CyBEjs86.js","assets/headphones-BC8Nh-dc.js","assets/hoje-o2UoSMqb.js","assets/image-B5E_CBME.js","assets/imagem-Cw0ri5E6.js","assets/imagens-sDrj9gIb.js","assets/inbox-BsisxK57.js","assets/index-DLAmEEKj.js","assets/index-mYSfRJMf.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DfZSBCsS.js","assets/licenca-DVHBd6NC.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-PnumiVu-.js","assets/linkDoPaciente-Bv-4G1rs.js","assets/lock-BKyz0lMX.js","assets/lock-keyhole-CGCzJHQ8.js","assets/map-pin-DrOCqstA.js","assets/marcaNoPainel-BsqKe14N.js","assets/message-circle-Cj7E3ilt.js","assets/message-square-text-C9Zxiv5Q.js","assets/minus-B2rKJKOK.js","assets/modulo-_XtSEKtG.js","assets/notebook-pen-y0jDLgdE.js","assets/origem-LY1LeSy4.js","assets/pecas-BiaYqW5Z.js","assets/pedirConferenciaDeCpf-BAMMKFjV.js","assets/pen-line-D8Nudm6z.js","assets/pencil-DAqokBbL.js","assets/perguntas-Bic1ukDq.js","assets/phone-DaLAUQeF.js","assets/pill-DjzjhRNp.js","assets/planos-CYwG7Yzd.js","assets/plus-DBsQz_Cb.js","assets/precos-DasnqQ4p.js","assets/presente-XvPh0Ioy.js","assets/printer-mzFy8RQy.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DtR2XG9h.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DYPPt7js.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CsOu6UH1.js","assets/saude-7r0syGUH.js","assets/search-Bskmi-gY.js","assets/search-x-DMWm7EsJ.js","assets/servidor-BshjgV85.js","assets/servidor-BvaOKGur.js","assets/servidor-DKvwO4U_.js","assets/sessao-Ba5A4UFh.js","assets/share-2-BSOnIlXN.js","assets/share-qU4qNU-4.js","assets/shield-check-BS3p0Vp0.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Cl7xJ6Ts.js","assets/smartphone-B8cfQMuJ.js","assets/sparkles-ClqM_-LP.js","assets/square-aleDRqF3.js","assets/src-BrATkKDD.js","assets/star-BVc17H6d.js","assets/stethoscope-hbWeaxgh.js","assets/store-CosfITSc.js","assets/tag-Ce5xsdk_.js","assets/tipos-BjnhuzXN.js","assets/transicao-DehLpbQB.js","assets/trash-Cz2thPGt.js","assets/ufs-CNOcWzD_.js","assets/upload-QvDNUKzv.js","assets/useDigitando-Bmyph_vo.js","assets/useLocais-D7_ku0oQ.js","assets/useNovidades-BJyh5i7I.js","assets/user-plus-RE4cWIrY.js","assets/x-D0sjl8ZT.js","assets/xlsx-Cq9cFSVh.js"];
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
