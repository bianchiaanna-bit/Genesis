/* Pulsante "Installa app" per il pannello (Chrome/Edge: installazione diretta; Safari: istruzioni) */
(function(){
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(function(){});
  if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
  var bar=document.querySelector(".topr");if(!bar)return;
  var btn=document.createElement("button");btn.className="btn";btn.id="inst";btn.type="button";btn.textContent="Installa app";btn.hidden=true;
  bar.prepend(btn);
  var ev=null,ua=navigator.userAgent;
  var ios=/iPhone|iPad|iPod/.test(ua);
  var safari=/Safari/.test(ua)&&!/Chrome|Chromium|Edg|CriOS|FxiOS|OPR/.test(ua);
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;btn.hidden=false});
  window.addEventListener("appinstalled",function(){ev=null;btn.hidden=true});
  if(safari)btn.hidden=false;
  btn.onclick=function(){
    if(ev){ev.prompt();ev.userChoice.then(function(){ev=null;btn.hidden=true});return}
    alert(ios?"Per installare: tocca il pulsante Condividi e poi «Aggiungi a Home».":"Per installare: nel menu File scegli «Aggiungi al Dock».");
  };
})();
