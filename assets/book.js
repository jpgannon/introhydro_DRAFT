(function(){
  var b=document.getElementById('menu-btn'),s=document.getElementById('sidebar');
  if(b&&s)b.addEventListener('click',function(){var o=s.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var cur=document.querySelector('.toc li.current');
  if(cur&&s&&s.scrollTo){try{s.scrollTop=Math.max(0,cur.offsetTop-80)}catch(e){}}
})();

/* ---- water-cycle map ---- */
(function(){
  var svg=document.getElementById('wc-svg'); if(!svg) return;
  var tip=document.getElementById('wc-tip'), stage=svg.parentNode;
  function show(a){
    var ch=a.getAttribute('data-chn');
    tip.innerHTML='<b>'+a.getAttribute('data-label')+'</b><span>'+(ch==='A1'?'Appendix 1':'Chapter '+ch)+' &middot; '+a.getAttribute('data-sec')+'</span><p>'+a.getAttribute('data-desc')+'</p>';
    tip.hidden=false;
    var r=a.getBoundingClientRect(), s=stage.getBoundingClientRect();
    var x=r.left-s.left+r.width/2, y=r.bottom-s.top+8;
    tip.style.left=Math.max(8,Math.min(x-130,s.width-268))+'px';
    if(y+tip.offsetHeight>s.height){ y=r.top-s.top-tip.offsetHeight-8; }
    tip.style.top=Math.max(0,y)+'px';
  }
  var pills=[].slice.call(svg.querySelectorAll('a.hs'));
  pills.forEach(function(a){
    a.addEventListener('mouseenter',function(){show(a)});
    a.addEventListener('focus',function(){show(a)});
    a.addEventListener('mouseleave',function(){tip.hidden=true});
    a.addEventListener('blur',function(){tip.hidden=true});
  });
  var f='all', q='';
  function apply(){
    var n=0, tot=0;
    pills.forEach(function(a){
      var ok=(f==='all'||a.getAttribute('data-ch')===f);
      var t=(a.getAttribute('data-label')+' '+a.getAttribute('data-desc')).toLowerCase();
      var hit=q&&t.indexOf(q)>-1;
      a.classList.toggle('dim',!(ok&&(!q||hit)));
      a.classList.toggle('hit',!!hit&&ok);
    });
    [].forEach.call(document.querySelectorAll('.wc-index li'),function(li){
      var ok=(f==='all'||li.getAttribute('data-ch')===f)&&(!q||li.getAttribute('data-q').indexOf(q)>-1);
      li.hidden=!ok; if(ok)n++; tot++;
    });
    [].forEach.call(document.querySelectorAll('.wc-ch'),function(s){ s.hidden=!s.querySelector('li:not([hidden])'); });
    document.getElementById('wc-n').textContent=n+' of '+tot+' topics shown';
  }
  [].forEach.call(document.querySelectorAll('.chip'),function(b){
    b.addEventListener('click',function(){
      f=b.getAttribute('data-f');
      [].forEach.call(document.querySelectorAll('.chip'),function(x){x.classList.toggle('on',x===b)});
      apply();
    });
  });
  document.getElementById('wc-q').addEventListener('input',function(e){q=e.target.value.trim().toLowerCase();apply();});
  apply();
})();
