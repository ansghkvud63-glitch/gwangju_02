  // 12/10 만나요 · 설이네 이야기: 프롤로그 / 1화 탭, 1화 그림은 쉼터 칸의 같은 설이 그림을 불러 씀 (파일 크기 그대로)
  (function(){
    var lore=document.getElementById('lore'); if(!lore)return;
    lore.querySelectorAll('img[data-from-alt]').forEach(function(im){
      var src=document.querySelector('img[alt="'+im.getAttribute('data-from-alt')+'"]:not([data-from-alt])');
      if(src&&src.getAttribute('src'))im.src=src.getAttribute('src');
    });
    var tabs=[].slice.call(lore.querySelectorAll('[role="tab"]')), pages=[].slice.call(lore.querySelectorAll('.lore-page'));
    function show(n,focus,scroll){
      tabs.forEach(function(t){var on=t.dataset.ch===String(n);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on&&focus)t.focus()});
      pages.forEach(function(p){p.hidden=p.dataset.ch!==String(n)});
      if(scroll)lore.querySelector('.lore-tabs').scrollIntoView({behavior:'smooth',block:'start'});
      count('lore.ch'+n);
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){if(t.getAttribute('aria-selected')!=='true')show(t.dataset.ch)});
      t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();show(tabs[(i+d+tabs.length)%tabs.length].dataset.ch,true)});
    });
    lore.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){show(b.dataset.go,false,true)})});
  })();
