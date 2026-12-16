// Docpede · service worker
// Guarda no aparelho SÓ a casca do app (página inicial, código das telas, ícones e letras),
// para abrir rápido com internet ruim. Nunca guarda resposta do servidor, documento ou dado
// de saúde: tudo que vem do Supabase (outro endereço) passa direto, sem cópia.
//
// A cada versão nova, guarda de uma vez o código de TODAS as telas (a lista e a versão são escritas
// aqui pelo build, em vite.config.ts): o app abre na hora e sem internet, até numa tela ainda não visitada.
const VERSAO = "5578f46169e8";
const ARQUIVOS = ["assets/AreaDaEquipe-CasArxlK.js","assets/Avatar-CIyhMumY.js","assets/AvisoDeAtraso-Cdu7nAWR.js","assets/Baloes-ByymB7xu.js","assets/BioDoMedico-Dpye1Yx1.js","assets/BlocoConferir-BIJSzBtZ.js","assets/CaixaDePresente-CRjNkVUV.js","assets/Campo-DEHw4CLu.js","assets/CartaoDeAvisos-LTtYeh-I.js","assets/CartaoVisual-Bn38_1k0.js","assets/Contador-BtD84EC_.js","assets/EditorDeDias-yDnUf52R.js","assets/EquipeDaClinica-BJEL9c26.js","assets/Etapas-DVaANDp8.js","assets/FaixaDaSemana-7MBxSJMZ.js","assets/FichaDoPedido-X2IUMYKR.js","assets/Folha-DPZdi_4D.js","assets/FolhaDocumento-CXLk-jQe.js","assets/FormularioDaAnamnese-CAQRb7Oo.js","assets/Graficos-uHu_kHyj.js","assets/IconesDoMenu-BtZmhkD1.js","assets/InicioDoConsultorio-DUVMeaw_.js","assets/Interruptor-aZVkwh94.js","assets/IrParaOPainel-B3Lmc0bK.js","assets/LinkDireto-CFD7lB4y.js","assets/MolduraComFoto-C0_PS-lw.js","assets/MolduraPainel-ChaLnqqv.js","assets/PaginaAcompanhamento-CR42bJI3.js","assets/PaginaAcompanhar-BJOTMIlg.js","assets/PaginaAgenda--NkCVuhP.js","assets/PaginaAmostra-CavLsBKm.js","assets/PaginaAnamnese-BlRxVdRL.js","assets/PaginaAnamneseGeral-D1P4LoSV.js","assets/PaginaAssinar-aXTreJGj.js","assets/PaginaBio--sKUJEe3.js","assets/PaginaCadastro-5tZaAIdl.js","assets/PaginaCodigo-CjA-DwVB.js","assets/PaginaCompartilhados-oAxQlL0C.js","assets/PaginaConfiguracoes-TZe6MYwQ.js","assets/PaginaConvite-CAFMP-FR.js","assets/PaginaCriarConta-BKY_FwVV.js","assets/PaginaDoMemed-C86d_aHQ.js","assets/PaginaEntrar-C6qKfPd4.js","assets/PaginaEquipe-BfJ1n-OJ.js","assets/PaginaEsqueciSenha-4xqkP9qn.js","assets/PaginaExcluirConta-DQcUbxx2.js","assets/PaginaFarmacia-CspWvX9x.js","assets/PaginaHoje-BEjcnSdq.js","assets/PaginaImprimirFicha-C5KWQMxx.js","assets/PaginaImprimirRelatorio-vBfqnilw.js","assets/PaginaInicio-C7zcWftO.js","assets/PaginaInstalar-BqmcdsW3.js","assets/PaginaLocais-C_rs2uMX.js","assets/PaginaMarca-DZa2LgRf.js","assets/PaginaMeuCadastro-_k1McAjL.js","assets/PaginaMeusPedidos-COH11l8y.js","assets/PaginaModeloAnamnese-CV9XHw8E.js","assets/PaginaNatal-CQG5th-7.js","assets/PaginaNovaClinica-Ds1bRQJ7.js","assets/PaginaNovaEvolucao-QKRMJCMg.js","assets/PaginaNovaSenha-BmcrEaVr.js","assets/PaginaNovoPedido-Cfzq_E2e.js","assets/PaginaPaciente-BI-emvfX.js","assets/PaginaPacientes-DqiA8xNW.js","assets/PaginaPedido-Clk1vQrn.js","assets/PaginaPlano-DVE08-1z.js","assets/PaginaPrimeiroAcesso-CGq4XzRw.js","assets/PaginaQuadro-CgjXy4WI.js","assets/PaginaRecebimentos-Cg1VwK8B.js","assets/PaginaRelatorios-BWkVRbQk.js","assets/PaginaRespostas-B85nt-tx.js","assets/PaginaVisaoDaClinica-DgWps5YK.js","assets/Pix-BusOcSxY.js","assets/PlanoDaClinica-C75WjCti.js","assets/PrecoDoRemedio-H37Zy3e5.js","assets/Recorte-BS6qkedD.js","assets/Renovacoes-Dg6rtBD3.js","assets/SeletorDeArquivos-CbxmBdZq.js","assets/SeletorDeTema-CmjuLiyO.js","assets/agendarComOMedico-BMxTZQlk.js","assets/anamnese-CRAiF1Cy.js","assets/arrow-left-DOmy9d9s.js","assets/arrow-right-CMZ0d8pD.js","assets/arrow-up-DL7xS8B7.js","assets/arrow-up-right-DF7X-L4E.js","assets/badge-check-DVTjfHHq.js","assets/bell-ring-CbXiiVcv.js","assets/browser-CkiREuY8.js","assets/building-complex-CkJg8Bic.js","assets/busca-CMcme3P8.js","assets/cadastroDaClinica-CSasRDaQ.js","assets/cadastroNovo-Di-WfjFY.js","assets/cadeado-CZLxG_Yp.js","assets/calendar-check-2-Cl8kQpsY.js","assets/calendar-plus-bPeV5Llv.js","assets/caminhoNeutro-Z5VSKYoc.js","assets/check-jdtOXEYA.js","assets/chevron-right-5N8TN6GE.js","assets/clipboard-list-gbHK8Qhc.js","assets/clock-oUpBfQyN.js","assets/cnpj-C8Tr4Uir.js","assets/compartilhar-C3z2nlut.js","assets/consultas-1KPVIyat.js","assets/consultorio-CuRUwFVJ.js","assets/consultorio-oRSmX1A8.js","assets/convite-CEX8SGb7.js","assets/copy-DTejxcFX.js","assets/cores-sugeridas-Ckfm-UUG.js","assets/credit-card-C3Gqbd4F.js","assets/dados-B8eE26gJ.js","assets/dados-B92jLtam.js","assets/dados-BImQQZNz.js","assets/dados-BxZVOrtm.js","assets/dados-CZug502I.js","assets/dados-DpAqu_g-.js","assets/dados-g4gplw6y.js","assets/dados-gz5sK62j.js","assets/datas-DG_PvKHU.js","assets/datas-DWXhT08H.js","assets/doSite-COflzA9t.js","assets/documentos-CeBElArQ.js","assets/documentosDoAparelho-CPzTkWm_.js","assets/download-DQTW60Qa.js","assets/endereco-xZKDMVtg.js","assets/entrarCom-k8nqrGRr.js","assets/erros-CIgPVkxQ.js","assets/exportar-C2K5avYT.js","assets/exportar-uF8SiLDT.js","assets/external-link-CAY40DIu.js","assets/eye-off-D16SEA_1.js","assets/faceId-CVtr3-MS.js","assets/farmaciaPerto-DA_PLTq3.js","assets/ficha-C7xIRPcV.js","assets/file-spreadsheet-g9x4xb2E.js","assets/file-text-BQCUMWM5.js","assets/flask-conical-DXqdYhIX.js","assets/formatos-Chb1Y8k5.js","assets/formatos-CoPo7Df0.js","assets/formulario-CIeAI9P5.js","assets/foto-entrar-D6SMtD8g.webp","assets/gift-D2WpnT8n.js","assets/guardas-CJ3hi63l.js","assets/hoje-o2UoSMqb.js","assets/image-KI6lzF3k.js","assets/imagem-Cw0ri5E6.js","assets/imagens-Bp3ctOEu.js","assets/inbox-DRz3O3fJ.js","assets/index-B2h9AqRQ.css","assets/index-ZURFAqsm.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/lerReceita-DoQV_C08.js","assets/licenca-D-XiiFo6.js","assets/link-YoCSbMpJ.js","assets/link-horizontal-BkUeDhAv.js","assets/linkDoPaciente-BLyklMFh.js","assets/lock-CY0_DzZf.js","assets/lock-keyhole-BVGjSYBx.js","assets/map-pin-D2hB1U7X.js","assets/message-circle-uN6VuyCE.js","assets/minus-Doayynas.js","assets/modulo-CaogXmx_.js","assets/origem-B2q1Y_YV.js","assets/pecas-Cr7gmHRd.js","assets/pedirConferenciaDeCpf-BUKn9bS7.js","assets/pen-line-CJNGymRv.js","assets/pencil-BDBlvMSG.js","assets/perguntas-Bhsod3Fp.js","assets/phone-D23CDDzi.js","assets/pill-Dzf434bT.js","assets/planos-CYwG7Yzd.js","assets/plus-o9NdLtWU.js","assets/precos-DasnqQ4p.js","assets/presente-D4r7zoa4.js","assets/printer-MCSYj9c-.js","assets/qrcode-CtQ9aPgM.js","assets/rascunho-B7n2FfaB.js","assets/regras-Bdm1gKNt.js","assets/regras-BotY0Qt9.js","assets/regras-CLcJb_Mi.js","assets/regras-do-pedido-pfW-qKJ0.js","assets/remedios-Bztr8s8e.js","assets/renovacao-BJB3sn41.js","assets/resumo-CQQ5JJGy.js","assets/rotate-ccw-BhHqyO0i.js","assets/saude-BmaKjp_w.js","assets/search-CJRLYkDX.js","assets/search-x-Ch3E2h22.js","assets/servidor-CFDDwa6E.js","assets/servidor-DRdAP4WM.js","assets/servidor-nZ4LOeul.js","assets/sessao-BwUDGe_Y.js","assets/share-2-D7C810vE.js","assets/share-C9ge-1Vv.js","assets/shield-check-D34yJDch.js","assets/situacao-Bq3up1aL.js","assets/sliders-horizontal-CmCWePZ4.js","assets/smartphone-DFqPM5ZQ.js","assets/src-Cqjny4et.js","assets/star-_C2S4rxy.js","assets/stethoscope-C8Zs2tBd.js","assets/store-Drh3zN5R.js","assets/supabase-Bfq9DPGd.js","assets/tag-BtcsIO-g.js","assets/tipos-BjnhuzXN.js","assets/transicao-BRnCrqzk.js","assets/trash-BiNOA5pI.js","assets/ufs-CNOcWzD_.js","assets/upload-RwHJgCNJ.js","assets/useLocais-NZi_kxfP.js","assets/user-plus-CGS4O4v1.js","assets/x-Da8N20bq.js","assets/xlsx-Cq9cFSVh.js"];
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
