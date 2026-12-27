// Generado al compilar. No editar.
const CACHE = "rancho-dd0b05d616f92877";
const ARCHIVOS = ["./assets/index-C_v7vWFF.css","./assets/index-xVfqQeLc.js","./assets/jersey-10-latin-400-normal-DsSZal0O.woff2","./assets/jersey-15-latin-400-normal-aNWaXnCO.woff2","./assets/jersey-20-latin-400-normal-V6SAKmc9.woff2","./assets/jersey-25-latin-400-normal-DrH65_QU.woff2","./assets/lamina-L8AJ8ix9.png","./iconos/icono-180.png","./iconos/icono-192.png","./iconos/icono-512.png","./","./manifest.webmanifest"];

self.addEventListener('install', (evento) => {
  // 'reload' evita guardar una copia vieja de la caché HTTP.
  const pedidos = ARCHIVOS.map((ruta) => new Request(ruta, { cache: 'reload' }));
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(pedidos)));
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((claves) =>
        Promise.all(
          claves.filter((clave) => clave.startsWith('rancho-') && clave !== CACHE).map((clave) => caches.delete(clave)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return;
  const buscado = pedido.mode === 'navigate' ? './' : pedido;
  evento.respondWith(
    caches
      .open(CACHE)
      // ignoreVary: un "Vary: Origin" del servidor no debe impedir encontrar el archivo sin conexión.
      .then((cache) => cache.match(buscado, { ignoreVary: true }))
      .then((guardado) => guardado || fetch(pedido)),
  );
});
