// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "ff05b643eb20";
const ARQUIVOS = ["assets/AceiteDeTelemedicina-BaWBHE8n.js","assets/AreaDaEquipe-C-QH8p51.js","assets/Avatar-BFu01jlh.js","assets/AvisoDeAtraso-B0rVFoL4.js","assets/AvisoDeMensagem-B_3Vl8aA.js","assets/BioDoMedico-Bo1iq_lA.js","assets/BlocoConferir-C2ifHhyt.js","assets/CaixaDePresente-b2QjMaAR.js","assets/Campo-DObhs_wP.js","assets/CampoRemedio-CallYB8U.js","assets/CartaoDeAvisos-Bc4bo665.js","assets/CartaoVisual-mUPQD4PL.js","assets/Contador-CQ2augXM.js","assets/Diagnosticos-CNayLMvg.js","assets/EditorDeDias-CMiVaASw.js","assets/EquipeDaClinica-C50sh7p3.js","assets/Etapas-BOqI1_jy.js","assets/FaixaDaSemana-CDPAsOJA.js","assets/FichaDoPedido-DTIEoQOx.js","assets/Folha-CVxyqYky.js","assets/FolhaCid-DVt6TirS.js","assets/FolhaDesenhada-rTCHJ3ZX.js","assets/FolhaDoGoogle-S_I0k7_f.js","assets/FolhaDocumento-4TDqbKQx.js","assets/FormularioDaAnamnese-CGxefnE_.js","assets/Graficos-Bt6ENPVw.js","assets/IconesDoMenu-CuI-SHhG.js","assets/InicioDoConsultorio-DM6Xmxan.js","assets/Interruptor-DTLG_maA.js","assets/IrParaOPainel-CZK0b-gw.js","assets/JanelaDaAjuda-DcH0RMm-.js","assets/LinkDireto-CB1ozjZW.js","assets/Lipetto-j5xc_Kr3.js","assets/MarcaPassoAPasso-CjGT_OLv.js","assets/MemedPassoAPasso-v6MiuJvL.js","assets/MolduraDeEntrada-967cofz8.js","assets/MolduraDoPasso-BDDC5rr0.js","assets/MolduraPainel-QoAnI__z.js","assets/PaginaAcompanhamento-C4u94W3u.js","assets/PaginaAcompanhar-CPL4hiZk.js","assets/PaginaAgenda-N_HttmXm.js","assets/PaginaAjuda-CiL3RAgn.js","assets/PaginaAmostra-W4K7xmjJ.js","assets/PaginaAnamnese-8NfusmLF.js","assets/PaginaAnamneseGeral-BGnXLYrQ.js","assets/PaginaAssinar-Cnp16yrR.js","assets/PaginaAssinatura-D27MluXO.js","assets/PaginaBio-uKgWfeJa.js","assets/PaginaCadastro-CEYLocvy.js","assets/PaginaCalculadoras-deaBBxj7.js","assets/PaginaCodigo-Cgy9g2Ej.js","assets/PaginaCompartilhados-Du_QQeRM.js","assets/PaginaConfiguracoes-CMtYlIgO.js","assets/PaginaConvite-CYJa7OgZ.js","assets/PaginaCriarConta-DUamkYj-.js","assets/PaginaDoMemed-p0C7hHwQ.js","assets/PaginaDoVideo-Zp-lmG3w.js","assets/PaginaEntrar-BAaGH7e_.js","assets/PaginaEquipe-Dj3bRnhB.js","assets/PaginaEsqueciSenha-BXTx-3Zu.js","assets/PaginaExcluirConta-BDliMTv-.js","assets/PaginaFarmacia-DBiDKmgB.js","assets/PaginaHoje-Dldx6Ae2.js","assets/PaginaImprimirFicha-ChuMrWOk.js","assets/PaginaImprimirRelatorio-zv0Y3ISY.js","assets/PaginaInicio-CSkoMV8Y.js","assets/PaginaInstalar-QBveTj6_.js","assets/PaginaLocais-D5oqqT9h.js","assets/PaginaMarca-BVaEa5rI.js","assets/PaginaMeuCadastro-EZLYBAG3.js","assets/PaginaMeusPedidos-BwykZ3fy.js","assets/PaginaModeloAnamnese-Ci8Gh6K4.js","assets/PaginaModulos-DkWLCcpE.js","assets/PaginaNatal-aFNJ6gFF.js","assets/PaginaNovaClinica-BU4LsDA0.js","assets/PaginaNovaEvolucao-GYYIvIJx.js","assets/PaginaNovaSenha-C3DzcLnG.js","assets/PaginaNovoPedido-CcXefsNh.js","assets/PaginaPaciente-BotBljiK.js","assets/PaginaPacientes-BaP-rTrn.js","assets/PaginaPedido-CF5jbwna.js","assets/PaginaPlano-Bx3WRjYj.js","assets/PaginaPrimeiroAcesso-BF3LsfzQ.js","assets/PaginaQuadro-BSkooQMx.js","assets/PaginaRecebimentos-CGSJSvIL.js","assets/PaginaRelatorios-DMhN9-QF.js","assets/PaginaRenovar-B_2xt7dF.js","assets/PaginaRespostas-4e3-1jj-.js","assets/PaginaTeleconsulta-BezfSTPP.js","assets/PaginaTestarGratis-DGJDV9fU.js","assets/PaginaVisaoDaClinica-DkA4auns.js","assets/PainelDeVideo-D-QTd1c0.js","assets/PassoDoCodigo-kj_xNm6n.js","assets/PedidoDeTeste-DVvHrhNY.js","assets/Pix-BPc9CP-m.js","assets/PlanoDaClinica-6OsIM-Wu.js","assets/PrecoDoRemedio-pWmlIRzz.js","assets/QuemIndicou-CV7CW7o_.js","assets/Recorte-DSWcpXPm.js","assets/Renovacoes-DAqNkl5N.js","assets/SeletorDeArquivos-BSRP2w3B.js","assets/SeletorDeTema-C6QYNPB-.js","assets/Tutor-ClEtVN9p.js","assets/WhatsappConfirmado-BOUHG0eG.js","assets/_virtual_textos-da-tela-B_i-VXw5.js","assets/acesso-CHgzMy1T.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-BN0A7I8m.js","assets/arrow-down-CdqvP-qq.js","assets/arrow-left-k3qYu3Jc.js","assets/arrow-right-IwOoGZuS.js","assets/arrow-up-UgPzh4Ae.js","assets/arrow-up-right-DUGuxze9.js","assets/at-sign-DvXabjOd.js","assets/badge-check-D1nB58jn.js","assets/ban-CmTUXdA8.js","assets/bell-B3YfN6Uh.js","assets/bell-ring-Dhz3xGwX.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-CrhIb0dZ.js","assets/busca-BAxuBpU4.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-eJRgcDJV.js","assets/cadeado-DZ52oqgj.js","assets/calendar-check-2-VVaVZ7ww.js","assets/calendar-clock-Kc3hzS0s.js","assets/calendar-plus-C0m3_y79.js","assets/camera-Cz15Pyiy.js","assets/caminhoNeutro-BTyv8nDs.js","assets/caminhos-CvlQ00Ui.js","assets/check-BtVxftBm.js","assets/check-check-BpdaSSr5.js","assets/chevron-right-DbIV4OrK.js","assets/chevron-up-Bc-s4ltq.js","assets/ciclo-da-receita-OQY2ibXz.js","assets/cicloDaReceita-DZDCPD_V.js","assets/clipboard-list-DK1xszGX.js","assets/clock-Dtri7D6d.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-DjJgx0q1.js","assets/consultas-dLHeZpvp.js","assets/consultorio-BM3jkRLI.js","assets/consultorio-CR7-j3Oh.js","assets/convite-Bhyf5baf.js","assets/copy--7tKG3Rh.js","assets/cores-sugeridas-BubslrAL.js","assets/credit-card-2mVROT-Y.js","assets/dados-6GxmoNWR.js","assets/dados-BENE7G3H.js","assets/dados-C4IlZU-A.js","assets/dados-C7U8DLDJ.js","assets/dados-CQiYANZ1.js","assets/dados-CRihDQXY.js","assets/dados-DBao7Wqn.js","assets/dados-DD1dDwlJ.js","assets/dados-F3gpDq4J.js","assets/dados-o0IMlTn3.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/doSite-COflzA9t.js","assets/documentos-DfVbVqgv.js","assets/documentosDoAparelho-BpYgSmrO.js","assets/download-BiTfqTWl.js","assets/duasEtapas-CBOg8Pgy.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-Bae2khKp.js","assets/escalas-u5i24vjB.js","assets/exportar-D3f2OkGQ.js","assets/exportar-DSJJ4i3_.js","assets/external-link-uGhrgpIF.js","assets/eye-Anaq77Fk.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-B-QMdzUi.js","assets/file-pen-line-DBrBRkn2.js","assets/file-spreadsheet-1YUsFvYU.js","assets/file-text-BT199rUP.js","assets/file-up-Be9cPStR.js","assets/flask-conical-WqyBDdy9.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-CLRDCJ9C.js","assets/foto-DvJNAlqr.js","assets/gift-C_wD-FFT.js","assets/guardas-PMibpjgt.js","assets/headphones-DHxC7lBh.js","assets/hoje-o2UoSMqb.js","assets/image-xErP2kDd.js","assets/imagem-Cw0ri5E6.js","assets/imagens-pPi4kPvG.js","assets/inbox-PyBJb2Kp.js","assets/index-BjHHhfm9.css","assets/index-BpXlLhAV.js","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-DYMBrBnD.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-BV8Cg7ta.js","assets/licenca-Be-mI_TW.js","assets/link-1DoEinYw.js","assets/link-horizontal-BB1x_asI.js","assets/linkDoPaciente-DcWQExRA.js","assets/list-checks-TUSONa3o.js","assets/lock-B3A3IqJa.js","assets/lock-keyhole-CtywFS4F.js","assets/map-pin-B-4fJA9f.js","assets/marca-no-documento-D5G0qoM1.js","assets/marcaNoPainel--pgNgmyh.js","assets/memedAtivo-B-Gjjwv-.js","assets/message-circle-2l6nJZi7.js","assets/message-square-text-BFza1pyX.js","assets/mic-DjZtg5tD.js","assets/minus-dOmaKo5r.js","assets/modulo-DpGUQ2JZ.js","assets/notebook-pen-CgkaInmD.js","assets/origem-B_NhcF9d.js","assets/party-popper-kUFq88Nr.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-7HO2iQF3.js","assets/pedirMedicaoDoCadastro-CfdffnQY.js","assets/pen-line-CpU_ovIl.js","assets/pencil-0nPFugjE.js","assets/perguntas-Bic1ukDq.js","assets/phone-teAJhqnp.js","assets/pill-CyHZt1F-.js","assets/planos-CYwG7Yzd.js","assets/play-DSyhZzfU.js","assets/plus-CfG-0vIY.js","assets/precos-DasnqQ4p.js","assets/prescritor-Ba0jLIft.js","assets/presente-B05fmkUf.js","assets/printer-DJDfl8hO.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho-DovE8suV.js","assets/regras-8QhOVT0b.js","assets/regras-BrTwFAOv.js","assets/regras-CaUiq_LO.js","assets/regras-do-pedido-WIHldnkS.js","assets/remedios-ColipOB_.js","assets/renovacao-rHphpfoa.js","assets/repeat-Bcx2WLnW.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-B4nY5ISb.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-DcqmpgbM.js","assets/search-Nrk2vqmP.js","assets/search-x-CyG1Jsh9.js","assets/servidor-CZG_7lyO.js","assets/servidor-C_XFVS75.js","assets/servidor-Ch-J0va2.js","assets/servidor-DK1-Mf15.js","assets/servidor-DZMge-WK.js","assets/servidor-DbHY3J9m.js","assets/share-2-CajJsXjT.js","assets/share-CuMpqKD9.js","assets/shield-check-D7DQ_44F.js","assets/sigilo-DnJAuSm7.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-DOv-8IWk.js","assets/smartphone-Bj7YiVs2.js","assets/sparkles-Czu41V8I.js","assets/square-rr4q7qfj.js","assets/src-6SJ9Mgvj.js","assets/star-CcdqSkzQ.js","assets/stethoscope-BQTM47jd.js","assets/store-CRNeWLdH.js","assets/tag-vjsvy_D7.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transicao-CC2m7x1Z.js","assets/trash-CQ4Jhhlp.js","assets/ufs-CNOcWzD_.js","assets/upload-9-vo-7y6.js","assets/useDigitando-Cv-8iWnD.js","assets/useLocais-mkGr7E2i.js","assets/useMidia-Dbuig5r7.js","assets/useNomeDaTela-TEBDTpHA.js","assets/useSala-BtLkkh0b.js","assets/user-plus-tlzRVJ7m.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/volume-2-B11PsrIu.js","assets/x-BAXYWd8j.js","assets/xlsx-Cq9cFSVh.js"];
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
