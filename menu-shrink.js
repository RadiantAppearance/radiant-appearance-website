/* Phones only: the top menu tucks away on scroll down and returns on scroll up. */
(function(){
  var h=document.querySelector('[data-topbar]');if(!h)return;
  var last=0,mini=false,hold=0;
  function phone(){return window.innerWidth<=760}
  function set(on){
    if(on===mini)return;
    var full=h.offsetHeight;mini=on;h.classList.toggle('ra-mini',on);
    h.style.marginBottom=on?(full-h.offsetHeight)+'px':'';
    document.documentElement.style.setProperty('--topbar',h.offsetHeight+'px');
  }
  window.addEventListener('scroll',function(){
    var y=Math.max(0,window.pageYOffset);
    if(!phone()){set(false);last=y;return}
    if(Date.now()<hold){last=y;return}
    if(y<200){set(false);last=y;return}
    if(y>last+8){set(true);last=y}else if(y<last-8){set(false);last=y}
  },{passive:true});
  /* a tap that jumps within the page keeps the menu small, so it never covers the spot it lands on */
  document.addEventListener('click',function(e){
    if(!phone()||!e.target.closest)return;
    var a=e.target.closest('.rt-bar button,.rt-next,.ra-tabs button,a[href*="#"]');
    if(!a||a.hasAttribute('data-quote')||/^#(quote|form)?$/.test(a.getAttribute('href')||''))return;
    if(a.tagName==='A'&&a.pathname!==location.pathname)return;
    hold=Date.now()+1200;set(true);
  },true);
  window.addEventListener('resize',function(){if(!phone())set(false)});
})();
