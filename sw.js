// Generado al compilar. No editar.
const CACHE = "rancho-9a6835de17c2bdde";
const ARCHIVOS = ["./assets/index-BGRA5Kkk.js","./assets/index-DnClRz1y.css","./assets/index.esm-BpJwXU3W.js","./assets/index.esm-CgwTGUp6.js","./assets/index.esm-DGb473wC.js","./assets/index.esm-DYNKXAEc.js","./assets/jersey-10-latin-400-normal-DsSZal0O.woff2","./assets/jersey-15-latin-400-normal-aNWaXnCO.woff2","./assets/jersey-20-latin-400-normal-V6SAKmc9.woff2","./assets/jersey-25-latin-400-normal-DrH65_QU.woff2","./assets/lamina-DNCYjnJI.png","./iconos/icono-180.png","./iconos/icono-192.png","./iconos/icono-512.png","./","./manifest.webmanifest"];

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
