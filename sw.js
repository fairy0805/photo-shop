// 讓手機／電腦可以把小商店「安裝」成 App；資料都在家裡主機，這裡不存東西
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
