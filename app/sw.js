// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "8c9c4756885a";
const ARQUIVOS = ["assets/AreaDaEquipe-CAuci7n7.js","assets/Avatar-BoieFrGw.js","assets/AvisoDeAtraso-DGAnTfqz.js","assets/AvisoDeMensagem-djjL42RB.js","assets/AvisoDoValor-C6WGQWac.js","assets/BioDoMedico-BDKyl7FO.js","assets/BlocoConferir-DEz-L89F.js","assets/CaixaDePresente-DzrOKvKL.js","assets/Campo-BK44_NVY.js","assets/CampoRemedio-OKcNJAMB.js","assets/CartaoDeAvisos-BXutGZeo.js","assets/CartaoDoVideo-C-s1IuAM.js","assets/CartaoVisual-SdLudJP4.js","assets/ChamarPorVideo-DkWTwPoz.js","assets/Combinados-C8zW9KGG.js","assets/Contador-wQTFFT6b.js","assets/Diagnosticos-CndhZUfL.js","assets/EditorDeDias-l6ODdgak.js","assets/EntrarPeloWhatsapp-0Db5akcH.js","assets/EquipeDaClinica-DtV6Zt3P.js","assets/Etapas-Pvzftpyj.js","assets/FaixaDaSemana-Bt6xCfmm.js","assets/FichaDoPedido-BE2kH-pc.js","assets/Folha-Ccz26t4D.js","assets/FolhaAgendar-CHguJn8Q.js","assets/FolhaCid-C2uSGd9X.js","assets/FolhaDesenhada-B0bEondL.js","assets/FolhaDoGoogle-BqRt6MNI.js","assets/FolhaDocumento-Dm4-g4u3.js","assets/FormularioDaAnamnese-EDUpalOH.js","assets/Graficos-BaH0975u.js","assets/IconesDoMenu-b4FtKKY9.js","assets/InicioDoConsultorio-ys8srxjm.js","assets/Interruptor-C8HA1Liy.js","assets/IrParaOPainel-CLux4f1D.js","assets/JanelaDaAjuda-BV00jurT.js","assets/Legendas-vYdOSYgl.js","assets/LinkDireto-bXknG8bT.js","assets/LinkDoVideo-CgWKHOgs.js","assets/Lipetto---f46wDC.js","assets/MarcaPassoAPasso-C2oy2JSK.js","assets/MemedPassoAPasso-B8aQ2_mI.js","assets/MolduraDeEntrada-DUgJG5uL.js","assets/MolduraDoPasso-DT9MetQs.js","assets/MolduraPainel-BzGcOy_A.js","assets/PagarPeloWhatsapp-CmcZ21D9.js","assets/PaginaAcompanhamento-Did2kFQM.js","assets/PaginaAcompanhar-DpgU6Ev5.js","assets/PaginaAgenda-DRGahiTv.js","assets/PaginaAjuda-DJWWeUNJ.js","assets/PaginaAmostra-C5QCl5Tn.js","assets/PaginaAnamnese-BNiNLCGN.js","assets/PaginaAnamneseGeral-BqfgZXzz.js","assets/PaginaAssinar-DC6vobbZ.js","assets/PaginaAssinatura-D92vaY7C.js","assets/PaginaBio-9oQdmU5V.js","assets/PaginaCadastro-Bw-ZVgzH.js","assets/PaginaCalculadoras-BvV7W_b9.js","assets/PaginaCodigo-BjNqdGhQ.js","assets/PaginaCompartilhados-BodQHXu5.js","assets/PaginaConfiguracoes-vT4-EAv1.js","assets/PaginaConvite-DA4OzzGK.js","assets/PaginaCriarConta-5axKJGh_.js","assets/PaginaDoMemed-CQJVn4Ez.js","assets/PaginaDoVideo-BHOhgEE2.js","assets/PaginaEntrar-CU_jGgi7.js","assets/PaginaEquipe-CYl-jOMk.js","assets/PaginaEsqueciSenha-CXKpEdny.js","assets/PaginaExcluirConta-BatQAnoi.js","assets/PaginaFarmacia-sTjiYuWe.js","assets/PaginaHoje-D2xKIPW3.js","assets/PaginaImprimirFicha-CHFYYCiz.js","assets/PaginaImprimirRelatorio-DfYJGy-Y.js","assets/PaginaInicio-BzLMJuQq.js","assets/PaginaInstalar-CHj_7Jnv.js","assets/PaginaLocais-Co-CBQzI.js","assets/PaginaMarca-ChRiHJ5B.js","assets/PaginaMeuCadastro-Qg-0fAUc.js","assets/PaginaMeusPedidos-Dd4j52z0.js","assets/PaginaModeloAnamnese-COVdUheJ.js","assets/PaginaModulos-LKfrT9uM.js","assets/PaginaNatal-CqyFGN3o.js","assets/PaginaNovaClinica-CPzK0ebg.js","assets/PaginaNovaEvolucao-D7OxqyIH.js","assets/PaginaNovaSenha-ClshlBPO.js","assets/PaginaNovoPedido-CB6pOASG.js","assets/PaginaPaciente-Cky5mlyK.js","assets/PaginaPacientes-poYgUdWo.js","assets/PaginaPedido-BUz-V6Nt.js","assets/PaginaPlano-BL3r437r.js","assets/PaginaPrimeiroAcesso-iZREKq_m.js","assets/PaginaQuadro-i9YYVRZ7.js","assets/PaginaRecebimentos-Dvs7eI-W.js","assets/PaginaRelatorios-CswOV1b5.js","assets/PaginaRenovar-B-HDwwlo.js","assets/PaginaRespostas-my2DbhYi.js","assets/PaginaTeleconsulta-CIw9L3sb.js","assets/PaginaTestarGratis-C9nBLhoF.js","assets/PaginaVideo-DjMauJ-C.js","assets/PaginaVisaoDaClinica-chWdlW7M.js","assets/PainelDeVideo-D2JCQVoI.js","assets/PassoDoCodigo-DxX2FeDm.js","assets/PedidoDeTeste-Dty-89kq.js","assets/Pix-Cl4SYk35.js","assets/PixParaConferir-CO-Djdqh.js","assets/PlanoDaClinica-DEFZZKqY.js","assets/PrecoDoRemedio-YBlRQLLB.js","assets/QuemIndicou-kvCujldF.js","assets/Recorte-CmKsNpjl.js","assets/Renovacoes-Cj_9deXE.js","assets/SalaAberta-DNotMLm3.js","assets/SeletorDeArquivos-Be8rQKuu.js","assets/SeletorDeTema-BrOzcvCh.js","assets/Tutor-tkCytDmW.js","assets/WhatsappConfirmado-DmXs1FCT.js","assets/_virtual_textos-da-tela-DI3ZIyJ7.js","assets/abrirExame-BSKa3qAP.js","assets/acesso-nSsl1hMN.js","assets/agendarComOMedico-DQ_U6791.js","assets/anamnese-CaJEm2hF.js","assets/apontar-Bs5Jqc-y.js","assets/arrow-down-CckoFFkG.js","assets/arrow-left-6sGGFOi7.js","assets/arrow-right-Bpd8vlZi.js","assets/arrow-up-CiqEA3tF.js","assets/arrow-up-right-Df36gp3G.js","assets/at-sign-DvGszNX9.js","assets/badge-check-BzLarsH1.js","assets/ban-DjhrVyOb.js","assets/bell-CQeX7v9O.js","assets/bell-ring-COgsOfFc.js","assets/birdid-B7pBd5Qo.png","assets/browser-Dj0MFofn.js","assets/building-complex-DjRQ3F3A.js","assets/busca-DxAUYp57.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-BCuVoe8t.js","assets/cadeado-Bv9CrtF8.js","assets/calendar-check-2-B5UyoDEI.js","assets/calendar-clock-B502Cq8g.js","assets/calendar-plus-BdPoDVHr.js","assets/camera-Bt0PggUF.js","assets/caminhoNeutro-BzfjCxpP.js","assets/caminhos-BG2XQ5_e.js","assets/check-check-CGI1GmKM.js","assets/check-nPSWY0zL.js","assets/chevron-down-CZEwnm37.js","assets/chevron-right-ChajD5E0.js","assets/chevron-up-Ca6BCauj.js","assets/ciclo-da-receita-CE8A5o4D.js","assets/cicloDaReceita-BzwqKN2Q.js","assets/clipboard-list-wM9HACtx.js","assets/clock-BEMfjBRM.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-CJz_7FOZ.js","assets/consultas-DSixAY43.js","assets/consultorio-BxlQNhVz.js","assets/consultorio-DelIMK4Q.js","assets/convite-Bk-IF9yT.js","assets/copy-cgmLYzfX.js","assets/cores-sugeridas-BCQXra7_.js","assets/credit-card-Cni_3xQM.js","assets/dados-B5ZTeEa5.js","assets/dados-BhN_JlON.js","assets/dados-BilouGAv.js","assets/dados-BlFkcst4.js","assets/dados-BtNRtezw.js","assets/dados-BvJf68oF.js","assets/dados-CtSY5o1r.js","assets/dados-DJT3015V.js","assets/dados-DY1l19cD.js","assets/dados-Uf0Ly9IG.js","assets/dados-kSPinEwy.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/degradeAscii-DgTtZK1Y.js","assets/desenho-BXtOnq_C.js","assets/destino-CBqyoru_.js","assets/doSite-COflzA9t.js","assets/documentos-ko_idlfD.js","assets/documentosDoAparelho-CjDPhuVs.js","assets/download-Dv94APcQ.js","assets/duasEtapas-DXcQxEX1.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-CNwTg2mp.js","assets/escalas-u5i24vjB.js","assets/exportar-Cr-K1-Ah.js","assets/exportar-Q3lxdb9X.js","assets/external-link-CCkFZtpa.js","assets/eye-ExPqplDy.js","assets/falasPorMandar-D9WJcVcx.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C5Xrpzv_.js","assets/file-pen-line-D87RCfp6.js","assets/file-spreadsheet-D3AS414x.js","assets/file-text-DomtH6r2.js","assets/file-up-C5JRj4QU.js","assets/flask-conical-Dbdrcywf.js","assets/formatos-Cs6xeZdz.js","assets/formatos-DmxCSBL2.js","assets/formulario-7VhtCW5A.js","assets/formulario-Cbt0Llq_.js","assets/foto-Bf7CzxuO.js","assets/gift-CBuhZn-R.js","assets/guardas-Brg8-1J9.js","assets/headphones-kxxZo_zy.js","assets/hoje-UPVZio2g.js","assets/image-DdtGZdw5.js","assets/imagem-Cw0ri5E6.js","assets/imagens-CRJ6Tjwe.js","assets/inbox-BBtHuVue.js","assets/index-7F201u9o.js","assets/index-ChSG-XhX.css","assets/indicacao-_t6k8m4O.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/lerReceita-HdSWBjob.js","assets/letras-do-documento-CO0J1Cqq.js","assets/liberado-D1-B5TYt.js","assets/licenca-D5ap1klP.js","assets/link-1DoEinYw.js","assets/link-horizontal-DzG5ve_9.js","assets/linkDoPaciente-BekIlqWP.js","assets/list-checks-BzjtOcxZ.js","assets/lock-BDjFkJMI.js","assets/lock-keyhole-CNY9AN7w.js","assets/map-pin-D24qiiMp.js","assets/marca-no-documento-B6RbrQvF.js","assets/marcaNoPainel-DYXfWMZH.js","assets/memedAtivo-CqPXZfJw.js","assets/message-circle-B0Wf_cV_.js","assets/message-square-text-DUfZYzDh.js","assets/mic-DfhXZZ4e.js","assets/minus-B-NALAKI.js","assets/modulo-DP0sIoEM.js","assets/notebook-pen-BiL281uO.js","assets/origem-B_NhcF9d.js","assets/party-popper-CIi58crt.js","assets/passos-CXyOTffu.js","assets/pedirConferenciaDeCpf-lJSGHGea.js","assets/pedirMedicaoDoCadastro-D9o7Nu-P.js","assets/pen-line-BkiXHHCW.js","assets/pencil-CXCGrmEH.js","assets/perguntas-Bic1ukDq.js","assets/phone-D6gz1jxI.js","assets/pill-Dx-7_dip.js","assets/planos-CYwG7Yzd.js","assets/play-CIGvArO7.js","assets/plus-4nCZ-7XZ.js","assets/prescritor-Ba0jLIft.js","assets/presente-CK66UxLR.js","assets/printer-DAdxGkJP.js","assets/qr-CZMxmaQn.js","assets/qr-code-BgsDim7g.js","assets/qrcode-B5qZJ9Yy.js","assets/rascunho--5klkR6y.js","assets/regras-BkKPXHN_.js","assets/regras-D86dJ727.js","assets/regras-GOL-pOK1.js","assets/regras-TBjOwBZp.js","assets/regras-do-pedido-WIHldnkS.js","assets/regrasDeCobranca-B_UbF4Po.js","assets/remedios-ColipOB_.js","assets/renovacao-CCZDMcRQ.js","assets/repeat-CzXfHgxC.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-CM1W7feH.js","assets/saudacaoDeEntrada-DJDWlkRY.js","assets/saude-zqKOHIYQ.js","assets/search-D-kJkBSj.js","assets/search-x-CVHWLppg.js","assets/semInternet-CWy3qRx4.js","assets/servidor-1EuAIcrZ.js","assets/servidor-BPeqLvDv.js","assets/servidor-BgZxYy97.js","assets/servidor-CbFWxpK2.js","assets/servidor-ZrMmgGq9.js","assets/servidor-zVlMzsGY.js","assets/share-2-B31a0GeO.js","assets/share-B6wheEIG.js","assets/shield-check-C_JzmRJR.js","assets/sigilo-DnJAuSm7.js","assets/situacao-BP2__-6Z.js","assets/sliders-horizontal-C-28Ty01.js","assets/smartphone-Bwog4VIk.js","assets/sparkles-DeJXfw7K.js","assets/square-B0HkIXHG.js","assets/src-dfwV_DsJ.js","assets/star-Dj2l95V-.js","assets/stethoscope-CHhenR3x.js","assets/tag-ztWp8Han.js","assets/telemedicina-BS49Ys6K.js","assets/textos-mwVMcBtv.js","assets/tipos-BjnhuzXN.js","assets/transcricoes-Cq_iRg7u.js","assets/transicao-Drsazps7.js","assets/trash-B9NxdcGN.js","assets/ufs-CNOcWzD_.js","assets/upload-Bob3jG5f.js","assets/useDigitando-BY11dcNH.js","assets/useLocais-DZfS0_ZD.js","assets/useNomeDaTela-dJcZYFNv.js","assets/useSala-BRIuEaa0.js","assets/useVideosDeHoje-CJW0xbq3.js","assets/user-plus-CI_V1Fte.js","assets/users-round-CooYtkrk.js","assets/vaultid-QWReywX3.png","assets/vidaas-Dn5dvUXs.png","assets/video-CmyXQEyW.js","assets/volume-2-RzY0BUYH.js","assets/x-BI6nxqyK.js","assets/xlsx-Cq9cFSVh.js"];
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
