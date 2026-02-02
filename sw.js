const CACHE_NAME = 'azkar-app-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  // لاحظ: الروابط الخارجية مثل esm.sh و tailwind سيتم تخزينها ديناميكياً عند زيارتها لأول مرة
];

// 1. تثبيت Service Worker وتخزين الملفات الأساسية
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 2. تفعيل وحذف الكاش القديم إذا وجد
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// 3. استراتيجية الشبكة: حاول الاتصال بالإنترنت أولاً، إذا فشل، استخدم الكاش
// (Network First, falling back to Cache)
// هذا يضمن أن القرآن يتم تحميله وتحديثه، وإذا انقطع النت يتم جلبه من الذاكرة
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // تحقق مما إذا كانت الاستجابة صالحة
        if (!response || response.status !== 200 || response.type !== 'basic' && response.type !== 'cors' && response.type !== 'opaque') {
          return response;
        }

        // انسخ الاستجابة لتخزينها في الكاش
        const responseToCache = response.clone();

        caches.open(CACHE_NAME).then((cache) => {
          // تخزين الطلب (سواء كان ملفات، خطوط، أو بيانات API للقرآن)
          cache.put(event.request, responseToCache);
        });

        return response;
      })
      .catch(() => {
        // في حالة عدم وجود إنترنت، ارجع للملف المخزن
        return caches.match(event.request);
      })
  );
});