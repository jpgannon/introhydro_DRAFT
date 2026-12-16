/* Simple client-side password gate. NOT real security: the page content is still
   delivered to the browser. It only keeps casual visitors out. */
(function(){
  var H="21f9ba38164ba033b807ee817fc7bec96f46c9f325da831cc00b8580b918f48f",S="hydrology-draft-v1",KEY="hydroDraftAuth";
  function sha256(s){
    var K=new Int32Array(64),H0=new Int32Array(8),i,j,c=0,p=2;
    while(c<64){var pr=true;for(j=2;j*j<=p;j++)if(p%j===0){pr=false;break}
      if(pr){if(c<8)H0[c]=Math.floor((Math.sqrt(p)%1)*4294967296);K[c]=Math.floor((Math.cbrt(p)%1)*4294967296);c++}p++}
    var b=unescape(encodeURIComponent(s)),n=b.length,total=(((n+8)>>6)+1)*16,w=new Int32Array(total);
    for(i=0;i<n;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);
    w[n>>2]|=0x80<<(24-(n%4)*8);w[total-1]=n*8;
    var h=new Int32Array(H0),W=new Int32Array(64);
    function R(x,k){return(x>>>k)|(x<<(32-k))}
    for(var o=0;o<total;o+=16){
      for(j=0;j<16;j++)W[j]=w[o+j];
      for(j=16;j<64;j++){var a15=W[j-15],a2=W[j-2];
        W[j]=(W[j-16]+(R(a15,7)^R(a15,18)^(a15>>>3))+W[j-7]+(R(a2,17)^R(a2,19)^(a2>>>10)))|0}
      var a=h[0],bb=h[1],cc=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
      for(j=0;j<64;j++){
        var t1=(hh+(R(e,6)^R(e,11)^R(e,25))+((e&f)^(~e&g))+K[j]+W[j])|0;
        var t2=((R(a,2)^R(a,13)^R(a,22))+((a&bb)^(a&cc)^(bb&cc)))|0;
        hh=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=bb;bb=a;a=(t1+t2)|0;
      }
      h[0]=(h[0]+a)|0;h[1]=(h[1]+bb)|0;h[2]=(h[2]+cc)|0;h[3]=(h[3]+d)|0;
      h[4]=(h[4]+e)|0;h[5]=(h[5]+f)|0;h[6]=(h[6]+g)|0;h[7]=(h[7]+hh)|0;
    }
    var out="";for(i=0;i<8;i++)out+=("00000000"+(h[i]>>>0).toString(16)).slice(-8);return out;
  }
  function persisted(){
    try{if(localStorage.getItem(KEY)===H)return true}catch(e){}
    try{if(sessionStorage.getItem(KEY)===H)return true}catch(e){}
    return false;
  }
  function authed(){
    if(persisted())return true;
    try{if(window.name===KEY+":"+H)return true}catch(e){}
    return location.hash.indexOf("#k="+H)===0;
  }
  function store(){
    try{localStorage.setItem(KEY,H)}catch(e){}
    try{sessionStorage.setItem(KEY,H)}catch(e){}
    try{window.name=KEY+":"+H}catch(e){}
  }
  /* If the browser won't keep the login (e.g. some file:// setups), carry it in the link hash. */
  function carry(){
    if(persisted())return;
    var as=document.querySelectorAll("a[href]");
    for(var i=0;i<as.length;i++){
      var h=as[i].getAttribute("href");
      if(!h||h.charAt(0)==="#"||/^(https?:|mailto:|tel:)/i.test(h)||h.indexOf("#")>-1)continue;
      as[i].setAttribute("href",h+"#k="+H);
    }
  }
  if(authed()){store();document.addEventListener("DOMContentLoaded",carry);return}
  document.documentElement.classList.add("locked");
  document.addEventListener("DOMContentLoaded",function(){
    var g=document.createElement("div");g.id="gate";
    g.innerHTML='<div class="box"><h1>DRAFT — NOT FOR DISTRIBUTION</h1>'+
      '<p>This is an unpublished draft textbook. Enter the password to continue. Please do not share the link, password, or any content.</p>'+
      '<form><input type="password" id="pw" placeholder="Password" autocomplete="current-password" autofocus>'+
      '<button type="submit">Open draft</button><div class="err" id="gerr" role="alert"></div></form></div>';
    document.body.appendChild(g);
    g.querySelector("form").addEventListener("submit",function(ev){
      ev.preventDefault();
      if(sha256(S+document.getElementById("pw").value)===H){
        store();document.documentElement.classList.remove("locked");g.remove();carry();
        var hh=location.hash;if(hh&&hh.indexOf("#k=")!==0){var el=document.getElementById(decodeURIComponent(hh.slice(1)));if(el){var go=function(){el.scrollIntoView()};go();setTimeout(go,60);setTimeout(go,500);}}
      }else{document.getElementById("gerr").textContent="Incorrect password.";}
    });
  });
})();
