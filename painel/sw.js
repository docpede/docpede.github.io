// Painel do Docpede · service worker (docpede.com.br/painel/)
// Só serve para o aviso no celular da administração (chat ao vivo do site). Não guarda NADA no
// aparelho: nem telas, nem respostas do servidor, nem mensagens.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let aviso = {};
  try {
    aviso = e.data ? e.data.json() : {};
  } catch {
    aviso = {};
  }
  // só abre telas do próprio painel
  const caminho = typeof aviso.caminho === "string" && /^\/painel\/[A-Za-z0-9/_?=&.-]*$/.test(aviso.caminho) ? aviso.caminho : "/painel/?aba=aovivo";
  e.waitUntil(
    self.registration.showNotification(typeof aviso.titulo === "string" ? aviso.titulo.slice(0, 80) : "Chat do site", {
      body: typeof aviso.corpo === "string" ? aviso.corpo.slice(0, 120) : "",
      tag: typeof aviso.tag === "string" ? aviso.tag.slice(0, 80) : undefined,
      renotify: Boolean(aviso.tag),
      icon: "/app/icone-192.png",
      badge: "/app/icone-192.png",
      data: { url: caminho },
    }),
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const destino = new URL((e.notification.data && e.notification.data.url) || "/painel/", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((janelas) => {
      for (const j of janelas) {
        if (new URL(j.url).pathname.startsWith("/painel") && "focus" in j) {
          return j.focus().then((f) => (f && "navigate" in f ? f.navigate(destino) : undefined));
        }
      }
      return self.clients.openWindow(destino);
    }),
  );
});
