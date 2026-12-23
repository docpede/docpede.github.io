// App do parceiro do Docpede · service worker (docpede.com.br/vendas/)
// Só serve para o aviso no celular do parceiro (src/vendas/avisos.ts). Não guarda NADA no
// aparelho: nem telas, nem respostas do servidor.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let aviso = {};
  try {
    aviso = e.data ? e.data.json() : {};
  } catch {
    aviso = {};
  }
  // só abre telas do próprio app do parceiro
  const caminho = typeof aviso.caminho === "string" && /^\/vendas\/[A-Za-z0-9/_?=&.-]*$/.test(aviso.caminho) ? aviso.caminho : "/vendas/";
  e.waitUntil(
    self.registration.showNotification(typeof aviso.titulo === "string" ? aviso.titulo.slice(0, 80) : "Docpede Parceiros", {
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
  const destino = new URL((e.notification.data && e.notification.data.url) || "/vendas/", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((janelas) => {
      for (const j of janelas) {
        if (new URL(j.url).pathname.startsWith("/vendas") && "focus" in j) {
          return j.focus().then((f) => (f && "navigate" in f ? f.navigate(destino) : undefined));
        }
      }
      return self.clients.openWindow(destino);
    }),
  );
});
