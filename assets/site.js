(function(){var d=document;
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('x-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.x-rv').forEach(function(el){io.observe(el);});}
else{d.querySelectorAll('.x-rv').forEach(function(el){el.classList.add('x-in');});}
d.querySelectorAll('.h10-tabs').forEach(function(tl){var bs=[].slice.call(tl.querySelectorAll('button'));
function sel(b){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=d.getElementById(x.getAttribute('aria-controls'));if(p){p.hidden=!on;}});}
bs.forEach(function(b,i){b.addEventListener('click',function(){sel(b);});
b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];sel(n);n.focus();}});});
sel(bs[0]);});
})();