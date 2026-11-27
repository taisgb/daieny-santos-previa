(() => {
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu');
  const links = document.querySelector('#navlinks');
  const wa = 'https://wa.me/5519997738673?text=' + encodeURIComponent('Olá! Vim pelo site e gostaria de agendar um atendimento.');
  document.querySelectorAll('[data-wa]').forEach(a => a.href = wa);
  function toggle(open) { links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu'); }
  menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')!=='true'));
  links.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
  document.addEventListener('click',e=>{if(!nav.contains(e.target))toggle(false)});
  const scroll=()=>nav.classList.toggle('scrolled',scrollY>20);
  addEventListener('scroll',scroll,{passive:true});scroll();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }
  const ribbon=document.querySelector('.ribbon');const text=document.querySelector('#ribbon-text');
  if(!reduce.matches && text){
    const phrase='NATURALIDADE · DELICADEZA · AUTOESTIMA · CUIDADO DESDE 2009 · ';
    let cycle=1000;const measure=()=>{text.textContent=phrase;cycle=text.getComputedTextLength()||1000;text.textContent=phrase.repeat(5);};
    measure();if(document.fonts)document.fonts.ready.then(measure);
    let last=performance.now(), distance=0;
    const animate=now=>{const elapsed=Math.min(now-last,60);last=now;if(!document.hidden&&!reduce.matches&&ribbon.getBoundingClientRect().bottom>0){distance=(distance+elapsed*.035)%cycle;text.setAttribute('startOffset',String(3000-distance));}requestAnimationFrame(animate)};
    requestAnimationFrame(animate);
  }
})();
