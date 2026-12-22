/* Topic tabs: shows one topic of a long page at a time. Without JavaScript every topic stays visible. */
(function(){
  var bars=[].slice.call(document.querySelectorAll('.rt-bar'));
  if(!bars.length)return;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var groups=bars.map(function(bar){
    var id=bar.getAttribute('data-rg'),btns=[].slice.call(bar.querySelectorAll('button'));
    var panels=[].slice.call(document.querySelectorAll('[data-rp][data-rg="'+id+'"]'));
    var keys=function(p){return p.getAttribute('data-rp').split(' ')};
    var g={panels:panels,keys:keys};
    g.show=function(key,scroll){
      btns.forEach(function(b){var on=b.getAttribute('data-rt')===key;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
      panels.forEach(function(p){p.classList.toggle('rt-off',keys(p).indexOf(key)<0)});
      if(scroll){var top=document.querySelector('[data-topbar]'),h=top?top.offsetHeight:0,par=bar.parentElement.getBoundingClientRect().top,prev=bar.previousElementSibling;
        var y=(prev?prev.getBoundingClientRect().bottom:par)+window.pageYOffset-h;
        window.scrollTo({top:y,behavior:calm?'auto':'smooth'})}
    };
    btns.forEach(function(b,i){
      b.addEventListener('click',function(){g.show(b.getAttribute('data-rt'),true)});
      b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var n=btns[(i+d+btns.length)%btns.length];n.focus();g.show(n.getAttribute('data-rt'))});
      var next=btns[i+1];if(!next)return;
      var mine=panels.filter(function(p){return keys(p).indexOf(b.getAttribute('data-rt'))>=0&&keys(p).length===1}),last=mine[mine.length-1];
      if(!last)return;
      var host=last.tagName==='SECTION'&&last.firstElementChild||last,n=document.createElement('button');
      n.type='button';n.className='rt-next';n.textContent='Next: '+next.textContent+' \u2192';
      n.addEventListener('click',function(){g.show(next.getAttribute('data-rt'),true)});
      host.appendChild(n);
    });
    g.show(btns[0].getAttribute('data-rt'));
    return g;
  });
  function reveal(id){
    var el=id&&document.getElementById(id);if(!el)return null;
    groups.forEach(function(g){
      var p=g.panels.filter(function(x){return x.contains(el)})[0]||g.panels.filter(function(x){return el.contains(x)})[0];
      if(p&&p.classList.contains('rt-off'))g.show(g.keys(p)[0]);
    });
    return el;
  }
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="#"]');if(a&&a.pathname===location.pathname)reveal(a.hash.slice(1))},true);
  function fromHash(){var el=reveal(location.hash.slice(1));if(el)setTimeout(function(){el.scrollIntoView()},80)}
  window.addEventListener('hashchange',fromHash);if(location.hash)fromHash();
})();
