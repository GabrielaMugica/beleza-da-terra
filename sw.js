/* ============================================================
   SERVICE WORKER — o "motor" do app instalável (PWA)
   ------------------------------------------------------------
   O que ele faz, em português simples:
   * Guarda uma cópia dos arquivos do site (HTML, CSS, JS,
     logo e ícones) no celular da cliente. Assim o app abre
     rápido e a parte visual funciona até sem internet.
   * Login e cartão fidelidade NUNCA passam por aqui: tudo que
     vai para o Supabase busca direto na rede, para os dados
     estarem sempre atualizados e seguros.

   Quando você mudar o site e quiser que todo mundo receba a
   versão nova, troque o número da versão abaixo (v2 -> v3).
   ============================================================ */
const CACHE = 'beleza-da-terra-v2';

/* Arquivos essenciais do site (o "app shell").
   Caminhos relativos (sem barra no começo) para funcionar
   tanto no GitHub Pages (/beleza-da-terra/) quanto local. */
const ESSENCIAIS = [
  '.',
  'index.html',
  'style.css',
  'script.js',
  'conta.js',
  'manifest.webmanifest',
  'fotos/logo.png',
  'fotos/icon-192.png',
  'fotos/icon-512.png'
];

/* Instalação: baixa e guarda os arquivos essenciais */
self.addEventListener('install', evento => {
  evento.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ESSENCIAIS))
      .then(() => self.skipWaiting()) // ativa a versão nova sem esperar
  );
});

/* Ativação: apaga caches de versões antigas */
self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(
        nomes.filter(nome => nome !== CACHE).map(nome => caches.delete(nome))
      ))
      .then(() => self.clients.claim())
  );
});

/* Cada pedido que a página faz passa por aqui */
self.addEventListener('fetch', evento => {
  const url = new URL(evento.request.url);

  /* Regra de ouro: Supabase e pedidos que não são GET
     (login, carimbos...) vão direto para a rede, sem cache. */
  if (evento.request.method !== 'GET' || url.hostname.endsWith('.supabase.co')) {
    return; // não chama respondWith = o navegador busca na rede
  }

  /* Página (HTML): tenta a rede primeiro, para as atualizações
     do site aparecerem logo. Sem internet, usa a cópia guardada. */
  if (evento.request.mode === 'navigate') {
    evento.respondWith(
      fetch(evento.request)
        .then(resposta => {
          const copia = resposta.clone();
          caches.open(CACHE).then(cache => cache.put('index.html', copia));
          return resposta;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  /* CSS, JS e fotos: usa a cópia guardada na hora (rápido!) e,
     ao mesmo tempo, busca a versão nova na rede para a próxima
     visita. Isso se chama "stale-while-revalidate". */
  evento.respondWith(
    caches.match(evento.request).then(guardado => {
      const daRede = fetch(evento.request)
        .then(resposta => {
          if (resposta.ok && url.origin === location.origin) {
            const copia = resposta.clone();
            caches.open(CACHE).then(cache => cache.put(evento.request, copia));
          }
          return resposta;
        })
        .catch(() => guardado); // sem internet: fica com a cópia
      return guardado || daRede;
    })
  );
});
