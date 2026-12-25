// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "b3933b47394f";
const ARQUIVOS = ["assets/AreaDaEquipe-COZNiFvt.js","assets/Avatar-kKReS15F.js","assets/AvisoDeAtraso-DL0cUXjQ.js","assets/AvisoDeMensagem-BS0Qe-Xy.js","assets/BioDoMedico-BIyPKC_O.js","assets/BlocoConferir-7zLs2XfH.js","assets/CaixaDePresente-NFHLKp3L.js","assets/Campo-CUm3cxz9.js","assets/CampoRemedio-DFf_RGo6.js","assets/CartaoDeAvisos-Kf3dV9wI.js","assets/CartaoVisual-C9Bl9pPl.js","assets/Contador-lznMsMoF.js","assets/Diagnosticos-fHnwaMKr.js","assets/EditorDeDias-DEbREjpN.js","assets/EquipeDaClinica-D45E41QR.js","assets/Etapas-Bjui_Zn2.js","assets/FaixaDaSemana-C5zztF9M.js","assets/FichaDoPedido-CR7tIVBw.js","assets/Folha-C7PVvO1u.js","assets/FolhaCid-HP_-qc1I.js","assets/FolhaDesenhada-pCnxp-SA.js","assets/FolhaDoGoogle-1eiTfVpP.js","assets/FolhaDocumento-5_TII9Om.js","assets/FormularioDaAnamnese-CjVXyejo.js","assets/Graficos-ClwpuBnw.js","assets/IconesDoMenu-4tptKka_.js","assets/InicioDoConsultorio-CPahsxI5.js","assets/Interruptor-677M3cCL.js","assets/IrParaOPainel-BoyOmH56.js","assets/JanelaDaAjuda-IFCN_P5o.js","assets/LinkDireto-DI9-8jtN.js","assets/Lipetto-DH3PSQCg.js","assets/MarcaPassoAPasso-DRTPiCvj.js","assets/MemedPassoAPasso-DnQYuX_S.js","assets/MolduraDeEntrada-BjMz2zJc.js","assets/MolduraDoPasso-B549kApi.js","assets/MolduraPainel-J7N9fxEL.js","assets/PaginaAcompanhamento-BOtSqTo0.js","assets/PaginaAcompanhar-B-3cG_3L.js","assets/PaginaAgenda-CrznqxMl.js","assets/PaginaAjuda-BcnksQ4b.js","assets/PaginaAmostra-BigqJFAj.js","assets/PaginaAnamnese-Cm4UvM_f.js","assets/PaginaAnamneseGeral-C1fJ3eQD.js","assets/PaginaAssinar-CU6QtiVO.js","assets/PaginaAssinatura-GmsT1sLo.js","assets/PaginaBio-RbId1V4_.js","assets/PaginaCadastro-DTviUO3z.js","assets/PaginaCalculadoras-Wfta1B8C.js","assets/PaginaCodigo-DOmQo436.js","assets/PaginaCompartilhados-Ns0vCgKh.js","assets/PaginaConfiguracoes-D50mmToL.js","assets/PaginaConvite-CaOtI9tc.js","assets/PaginaCriarConta-DVhNKloZ.js","assets/PaginaDoMemed-C7b8URsU.js","assets/PaginaEntrar-DvkQk5YW.js","assets/PaginaEquipe-DYn-P-No.js","assets/PaginaEsqueciSenha-BhD5Hbat.js","assets/PaginaExcluirConta-C6XIWbBk.js","assets/PaginaFarmacia-Dr3rKsrZ.js","assets/PaginaHoje-B_2-N7g-.js","assets/PaginaImprimirFicha-D2ACNZcR.js","assets/PaginaImprimirRelatorio-BBS1DSxR.js","assets/PaginaInicio-BRgEiO4V.js","assets/PaginaInstalar-O4AR5M8y.js","assets/PaginaLocais-C1YQu7a1.js","assets/PaginaMarca-tz84QujO.js","assets/PaginaMeuCadastro-DVhq0xP4.js","assets/PaginaMeusPedidos-DivsPh7v.js","assets/PaginaModeloAnamnese-CpTE6tLo.js","assets/PaginaModulos-AWG9brPT.js","assets/PaginaNatal-wt3ex2iL.js","assets/PaginaNovaClinica-Df3AYyOk.js","assets/PaginaNovaEvolucao-XIbLghev.js","assets/PaginaNovaSenha-s0c7oBGg.js","assets/PaginaNovoPedido-jnRCoDOi.js","assets/PaginaPaciente-bY_Sp1XQ.js","assets/PaginaPacientes-DHgxhsLp.js","assets/PaginaPedido-DpvxmVuL.js","assets/PaginaPlano-UNRR44td.js","assets/PaginaPrimeiroAcesso-B1D8jG80.js","assets/PaginaQuadro-DF2aLVm_.js","assets/PaginaRecebimentos-ZOys6b9E.js","assets/PaginaRelatorios-BEnVfyFy.js","assets/PaginaRespostas-kq0pxe4g.js","assets/PaginaTestarGratis-CcxchXv4.js","assets/PaginaVisaoDaClinica-Deja0PTb.js","assets/PassoDoCodigo-Dx0GuAjt.js","assets/PedidoDeTeste-Cnf1085e.js","assets/Pix-Caxe6yQF.js","assets/PlanoDaClinica-B3fCb3_X.js","assets/PrecoDoRemedio-Bt8FeACr.js","assets/QuemIndicou-HnRKVaKD.js","assets/Recorte-Q53nUmAX.js","assets/Renovacoes-C_c3dWoe.js","assets/SeletorDeArquivos-BJW4fI8L.js","assets/SeletorDeTema-b0PK8yBI.js","assets/Tutor-JHSe2cII.js","assets/WhatsappConfirmado-TE34ZKf9.js","assets/_virtual_textos-da-tela-CM4a9OsA.js","assets/acesso-CwKbYn1A.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BWGW0qxF.js","assets/arrow-down-Dk0vVxE0.js","assets/arrow-left-BoGoAaZy.js","assets/arrow-right-jtkm2-4_.js","assets/arrow-up-RLLyVsDB.js","assets/arrow-up-right-B-Fa1ZjK.js","assets/at-sign-e11fPbXX.js","assets/badge-check-DwWKpkjE.js","assets/ban-CF0GNQhF.js","assets/bell-D77v4r_t.js","assets/bell-ring-C4bHXsUv.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-DWfG2NSF.js","assets/busca-CRMSQLwH.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-HUt0Myb5.js","assets/cadeado-CSPkRsTu.js","assets/calendar-check-2-BQaBDQyI.js","assets/calendar-plus-DT_R3re-.js","assets/caminhoNeutro-CEj47g1E.js","assets/caminhos-D90ZPxov.js","assets/check-Cr5R-BM5.js","assets/check-check-DAYIe1yq.js","assets/chevron-right-BC4fAoRW.js","assets/chevron-up-KaA8cHm9.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-BGnyMhPz.js","assets/clock-CcAV7oes.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-BQ6BtnZS.js","assets/consultas-eaV7TpPS.js","assets/consultorio-BPjRPh83.js","assets/consultorio-BuDb5kio.js","assets/convite-CCDaLuHZ.js","assets/copy-1fxaVIja.js","assets/cores-sugeridas-sw3BKLVd.js","assets/credit-card-m9Dn5dP5.js","assets/dados-4NF4nZLf.js","assets/dados-BB8mIzNy.js","assets/dados-BIL-FuB1.js","assets/dados-BXKNZe4L.js","assets/dados-BioWQXBN.js","assets/dados-BtI7SG6X.js","assets/dados-C2D54HPX.js","assets/dados-Cs3gR0xi.js","assets/dados-D1LefnKG.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-CWorPB3s.js","assets/documentosDoAparelho-CtojuLq9.js","assets/download-f43HMtQr.js","assets/duasEtapas-C7hts0be.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-LJBP75hI.js","assets/escalas-u5i24vjB.js","assets/exportar-3HV699O4.js","assets/exportar-B84rv3C6.js","assets/external-link-CZVQjt3W.js","assets/eye-AVQc-NuE.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D7f6bSrK.js","assets/file-pen-line-DUHwyKKK.js","assets/file-spreadsheet-B3UJiY2_.js","assets/file-text-DWVE_3Vz.js","assets/file-up-B8baiTCJ.js","assets/flask-conical-Bpcr69Ci.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-CpxEOP48.js","assets/formulario-Dh-DAh2t.js","assets/foto-CjfDtSpY.js","assets/gift-O2Sb9mKo.js","assets/guardas-Q3HWz7C5.js","assets/headphones-DYTSqkDG.js","assets/hoje-o2UoSMqb.js","assets/image-ia3rdwSo.js","assets/imagem-Cw0ri5E6.js","assets/imagens-BZf5sVUb.js","assets/inbox-RctivpEP.js","assets/index-CKupmlUK.js","assets/index-DD1MB07w.css","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DtzqPHqo.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-17CFCpH9.js","assets/licenca-CqGPCA72.js","assets/link-1DoEinYw.js","assets/link-horizontal-BN8d7L-x.js","assets/linkDoPaciente-BlbrEFoV.js","assets/list-checks-Dezfu-Mk.js","assets/lock-CLXEwtHU.js","assets/lock-keyhole-BWoZSefE.js","assets/map-pin-Cr10A4Gj.js","assets/marca-no-documento-DjCsD1K_.js","assets/marcaNoPainel-BsqTBPcN.js","assets/memedAtivo-B5hdB8p0.js","assets/message-circle-BktQ2xDa.js","assets/message-square-text-qrJK3bTo.js","assets/minus-Cs7F160w.js","assets/modulo-B_cuODnT.js","assets/notebook-pen-B0mkcVb-.js","assets/origem-B_NhcF9d.js","assets/party-popper-C-WixYH0.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-CbsOrRDB.js","assets/pedirMedicaoDoCadastro-B4g18OLq.js","assets/pen-line-C4VjPSAK.js","assets/pencil-C8yA2rSR.js","assets/perguntas-Bic1ukDq.js","assets/phone-CPfsr7It.js","assets/pill-CJPLJ7lg.js","assets/planos-CYwG7Yzd.js","assets/play-DDCX4oHn.js","assets/plus-DothfDgT.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-lJWNJEDo.js","assets/printer-xBL_JQ-Z.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-CE65swXW.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-CsW9D2lt.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-DZ3rFvDg.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-C-wMq40Z.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-BpJnZdWC.js","assets/search-x-BzOCz7JN.js","assets/servidor-9O_DCi-J.js","assets/servidor-BAPj424n.js","assets/servidor-BfEJthw1.js","assets/servidor-BwPD1VAq.js","assets/servidor-C5jQyq_6.js","assets/servidor-KMghZzre.js","assets/share-2-Dx7VYaeU.js","assets/share-2njc6GTC.js","assets/shield-check-XnR6nbMw.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-C7cgMbYK.js","assets/smartphone-Dv9GJDWA.js","assets/sparkles-1qACL_9n.js","assets/square-B8KCcDbt.js","assets/src-C1WeGyvy.js","assets/star-BddBCehB.js","assets/stethoscope-BffdrM1j.js","assets/store-CXTEs-UG.js","assets/tag-DA5FlZ96.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-DqrQWxQt.js","assets/trash-DscU3kVT.js","assets/ufs-CNOcWzD_.js","assets/upload-iwuNF6rW.js","assets/useDigitando-DU4vRhrR.js","assets/useLocais-JO1ahPZ9.js","assets/useNomeDaTela-AIUu1XTH.js","assets/user-plus-BH3KyF3n.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/x-CFByOg4_.js","assets/xlsx-Cq9cFSVh.js"];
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
