// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "479c43022f2c";
const ARQUIVOS = ["assets/AreaDaEquipe-D0DfmgRJ.js","assets/Avatar-Bn7zCiQM.js","assets/Baloes-Tx7ubEjE.js","assets/BioDoMedico-CqyFy3uv.js","assets/BlocoConferir-Boum73TS.js","assets/CaixaDePresente-IjOAt_VM.js","assets/Campo-TBWwHjEd.js","assets/CampoRemedio-BDadlk1X.js","assets/CartaoDeAvisos-BMdZh-DK.js","assets/Contador-qmgaiMrK.js","assets/Etapas-CzGR8H6k.js","assets/FaixaDaSemana-2eGeATyM.js","assets/FichaDoPedido-CSIzfgWY.js","assets/Folha-5x4ThVdk.js","assets/FormularioDaAnamnese-Duc8JcX8.js","assets/InicioDoConsultorio-CVxl6p6p.js","assets/Interruptor-CMLHzzp3.js","assets/IrParaOPainel-82IjEQhN.js","assets/MolduraComFoto-CtmRAiVV.js","assets/MolduraPainel-D6D-ZnPq.js","assets/PaginaAcompanhamento-JYZEiQa4.js","assets/PaginaAcompanhar-CZcHG5qQ.js","assets/PaginaAgenda-D5QrvPCi.js","assets/PaginaAmostra-CzR2YUAO.js","assets/PaginaAnamnese-BZLQA9Ls.js","assets/PaginaAnamneseGeral-CqU3-hXh.js","assets/PaginaBio-CNsMK4P-.js","assets/PaginaCadastro-Crsy0ljC.js","assets/PaginaConfiguracoes-CHaObMGO.js","assets/PaginaConvite-CU58tzPY.js","assets/PaginaCriarConta-CapZRPhU.js","assets/PaginaDoMemed-BdWO3HC1.js","assets/PaginaEntrar-BFYkMSRi.js","assets/PaginaEquipe-BPuiTCGW.js","assets/PaginaEsqueciSenha-Nrw_uiIS.js","assets/PaginaExcluirConta-DMTHiI4D.js","assets/PaginaHoje-SmJXj6Oy.js","assets/PaginaImprimirFicha-DP-1Ja4R.js","assets/PaginaInicio-BvoddylQ.js","assets/PaginaInstalar-CxQrbiBe.js","assets/PaginaMarca-CCULkOU6.js","assets/PaginaMeuCadastro-zqxgSLe6.js","assets/PaginaMeusPedidos-0gdsbaJJ.js","assets/PaginaModeloAnamnese-BQaN7wdD.js","assets/PaginaNatal-BAeJpoDr.js","assets/PaginaNovaEvolucao-CyVHIp9O.js","assets/PaginaNovaSenha-DibjJCas.js","assets/PaginaNovoPedido--U-clspp.js","assets/PaginaPaciente-CT3Lp1mc.js","assets/PaginaPacientes-CuXQ8Jaq.js","assets/PaginaPedido-BzaMIDUI.js","assets/PaginaPlano-BGCNCSd_.js","assets/PaginaPrimeiroAcesso-DeF50dLy.js","assets/PaginaQuadro-HqD3gy7V.js","assets/PaginaRecebimentos-CFPIvQZm.js","assets/PaginaRespostas-9PVDiNm5.js","assets/Pix-cHCH0uW1.js","assets/PrecoDoRemedio-CldzUL89.js","assets/Recorte-QhLMSMZb.js","assets/Renovacoes-Bop6fbCP.js","assets/SeletorDeArquivos-BO_d0Gsf.js","assets/SeletorDeTema-CzzKA0N7.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-gVHjkqVn.js","assets/arrow-right-CtyBbhlt.js","assets/arrow-up-B5n_k6_f.js","assets/bell-ring-CHq2yxka.js","assets/busca-BElZ9mFE.js","assets/cadeado-BpEI7OS1.js","assets/calendar-check-2-B1rtdZz7.js","assets/calendar-days-NSoUusuF.js","assets/calendar-plus-CrPfgEZX.js","assets/calendar-sync-Df9Nz_0L.js","assets/check-AEVaRgQh.js","assets/chevron-down-CiLB_I-W.js","assets/chevron-right-B-wuBN5E.js","assets/clipboard-list-Bpygo4Bc.js","assets/clock-CqojNBF0.js","assets/consultas-D3MdAQJp.js","assets/consultorio-BzJXCico.js","assets/consultorio-D1TkqObQ.js","assets/copy-BOG7Bp9H.js","assets/credit-card-2jkYVkoz.js","assets/cupom-Dtd27EEb.js","assets/dados-Bkbt2kOr.js","assets/dados-C-wih-9o.js","assets/dados-CQx87jyB.js","assets/dados-D4wso8eu.js","assets/dados-DCpoLQeU.js","assets/dados-vxOfwT6O.js","assets/datas-DG_PvKHU.js","assets/datas-m9ht1jdj.js","assets/doSite-D70lehZ9.js","assets/download-Bobze9u-.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-D06HXhL-.js","assets/erros-BbF-xp0Y.js","assets/external-link-B-S7e2ix.js","assets/faceId-Di4yNUOU.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-D2XtAWa9.js","assets/file-text-DPeLKuoS.js","assets/flask-conical-BvalOm1o.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-entrar-D6SMtD8g.webp","assets/guardas-CePgeWAg.js","assets/hoje-o2UoSMqb.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Dq6qGpjg.js","assets/index-3EfN_ffX.js","assets/index-J08OuHuW.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/link-AI6dq2Bn.js","assets/link-horizontal-C8xf-KJb.js","assets/linkDoPaciente-Cqyf97Ir.js","assets/lock-keyhole-B0od6S5e.js","assets/map-pin-CNs3reeE.js","assets/message-circle-DGyosq3C.js","assets/minus-Bu8kMLbY.js","assets/modulo-C0EA7Wxo.js","assets/origem-Cz7CGTqC.js","assets/pecas-CWmb1Xum.js","assets/pen-line-CZfPthAm.js","assets/perguntas-Bic1ukDq.js","assets/phone-BbiLQUza.js","assets/pill-Bil81X5q.js","assets/planos-Ci2bNVZU.js","assets/plus-BBO8TovR.js","assets/precos-DasnqQ4p.js","assets/presente-bdQ7f9oz.js","assets/rascunho-DE-nF-XA.js","assets/regras-BMPIDrNs.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-pRcRerYd.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-CrHBUKhK.js","assets/rotate-ccw-C9ylTUTg.js","assets/saude-DtCozBG5.js","assets/search-C79AUYSL.js","assets/search-x-COuljjO6.js","assets/servidor-Bc2ZLd6z.js","assets/servidor-BgjMpf0Y.js","assets/servidor-PvgwG1uj.js","assets/sessao-DDIyjrTX.js","assets/share-2-BO1vNtj6.js","assets/share-CH6j5QWB.js","assets/shield-check-BrSLI4rV.js","assets/situacao-Duh8mrzp.js","assets/src-D5zR-f39.js","assets/tipos-BjnhuzXN.js","assets/transicao--qh_CTtB.js","assets/trash-BTP9K7tw.js","assets/ufs-CNOcWzD_.js","assets/user-plus-DGrq6BX2.js","assets/user-round-DLczOckw.js","assets/users-round-BlCePMBS.js","assets/wallet-B4Ag8w7z.js","assets/x-CPinHr5t.js"];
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
