// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4be876013a5d";
const ARQUIVOS = ["assets/AreaDaEquipe-C0Y5fYJ0.js","assets/Avatar-CbGoaNEd.js","assets/AvisoDeAtraso-DSACjQcd.js","assets/BioDoMedico-BSUnr85f.js","assets/BlocoConferir-BYg0xN8J.js","assets/CaixaDePresente-HNbvgv9_.js","assets/Campo-DjUO0oAs.js","assets/CartaoDeAvisos-B8wadnid.js","assets/CartaoVisual-CQYQsrNX.js","assets/Contador-C2WRWfUM.js","assets/EditorDeDias-BK4QJY22.js","assets/EquipeDaClinica-DOG4IqZy.js","assets/Etapas-D8ocKdm6.js","assets/FaixaDaSemana-D8NIyAAI.js","assets/FichaDoPedido-CtFDgq49.js","assets/Folha-C2IQpCY3.js","assets/FolhaDoGoogle-B-KeuPeK.js","assets/FolhaDocumento-CIeyZVqn.js","assets/FormularioDaAnamnese-Dli7gcQZ.js","assets/Graficos-DIMErT0N.js","assets/IconesDoMenu-X096zgWd.js","assets/InicioDoConsultorio-BzJ8JMYL.js","assets/Interruptor-DTG4yAlD.js","assets/IrParaOPainel-G-huGgeM.js","assets/JanelaDaAjuda-COmsaofD.js","assets/LinkDireto-CWBxOAFh.js","assets/MarcaPassoAPasso-CHqminZt.js","assets/MolduraDeEntrada-DxxgAMY7.js","assets/MolduraDoPasso-CsMqZp6F.js","assets/MolduraPainel-CkkwjIog.js","assets/PaginaAcompanhamento-DUDuAIvK.js","assets/PaginaAcompanhar-BAUZ26s4.js","assets/PaginaAgenda-CAhsNAAK.js","assets/PaginaAjuda-P_wjZ3aD.js","assets/PaginaAmostra-BJkDTnlv.js","assets/PaginaAnamnese-CPLZE0ml.js","assets/PaginaAnamneseGeral-CmmaWLOY.js","assets/PaginaAssinar-DVsla0wT.js","assets/PaginaBio-BaZbirKJ.js","assets/PaginaCadastro-ByVzy1vQ.js","assets/PaginaCalculadoras-_mJzqQxt.js","assets/PaginaCodigo-D-JP1i5X.js","assets/PaginaCompartilhados-DuSnEQRK.js","assets/PaginaConfiguracoes-2HtMiN65.js","assets/PaginaConvite-DBdXO1WS.js","assets/PaginaCriarConta-ChIaeSlF.js","assets/PaginaDoMemed-D1tp6NBl.js","assets/PaginaEntrar-Cb7cWzzQ.js","assets/PaginaEquipe-B6qB8P53.js","assets/PaginaEsqueciSenha-D-Zh0p7o.js","assets/PaginaExcluirConta-BdUsGAAR.js","assets/PaginaFarmacia-qTEk0SEj.js","assets/PaginaHoje-BQXAi9K6.js","assets/PaginaImprimirFicha-T8WaGqUL.js","assets/PaginaImprimirRelatorio-DKXmrUAU.js","assets/PaginaInicio-lWqwY82X.js","assets/PaginaInstalar-C9Gtlsn2.js","assets/PaginaLocais-CdjCyfMa.js","assets/PaginaMarca-CsmEGQJQ.js","assets/PaginaMeuCadastro-Bh3UYvQf.js","assets/PaginaMeusPedidos--GuaaKcJ.js","assets/PaginaModeloAnamnese-DHjBnnvD.js","assets/PaginaNatal-DyHHxmP4.js","assets/PaginaNovaClinica-Bhf1qaiw.js","assets/PaginaNovaEvolucao-Hkeu37Lt.js","assets/PaginaNovaSenha-Bc_a82i_.js","assets/PaginaNovoPedido-CWsxU5d6.js","assets/PaginaPaciente-Dq7r75Ib.js","assets/PaginaPacientes-QEBVvrqM.js","assets/PaginaPedido-BXi6PWCU.js","assets/PaginaPlano-CG9DVNF6.js","assets/PaginaPrimeiroAcesso-DIZ2QBlp.js","assets/PaginaQuadro-lvCSx-UR.js","assets/PaginaRecebimentos-BmCyFk2Q.js","assets/PaginaRelatorios-CB2oHanz.js","assets/PaginaRespostas-uss9SaMC.js","assets/PaginaTestarGratis-B7BrgXo1.js","assets/PaginaVisaoDaClinica-Ip3pjaXm.js","assets/PassoDoCodigo-DnAYH57E.js","assets/Pix-C7e7_wDT.js","assets/PlanoDaClinica-23rEqF6A.js","assets/PrecoDoRemedio-D00i1fTz.js","assets/Recorte-CblYW5lB.js","assets/Renovacoes-BDvm7Pr1.js","assets/ResultadoDaEscala-DxwdCLwl.js","assets/SeletorDeArquivos-BbvDavwP.js","assets/SeletorDeTema-D_s4ap3J.js","assets/acesso-D-dAh4si.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-down-CPoMzGQy.js","assets/arrow-left-Cf0Vtvgu.js","assets/arrow-right-BCSHVIOT.js","assets/arrow-up-DHkkIMti.js","assets/arrow-up-right-uj6rJULE.js","assets/badge-check-C9quLZnf.js","assets/bell-ring-DgVfyDEi.js","assets/browser-Dj0MFofn.js","assets/building-complex-DLEqyYsb.js","assets/busca-CzbN40_L.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-CS_75poH.js","assets/cadeado-0hbtL_lb.js","assets/calendar-check-2-C79Zm-fr.js","assets/calendar-plus-Dqff0oTm.js","assets/caminhoNeutro-BCBdxnwZ.js","assets/check-CehaBKhR.js","assets/check-check-BF7rjY37.js","assets/chevron-right-CTGdFDvp.js","assets/clipboard-list-Ysy4Q8DT.js","assets/clock-D7Bm980t.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-iZPhUj7C.js","assets/consultas-BvcqOrZT.js","assets/consultorio-81IytFMV.js","assets/consultorio-CYcgyQJz.js","assets/convite-RwWMFTVc.js","assets/copy-D9QD69-3.js","assets/cores-sugeridas-TVS7KCiQ.js","assets/credit-card-fF2uhQyN.js","assets/dados--vX70s2n.js","assets/dados-BjpmUfUM.js","assets/dados-Co2xn8_R.js","assets/dados-D-glPdmX.js","assets/dados-DPRYFEHl.js","assets/dados-Vk_ohMGB.js","assets/dados-aqqcAD23.js","assets/dados-oiodSiGb.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-v_dT6zNs.js","assets/documentosDoAparelho-DxvddYaz.js","assets/download-CboSiD2P.js","assets/duasEtapas-CSl8zfXt.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-MiR8KkIt.js","assets/escalas-u5i24vjB.js","assets/exportar-53BZmzqr.js","assets/exportar-CMM11E7B.js","assets/external-link-GWfVRXXQ.js","assets/eye-off-BX-Cwc4l.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CFMM9BdF.js","assets/file-spreadsheet-BfisgxEz.js","assets/file-text-Cydx9Jer.js","assets/flask-conical-CDdQf1J-.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CI5UO-HA.js","assets/foto-DTRH-JtB.js","assets/gift-Wz6oFWF0.js","assets/guardas-ZsEG2TVT.js","assets/headphones-CZzFCUQO.js","assets/hoje-o2UoSMqb.js","assets/image-DNkiTpmi.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CVBzgVOL.js","assets/inbox-BuXG0utG.js","assets/index-B-lSPtta.js","assets/index-DcjtNUFx.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-CBpfrJJv.js","assets/liberado-DauEftqs.js","assets/licenca-h1j2YeaW.js","assets/link-1DoEinYw.js","assets/link-horizontal-BFLOm4TW.js","assets/linkDoPaciente-CBgsGFKA.js","assets/lipetto-B0e7LGrQ.webp","assets/lipetto-acenando-BxnUND_J.webp","assets/lipetto-cabeca-C25FMDd3.webp","assets/lock-C2I9oc3c.js","assets/lock-keyhole-BJysTPkG.js","assets/map-pin-C-BtWsO8.js","assets/marcaNoPainel-CkDv9cD2.js","assets/message-circle-eKX3-qe1.js","assets/message-square-text-Bzw4GSMy.js","assets/minus-DZfFMmTo.js","assets/modulo-CrVuGZpG.js","assets/notebook-pen-CGAlV3t5.js","assets/origem-LY1LeSy4.js","assets/passos-Dbm9Nh0d.js","assets/pecas-DcYnkN_8.js","assets/pedirConferenciaDeCpf-Brm9Swfv.js","assets/pedirMedicaoDoCadastro-BQ7-PzyR.js","assets/pen-line-BmG3cMxd.js","assets/pencil-CEWdCSZU.js","assets/perguntas-Bic1ukDq.js","assets/phone-BIZM771j.js","assets/pill-ZR18Ztc6.js","assets/planos-CYwG7Yzd.js","assets/plus-CelbmAYT.js","assets/precos-DasnqQ4p.js","assets/presente-ChwRFQDE.js","assets/printer-CFCOAscD.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-RwFfGprY.js","assets/regras-CDCRG_hK.js","assets/regras-CQiAkJ8i.js","assets/regras-DU9OxrFi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-MWRY5jnd.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-7r0syGUH.js","assets/search-DMxGwcuJ.js","assets/search-x-D54H76AP.js","assets/servidor-BNkhzT4M.js","assets/servidor-BnNXDESF.js","assets/servidor-BurjH7x3.js","assets/servidor-DgLQlBzl.js","assets/sessao-CUEe4p2d.js","assets/share-2-DFTXz_Tm.js","assets/share-BDl54nwT.js","assets/shield-check-D7XiRerG.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-D9x4GclK.js","assets/smartphone-CMtClX0j.js","assets/square-CJxPDg_g.js","assets/src-klZ6rvXx.js","assets/star-Cf7LnMvl.js","assets/stethoscope-BrmywUxr.js","assets/store-BtDrsFo6.js","assets/supabase-CbZLGV3Y.js","assets/tag-Cws2xugy.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DUt7ETCQ.js","assets/trash-DvHz-FhM.js","assets/ufs-CNOcWzD_.js","assets/upload-Dzi2OZ2i.js","assets/useDigitando-BGsrTqtR.js","assets/useLocais-C-Zc6_Au.js","assets/useNovidades-5hmQbVSx.js","assets/user-plus-CIaHBoQ0.js","assets/x-DFHgNPVw.js","assets/xlsx-Cq9cFSVh.js"];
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
