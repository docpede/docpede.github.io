// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "fb36d4ba57cb";
const ARQUIVOS = ["assets/AreaDaEquipe-poYemUfL.js","assets/Avatar-CK4x2d4A.js","assets/Baloes-C4V2_OVZ.js","assets/BioDoMedico-BJMFiXJG.js","assets/BlocoConferir-DLy4lkxL.js","assets/CaixaDePresente-koEFpZ8v.js","assets/Campo-DRIpA73b.js","assets/CartaoDeAvisos-1po3uq-0.js","assets/CartaoVisual-BfuPjEzq.js","assets/Contador-B8xZV3F3.js","assets/Etapas-CWVslDNd.js","assets/FaixaDaSemana-D4jOYJcz.js","assets/FichaDoPedido-CBOKJC11.js","assets/Folha-Dsxpe37i.js","assets/FormularioDaAnamnese-rUqfHFiI.js","assets/Gaveta-CH2cQ8ox.js","assets/IconesDoMenu-F6_CwFi7.js","assets/InicioDoConsultorio-CmmXbuyy.js","assets/Interruptor-CvePS2go.js","assets/IrParaOPainel-CevufhbH.js","assets/MolduraComFoto-rh2U8MB6.js","assets/MolduraPainel--oINDdeP.js","assets/PaginaAcompanhamento-CtMC56iM.js","assets/PaginaAcompanhar-DS8epHXq.js","assets/PaginaAgenda-CfsjHoJV.js","assets/PaginaAmostra-DdqLM5_q.js","assets/PaginaAnamnese-DC64SH1v.js","assets/PaginaAnamneseGeral-Cc1co5On.js","assets/PaginaAssinar-BkDVB25-.js","assets/PaginaBio-CyiN9gJc.js","assets/PaginaCadastro-D-EUssNX.js","assets/PaginaCodigo-Cq_84GTZ.js","assets/PaginaConfiguracoes-CzlRFPfp.js","assets/PaginaConvite-DLujKuj-.js","assets/PaginaCriarConta-tfZGmnt9.js","assets/PaginaDoMemed-CZ8ppt4L.js","assets/PaginaEntrar-BClo9eBX.js","assets/PaginaEquipe-C8Yzonim.js","assets/PaginaEsqueciSenha-D0bRUYJ3.js","assets/PaginaExcluirConta-BPMLbkLH.js","assets/PaginaHoje-BW40L_w0.js","assets/PaginaImprimirFicha-D5VHkMSw.js","assets/PaginaInicio-DMjVqYOA.js","assets/PaginaInstalar-_8ojXHAt.js","assets/PaginaInstitucionalSus-5nIVDOqb.js","assets/PaginaMarca-DwlzhXjq.js","assets/PaginaMeuCadastro-BhmnfqLv.js","assets/PaginaMeusPedidos-DAyliXqR.js","assets/PaginaModeloAnamnese-C6g3Vlgu.js","assets/PaginaNatal-D-qUjQOT.js","assets/PaginaNovaEvolucao-BPzLWV4H.js","assets/PaginaNovaSenha-1Ehy5LyS.js","assets/PaginaNovoPedido-C0txlGTF.js","assets/PaginaPaciente-BocFLRXM.js","assets/PaginaPacientes-CMBiPhMr.js","assets/PaginaPedido-CBDj2NcH.js","assets/PaginaPlano-DZNFhbAe.js","assets/PaginaPrimeiroAcesso-Ct4_zvyQ.js","assets/PaginaQuadro-CNXFZZoE.js","assets/PaginaRecebimentos-DWTcf_Qy.js","assets/PaginaRespostas-4grVn9bh.js","assets/PaginaSus-BPQ-ClJt.js","assets/PaginaSusOperacao-DYu0Q7fR.js","assets/PortaoSus-Q5B35zZt.js","assets/PrecoDoRemedio-CTMdPCPU.js","assets/Recorte-Bkp9HIas.js","assets/Renovacoes-gq4_9_eh.js","assets/SeletorDeArquivos-h9Z1QaN7.js","assets/SeletorDeTema-B6UfU1bW.js","assets/TelaDoCadeado-zoDj0r_I.js","assets/anamnese-B235N1Kc.js","assets/arrow-left-CEwexojy.js","assets/arrow-right-3CNwrhOB.js","assets/arrow-up-Dbhp8S8e.js","assets/bell-D7oQJ7ER.js","assets/bell-ring-BJiVSAFh.js","assets/browser-Dj0MFofn.js","assets/busca-BMmsR491.js","assets/cadeado-B_O2o_KQ.js","assets/calendar-check-2-D9gLBWdH.js","assets/calendar-check-oYZqA32e.js","assets/calendar-days-DqHIIKsC.js","assets/calendar-plus-BBaq29wZ.js","assets/caminhoNeutro-BkxcTkEG.js","assets/check-CW2-E2TI.js","assets/chevron-down-CwtFTBJT.js","assets/chevron-left-c_BtnWdq.js","assets/chevron-right-CYEbySuc.js","assets/clipboard-list-ZJuX7jbr.js","assets/clock-DCpJ7Oqd.js","assets/consultas-Dykki_wI.js","assets/consultorio-mi-Ql-wL.js","assets/consultorio-wCGJWlpk.js","assets/copy-DzFTnVmC.js","assets/credit-card-o8ccnva-.js","assets/dados-55ibeonh.js","assets/dados-B9HH-EyE.js","assets/dados-CTnylwDA.js","assets/dados-D61hkaEb.js","assets/dados-DUI_DoIe.js","assets/dados-DVmrOSHY.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/dist-CvFWsudI.js","assets/doSite-C8NcPkvo.js","assets/documentos-CzLI3qit.js","assets/download-CMYjWxIh.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-DtE-rKRd.js","assets/erros-Cmj4Qi98.js","assets/external-link-Ds30KNF0.js","assets/eye-off-DDKIbZpg.js","assets/faceId-CsdIjI_q.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-CSPSQ46G.js","assets/file-text-Dv5YwqRE.js","assets/flask-conical-DrYopUHK.js","assets/formatos-CZaHFbx2.js","assets/formulario-phoJwg5W.js","assets/foto-BALGYTkl.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-D5UK61Jv.js","assets/guardas-C40PlE_n.js","assets/hoje-o2UoSMqb.js","assets/image-9d_qPOuW.js","assets/imagem-Cw0ri5E6.js","assets/inbox-Bh8lIbzZ.js","assets/index-BqQck8Bx.js","assets/index-lDoSlFjP.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/landmark-C9EZCTWo.js","assets/lerReceita-vwu9dDLH.js","assets/link-horizontal-BVcADkJJ.js","assets/link-yBjO4_Pb.js","assets/linkDoPaciente-C-9RktKa.js","assets/lock-CIqk2qI1.js","assets/lock-keyhole-Dqu03qfG.js","assets/log-out-ClJW-ULU.js","assets/map-pin-Cxsgcf_c.js","assets/message-circle-DMqmwI9F.js","assets/minus-DY0o2Z05.js","assets/modulo-BPhUllMd.js","assets/origem-B2q1Y_YV.js","assets/pecas-DGNnJZ8Z.js","assets/pedirConferenciaDeCpf-BwbNcAt9.js","assets/pen-line-BarQJ3Cb.js","assets/perguntas-Bic1ukDq.js","assets/phone-CBkaBa4Y.js","assets/pill-B8do1qJ1.js","assets/planos-D7TXMdCM.js","assets/play-6vncfCJp.js","assets/plus-CupXqMkz.js","assets/precos-DasnqQ4p.js","assets/presente-rPVDIUVR.js","assets/printer-BQlBLVtf.js","assets/rascunho-CU9bOADS.js","assets/regras-0mciDAUX.js","assets/regras-do-pedido-CzXTtk11.js","assets/regras-duUIOFOV.js","assets/remedios-ColipOB_.js","assets/renovacao-A64lrIaG.js","assets/resumo-D2NALSTU.js","assets/rotate-ccw-uK7Qp7D1.js","assets/saude-B1J61NLe.js","assets/search-uS5eDnhl.js","assets/search-x-C_xkETFz.js","assets/servidor-BvvFRu6P.js","assets/servidor-CBReli8E.js","assets/servidor-DW3Pih38.js","assets/sessao-DChj-TZo.js","assets/share-2-B2aQhzY5.js","assets/share-D2voAgEH.js","assets/shield-check-BXz34kDK.js","assets/situacao-Duh8mrzp.js","assets/smartphone-b2W2po6T.js","assets/src-DrkANii7.js","assets/stethoscope-D3Asj8N4.js","assets/supabaseSus-UkgI8jIh.js","assets/tag-6DCh4pRJ.js","assets/tipos-BjnhuzXN.js","assets/transicao-CCMgcuKh.js","assets/trash-COMFQCqO.js","assets/ufs-CNOcWzD_.js","assets/upload-DgA8nldb.js","assets/user-plus-CNv7wiT-.js","assets/x-DHMhLniy.js"];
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
