// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "c3634247c7ea";
const ARQUIVOS = ["assets/AreaDaEquipe-CNDGRfOm.js","assets/Avatar-BUrnBdtD.js","assets/AvisoDeAtraso-DpCx-cZ-.js","assets/AvisoDeMensagem-BE8dt6u7.js","assets/BioDoMedico-NR-T-E9B.js","assets/BlocoConferir-Zk3fdhDX.js","assets/CaixaDePresente-DGF0y3BR.js","assets/Campo-DQPu_yGa.js","assets/CartaoDeAvisos-BU8DMYpE.js","assets/CartaoVisual-YPgLJHh3.js","assets/Contador-aTBQv7xG.js","assets/Diagnosticos-3a0LN-Xk.js","assets/EditorDeDias-CYw2bhRi.js","assets/EquipeDaClinica-Dv80aF79.js","assets/Etapas-CMoXqM-4.js","assets/FaixaDaSemana-B3_P-TLp.js","assets/FichaDoPedido-DG2s4u8k.js","assets/Folha-C-U_LXDU.js","assets/FolhaCid-pDCSwtJc.js","assets/FolhaDoGoogle-DEwM_3SN.js","assets/FolhaDocumento-CBjUG47h.js","assets/FormularioDaAnamnese-Bu8gEU7k.js","assets/Graficos-B4Z3nFgA.js","assets/IconesDoMenu-DjCOv0yC.js","assets/InicioDoConsultorio-B0Ckeldm.js","assets/Interruptor-DXc4rB_W.js","assets/IrParaOPainel-CNDaPGl1.js","assets/JanelaDaAjuda-D2JZg-Cn.js","assets/LinkDireto-DxjY5F9Z.js","assets/Lipetto-DAk0AEwi.js","assets/MarcaPassoAPasso-CSNs6J5r.js","assets/MemedPassoAPasso-DZ_mzl9t.js","assets/MolduraDeEntrada-yGCZdxBx.js","assets/MolduraDoPasso-BxJkp6SQ.js","assets/MolduraPainel-ZwzfGCP4.js","assets/PaginaAcompanhamento-DYVHbAsO.js","assets/PaginaAcompanhar-DUh8zHPk.js","assets/PaginaAgenda-BGJuqASn.js","assets/PaginaAjuda-BKgqJuB0.js","assets/PaginaAmostra-DLwKmDZa.js","assets/PaginaAnamnese-C0puH35M.js","assets/PaginaAnamneseGeral-CyBts4C3.js","assets/PaginaAssinar-CNpJuY-H.js","assets/PaginaBio-Ci4d022O.js","assets/PaginaCadastro-DeVTgQp-.js","assets/PaginaCalculadoras-uALap_i7.js","assets/PaginaCodigo-BazAUjDv.js","assets/PaginaCompartilhados-ucNzXrs0.js","assets/PaginaConfiguracoes-Bf_jurqw.js","assets/PaginaConvite-BLskLewi.js","assets/PaginaCriarConta-esjPLCyn.js","assets/PaginaDoMemed-DetZIQqd.js","assets/PaginaEntrar-2Tsjs8xa.js","assets/PaginaEquipe-CQ-_EqxG.js","assets/PaginaEsqueciSenha-DlWdIOQR.js","assets/PaginaExcluirConta-JMo5G9Pz.js","assets/PaginaFarmacia-CRB-YHsc.js","assets/PaginaHoje-Ds9TwCW7.js","assets/PaginaImprimirFicha-DMAK3i3i.js","assets/PaginaImprimirRelatorio-BQuogtZW.js","assets/PaginaInicio-QCRkRmdv.js","assets/PaginaInstalar-C2Xsk0fc.js","assets/PaginaLocais-DMX_WtFq.js","assets/PaginaMarca-dofxQIRD.js","assets/PaginaMeuCadastro-B_B2Uk0O.js","assets/PaginaMeusPedidos-BKK2JChT.js","assets/PaginaModeloAnamnese-H8yIwjti.js","assets/PaginaModulos-B_HnDmn8.js","assets/PaginaNatal-AFzhqSe3.js","assets/PaginaNovaClinica-ID2ndkYp.js","assets/PaginaNovaEvolucao-vn2UJhn-.js","assets/PaginaNovaSenha-BaNug5id.js","assets/PaginaNovoPedido-BuXIowCz.js","assets/PaginaPaciente-Jal5Kwy3.js","assets/PaginaPacientes-CqF-YI7l.js","assets/PaginaPedido-DPa89FKJ.js","assets/PaginaPlano-BUtAmB2l.js","assets/PaginaPrimeiroAcesso-BlGqsWSd.js","assets/PaginaQuadro-BqxvkJWu.js","assets/PaginaRecebimentos-BzDrjnRz.js","assets/PaginaRelatorios-DC5vVjys.js","assets/PaginaRespostas-DlvCyISJ.js","assets/PaginaTestarGratis-CFoUTec6.js","assets/PaginaVisaoDaClinica-DZeGLAGX.js","assets/PassoDoCodigo-v-UVrlFI.js","assets/PedidoDeTeste-Dg3Bek-I.js","assets/Pix-CrUfYntO.js","assets/PlanoDaClinica-CrXk8_sJ.js","assets/PrecoDoRemedio-CW4tNNLV.js","assets/Recorte-ClFnZ-fJ.js","assets/Renovacoes-B3NFljWH.js","assets/SeletorDeArquivos-CPfYx13g.js","assets/SeletorDeTema-BA64iLy0.js","assets/Tutor-BgNFXPdT.js","assets/WhatsappConfirmado-C5GIGr2T.js","assets/_virtual_textos-da-tela-CvASnRPM.js","assets/acesso-D1Np0Qh7.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-DVeCUVh8.js","assets/arrow-down-boq-rWYi.js","assets/arrow-left-BRXbPkJi.js","assets/arrow-right-5MVpabAS.js","assets/arrow-up-B4-TEXQM.js","assets/arrow-up-right-CmoZ_YAa.js","assets/at-sign-3f6714ah.js","assets/badge-check-Ce9aLGcF.js","assets/ban-C9o3wS__.js","assets/bell-C-qk47HX.js","assets/bell-ring-aRS0OvLn.js","assets/browser-Dj0MFofn.js","assets/building-complex-DsLkRGdP.js","assets/busca-u-S2tgaa.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-5H-vwGhL.js","assets/cadeado-DQz2gJMR.js","assets/calendar-check-2-BQlDNqEA.js","assets/calendar-plus-Dg374uhJ.js","assets/caminhoNeutro-eC-WD6lr.js","assets/caminhos-BpqmsIWY.js","assets/check-D6SGY5jW.js","assets/check-check-BgpLCTLQ.js","assets/chevron-right-veDJdIMF.js","assets/chevron-up-BKii4vGF.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-me6ez8Z-.js","assets/clock-JjMBYqXF.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BjbmgjmR.js","assets/consultas-CSabw_Wt.js","assets/consultorio-CxE9mz_L.js","assets/consultorio-MV2kjLXF.js","assets/convite-DI-Y7AIu.js","assets/copy-CoBtbafA.js","assets/cores-sugeridas-BK8bBqKO.js","assets/credit-card-DyQILD91.js","assets/dados-BTIp045p.js","assets/dados-BlufifUz.js","assets/dados-CDOQj_te.js","assets/dados-DGJ5iE2f.js","assets/dados-DM9K5FKN.js","assets/dados-Da-7SBLj.js","assets/dados-DtSuxwXj.js","assets/dados-HjLiQ90q.js","assets/dados-OIOVq6Qp.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-C0wFmgyl.js","assets/documentosDoAparelho-5I1dbkSd.js","assets/download-OBJfNV-h.js","assets/duasEtapas-8sxofo0J.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Ch8KMew1.js","assets/escalas-u5i24vjB.js","assets/exportar-6N679U2S.js","assets/exportar-NdnAM-u4.js","assets/external-link-Cy5J5NSG.js","assets/eye-pubP1B5V.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-BL2VPuZ7.js","assets/file-spreadsheet-EtxiAnhH.js","assets/file-text-CVfTbj04.js","assets/file-up-BNtbIi96.js","assets/flask-conical-DnOS0QMp.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-sZQsJszN.js","assets/foto-CLhlSYs2.js","assets/gift-x0wwBnfS.js","assets/guardas-BNenrl13.js","assets/headphones-BUz7J2Fg.js","assets/hoje-o2UoSMqb.js","assets/image-CtUbgZLM.js","assets/imagem-Cw0ri5E6.js","assets/imagens-haSxsoXM.js","assets/inbox-BxW_azFX.js","assets/index-Cxilmm_g.css","assets/index-FcFcoPq1.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CQ0Wb8SR.js","assets/liberado-tdV5oBlM.js","assets/licenca-CKPN-IzA.js","assets/link-1DoEinYw.js","assets/link-horizontal-C--ooHPY.js","assets/linkDoPaciente-Daq67MVA.js","assets/list-checks-BY7YAfso.js","assets/lock-BQQ9z4Co.js","assets/lock-keyhole-C6iPA-Dm.js","assets/map-pin-C1n2HmoM.js","assets/marcaNoPainel-Bnx8PGgu.js","assets/memedAtivo-CliKzj1G.js","assets/message-circle-DVnXvseI.js","assets/message-square-text-Bbg0Htt2.js","assets/minus-BMkRA1CJ.js","assets/modulo-rNHE6u-t.js","assets/notebook-pen-CMZxqKSu.js","assets/origem-CA6Qes0Z.js","assets/party-popper-CxhXOUBD.js","assets/passos-Ch6Yyt_a.js","assets/pedirConferenciaDeCpf-ht3Oghwr.js","assets/pedirMedicaoDoCadastro-S5XsU8Ft.js","assets/pen-line-pRcNcKIO.js","assets/pencil-CRjM-Xm5.js","assets/perguntas-Bic1ukDq.js","assets/phone-CxjqoTMQ.js","assets/pill-Cd9vMTnU.js","assets/planos-CYwG7Yzd.js","assets/play-D-T5fAk-.js","assets/plus-Dz7THUnY.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-F4BCmBuJ.js","assets/printer-DUOt1Qhu.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DaCt5h77.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-do-pedido-WIHldnkS.js","assets/regras-duC6pQy0.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-BV7RdhQF.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-C8GkhGey.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-c_pIVHX0.js","assets/search-x-DVJXL14c.js","assets/servidor-BSxTT4jf.js","assets/servidor-C2pYI-T_.js","assets/servidor-CHlHrryq.js","assets/servidor-DHj62nqR.js","assets/servidor-KeWPGsT_.js","assets/share-2-UW78BkxA.js","assets/share-28HEIwPx.js","assets/shield-check-D-kF0Nxk.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-BcZOTwc6.js","assets/smartphone-Ch_kUvS5.js","assets/sparkles-Ba0a3XpR.js","assets/square-Mgn6tgyf.js","assets/src-DBvwvi-t.js","assets/star-B5_H3cLU.js","assets/stethoscope-CiNDCaNU.js","assets/store-O1f-ZaRa.js","assets/tag-Cl7Sis3z.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CKENDYRo.js","assets/trash-C-VRnk4l.js","assets/ufs-CNOcWzD_.js","assets/upload-B1p7fqjM.js","assets/useDigitando-DWfaKIaL.js","assets/useLocais-2YtAtP12.js","assets/useNomeDaTela-CkZgxhYH.js","assets/user-plus-UZjW5BuJ.js","assets/x-DD2B26Mj.js","assets/xlsx-Cq9cFSVh.js"];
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
