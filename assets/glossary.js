(function(){
  var G=window.GLOSSARY||{},ch=document.body.getAttribute('data-ch')||'';
  var pop=document.createElement('div');pop.id='gl-pop';pop.setAttribute('role','tooltip');pop.hidden=true;document.body.appendChild(pop);
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var cur=null;
  function showAlt(el){
    pop.className='alt';pop.innerHTML='<strong>Figure description (alt text)</strong>'+esc(el.getAttribute('data-alt'));
    pop.hidden=false;cur=el;
    var r=el.getBoundingClientRect(),sx=window.pageXOffset,sy=window.pageYOffset,w=pop.offsetWidth;
    pop.style.left=Math.max(8+sx,Math.min(r.left+sx+10,sx+document.documentElement.clientWidth-w-8))+'px';
    pop.style.top=(Math.max(r.top,8)+sy+10)+'px';
  }
  function show(el){
    if(el.classList.contains('fig-alt'))return showAlt(el);
    pop.className='';
    var g=G[el.getAttribute('data-g')];if(!g)return;
    var d=g.d.filter(function(x){return x.s===ch})[0]||g.d.filter(function(x){return !x.a})[0]||g.d[0];
    pop.innerHTML='<strong>'+esc(g.t)+'</strong>'+esc(d.t)+'<small>'+(d.a?'Sentence from the '+esc(d.l)+' text':esc(d.l)+' glossary')+(g.d.length>1?' · also defined in '+(g.d.length-1)+' other chapter'+(g.d.length>2?'s':''):'')+'</small>';
    pop.hidden=false;cur=el;
    var r=el.getBoundingClientRect(),sx=window.pageXOffset,sy=window.pageYOffset,w=pop.offsetWidth,h=pop.offsetHeight;
    var left=Math.max(8+sx,Math.min(r.left+sx,sx+document.documentElement.clientWidth-w-8));
    var top=r.bottom+sy+6; if(r.bottom+h+12>window.innerHeight&&r.top>h+12)top=r.top+sy-h-6;
    pop.style.left=left+'px';pop.style.top=top+'px';
  }
  function hide(){pop.hidden=true;cur=null}
  document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('.gl,.fig-alt');if(t)show(t)});
  document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('.gl,.fig-alt');if(t)hide()});
  document.addEventListener('focusin',function(e){var t=e.target.closest&&e.target.closest('.gl,.fig-alt');if(t)show(t)});
  document.addEventListener('focusout',hide);
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.gl,.fig-alt');if(t){if(cur===t&&!pop.hidden)hide();else show(t)}else hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')hide()});
  window.addEventListener('scroll',function(){if(cur&&!pop.hidden)show(cur)},{passive:true});
})();
