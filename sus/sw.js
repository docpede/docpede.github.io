// Docpede SUS · service worker (docpede.com.br/sus/)
// Só recebe o aviso no celular. Não guarda nada no aparelho: nem a casca, nem resposta do servidor.
// O texto do aviso é sempre o neutro ("Seu pedido foi atualizado" + protocolo).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let aviso = {};
  try {
    aviso = e.data ? e.data.json() : {};
  } catch {
    aviso = {};
  }
  const titulo = typeof aviso.titulo === "string" ? aviso.titulo.slice(0, 60) : "Docpede SUS";
  const texto = typeof aviso.texto === "string" ? aviso.texto.slice(0, 120) : "Seu pedido foi atualizado.";
  const caminho = typeof aviso.caminho === "string" && /^\/sus\/[a-z0-9/_-]*$/i.test(aviso.caminho) ? aviso.caminho : "/sus/meus-pedidos";
  e.waitUntil(self.registration.showNotification(titulo, { body: texto, icon: "/app/icone-192.png", badge: "/app/icone-192.png", data: { url: caminho } }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const destino = new URL((e.notification.data && e.notification.data.url) || "/sus/meus-pedidos", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((janelas) => {
      for (const j of janelas) {
        if (new URL(j.url).pathname.startsWith("/sus/") && "focus" in j) return j.focus().then((f) => (f && "navigate" in f ? f.navigate(destino) : undefined));
      }
      return self.clients.openWindow(destino);
    }),
  );
});
