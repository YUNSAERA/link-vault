/* Money Vault 📤 공유 받기 도우미 (money.html 만 맡음 · v1.40)
   메시지 앱에서 '공유 → Money'로 보낸 글을 이 기기 안에서 money.html#share= 로 넘겨요.
   글은 주소의 # 뒤로만 가서 GitHub 서버로 가지 않아요. 다른 요청은 손대지 않고, 아무것도 저장하지 않아요. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.mode!=="navigate"||r.method!=="GET")return;
  var u=new URL(r.url),q=u.searchParams;if(!/\/money\.html$/.test(u.pathname)||!(q.has("text")||q.has("title")||q.has("url")))return;
  var t=[q.get("title"),q.get("text"),q.get("url")].filter(function(x){return x}).join("\n").slice(0,20000);
  e.respondWith(Response.redirect(u.origin+u.pathname+"#share="+encodeURIComponent(t),303));
});
