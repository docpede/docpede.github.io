// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "4f02fbdfa8fd";
const ARQUIVOS = ["assets/AreaDaEquipe-Dcler9xz.js","assets/Avatar-BdD6j4Mw.js","assets/AvisoDeAtraso-CWrb_0wK.js","assets/BioDoMedico-CP7PmtV8.js","assets/BlocoConferir-Bls2kK8_.js","assets/CaixaDePresente-BuMnqOVI.js","assets/Campo-BCBlSqBg.js","assets/CartaoDeAvisos-DSSs_ZK6.js","assets/CartaoVisual-T763eM_E.js","assets/Contador--ZkXfUj0.js","assets/EditorDeDias-BZYvz8MH.js","assets/EquipeDaClinica-7wM7yDPF.js","assets/Etapas-y51AniNJ.js","assets/FaixaDaSemana-BwIbzo5S.js","assets/FichaDoPedido-xU6ukA9m.js","assets/Folha-DV6-LYsj.js","assets/FolhaDocumento-4mlNrZIT.js","assets/FormularioDaAnamnese-Cq8L8PCk.js","assets/Graficos-_4lz7lqB.js","assets/IconesDoMenu-BVWjSUXi.js","assets/InicioDoConsultorio-Ch-VPavz.js","assets/Interruptor-r2C9N5oD.js","assets/IrParaOPainel-Dpnpy7lt.js","assets/LinkDireto-DdPETjYx.js","assets/MolduraComFoto-C0yyVxBe.js","assets/MolduraPainel-DjyZtPcy.js","assets/PaginaAcompanhamento-B14P1E2v.js","assets/PaginaAcompanhar-p76TgY7z.js","assets/PaginaAgenda-DYHDM_0S.js","assets/PaginaAmostra-dmznj-Ya.js","assets/PaginaAnamnese-nqFBYnWo.js","assets/PaginaAnamneseGeral-B4JcLnDR.js","assets/PaginaAssinar-CYFHEkBs.js","assets/PaginaBio-kCkYvj12.js","assets/PaginaCadastro-edNRTzEz.js","assets/PaginaCalculadoras-Dcsl6eeR.js","assets/PaginaCodigo-BEG4eHu8.js","assets/PaginaCompartilhados-CkUF1q2s.js","assets/PaginaConfiguracoes-Bgboz0sz.js","assets/PaginaConvite-CH3p-pef.js","assets/PaginaCriarConta-BUbyjo3W.js","assets/PaginaDoMemed-BAvVq4bN.js","assets/PaginaEntrar-BkGAyIKM.js","assets/PaginaEquipe-Tr2feEbt.js","assets/PaginaEsqueciSenha-DwXJfohf.js","assets/PaginaExcluirConta-BvjYmjKd.js","assets/PaginaFarmacia-Cm7I5w48.js","assets/PaginaHoje-C8tsaRZl.js","assets/PaginaImprimirFicha-DWfJVzJ8.js","assets/PaginaImprimirRelatorio-B5R9oWGJ.js","assets/PaginaInicio-C4qsECZI.js","assets/PaginaInstalar-BAHK2-av.js","assets/PaginaLocais-BJ8iLyf5.js","assets/PaginaMarca-js8oB_6P.js","assets/PaginaMeuCadastro-DbM6q112.js","assets/PaginaMeusPedidos-tJFCZWR9.js","assets/PaginaModeloAnamnese-CETLad1a.js","assets/PaginaNatal-ApIQleR0.js","assets/PaginaNovaClinica-ByH77xUQ.js","assets/PaginaNovaEvolucao-8i8HrNot.js","assets/PaginaNovaSenha-C5iiZEO3.js","assets/PaginaNovoPedido-BmKzBwoZ.js","assets/PaginaPaciente-DiDNq7P1.js","assets/PaginaPacientes-CAGcsjqS.js","assets/PaginaPedido-Bhw2J2PV.js","assets/PaginaPlano-v0O-w-3p.js","assets/PaginaPrimeiroAcesso-BajE3PWl.js","assets/PaginaQuadro-M__V_WZx.js","assets/PaginaRecebimentos-CjHLPIk5.js","assets/PaginaRelatorios-CpbV5E4K.js","assets/PaginaRespostas-j96-9IRi.js","assets/PaginaVisaoDaClinica-BmkknJhq.js","assets/Pix-FTtwBHbf.js","assets/PlanoDaClinica-nZJ5aun5.js","assets/PrecoDoRemedio-C86R3yVr.js","assets/Recorte-Db3hpdez.js","assets/Renovacoes-KatAWuKm.js","assets/ResultadoDaEscala-MTRRtT0B.js","assets/SeletorDeArquivos-d2_WFKLn.js","assets/SeletorDeTema-CxcQpmSi.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-LKeqPU3n.js","assets/arrow-left-DVFjs_vK.js","assets/arrow-right-C_VtZsK2.js","assets/arrow-up-CjZIti9v.js","assets/arrow-up-right-cyNTuHwH.js","assets/badge-check-BcwVnNig.js","assets/bell-ring-Bn3tjuEV.js","assets/browser-CkiREuY8.js","assets/building-complex-CqKm6iaK.js","assets/busca-CCQhsDSX.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-BoHavUtu.js","assets/calendar-check-2-C0zELGWN.js","assets/calendar-plus-BIAutzVb.js","assets/caminhoNeutro-Dk9oZYMX.js","assets/check-B5QSKtyT.js","assets/chevron-right-Do64H856.js","assets/clipboard-list-DddX_Q0G.js","assets/clock-BbFSL_ba.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-BaJwimvu.js","assets/consultorio-caDQSHxf.js","assets/convite-CreVEDks.js","assets/copy-V8M7iejC.js","assets/cores-sugeridas-Dp70osLH.js","assets/credit-card-DyvUb2SY.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BxZVOrtm.js","assets/dados-D-L6c3Sa.js","assets/dados-D_Vo6pIT.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-D2Ij4Ur-.js","assets/download-WDR2M2mU.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CGAoCFqx.js","assets/erros-CIgPVkxQ.js","assets/escalas-u5i24vjB.js","assets/exportar-CG45MKfU.js","assets/exportar-Dr_KfFJ9.js","assets/external-link-cV08IM1Z.js","assets/eye-off-BQrVKDm3.js","assets/faceId-D8oG3bmG.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-oGFIQ_gL.js","assets/file-text-fRCylIVA.js","assets/flask-conical-Brk8tuwL.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-qI8RK_Au.js","assets/guardas-CGZCF-3c.js","assets/hoje-o2UoSMqb.js","assets/image-C73vqgAF.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-BD0RhgWK.js","assets/index-C8cHq9QS.css","assets/index-CgDGOZGI.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-CPffR-Dt.js","assets/licenca-DE8OIUb7.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BCvHXpmQ.js","assets/linkDoPaciente-DFI8_snZ.js","assets/lock-GbEBPS2J.js","assets/lock-keyhole-Dy50wEoi.js","assets/map-pin-DZs3L63d.js","assets/marcaNoPainel-CNEmXQEq.js","assets/message-circle-DgQH0Uda.js","assets/minus-DA7ccx-I.js","assets/modulo-DNTnVNd6.js","assets/notebook-pen-Dtg_zFz9.js","assets/origem-B2q1Y_YV.js","assets/pecas-DRrnoeHd.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-DxW-P8GH.js","assets/pencil-CZwRmPZx.js","assets/perguntas-Bhsod3Fp.js","assets/phone-B0-7ytP5.js","assets/pill-Dl4nhhb1.js","assets/planos-CYwG7Yzd.js","assets/plus-D5SgpgSR.js","assets/precos-DasnqQ4p.js","assets/presente-BUCaf05Y.js","assets/printer-BOWAi_XM.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-BK8ls3zd.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-iCr_l7pK.js","assets/saude-BmaKjp_w.js","assets/search-5zqpTsJM.js","assets/search-x-BJxe_Cz1.js","assets/servidor-DLtKEjEa.js","assets/servidor-DOyASwF4.js","assets/servidor-nZ4LOeul.js","assets/sessao-uDb5booN.js","assets/share-2-BzYT4Nfj.js","assets/share-UpdB0B2O.js","assets/shield-check-CDoXOWJo.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-nijq6ftU.js","assets/smartphone-CzADtolv.js","assets/src-Bb6H1zpk.js","assets/star-D6QpgxYC.js","assets/stethoscope-DLPr0UK5.js","assets/store-DYYyi-QV.js","assets/supabase-Bfq9DPGd.js","assets/tag-BI43IdDo.js","assets/tipos-BjnhuzXN.js","assets/transicao-F62tmSql.js","assets/trash-ngfhGoNg.js","assets/ufs-CNOcWzD_.js","assets/upload-CM0noSvk.js","assets/useLocais-BLw2SzZh.js","assets/user-plus-BXzQAxyC.js","assets/x-YN4mwktV.js","assets/xlsx-Cq9cFSVh.js"];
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
