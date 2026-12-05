// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "b265d1294943";
const ARQUIVOS = ["assets/AreaDaEquipe-D9PL3_RY.js","assets/Campo-vqOU0DEH.js","assets/CampoRemedio-7nYudps7.js","assets/Codigo-DeEh1L7n.js","assets/Contador-CHCdoG_X.js","assets/Etapas-BxqFyb5i.js","assets/FichaDoPedido-4BmuxQth.js","assets/Folha-D3UZxuil.js","assets/FormularioDaAnamnese-ByLddCkI.js","assets/InicioDoConsultorio-CLCVAleP.js","assets/Interruptor-CJ5k43pn.js","assets/LinhaDeImagem-CVwVxvY_.js","assets/MolduraComFoto-B-G5R_rD.js","assets/MolduraPainel-D-7juDi1.js","assets/PaginaAcompanhar-BYv-QX28.js","assets/PaginaAmostra-C2J8-c1u.js","assets/PaginaAnamnese-DU00AveW.js","assets/PaginaAnamneseGeral-Bl_RmPe3.js","assets/PaginaConfiguracoes-Dvjo5Q26.js","assets/PaginaConvite-C_sqfUUF.js","assets/PaginaCriarConta-Y1PEdI7D.js","assets/PaginaEntrar-1h3UX3iQ.js","assets/PaginaEquipe-9WxTop56.js","assets/PaginaEsqueciSenha-JMaJz1gP.js","assets/PaginaExcluirConta-TQDDxYHi.js","assets/PaginaHoje-bfU4_iXP.js","assets/PaginaImprimirFicha-Cgb8O2TC.js","assets/PaginaInicio-CQF08fQh.js","assets/PaginaInstalar-DOtu77mi.js","assets/PaginaMarca-DBVt267s.js","assets/PaginaMeuCadastro-BGSvTwQE.js","assets/PaginaMeusPedidos-DWEoSTUA.js","assets/PaginaModeloAnamnese-FCOGT22o.js","assets/PaginaNovaSenha-B2Hhm21m.js","assets/PaginaNovoPedido-YsBOVQg7.js","assets/PaginaPaciente-BkvoODZe.js","assets/PaginaPacientes-BT4J-4Bx.js","assets/PaginaPedido-CsZ-l0QJ.js","assets/PaginaPrimeiroAcesso-o8yThCXJ.js","assets/PaginaQuadro-BnzVceGu.js","assets/PaginaRespostas-BURapatH.js","assets/SeletorDeArquivos-fgkjkl8M.js","assets/SeletorDeTema-CsyLPSVU.js","assets/arrow-left-CX-n9x3g.js","assets/arrow-right-BTR1Wou1.js","assets/bell-ring-hInj47rU.js","assets/cadeado-CkzjcYWe.js","assets/check-BTrOfi4Y.js","assets/chevron-down-C8vtskCB.js","assets/chevron-right-BcyiBaVd.js","assets/clipboard-list-CHF1dI5b.js","assets/consultorio-CSOOuSIB.js","assets/consultorio-Dj3RWNQ5.js","assets/copy-BN4cUw7R.js","assets/dados-Bsdby22-.js","assets/dados-CpQEVf_u.js","assets/dados-bs5V_OBP.js","assets/datas-DG_PvKHU.js","assets/download-DjEDZwZE.js","assets/entrarCom-DaL3sOH5.js","assets/erros-CDhn4sB2.js","assets/faceId-BxbT8ETO.js","assets/ficha-BHzFjUFW.js","assets/file-text-8jt4005r.js","assets/flask-conical-wLbbBikL.js","assets/formatos-BbUZb21o.js","assets/formatos-DUbY2fU3.js","assets/formulario-C7r6Skl7.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-5XVURJBK.js","assets/imagem-_eSprcM-.js","assets/imagens-Cq79-Y6d.js","assets/inbox-B2ozFt-6.js","assets/index-BjqfwIr-.js","assets/index-DMLVs26H.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/linkDoPaciente-lNsA-V_H.js","assets/message-circle-CI4tyNyo.js","assets/modulo-DLGXAU4b.js","assets/pecas-CQDoDizT.js","assets/pen-line-SGtvJIMk.js","assets/perguntas-BvukxdVv.js","assets/phone-CQhOVZFn.js","assets/pill-B_OAqk3u.js","assets/plus-CHH_NaOS.js","assets/regras-8jUSmRTV.js","assets/regras-do-pedido-ClYxnXIV.js","assets/rotate-ccw-C4EnP7fU.js","assets/saude-BUXWoODT.js","assets/search-CNRxSXPL.js","assets/search-x-BS9xCg9j.js","assets/servidor-D4hONNIY.js","assets/sessao-DPjrYOBU.js","assets/share-2-Bzq-8d8u.js","assets/share-C6yTAltU.js","assets/situacao-eZY9pTgD.js","assets/tipos-BjnhuzXN.js","assets/transicao-BNgJzwJN.js","assets/trash-Cetvoz15.js","assets/ufs-CNOcWzD_.js","assets/user-round-DFnG-7pv.js","assets/users-round-CpsiPPfV.js","assets/x-DtGvGyN7.js"];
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
