(function(){
  var b=document.getElementById('menu-btn'),s=document.getElementById('sidebar');
  if(b&&s)b.addEventListener('click',function(){var o=s.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var cur=document.querySelector('.toc li.current');
  if(cur&&s&&s.scrollTo){try{s.scrollTop=Math.max(0,cur.offsetTop-80)}catch(e){}}
})();

/* ---- water-cycle map ---- */
(function(){
  var panes=[].slice.call(document.querySelectorAll('.wc-pane')); if(!panes.length) return;
  function show(a){
    var stage=a.closest('.wc-stage'), tip=stage.querySelector('.wc-tip'), ch=a.getAttribute('data-chn');
    tip.innerHTML='<b>'+a.getAttribute('data-label')+'</b><span>'+(ch==='A1'?'Appendix 1':'Chapter '+ch)+' &middot; '+a.getAttribute('data-sec')+'</span><p>'+a.getAttribute('data-desc')+'</p>';
    tip.hidden=false;
    var r=a.getBoundingClientRect(), s=stage.getBoundingClientRect();
    var x=r.left-s.left+r.width/2, y=r.bottom-s.top+8;
    tip.style.left=Math.max(8,Math.min(x-130,s.width-268))+'px';
    if(y+tip.offsetHeight>s.height){ y=r.top-s.top-tip.offsetHeight-8; }
    tip.style.top=Math.max(0,y)+'px';
  }
  var pills=[].slice.call(document.querySelectorAll('.wc-svg a.hs'));
  pills.forEach(function(a){
    function ld(){return a.closest('svg').querySelector('.ld[data-key="'+a.getAttribute('data-key')+'"]');}
    function on(){show(a);var l=ld();if(l)l.classList.add('on');}
    function off(){a.closest('.wc-stage').querySelector('.wc-tip').hidden=true;var l=ld();if(l)l.classList.remove('on');}
    a.addEventListener('mouseenter',on);a.addEventListener('focus',on);
    a.addEventListener('mouseleave',off);a.addEventListener('blur',off);
  });
  [].forEach.call(document.querySelectorAll('.wc-tab'),function(b){
    b.addEventListener('click',function(){
      [].forEach.call(document.querySelectorAll('.wc-tab'),function(x){x.classList.toggle('on',x===b)});
      panes.forEach(function(p){p.hidden=p.getAttribute('data-pane')!==b.getAttribute('data-pane')});
    });
  });
  [].forEach.call(document.querySelectorAll('.reg'),function(g){
    function go(){var t=document.querySelector('.wc-tab[data-pane="'+g.getAttribute('data-pane')+'"]');if(t){t.click();var s=document.querySelector('.wc-tabs');if(s)s.scrollIntoView({block:'nearest'});}}
    g.addEventListener('click',go);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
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

/* ---- section links: hover "#" next to every heading copies a direct link ---- */
(function(){
  var hs=document.querySelectorAll('.chapter h2[id],.chapter h3[id],.chapter h4[id],.chapter h5[id],.chapter h6[id]');
  if(!hs.length) return;
  var toast=document.createElement('div');toast.className='hl-toast';toast.setAttribute('role','status');document.body.appendChild(toast);
  var tm;
  function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){toast.classList.remove('on')},1800);}
  function copy(u){
    if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(u).then(function(){say('Link to this section copied')},function(){say(u)});}
    var ta=document.createElement('textarea');ta.value=u;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');say('Link to this section copied')}catch(e){say(u)}ta.remove();
  }
  [].forEach.call(hs,function(h){
    var a=document.createElement('a');a.className='hl';a.href='#'+h.id;a.textContent='\u00b6';
    a.setAttribute('aria-label','Copy link to this section');a.title='Copy link to this section';
    a.addEventListener('click',function(e){
      e.preventDefault();
      var u=location.href.split('#')[0]+'#'+h.id;
      try{history.replaceState(null,'',u)}catch(x){}
      copy(u);
    });
    h.appendChild(a);
  });
})();
