self.addEventListener("fetch",()=>{});
self.addEventListener("fetch",()=>{});
self.addEventListener("push",e=>{
  const d=e.data?e.data.json():{};
  e.waitUntil(self.registration.showNotification(d.judul||"Money Archives",{body:d.isi||"",icon:"icon-192.png",tag:"money-archives"}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.openWindow("./index.html"));
});
