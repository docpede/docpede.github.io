// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "bd298726a0fb";
const ARQUIVOS = ["assets/AreaDaEquipe-DK9N9prm.js","assets/Avatar-pR_xW6VR.js","assets/AvisoDeAtraso-QnZeRsx5.js","assets/AvisoDeMensagem-CgByrQt8.js","assets/BioDoMedico--pmAY4H7.js","assets/BlocoConferir-CYMgfMJS.js","assets/CaixaDePresente-DroCQT8H.js","assets/Campo-dRV3sgJA.js","assets/CartaoDeAvisos-bif1akm6.js","assets/CartaoVisual-B8Z-x_ib.js","assets/Contador-DUymPkwl.js","assets/EditorDeDias-DXK3drcM.js","assets/EquipeDaClinica-Qvf_uwgQ.js","assets/Etapas-fL9t5cOc.js","assets/FaixaDaSemana-Bs-OzbLb.js","assets/FichaDoPedido-BoGzGlGB.js","assets/Folha-BRvRcP8-.js","assets/FolhaDoGoogle-CA3o9qFu.js","assets/FolhaDocumento-C03EbqTe.js","assets/FormularioDaAnamnese-BU0Nmxzq.js","assets/Graficos-wh8aFp-W.js","assets/IconesDoMenu-BiQM98ey.js","assets/InicioDoConsultorio-DAW2wWzU.js","assets/Interruptor-DvmJAIbf.js","assets/IrParaOPainel-mrYO8VG7.js","assets/JanelaDaAjuda-DBwlTqnJ.js","assets/LinkDireto-BbJVVU38.js","assets/MarcaPassoAPasso-BXPzwa5I.js","assets/MolduraDeEntrada-BHrDpek6.js","assets/MolduraDoPasso-4_xyM3nY.js","assets/MolduraIphone-DIvJw5tf.js","assets/MolduraPainel-C23GOqfP.js","assets/PaginaAcompanhamento-CwajE-j2.js","assets/PaginaAcompanhar-D-aLp83D.js","assets/PaginaAgenda-81AugSK4.js","assets/PaginaAjuda-QqsJYciB.js","assets/PaginaAmostra-DrybBgHz.js","assets/PaginaAnamnese-ClaJtw77.js","assets/PaginaAnamneseGeral-BrD-wUF9.js","assets/PaginaAssinar-DsHxp-uy.js","assets/PaginaBio-BN-gqWsc.js","assets/PaginaCadastro-Do168bP7.js","assets/PaginaCalculadoras-DcnIIhBe.js","assets/PaginaCodigo-DMAs2GuA.js","assets/PaginaCompartilhados-D-fxAC10.js","assets/PaginaConfiguracoes-B0ZxyolK.js","assets/PaginaConvite-DRnne0so.js","assets/PaginaCriarConta-CXTrRcaQ.js","assets/PaginaDoMemed-B5Pq25D8.js","assets/PaginaEntrar-6Xgfap-b.js","assets/PaginaEquipe-C6akrL-4.js","assets/PaginaEsqueciSenha-BG0yUMM8.js","assets/PaginaExcluirConta-DiAsOzwl.js","assets/PaginaFarmacia-mW3zGZk8.js","assets/PaginaHoje-B-muuKmL.js","assets/PaginaImprimirFicha-BhpCsgN2.js","assets/PaginaImprimirRelatorio-Bkeyo6hB.js","assets/PaginaInicio-B8mb18P5.js","assets/PaginaInstalar-BJ0fQ0Nz.js","assets/PaginaLocais-CEudiaCV.js","assets/PaginaMarca--6ce_Bv2.js","assets/PaginaMeuCadastro-D187fE_4.js","assets/PaginaMeusPedidos-DGZjtxnm.js","assets/PaginaModeloAnamnese-C7jGvxAj.js","assets/PaginaNatal-Duvwdf56.js","assets/PaginaNovaClinica-1Dq3t4_8.js","assets/PaginaNovaEvolucao-NSCUMOrT.js","assets/PaginaNovaSenha-V6MBlH1-.js","assets/PaginaNovoPedido-gPlT-9eK.js","assets/PaginaPaciente-DNcLGVKW.js","assets/PaginaPacientes-D_ilJ_0C.js","assets/PaginaPedido-0p_b5h6p.js","assets/PaginaPlano-CY4kiRY7.js","assets/PaginaPrimeiroAcesso-BbsR9pTB.js","assets/PaginaQuadro-C9SU-Maq.js","assets/PaginaRecebimentos-uQ0SSbXG.js","assets/PaginaRelatorios-D2agA-e3.js","assets/PaginaRespostas-DnzygxNR.js","assets/PaginaTestarGratis-xYc4TgQa.js","assets/PaginaVisaoDaClinica-BlUgR9X0.js","assets/PassoDoCodigo-B9LHxmzO.js","assets/PedidoDeTeste-BKnKKkG3.js","assets/Pix-DYlv0iFF.js","assets/PlanoDaClinica-BCgwQ7uk.js","assets/PrecoDoRemedio-B9Cs5yto.js","assets/Recorte-BZ0jT4Eb.js","assets/Renovacoes-BmhtXfgg.js","assets/ResultadoDaEscala-hrgsh7Mv.js","assets/SeletorDeArquivos-CPJU8IZ5.js","assets/SeletorDeTema-C5BUEvp2.js","assets/_virtual_textos-da-tela-BLvCp0j8.js","assets/acesso-CSx46qzR.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-DIL_y6Jx.js","assets/arrow-left-Bfvk2_V0.js","assets/arrow-right-Dwm_msZO.js","assets/arrow-up-BPDLnuSL.js","assets/arrow-up-right-6p2sdetq.js","assets/at-sign-CQSgWdsc.js","assets/badge-check-rPut6VAL.js","assets/bell-0dQyHQnz.js","assets/bell-ring-BdmSegt8.js","assets/browser-Dj0MFofn.js","assets/building-complex-CVBfeEsS.js","assets/busca-4VT-pYL5.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CwDBR24N.js","assets/cadeado-Dh1j_g4b.js","assets/calendar-check-2-i59dVAtk.js","assets/calendar-plus-BTcRKFvL.js","assets/caminhoNeutro-BCaIzpdj.js","assets/check-V2ZNEBoy.js","assets/check-check-DTrK1k2y.js","assets/chevron-right-DQmJ0QKO.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/clipboard-list-CAc0yjkz.js","assets/clock-BKUSuDJt.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DmWdPpkh.js","assets/consultas-BvcqOrZT.js","assets/consultorio-BYgIBcW7.js","assets/consultorio-BnLHXTEp.js","assets/convite-CamVWEge.js","assets/copy-Cztlqf-g.js","assets/cores-sugeridas-CuiLU3la.js","assets/credit-card-sV_U6O3m.js","assets/dados-B2bYgTsb.js","assets/dados-B9-xVK5t.js","assets/dados-CeSq3x_K.js","assets/dados-CgU7ngw4.js","assets/dados-D7lLxP-X.js","assets/dados-DQsdHw6C.js","assets/dados-Ds3kBeOw.js","assets/dados-hjbceW_r.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-sFjUzCGp.js","assets/documentosDoAparelho-CFyuL1IP.js","assets/download-Bg-v0IeA.js","assets/duasEtapas-DYi5SNXP.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bdbeuphc.js","assets/escalas-u5i24vjB.js","assets/exportar-Bl4g-hy6.js","assets/exportar-D5Uu5sdf.js","assets/external-link-CU-CQR_7.js","assets/eye-DfSKac5E.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-2uQHprwN.js","assets/file-pen-line-BbsNJIWz.js","assets/file-spreadsheet-ESPQkReN.js","assets/file-text-DWOKfJTm.js","assets/flask-conical-zaeMGbnC.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-CWd5Fn0s.js","assets/gift-BSUz5kGx.js","assets/guardas-4-gSUjRj.js","assets/headphones-C6Rtdjt1.js","assets/hoje-o2UoSMqb.js","assets/image-8qvu5m46.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-B9v-uErO.js","assets/index-C6viAL97.js","assets/index-DHUdaA1X.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-B7sYyg7y.js","assets/liberado-xpye3aMy.js","assets/licenca-IMfr10JU.js","assets/link-1DoEinYw.js","assets/link-horizontal-DPGNOpoP.js","assets/linkDoPaciente-CPaaLpcg.js","assets/list-checks-BAMDCoUJ.js","assets/lock-DUN_V9UX.js","assets/lock-keyhole-DjBjrNU5.js","assets/map-pin-DPAHaKu4.js","assets/marcaNoPainel-D7Smzda-.js","assets/memedAtivo-4zbmg-xk.js","assets/message-circle-DIMZgofQ.js","assets/message-square-text-Vu9Bbds6.js","assets/minus-Duv1U_ZU.js","assets/modulo-zDgsRK6r.js","assets/notebook-pen-DRe3LC_q.js","assets/origem-CA6Qes0Z.js","assets/party-popper-ClHuwlPL.js","assets/passos-U4wg9Rrx.js","assets/pecas-Dox1BzUE.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-DUbW_0wD.js","assets/pencil-BdY7m8FF.js","assets/perguntas-Bic1ukDq.js","assets/phone-LcHRQmY3.js","assets/pill-s6hlTA5A.js","assets/planos-CYwG7Yzd.js","assets/plus-C5E57Hk2.js","assets/precos-DasnqQ4p.js","assets/presente-Ade-QpmK.js","assets/printer-CypX-4eR.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-C_gU20SS.js","assets/regras-5bO9EATo.js","assets/regras-MVXHK5TS.js","assets/regras-V_spfeYz.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-C7H83CqJ.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-pTLna_BQ.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-BTgcSOaq.js","assets/search-Djr1S7c-.js","assets/search-x-IjhmLG-7.js","assets/send-DvFpefpq.js","assets/servidor-8gREq73_.js","assets/servidor-BQb_3b7a.js","assets/servidor-BurjH7x3.js","assets/servidor-CnAIIxkz.js","assets/servidor-tX8gBUXp.js","assets/sessao-BTKgTEVI.js","assets/share-2-CHHAINNl.js","assets/share-D7vIoYag.js","assets/shield-check-DdCoh9-1.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal--jETepvf.js","assets/smartphone-C0dw8C_0.js","assets/square-CPsCRdD3.js","assets/src-DMG6VlM9.js","assets/star-DjAhkIbz.js","assets/stethoscope-D9AMGOr7.js","assets/store-qSMqrjon.js","assets/supabase-CbZLGV3Y.js","assets/tag-CZraoQFT.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CDyzoQpa.js","assets/trash-Cxgwyckc.js","assets/ufs-CNOcWzD_.js","assets/upload-CxMrpxcT.js","assets/useDigitando-CkiyTMKC.js","assets/useLocais-nFCaTvv0.js","assets/user-plus-DUJRfXBv.js","assets/x-CvjMWw03.js","assets/xlsx-Cq9cFSVh.js"];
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
