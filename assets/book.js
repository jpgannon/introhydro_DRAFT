(function(){
  var b=document.getElementById('menu-btn'),s=document.getElementById('sidebar');
  if(b&&s)b.addEventListener('click',function(){var o=s.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var cur=document.querySelector('.toc li.current');
  if(cur&&s&&s.scrollTo){try{s.scrollTop=Math.max(0,cur.offsetTop-80)}catch(e){}}
})();
