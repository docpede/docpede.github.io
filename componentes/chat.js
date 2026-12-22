// Chat ao vivo do Docpede (no lugar do botão do WhatsApp).
//
// - Pega o botão flutuante (#chat-bt) e todo elemento com data-chat: o toque abre o chat em vez do WhatsApp.
//   Sem JavaScript, o link do WhatsApp continua funcionando.
// - data-chat-texto="..." já deixa a mensagem escrita (ex.: "Quero agendar uma demonstração").
// - Avisa a equipe que tem alguém no site (presença a cada 20 s com a aba visível; "interesse" depois de
//   30 s, ao chegar nos preços ou ao abrir o chat). A equipe recebe aviso no celular.
// - A equipe pode abordar quem ainda não escreveu: a presença diz que já existe conversa e a mensagem da
//   equipe aparece num balão ao lado do botão (toque abre o chat; × fecha).
// - No aparelho fica só uma chave aleatória (localStorage "docpede:chat"); no servidor ela vira hash.
//   Nada de IP, nada de cookie. As mensagens não ficam guardadas no aparelho.
// - Dentro do sistema (window.docpedeChatNoSistema, src/testar/chatDoMedico.ts), só carrega para o médico que
//   confirmou o CRM: a conversa já nasce com "Dra. Mariana" e a primeira mensagem. Fora das telas do
//   Testar grátis ele fica parado.
// Servidor: funções publico_chat_* do Supabase (docpede/app, src/aovivo/README.md).
(function () {
  "use strict";
  if (window.__docpedeChat) return;
  window.__docpedeChat = true;

  var URL_SUPABASE = "https://fxparoevvldavlipakrt.supabase.co";
  var CHAVE_PUBLICA = "sb_publishable_MlIUd61FxEOAw-HMwV97Kg_FupMXIFz";
  var CHAVE_LOCAL = "docpede:chat";

  function chave() {
    var k = null;
    try {
      k = localStorage.getItem(CHAVE_LOCAL);
    } catch (e) {}
    if (!k || !/^[A-Za-z0-9_-]{32,80}$/.test(k)) {
      var bytes = new Uint8Array(24);
      crypto.getRandomValues(bytes);
      k = Array.prototype.map.call(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      try {
        localStorage.setItem(CHAVE_LOCAL, k);
      } catch (e) {}
    }
    return k;
  }

  // de onde veio (a mesma origem que o cadastro do médico leva)
  function origem() {
    var o = {};
    try {
      var guardada = JSON.parse(localStorage.getItem("docpede:origem") || "null");
      if (guardada && typeof guardada === "object") o = guardada;
    } catch (e) {}
    var p = new URLSearchParams(location.search);
    [["utm_source", "fonte"], ["utm_medium", "meio"], ["utm_campaign", "campanha"]].forEach(function (par) {
      if (p.get(par[0])) o[par[1]] = p.get(par[0]);
    });
    if (!o.site_anterior && document.referrer) {
      try {
        var r = new URL(document.referrer);
        if (r.host !== location.host) o.site_anterior = r.host;
      } catch (e) {}
    }
    return o;
  }

  function rpc(nome, args) {
    return fetch(URL_SUPABASE + "/rest/v1/rpc/" + nome, {
      method: "POST",
      headers: { "content-type": "application/json", apikey: CHAVE_PUBLICA, authorization: "Bearer " + CHAVE_PUBLICA },
      body: JSON.stringify(args),
      keepalive: nome === "publico_chat_presenca",
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (corpo) {
        if (!r.ok) throw new Error((corpo && corpo.message) || "Não conseguimos falar com o servidor. Tente de novo.");
        return corpo;
      });
    });
  }

  var K = chave();
  var NO_SISTEMA = window.docpedeChatNoSistema === true;
  var PAGINA = location.pathname + (location.hash && location.hash.length < 40 ? location.hash : "");
  // no sistema, a tela muda sem recarregar: vale só enquanto é o Testar grátis
  function aqui() { return !NO_SISTEMA || /^\/app\/testar-gratis(\/|$)/.test(location.pathname); }
  function pagina() { return NO_SISTEMA ? location.pathname : PAGINA; }
  var estado = {
    aberto: false,
    contatoMedido: false,
    mensagens: [],
    ultima: null,
    identificado: false,
    online: false,
    espera: 120,
    temConversa: false,
    nome: null,
    pediuContato: false,
    dispensouDepoisDe: null,
    interesse: false,
    naoLidas: 0,
  };

  // ── Visual ───────────────────────────────────────────────────────────────────────
  var css =
    ".dpc-painel{box-sizing:border-box;margin:0;padding:0;position:fixed;z-index:70;right:max(16px,env(safe-area-inset-right));bottom:calc(84px + env(safe-area-inset-bottom));width:380px;max-width:calc(100vw - 32px);height:min(620px,calc(100dvh - 120px));display:flex;flex-direction:column;background:#fff;color:#0E1A14;border:1px solid #E3ECE7;border-radius:32px;box-shadow:0 24px 60px -24px rgba(14,26,20,.35);overflow:hidden;font:400 16px/1.45 'Manrope',ui-sans-serif,system-ui,sans-serif;opacity:0;transform:translateY(12px);transition:opacity .18s ease,transform .18s ease}" +
    ".dpc-painel[hidden]{display:none}.dpc-painel.dpc-visivel{opacity:1;transform:none}" +
    "@media (max-width:600px){.dpc-painel{left:0;right:0;bottom:0;width:100%;max-width:none;height:min(88dvh,100dvh);border-radius:32px 32px 0 0;padding-bottom:env(safe-area-inset-bottom)}}" +
    "@media (prefers-reduced-motion:reduce){.dpc-painel{transition:none}}" +
    ".dpc-topo{display:flex;align-items:center;gap:12px;padding:16px 16px 12px 20px;border-bottom:1px solid #E3ECE7;background:linear-gradient(135deg,#F4FCF8 0%,#DDF6EA 45%,#EEF9F6 70%,#F7FBFF 100%)}" +
    ".dpc-topo b{display:block;font-size:17px}.dpc-topo small{display:flex;align-items:center;gap:6px;color:#5B6B63;font-size:14px}" +
    ".dpc-ponto{width:8px;height:8px;border-radius:50%;background:#B8C4BE;flex:none}.dpc-ponto.dpc-on{background:#0BA360}" +
    ".dpc-fechar{margin-left:auto;width:48px;height:48px;border:0;border-radius:50%;background:transparent;color:#0E1A14;font-size:26px;line-height:1;cursor:pointer}" +
    ".dpc-fechar:hover{background:rgba(14,26,20,.06)}" +
    ".dpc-lista{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:8px;background:#FAFCFB;overscroll-behavior:contain}" +
    ".dpc-m{max-width:85%;padding:10px 14px;border-radius:22px;white-space:pre-wrap;word-wrap:break-word}" +
    ".dpc-m.dpc-eu{align-self:flex-end;background:#0BA360;color:#fff;border-bottom-right-radius:8px}" +
    // os tiques como no WhatsApp: um (não chegou), dois (chegou), dois azuis (a equipe viu)
    ".dpc-tq{display:inline-flex;vertical-align:-3px;margin-left:6px;color:rgba(255,255,255,.72)}.dpc-tq svg{width:16px;height:16px}.dpc-tq.dpc-lida{color:#a8e3ff}" +
    ".dpc-m.dpc-equipe{align-self:flex-start;background:#fff;border:1px solid #E3ECE7;border-bottom-left-radius:8px}" +
    ".dpc-s{align-self:center;text-align:center;color:#5B6B63;font-size:13px;max-width:92%}" +
    ".dpc-ficha{display:flex;flex-direction:column;gap:8px;padding:14px;border:1px solid #E3ECE7;border-radius:24px;background:#fff}" +
    ".dpc-ficha p{margin:0;font-size:15px}.dpc-ficha input{min-height:48px;padding:0 14px;border:1px solid #E3ECE7;border-radius:16px;font:inherit;font-size:16px;color:#0E1A14;background:#fff}" +
    ".dpc-linha{display:flex;gap:8px;flex-wrap:wrap}" +
    ".dpc-bt{min-height:48px;padding:0 18px;border:0;border-radius:999px;background:#0BA360;color:#fff;font-weight:700;font-size:15px;line-height:1;font-family:inherit;cursor:pointer}.dpc-bt:hover{background:#078A50}" +
    ".dpc-bt.dpc-claro{background:transparent;color:#05603A}" +
    ".dpc-erro{margin:0 16px 8px;padding:10px 14px;border-radius:16px;background:#FEF3F2;color:#B42318;font-size:14px}" +
    ".dpc-rodape{display:flex;gap:8px;align-items:flex-end;padding:12px;border-top:1px solid #E3ECE7;background:#fff}" +
    ".dpc-rodape textarea{flex:1;min-height:48px;max-height:140px;resize:none;padding:12px 16px;border:1px solid #E3ECE7;border-radius:24px;font:inherit;font-size:16px;color:#0E1A14;background:#fff;outline:none}" +
    ".dpc-rodape textarea:focus,.dpc-ficha input:focus{border-color:#0BA360}" +
    ".dpc-enviar{width:48px;height:48px;flex:none;border:0;border-radius:50%;background:#0BA360;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".dpc-enviar:disabled{opacity:.5}.dpc-enviar svg{width:22px;height:22px}" +
    ".dpc-nota{padding:0 16px 10px;background:#fff;color:#5B6B63;font-size:12px}.dpc-nota a{color:#05603A}" +
    ".dpc-teclado .dpc-nota{display:none}.dpc-painel.dpc-teclado{padding-bottom:0}" +
    ".dpc-selo[hidden]{display:none!important}.dpc-selo{display:block;position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#DC1F26;color:#fff;font:700 13px/22px 'Manrope',system-ui,sans-serif;text-align:center}" +
    ".chat-bt{position:fixed}.chat-bt .dpc-on-bt{display:block!important;position:absolute;left:10px;top:8px;width:10px;height:10px;border-radius:50%;background:#7CF0B5;box-shadow:0 0 0 2px #077A47}" +
    ".dpc-balao[hidden]{display:none}.dpc-balao{box-sizing:border-box;position:fixed;z-index:65;right:max(16px,env(safe-area-inset-right));bottom:calc(80px + env(safe-area-inset-bottom));width:300px;max-width:calc(100vw - 32px);display:flex;align-items:flex-start;gap:4px;padding:6px 6px 6px 0;background:#fff;color:#0E1A14;border:1px solid #E3ECE7;border-radius:24px 24px 8px 24px;box-shadow:0 18px 40px -20px rgba(14,26,20,.4);font:400 15px/1.4 'Manrope',ui-sans-serif,system-ui,sans-serif;animation:dpc-sobe .2s ease}" +
    ".dpc-balao-texto{flex:1;min-height:48px;margin:0;padding:8px 4px 8px 16px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;display:block}" +
    ".dpc-balao-texto b{display:block;font-size:13px;color:#05603A}" +
    ".dpc-balao-texto span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
    ".dpc-balao-x{width:40px;height:40px;flex:none;border:0;border-radius:50%;background:transparent;color:#5B6B63;font-size:22px;line-height:1;cursor:pointer}.dpc-balao-x:hover{background:rgba(14,26,20,.06)}" +
    "@keyframes dpc-sobe{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.dpc-balao{animation:none}}" +
    // quem da equipe escreveu ("Felipe | Comercial", com a foto) e as fotos de quem está online, no topo
    ".dpc-quem{align-self:flex-start;display:flex;align-items:center;gap:6px;margin:8px 0 -4px 2px;font-size:12.5px;font-weight:600;color:#0E1A14}.dpc-quem span{font-weight:500;color:#5B6B63}" +
    ".dpc-av{box-sizing:border-box;width:22px;height:22px;flex:none;border-radius:50%;object-fit:cover;background:#E8F8F0;color:#05603A;display:inline-flex;align-items:center;justify-content:center;font:700 11px/1 'Manrope',system-ui,sans-serif}" +
    ".dpc-fotos[hidden]{display:none}.dpc-fotos{display:flex;flex:none}.dpc-fotos .dpc-av{width:36px;height:36px;font-size:15px;border:2px solid #fff}.dpc-fotos .dpc-av+.dpc-av{margin-left:-12px}" +
    "@media print{.dpc-painel,.dpc-balao{display:none!important}}";
  var estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  var ICONE_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z"/></svg>';
  var ICONE_ENVIAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';

  var painel = document.createElement("div");
  painel.className = "dpc-painel";
  painel.hidden = true;
  painel.setAttribute("role", "dialog");
  painel.setAttribute("aria-label", "Chat com o Docpede");
  painel.innerHTML =
    '<div class="dpc-topo"><div class="dpc-fotos" hidden></div><div><b>Fale com o Docpede</b><small><span class="dpc-ponto"></span><span class="dpc-status">Respondemos em poucos minutos</span></small></div>' +
    '<button type="button" class="dpc-fechar" aria-label="Fechar o chat">×</button></div>' +
    '<div class="dpc-lista" aria-live="polite"></div>' +
    '<p class="dpc-erro" hidden></p>' +
    '<form class="dpc-rodape"><textarea rows="1" maxlength="2000" placeholder="Escreva sua mensagem" aria-label="Sua mensagem" enterkeyhint="send"></textarea>' +
    '<button type="submit" class="dpc-enviar" aria-label="Enviar">' + ICONE_ENVIAR + "</button></form>" +
    '<p class="dpc-nota">Para médicos, secretárias e clínicas. Receita e atestado se pedem pelo link do seu médico. <a href="/privacidade/">Privacidade</a></p>';
  document.body.appendChild(painel);

  var lista = painel.querySelector(".dpc-lista");
  var erroEl = painel.querySelector(".dpc-erro");
  var form = painel.querySelector(".dpc-rodape");
  var caixa = form.querySelector("textarea");
  var botaoEnviar = form.querySelector(".dpc-enviar");
  var status = painel.querySelector(".dpc-status");
  var ponto = painel.querySelector(".dpc-ponto");
  var fotos = painel.querySelector(".dpc-fotos");

  // a foto de quem atende fica numa pasta pública do Docpede; sem foto, a inicial do nome
  function avatar(a) {
    if (a && a.foto) {
      var img = document.createElement("img");
      img.className = "dpc-av";
      img.alt = "";
      img.src = URL_SUPABASE + "/storage/v1/object/public/atendentes/" + a.foto;
      return img;
    }
    return el("span", "dpc-av", ((a && a.nome) || "D").charAt(0).toUpperCase());
  }
  // "Felipe | Comercial" em cima da primeira mensagem de cada pessoa da equipe
  function nomeDeQuem(a) {
    var q = el("div", "dpc-quem");
    q.appendChild(avatar(a));
    q.appendChild(document.createTextNode(a.nome));
    q.appendChild(el("span", null, "| " + a.cargo));
    return q;
  }
  var fotosVistas = "";
  function mostrarEquipe(lista) {
    var chave = JSON.stringify(lista || []);
    if (chave === fotosVistas) return;
    fotosVistas = chave;
    fotos.innerHTML = "";
    (lista || []).forEach(function (a) { fotos.appendChild(avatar(a)); });
    fotos.hidden = !(lista && lista.length);
    if (lista && lista.length) fotos.setAttribute("aria-label", "Online agora: " + lista.map(function (a) { return a.nome; }).join(", "));
  }

  // balão: a mensagem da equipe aparece ao lado do botão quando o chat está fechado (equipe abordou ou respondeu)
  var balao = document.createElement("div");
  balao.className = "dpc-balao";
  balao.hidden = true;
  balao.setAttribute("role", "status");
  balao.innerHTML = '<button type="button" class="dpc-balao-texto"><b>Docpede</b><span></span></button><button type="button" class="dpc-balao-x" aria-label="Fechar a mensagem">×</button>';
  // no sistema, embaixo fica o botão principal de cada pergunta: o balão da equipe desce do topo
  if (NO_SISTEMA) {
    balao.style.bottom = "auto";
    balao.style.top = "calc(76px + env(safe-area-inset-top))";
  }
  document.body.appendChild(balao);
  var balaoTexto = balao.querySelector(".dpc-balao-texto span");
  var balaoQuem = balao.querySelector(".dpc-balao-texto b");
  var balaoVisto = null;

  var botao = document.getElementById("chat-bt");
  var selo = document.createElement("b");
  selo.className = "dpc-selo";
  selo.hidden = true;
  if (botao) {
    botao.innerHTML = ICONE_CHAT + "<span>Fale com a gente</span>";
    botao.setAttribute("aria-label", "Abrir o chat com o Docpede");
    botao.removeAttribute("target");
    botao.appendChild(selo);
  }

  function mostrarErro(t) {
    erroEl.textContent = t || "";
    erroEl.hidden = !t;
  }

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // O quadro de nome e WhatsApp é feito uma vez só e nunca é apagado e refeito enquanto aparece:
  // a conversa é lida a cada 3 s e, se ele fosse refeito, o campo em que a pessoa digita sumiria
  // junto com o que ela escreveu (no celular, o teclado fechava no meio do nome).
  var ficha = null;
  var fichaTexto = null;

  function fichaDeContato() {
    var f = el("form", "dpc-ficha");
    fichaTexto = el("p");
    f.appendChild(fichaTexto);
    var nome = el("input");
    nome.name = "nome";
    nome.type = "text";
    nome.autocomplete = "name";
    nome.autocapitalize = "words";
    nome.maxLength = 120;
    nome.placeholder = "Seu nome";
    nome.setAttribute("aria-label", "Seu nome");
    nome.setAttribute("enterkeyhint", "next");
    nome.required = true;
    // quem confirmou o CRM já tem nome na conversa: só falta o WhatsApp
    if (estado.nome) {
      nome.value = estado.nome;
      nome.hidden = true;
      nome.style.display = "none";
    }
    var zap = el("input");
    zap.name = "whatsapp";
    zap.type = "tel";
    zap.inputMode = "tel";
    zap.autocomplete = "tel";
    zap.maxLength = 30;
    zap.placeholder = "WhatsApp com DDD";
    zap.setAttribute("aria-label", "Seu WhatsApp com DDD");
    zap.setAttribute("enterkeyhint", "done");
    zap.required = true;
    // Enter no nome passa para o WhatsApp em vez de mandar o quadro pela metade
    nome.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        zap.focus();
      }
    });
    var linha = el("div", "dpc-linha");
    var ok = el("button", "dpc-bt", "Salvar");
    ok.type = "submit";
    var depois = el("button", "dpc-bt dpc-claro", "Agora não");
    depois.type = "button";
    depois.addEventListener("click", function () {
      estado.pediuContato = true;
      estado.dispensouDepoisDe = ultimaDoVisitante();
      tirarFicha();
    });
    linha.appendChild(ok);
    linha.appendChild(depois);
    f.appendChild(nome);
    f.appendChild(zap);
    f.appendChild(linha);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ok.disabled) return;
      ok.disabled = true;
      rpc("publico_chat_identificar", { _chave: K, _nome: nome.value, _whatsapp: zap.value })
        .then(function (r) {
          mostrarErro("");
          estado.pediuContato = true;
          if (document.activeElement && f.contains(document.activeElement)) document.activeElement.blur();
          receber(r, true);
        })
        .catch(function (err) {
          ok.disabled = false;
          mostrarErro(err.message);
        });
    });
    return f;
  }

  function tirarFicha() {
    if (ficha) ficha.remove();
    ficha = null;
    fichaTexto = null;
  }

  // ── Tiques ────────────────────────────────────────────────────────────────────────
  var SVG_UM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var SVG_DOIS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>';
  function estadoDoTique(m) {
    var r = estado.recibos;
    var t = Date.parse(m.em);
    if (r && r.leu_em && Date.parse(r.leu_em) >= t) return "lida";
    if (r && r.recebeu_em && Date.parse(r.recebeu_em) >= t) return "entregue";
    return "enviada";
  }
  function atualizarTiques() {
    desenhadas.forEach(function (d) {
      if (!d.tique) return;
      var e = estadoDoTique(d.m);
      if (d.tique.getAttribute("data-estado") === e) return;
      d.tique.setAttribute("data-estado", e);
      d.tique.className = "dpc-tq" + (e === "lida" ? " dpc-lida" : "");
      d.tique.innerHTML = e === "enviada" ? SVG_UM : SVG_DOIS;
      d.tique.setAttribute("aria-label", e === "lida" ? "Vista" : e === "entregue" ? "Entregue" : "Enviada");
      d.tique.setAttribute("role", "img");
    });
  }

  function ultimaDoVisitante() {
    var u = null;
    estado.mensagens.forEach(function (m) { if (m.de === "visitante") u = m.id; });
    return u;
  }

  // Desenha só o que mudou: as mensagens novas entram antes do quadro de contato,
  // e o quadro (com o que a pessoa já digitou) fica onde está.
  var boasVindas = null;
  var desenhadas = [];

  function desenhar() {

    var mudou = false;
    // a conversa que já começou com mensagem nossa não precisa do "Oi!" de sempre
    if (boasVindas && boasVindas.parentNode && !desenhadas.length && estado.mensagens.length && estado.mensagens[0].de === "equipe") boasVindas.remove();
    if (!boasVindas && !(estado.mensagens.length && estado.mensagens[0].de === "equipe")) {
      boasVindas = el("div", "dpc-m dpc-equipe", "Oi! Aqui é do time do Docpede. Como podemos te ajudar?");
      lista.insertBefore(boasVindas, ficha);
      mudou = true;
    }
    var ids = estado.mensagens.map(function (m) { return m.id; });
    var mesmoComeco = desenhadas.length <= ids.length && desenhadas.every(function (d, i) { return d.id === ids[i]; });
    if (!mesmoComeco) {
      desenhadas.forEach(function (d) { d.no.remove(); if (d.quem) d.quem.remove(); });
      desenhadas = [];
      mudou = true;
    }
    estado.mensagens.slice(desenhadas.length).forEach(function (m) {
      var no = m.de === "sistema" ? el("p", "dpc-s", m.texto) : el("div", "dpc-m " + (m.de === "visitante" ? "dpc-eu" : "dpc-equipe"), m.texto);
      var antes = estado.mensagens[desenhadas.length - 1] || null; // a mensagem logo antes desta
      var quem = null;
      if (m.de === "equipe" && m.autor && !(antes && antes.de === "equipe" && antes.autor && antes.autor.nome === m.autor.nome)) {
        quem = nomeDeQuem(m.autor);
        lista.insertBefore(quem, ficha);
      }
      var tique = null;
      if (m.de === "visitante") {
        tique = el("span", "dpc-tq");
        no.appendChild(tique);
      }
      lista.insertBefore(no, ficha);
      desenhadas.push({ id: m.id, no: no, m: m, tique: tique, quem: quem });
      mudou = true;
    });

    var ultimaMinha = null;
    var respondida = false;
    estado.mensagens.forEach(function (m) {
      if (m.de === "visitante") {
        ultimaMinha = m;
        respondida = false;
      } else if (m.de === "equipe") respondida = true;
    });
    var explica = null;
    if (!estado.identificado && ultimaMinha) {
      var esperando = !respondida && Date.now() - Date.parse(ultimaMinha.em) > estado.espera * 1000;
      if (esperando && estado.dispensouDepoisDe !== ultimaMinha.id)
        explica = "Nossa equipe está um pouco ocupada. Deixe seu WhatsApp que respondemos por lá, sem você precisar ficar aqui.";
      else if (!estado.pediuContato && estado.mensagens.filter(function (m) { return m.de === "visitante"; }).length >= 2)
        explica = estado.nome ? "Para não perder a conversa, qual o seu WhatsApp?" : "Para não perder a conversa, qual o seu nome e WhatsApp?";
    }
    // Quem está digitando no quadro não perde o quadro, nem quando a equipe responde no meio.
    var digitando = ficha && ficha.contains(document.activeElement);
    if (!explica && ficha && !(digitando && !estado.identificado)) {
      tirarFicha();
    } else if (explica && !ficha) {
      ficha = fichaDeContato();
      fichaTexto.textContent = explica;
      lista.appendChild(ficha);
      mudou = true;
    } else if (explica && fichaTexto.textContent !== explica) {
      fichaTexto.textContent = explica;
    }
    atualizarTiques();
    // só desce a conversa quando chegou algo novo, e nunca enquanto a pessoa preenche o quadro
    if (mudou && !digitando) lista.scrollTop = lista.scrollHeight;
  }

  function mostrarOnline() {
    status.textContent = estado.online ? "Online agora" : "Respondemos em poucos minutos";
    ponto.classList.toggle("dpc-on", estado.online);
    if (botao) {
      var p = botao.querySelector(".dpc-on-bt");
      if (estado.online && !p) {
        p = el("i", "dpc-on-bt");
        botao.appendChild(p);
      } else if (!estado.online && p) p.remove();
    }
  }

  function receber(r, tudo) {
    if (!r || !Array.isArray(r.mensagens)) return;
    estado.online = Boolean(r.online);
    if (r.recibos) estado.recibos = r.recibos;
    if (Array.isArray(r.equipe_online)) mostrarEquipe(r.equipe_online);
    estado.identificado = Boolean(r.identificado);
    if (typeof r.espera_segundos === "number") estado.espera = r.espera_segundos;
    if (typeof r.nome === "string" && r.nome) estado.nome = r.nome;
    var novas = tudo ? r.mensagens : r.mensagens.filter(function (m) { return !estado.mensagens.some(function (a) { return a.id === m.id; }); });
    if (tudo) estado.mensagens = [];
    novas.forEach(function (m) {
      estado.mensagens.push(m);
      if (!estado.aberto && m.de === "equipe" && !tudo) estado.naoLidas++;
    });
    if (estado.mensagens.length) {
      estado.temConversa = true;
      estado.ultima = estado.mensagens[estado.mensagens.length - 1].em;
    }
    selo.hidden = !estado.naoLidas;
    selo.textContent = String(estado.naoLidas);
    // no sistema, a primeira mensagem (automática, sem autor) já aparece no cartão da tela, não no balão
    var daEquipe = novas.filter(function (m) { return m.de === "equipe" && !(NO_SISTEMA && !m.autor); });
    if (!estado.aberto && !tudo && daEquipe.length) {
      var ultimaDaEquipe = daEquipe[daEquipe.length - 1];
      if (ultimaDaEquipe.id !== balaoVisto) {
        balaoTexto.textContent = ultimaDaEquipe.texto;
        balaoQuem.textContent = ultimaDaEquipe.autor ? ultimaDaEquipe.autor.nome + " | " + ultimaDaEquipe.autor.cargo : "Docpede";
        balao.hidden = false;
      }
    }
    mostrarOnline();
    if (estado.aberto || tudo) desenhar();
  }

  function ler(tudo) {
    if (!aqui()) { balao.hidden = true; return Promise.resolve(); }
    // com o chat aberto na tela, a equipe vê os dois tiques azuis nas mensagens dela
    return rpc("publico_chat_ler", { _chave: K, _depois: tudo ? null : estado.ultima, _aberto: estado.aberto && document.visibilityState === "visible" })
      .then(function (r) { receber(r, tudo); })
      .catch(function () {});
  }

  // ── Presença ──────────────────────────────────────────────────────────────────────
  function presenca() {
    if (document.visibilityState !== "visible" || !aqui()) return;
    rpc("publico_chat_presenca", { _chave: K, _pagina: pagina(), _origem: origem(), _interesse: estado.interesse })
      .then(function (r) {
        estado.online = Boolean(r && r.online);
        mostrarOnline();
        // a equipe abordou quem ainda não tinha escrito: busca a mensagem e passa a acompanhar a conversa
        if (r && r.conversa && !estado.temConversa) {
          ler(false).then(function () {
            if (estado.temConversa && !estado.aberto) {
              clearInterval(relogio);
              relogio = setInterval(function () { if (document.visibilityState === "visible") ler(false); }, 15000);
            }
          });
        }
      })
      .catch(function () {});
  }
  function comInteresse() {
    if (estado.interesse) return;
    estado.interesse = true;
    presenca();
  }
  presenca();
  setInterval(presenca, 20000);
  setTimeout(comInteresse, 30000);
  document.addEventListener("visibilitychange", presenca);
  if ("IntersectionObserver" in window) {
    var olho = new IntersectionObserver(function (itens) {
      if (itens.some(function (i) { return i.isIntersecting; })) {
        comInteresse();
        olho.disconnect();
      }
    });
    document.querySelectorAll("#precos,#planos,[id*='preco'],[id*='plano']").forEach(function (e) { olho.observe(e); });
  }

  // ── Abrir, fechar, enviar ─────────────────────────────────────────────────────────
  // Medição (pixel da Meta, só com aceite): o chat avisa que abriu e que deixaram contato, nunca o conteúdo.
  function medir(nome) {
    try {
      if (!window.docpedeMeta) return;
      var b = new Uint8Array(8);
      crypto.getRandomValues(b);
      var id = nome + "-" + Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      window.docpedeMeta(nome, id);
    } catch (e) {}
  }

  var relogio = null;
  function abrir(texto) {
    comInteresse();
    if (!estado.contatoMedido) { estado.contatoMedido = true; medir("Contact"); }
    estado.aberto = true;
    estado.naoLidas = 0;
    selo.hidden = true;
    fecharBalao();
    painel.hidden = false;
    requestAnimationFrame(function () { painel.classList.add("dpc-visivel"); });
    if (texto && !caixa.value) caixa.value = texto;
    desenhar();
    ler(true);
    clearInterval(relogio);
    relogio = setInterval(function () {
      if (document.visibilityState === "visible") ler(false);
    }, 2000);
    setTimeout(function () { caixa.focus(); }, 50);
  }
  // Celular: o teclado não pode cobrir a caixa de escrever nem o quadro de contato. O chat fica do tamanho
  // da parte da tela que sobra acima do teclado (o iPhone não encolhe a página quando o teclado abre).
  var vv = window.visualViewport;
  function ajustarAoTeclado() {
    if (!vv || painel.hidden || !window.matchMedia("(max-width:600px)").matches) {
      painel.classList.remove("dpc-teclado");
      painel.style.height = "";
      painel.style.bottom = "";
      return;
    }
    var teclado = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    painel.classList.toggle("dpc-teclado", teclado >= 80);
    if (teclado < 80) {
      painel.style.height = "";
      painel.style.bottom = "";
      return;
    }
    painel.style.bottom = teclado + "px";
    painel.style.height = Math.max(240, vv.height - 8) + "px";
    var foco = document.activeElement;
    if (foco && painel.contains(foco) && foco.scrollIntoView && lista.contains(foco)) foco.scrollIntoView({ block: "nearest" });
  }
  if (vv) {
    vv.addEventListener("resize", ajustarAoTeclado);
    vv.addEventListener("scroll", ajustarAoTeclado);
  }
  painel.addEventListener("focusin", function () { setTimeout(ajustarAoTeclado, 300); });
  painel.addEventListener("focusout", function () { setTimeout(ajustarAoTeclado, 300); });

  function fechar() {
    estado.aberto = false;
    painel.classList.remove("dpc-visivel");
    clearInterval(relogio);
    relogio = setInterval(function () {
      if (estado.temConversa && document.visibilityState === "visible") ler(false);
    }, 15000);
    setTimeout(function () { if (!estado.aberto) painel.hidden = true; }, 180);
    if (botao) botao.focus();
  }

  function fecharBalao() {
    var m = estado.mensagens.filter(function (x) { return x.de === "equipe"; }).pop();
    balaoVisto = m ? m.id : null;
    balao.hidden = true;
  }
  balao.querySelector(".dpc-balao-texto").addEventListener("click", function () { abrir(""); });
  balao.querySelector(".dpc-balao-x").addEventListener("click", fecharBalao);

  painel.querySelector(".dpc-fechar").addEventListener("click", fechar);
  painel.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });
  function enviar(e) {
    if (e) e.preventDefault();
    var t = caixa.value.trim();
    // dois toques (ou Enter duas vezes) não mandam a mesma mensagem duas vezes
    if (!t || botaoEnviar.disabled) return;
    botaoEnviar.disabled = true;
    rpc("publico_chat_enviar", { _chave: K, _texto: t, _pagina: pagina(), _origem: origem() })
      .then(function (r) {
        caixa.value = "";
        caixa.style.height = "";
        mostrarErro("");
        receber(r, true);
      })
      .catch(function (err) {
        // o texto continua na caixa para tentar de novo
        mostrarErro(navigator.onLine === false ? "Você está sem internet. A mensagem continua aqui para enviar de novo." : err.message);
      })
      .then(function () { botaoEnviar.disabled = false; });
  }
  form.addEventListener("submit", enviar);
  caixa.addEventListener("keydown", function (e) {
    // no computador, Enter envia e Shift+Enter quebra a linha; no celular, o Enter do teclado quebra a linha
    if (e.key === "Enter" && !e.shiftKey && window.matchMedia("(hover: hover)").matches) enviar(e);
  });
  caixa.addEventListener("input", function () {
    caixa.style.height = "auto";
    caixa.style.height = Math.min(caixa.scrollHeight, 140) + "px";
  });

  function ligar(alvo) {
    alvo.addEventListener("click", function (e) {
      e.preventDefault();
      if (estado.aberto && alvo === botao) fechar();
      else abrir(alvo.getAttribute("data-chat-texto") || "");
    });
  }
  if (botao) ligar(botao);
  document.querySelectorAll("[data-chat]").forEach(ligar);
  window.docpedeChatAbrir = function (texto) { abrir(typeof texto === "string" ? texto : ""); };

  // quem já conversou: confere se a equipe respondeu enquanto estava fora
  ler(true).then(function () {
    if (estado.temConversa) relogio = setInterval(function () { if (document.visibilityState === "visible") ler(false); }, 15000);
  });
})();
