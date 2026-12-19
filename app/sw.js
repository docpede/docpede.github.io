// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4ed4efcc0508";
const ARQUIVOS = ["assets/AreaDaEquipe-DNU8MYqW.js","assets/Avatar-DT8HbFhS.js","assets/AvisoDeAtraso-Bk7rrIED.js","assets/BioDoMedico-BjcISceK.js","assets/BlocoConferir-DN_CLNox.js","assets/CaixaDePresente-CYNJe5A7.js","assets/Campo-DAwSOYo-.js","assets/CartaoDeAvisos-CwRGNIZe.js","assets/CartaoVisual-DCh2wNMd.js","assets/Contador-B4esY97x.js","assets/EditorDeDias-BB-Kl97r.js","assets/EquipeDaClinica-B9Zj1v6E.js","assets/Etapas-CkBV0L0b.js","assets/FaixaDaSemana-D47rKsgT.js","assets/FichaDoPedido-DQxxfDvr.js","assets/Folha-DZPTLw6n.js","assets/FolhaDoGoogle-B3_5jGmp.js","assets/FolhaDocumento-CskyrbUn.js","assets/FormularioDaAnamnese-OuVKMavS.js","assets/Graficos-C1k7WGBL.js","assets/IconesDoMenu-Bp5Yc9l4.js","assets/InicioDoConsultorio-6VUY0QFS.js","assets/Interruptor-BDRG1hhb.js","assets/IrParaOPainel-CoCbGoul.js","assets/LinkDireto-Cbfgzlr6.js","assets/MolduraDeEntrada-CAbhdnD4.js","assets/MolduraPainel-wZSCfVZx.js","assets/PaginaAcompanhamento-tsNgEuUJ.js","assets/PaginaAcompanhar-DBQmygQs.js","assets/PaginaAgenda-e9E5-nxz.js","assets/PaginaAjuda-qVuQvnq-.js","assets/PaginaAmostra-rvWfJPA8.js","assets/PaginaAnamnese-CaX3aSCz.js","assets/PaginaAnamneseGeral-BWwO-YEr.js","assets/PaginaAssinar-uLGpN_RX.js","assets/PaginaBio--I2vXtgV.js","assets/PaginaCadastro-B7I0QAlH.js","assets/PaginaCalculadoras-lansfvXX.js","assets/PaginaCodigo-CSDHoqYP.js","assets/PaginaCompartilhados-QdEUZgzt.js","assets/PaginaConfiguracoes-AcIQzki2.js","assets/PaginaConvite-BpHcY2Ar.js","assets/PaginaCriarConta-5-FpLttY.js","assets/PaginaDoMemed-CQ7d2X03.js","assets/PaginaEntrar-Dc1JudLQ.js","assets/PaginaEquipe-DDnIlatz.js","assets/PaginaEsqueciSenha-B3TwTZ4Y.js","assets/PaginaExcluirConta-CDA2XpAt.js","assets/PaginaFarmacia-B2c1MW0-.js","assets/PaginaHoje-BfGGwAJv.js","assets/PaginaImprimirFicha-2QFByq28.js","assets/PaginaImprimirRelatorio-BPMG4tnT.js","assets/PaginaInicio-DggXObtw.js","assets/PaginaInstalar-D-dO_HIK.js","assets/PaginaLocais-DOc7DYaO.js","assets/PaginaMarca-CNpFPDRr.js","assets/PaginaMeuCadastro-BAUSkdnA.js","assets/PaginaMeusPedidos-DW55b2OB.js","assets/PaginaModeloAnamnese-BsQ99hev.js","assets/PaginaNatal-Cn-oQoCl.js","assets/PaginaNovaClinica-s62K4w5N.js","assets/PaginaNovaEvolucao-Cq3gDzlH.js","assets/PaginaNovaSenha-DjVDM2-3.js","assets/PaginaNovoPedido-LCGkUyif.js","assets/PaginaPaciente-C-OZ_OJ4.js","assets/PaginaPacientes-Bx6aKHNh.js","assets/PaginaPedido-BkBPHo6A.js","assets/PaginaPlano-fv97nj8Q.js","assets/PaginaPrimeiroAcesso-BqxLXeDo.js","assets/PaginaQuadro-CwEVLihQ.js","assets/PaginaRecebimentos-BLov4CYP.js","assets/PaginaRelatorios-CMyANIFf.js","assets/PaginaRespostas-dDYWglHB.js","assets/PaginaVisaoDaClinica-DT_YcJfg.js","assets/PassoDoCodigo-B10HcArM.js","assets/Pix-DgLSOP31.js","assets/PlanoDaClinica-cqajUPCy.js","assets/PrecoDoRemedio-DNfXYDv9.js","assets/Recorte-BAMI2VWE.js","assets/Renovacoes-DJHRqgVc.js","assets/ResultadoDaEscala-5MKecHRY.js","assets/SeletorDeArquivos-krSShXkk.js","assets/SeletorDeTema-CVPpwOc-.js","assets/acesso-DO-Sxh3g.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-BmhW6GPz.js","assets/arrow-left-BmCt8wqK.js","assets/arrow-right-DTlcd9oX.js","assets/arrow-up-CrDPM98Y.js","assets/arrow-up-right-Dy625KWC.js","assets/badge-check-Bs4-ncjn.js","assets/bell-ring-Cqp_H4Zb.js","assets/browser-Dj0MFofn.js","assets/building-complex-6R2NDvRG.js","assets/busca-CvLQXs5B.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-1azDdXW_.js","assets/cadeado-CY9GvKRt.js","assets/calendar-check-2-Cu3yFkrn.js","assets/calendar-plus-DiieljAa.js","assets/caminhoNeutro-CrZD2nMo.js","assets/check-B6Zm2K17.js","assets/chevron-right-Dzu9ngg-.js","assets/clipboard-list-DjYEvwdo.js","assets/clock-C5pbwdCf.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-B-ekfSub.js","assets/consultas-DjAoeSnm.js","assets/consultorio-CMYCfgsS.js","assets/consultorio-I48_rEDl.js","assets/convite-aAPFqOx_.js","assets/copy-Bcx2lZhx.js","assets/cores-sugeridas-CweobtY6.js","assets/credit-card-C2Sj9Wkc.js","assets/dados-BHatM0Uy.js","assets/dados-BVUlh8i2.js","assets/dados-Bcdjy-Iq.js","assets/dados-CFlnhArh.js","assets/dados-CIPzmwpv.js","assets/dados-DuXZz2oz.js","assets/dados-ScjdvZwv.js","assets/dados-dxld9JSK.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-tlfvPrwj.js","assets/documentosDoAparelho-BfjKJFJn.js","assets/download-Btkd9wcV.js","assets/duasEtapas-BjGQH6_x.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CVjTUuXz.js","assets/erros-DIwoxDdv.js","assets/escalas-u5i24vjB.js","assets/exportar-BN9ETfQv.js","assets/exportar-CVChRYzD.js","assets/external-link-C0TJoYbz.js","assets/eye-off-BxoQlo7u.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-mnlpmgip.js","assets/file-text-D5qtquCQ.js","assets/flask-conical-CAABewxj.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-plJbpJ9K.js","assets/gift-CTOFkZRH.js","assets/guardas-B1C2Dsbb.js","assets/headphones-BzEyC0rx.js","assets/hoje-o2UoSMqb.js","assets/image-CRafQjGe.js","assets/imagem-Cw0ri5E6.js","assets/imagens-sDrj9gIb.js","assets/inbox-BCqo06Zz.js","assets/index-Bw0weTmt.css","assets/index-COIvOO8U.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-yNQEh4Tq.js","assets/licenca-xx7RCZMF.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BV1BYTz9.js","assets/linkDoPaciente-DXCNwnzV.js","assets/lock-Dhc3xIlt.js","assets/lock-keyhole-nFrB4DQm.js","assets/map-pin-C_l9ERGZ.js","assets/marcaNoPainel-DZs4OVTX.js","assets/message-circle-C6OhGpUe.js","assets/message-square-text-BwUU6uwJ.js","assets/minus-_yaq4v5n.js","assets/modulo-BEQ5cvSh.js","assets/notebook-pen-PpxsmsSg.js","assets/origem-LY1LeSy4.js","assets/pecas-ChDbXK3_.js","assets/pedirConferenciaDeCpf-BAMMKFjV.js","assets/pen-line-o3CSta5i.js","assets/pencil-B-VogQQf.js","assets/perguntas-Bic1ukDq.js","assets/phone-DKt_7SKc.js","assets/pill-DoCjuj1N.js","assets/planos-CYwG7Yzd.js","assets/plus-BnnyNIS1.js","assets/precos-DasnqQ4p.js","assets/presente-D4H3l2kf.js","assets/printer-BO0fZFfl.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-Gww35yoP.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DYPPt7js.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-ESXYbZ3c.js","assets/saude-7r0syGUH.js","assets/search-pZdJm1wp.js","assets/search-x-B9x4HTX5.js","assets/servidor-B3zxnUCm.js","assets/servidor-Brsci05F.js","assets/servidor-BshjgV85.js","assets/sessao-CyB7SfAy.js","assets/share-2-Cahv8v39.js","assets/share-DX-zSwm-.js","assets/shield-check-D096egzm.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-9-lp_AO1.js","assets/smartphone-BPB8fQ5I.js","assets/sparkles-y0G_R6fj.js","assets/square-7bWmo6TT.js","assets/src-Cp900aWz.js","assets/star-BAGlGTbt.js","assets/stethoscope-4bIHCpir.js","assets/store-DiK-ppll.js","assets/tag-CkmHJKFw.js","assets/tipos-BjnhuzXN.js","assets/transicao-CoyvCxmC.js","assets/trash-DdHgjt9d.js","assets/ufs-CNOcWzD_.js","assets/upload-Dm8ZzFvl.js","assets/useLocais-CPhumVHK.js","assets/useNovidades-BJ8SYS4b.js","assets/user-plus-Bq2pEXR5.js","assets/x-CoWiENhp.js","assets/xlsx-Cq9cFSVh.js"];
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
