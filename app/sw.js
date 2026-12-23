// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "474d69d5c01c";
const ARQUIVOS = ["assets/AreaDaEquipe-C5P1cPPJ.js","assets/Avatar-jGxllvNJ.js","assets/AvisoDeAtraso-BIAoWA5D.js","assets/AvisoDeMensagem-CDMYibHe.js","assets/BioDoMedico-C6cS_HZ7.js","assets/BlocoConferir-C06d2uz0.js","assets/CaixaDePresente-CRGIGx3m.js","assets/Campo-DIBOoJGg.js","assets/CartaoDeAvisos-DKEu3MsA.js","assets/CartaoVisual-DPO3THRi.js","assets/Contador-TsomY_Ey.js","assets/Diagnosticos-DYoSYXGf.js","assets/EditorDeDias-DmG0fxBE.js","assets/EquipeDaClinica-D5RDE2eK.js","assets/Etapas-seLbl1xr.js","assets/FaixaDaSemana-CMBiQ_WN.js","assets/FichaDoPedido-CnYEr2_l.js","assets/Folha-CA4NvfS8.js","assets/FolhaCid-DxGflveK.js","assets/FolhaDoGoogle-BG65zenL.js","assets/FolhaDocumento-FTkN3LLk.js","assets/FormularioDaAnamnese-y8YTMAtM.js","assets/Graficos-CnV8Uovp.js","assets/IconesDoMenu-BpjX2w4E.js","assets/InicioDoConsultorio-DWn-LVpS.js","assets/Interruptor-Dotk70qI.js","assets/IrParaOPainel-rCVqU34g.js","assets/JanelaDaAjuda-DUroTIEh.js","assets/LinkDireto-910Z3Hb1.js","assets/Lipetto-B7bTfEXA.js","assets/MarcaPassoAPasso-BWwBpVEF.js","assets/MemedPassoAPasso-CEk11Is1.js","assets/MolduraDeEntrada-BcwjqFaW.js","assets/MolduraDoPasso-CRlVwLK-.js","assets/MolduraPainel-CrO5silo.js","assets/PaginaAcompanhamento-DYbz146u.js","assets/PaginaAcompanhar-z7BEz0-G.js","assets/PaginaAgenda-Cz5fiS3n.js","assets/PaginaAjuda-lkphxEO4.js","assets/PaginaAmostra-DGmNkkKs.js","assets/PaginaAnamnese-CywpaM3K.js","assets/PaginaAnamneseGeral-CEip_1Z3.js","assets/PaginaAssinar-BnD8odLP.js","assets/PaginaBio-OYp8zbwy.js","assets/PaginaCadastro-ms1jNw5G.js","assets/PaginaCalculadoras-BGrP_-XI.js","assets/PaginaCodigo-C75MofUs.js","assets/PaginaCompartilhados-B0W-YCS4.js","assets/PaginaConfiguracoes-B_vIF022.js","assets/PaginaConvite-iOewGnA9.js","assets/PaginaCriarConta-Do6RQ8a0.js","assets/PaginaDoMemed-B111GqIU.js","assets/PaginaEntrar-CNAfPQrf.js","assets/PaginaEquipe-DQ1ZfuRS.js","assets/PaginaEsqueciSenha-B5qtU2wB.js","assets/PaginaExcluirConta-0PmQNo7B.js","assets/PaginaFarmacia-BH6wK0Pi.js","assets/PaginaHoje-D5gmZrWF.js","assets/PaginaImprimirFicha-BL7VzLdl.js","assets/PaginaImprimirRelatorio-X4A89euW.js","assets/PaginaInicio-ukPAPuwo.js","assets/PaginaInstalar-ClvFQspa.js","assets/PaginaLocais-GTg270iD.js","assets/PaginaMarca-DsPIF5X_.js","assets/PaginaMeuCadastro-B4V5y-VY.js","assets/PaginaMeusPedidos-YbnGC1jS.js","assets/PaginaModeloAnamnese-Csdvbe4e.js","assets/PaginaModulos-BCdiLCp7.js","assets/PaginaNatal-G1aekAzy.js","assets/PaginaNovaClinica-Dz527Wzt.js","assets/PaginaNovaEvolucao-Be5XLOqW.js","assets/PaginaNovaSenha-CQMZ7J49.js","assets/PaginaNovoPedido-DjDAFewf.js","assets/PaginaPaciente-Bd8RffWa.js","assets/PaginaPacientes-DtUOxrJN.js","assets/PaginaPedido-UKlSBAFP.js","assets/PaginaPlano-CmCuNJzl.js","assets/PaginaPrimeiroAcesso-BfmhQAa3.js","assets/PaginaQuadro-Ccnlpodk.js","assets/PaginaRecebimentos-BGVTJDVe.js","assets/PaginaRelatorios-CP4kUSuW.js","assets/PaginaRespostas-CI4CiGZm.js","assets/PaginaTestarGratis-B-BjDz4M.js","assets/PaginaVisaoDaClinica-DplwbE1t.js","assets/PassoDoCodigo-DYinHq1B.js","assets/PedidoDeTeste-MAgw5ETf.js","assets/Pix-CZfP8lxo.js","assets/PlanoDaClinica-C0JmaWt8.js","assets/PrecoDoRemedio-DuAc7CvC.js","assets/QuemIndicou-DVK6K_55.js","assets/Recorte-DgHiVaDe.js","assets/Renovacoes-Db0rTVnf.js","assets/SeletorDeArquivos-SxvBliKj.js","assets/SeletorDeTema-DD0lHZXT.js","assets/Tutor-BCSHN85z.js","assets/WhatsappConfirmado-_2v3So58.js","assets/_virtual_textos-da-tela-Dyap7WjN.js","assets/acesso-BI_GLCtB.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-usrwdaO3.js","assets/arrow-down-Bz443lq1.js","assets/arrow-left-DdNQkV-u.js","assets/arrow-right-VnSecuA5.js","assets/arrow-up-JVpDIFTm.js","assets/arrow-up-right-Mvvc_kO_.js","assets/at-sign-CfL7o_iI.js","assets/badge-check-0a7OI721.js","assets/ban-BSv1qRbn.js","assets/bell-B1L1i1zm.js","assets/bell-ring-BdNo5aTC.js","assets/browser-Dj0MFofn.js","assets/building-complex-Cq_i4M0M.js","assets/busca-CleyAI3o.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-kBB96hkU.js","assets/cadeado-CJkHFc8d.js","assets/calendar-check-2-CDlQvuJC.js","assets/calendar-plus-CCvNmVlm.js","assets/caminhoNeutro-BmORdpb3.js","assets/caminhos-B-pP_i9B.js","assets/check-DAv7ABh6.js","assets/check-check-BfIbJw49.js","assets/chevron-right-KRm5V1GU.js","assets/chevron-up-DRN_Rkvd.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list--j1moaVP.js","assets/clock-C0ghVVOu.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DG_vp2Po.js","assets/consultas-BsneoT8v.js","assets/consultorio-B2gAZyCj.js","assets/consultorio-CISBC3yg.js","assets/convite-0mrELPc3.js","assets/copy-CRbrxLBw.js","assets/cores-sugeridas-CigYwOcO.js","assets/credit-card-BKuHgIEr.js","assets/dados-9bh11Dz0.js","assets/dados-BadP_xHV.js","assets/dados-Cp3jqxwP.js","assets/dados-Csw2DOiX.js","assets/dados-D9VETp0y.js","assets/dados-DUnU2Tb_.js","assets/dados-DzsSNDrY.js","assets/dados-_Dn5kwDy.js","assets/dados-vbwqjGfQ.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-dm_6XsIF.js","assets/documentosDoAparelho-cdcYBQ-f.js","assets/download-CEvPGvDU.js","assets/duasEtapas-CZREjYrK.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-BUTgVVj7.js","assets/escalas-u5i24vjB.js","assets/exportar-Cu14KotJ.js","assets/exportar-gOCNXEsn.js","assets/external-link-DnlNPeu5.js","assets/eye-CRgay4wk.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-Bgq6HTLy.js","assets/file-pen-line-BwnO2Lwg.js","assets/file-spreadsheet-C53ZNhBB.js","assets/file-text-BV2zACZA.js","assets/file-up-DZRg9K9S.js","assets/flask-conical-DX_n-R1i.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-DrHIWMhf.js","assets/foto-BRFdD2ht.js","assets/gift-DU6nlkM_.js","assets/guardas-7XBdyuE8.js","assets/headphones-B5FOcLa7.js","assets/hoje-o2UoSMqb.js","assets/image-CxpqBsbO.js","assets/imagem-Cw0ri5E6.js","assets/imagens-DWyrvlmt.js","assets/inbox-COi6tNyl.js","assets/index-D5DLIUPI.css","assets/index-DBa94eKS.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-Cc6HxTsn.js","assets/liberado-CAzomvwI.js","assets/licenca-TpK1LWe1.js","assets/link-1DoEinYw.js","assets/link-horizontal-CdoXQQHl.js","assets/linkDoPaciente-DbBdc6HS.js","assets/list-checks-B5-682Z-.js","assets/lock-D7y6RFNU.js","assets/lock-keyhole-D6_ti_Ih.js","assets/map-pin-BJhyEBWW.js","assets/marcaNoPainel-D-ua8Lmo.js","assets/memedAtivo-BYJAEIbT.js","assets/message-circle-BLPfeLkO.js","assets/message-square-text-CPIG5PPP.js","assets/minus-DcpmDnml.js","assets/modulo-DiL4a_fR.js","assets/notebook-pen-DxS7BdIK.js","assets/origem-B_NhcF9d.js","assets/party-popper-BREaGuhq.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-Cj1bsEe1.js","assets/pedirMedicaoDoCadastro-CKK8icuf.js","assets/pen-line-SIu_u2dW.js","assets/pencil-BPCtFJt-.js","assets/perguntas-Bic1ukDq.js","assets/phone-CtTMMxHd.js","assets/pill-CPtB5HtY.js","assets/planos-CYwG7Yzd.js","assets/play-Cxu5koQL.js","assets/plus-DgBxe90_.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-BfY-5uSA.js","assets/printer-CGmR6b5j.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-khx6LmtU.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-DxUB8voD.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-CL0QWY9G.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-D_LAfnZG.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-ClYzSg4-.js","assets/search-x-B0qhQV9y.js","assets/servidor-5D6wvscH.js","assets/servidor-BFoLc3GU.js","assets/servidor-BQh1REOm.js","assets/servidor-CN_7c25c.js","assets/servidor-Cbp1xtJf.js","assets/share-2-Dg25MADg.js","assets/share-BkA4WLVx.js","assets/shield-check-CRr6iPTH.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-Dk95agPz.js","assets/smartphone-CfRjtHHv.js","assets/sparkles-BYUMduAP.js","assets/square-CtWx_v9T.js","assets/src-CBEPjymO.js","assets/star-CO9tfj9y.js","assets/stethoscope-DejiPtge.js","assets/store-MAi4-xGO.js","assets/tag-DuJQptUK.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CY-EqdiU.js","assets/trash-C4z0-1Ky.js","assets/ufs-CNOcWzD_.js","assets/upload-Ch5_1DD3.js","assets/useDigitando-DW6fBpad.js","assets/useLocais-D54iV-Ha.js","assets/useNomeDaTela-DBMDdC12.js","assets/user-plus-D8xzqpal.js","assets/x-BWamW95i.js","assets/xlsx-Cq9cFSVh.js"];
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
