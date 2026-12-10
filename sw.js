const CACHE_NAME = 'sudoku-cache-v1';
const ASSETS = [
  '.',
  '.index.html',
  '.manifest.json'
];

 설치 단계 필요한 파일들을 캐시에 저장
self.addEventListener('install', (event) = {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) = {
      return cache.addAll(ASSETS);
    })
  );
});

 요청 단계 네트워크 대신 캐시된 파일 제공 (오프라인 작동)
self.addEventListener('fetch', (event) = {
  event.respondWith(
    caches.match(event.request).then((response) = {
      return response  fetch(event.request);
    })
  );
});
