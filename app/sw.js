// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "aba3f1085b57";
const ARQUIVOS = ["assets/AreaDaEquipe-B4P31JIb.js","assets/Campo-mExdmlKk.js","assets/CampoRemedio-DEp99PqW.js","assets/Codigo-BQTTvDaa.js","assets/Contador-C4wb8sdU.js","assets/Etapas-Bk2ndTsz.js","assets/FichaDoPedido-C8yCX1DD.js","assets/Folha-CEpJeJpn.js","assets/FormularioDaAnamnese-CGPqfent.js","assets/InicioDoConsultorio-vZophVjh.js","assets/Interruptor-CdRBYDkN.js","assets/LinhaDeImagem-xeb3efe5.js","assets/MolduraComFoto-CmL_nTK8.js","assets/MolduraPainel-DHDa_aLy.js","assets/PaginaAcompanhar-DxW-pgMY.js","assets/PaginaAmostra-DjjIQOL5.js","assets/PaginaAnamnese-DvJQSImz.js","assets/PaginaAnamneseGeral-D4SMbfZH.js","assets/PaginaConfiguracoes-Bll7aHsD.js","assets/PaginaConvite-DbzyqhXB.js","assets/PaginaCriarConta-BSgNk_ig.js","assets/PaginaEntrar-DAvADDda.js","assets/PaginaEquipe-tdCP44IX.js","assets/PaginaEsqueciSenha-C5DR3Sjh.js","assets/PaginaExcluirConta-DWMTZU2Q.js","assets/PaginaHoje-BpFJHrKK.js","assets/PaginaImprimirFicha-D5WegZeW.js","assets/PaginaInicio-BbG7LDfo.js","assets/PaginaInstalar-BctXbfdH.js","assets/PaginaMarca-DxXZo5y0.js","assets/PaginaMeuCadastro-B6iK5Ms5.js","assets/PaginaMeusPedidos-BcSUnV_X.js","assets/PaginaModeloAnamnese-49QW4TOC.js","assets/PaginaNovaSenha-BN-m-rRJ.js","assets/PaginaNovoPedido-DJA6EHcy.js","assets/PaginaPaciente-DfOvl7KF.js","assets/PaginaPacientes-COBRDTwZ.js","assets/PaginaPedido-46HmxEMd.js","assets/PaginaPrimeiroAcesso-DnvSxcBe.js","assets/PaginaQuadro-B0WDYwEq.js","assets/PaginaRespostas-CaOe7GWC.js","assets/SeletorDeArquivos-xamBjUIj.js","assets/SeletorDeTema-CukEc7Cf.js","assets/arrow-left-Xcj9Ufys.js","assets/arrow-right-SC2H8E0R.js","assets/bell-ring-DFnQfg3n.js","assets/cadeado-B0ZAt63_.js","assets/check-BE-aqwq3.js","assets/chevron-down-DT-EDHzZ.js","assets/chevron-right-DE0L30qP.js","assets/clipboard-list-DWGqrLeY.js","assets/consultorio-BARMsQkc.js","assets/consultorio-C273frFl.js","assets/copy-DDiqinGl.js","assets/dados-4uCWGT9z.js","assets/dados-Bsdby22-.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/download-B8_l3y9j.js","assets/entrarCom-DgpKkwYc.js","assets/erros-CDhn4sB2.js","assets/faceId-Dxo-k342.js","assets/ficha-BHzFjUFW.js","assets/file-text-Cs-WOwji.js","assets/flask-conical-Z49fdHSm.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-qPFR4dvZ.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-jhJKH5jm.js","assets/index-Baa7kWov.css","assets/index-DWhLqzb5.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-BrfdRw7A.js","assets/message-circle-CGthBzO6.js","assets/modulo-SejuKIva.js","assets/pecas-zZ4rbUgH.js","assets/pen-line-eEMkDmnx.js","assets/perguntas-BvukxdVv.js","assets/phone-CJEcbH8Q.js","assets/pill-D8LrgmVl.js","assets/plus-DsqCalja.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-q0QV1W9a.js","assets/saude-BUXWoODT.js","assets/search-BH5P3r5_.js","assets/search-x-cTlr5nEU.js","assets/servidor-D4hONNIY.js","assets/sessao-BEEsRedO.js","assets/share-2-DdVjSTMW.js","assets/share-CeIRpsx4.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-B_SLAcRo.js","assets/trash-Ci4eAOOw.js","assets/ufs-CNOcWzD_.js","assets/user-round-CI7qKuoP.js","assets/users-round-BNFIMyNz.js","assets/x-BZHHQIEw.js"];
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
