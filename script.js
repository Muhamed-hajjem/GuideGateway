// Ajoute un bouton 'Copier' fonctionnel à chaque bloc de code
(function(){
  function copyText(text){
    return navigator.clipboard.writeText(text);
  }

  function attachCopyButtons(){
    document.querySelectorAll('.cmd pre, .codeblock pre').forEach(pre => {
      const btn = pre.parentElement.querySelector('button.copy');
      if(!btn) return;
      btn.addEventListener('click', async () => {
        const text = pre.innerText.replace(/\n+$/,'');
        try {
          await copyText(text);
          const old = btn.textContent;
          btn.textContent = 'Copié !';
          setTimeout(()=> btn.textContent = old, 1200);
        } catch(e){
          btn.textContent = 'Échec';
          setTimeout(()=> btn.textContent = 'Copier', 1200);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', attachCopyButtons);

  // Scrollspy: highlight active sidebar link
  document.addEventListener('DOMContentLoaded', () => {
    const links = Array.from(document.querySelectorAll('.sidebar a.side-link'));
    const sections = links
      .map(a => document.querySelector(a.getAttribute('href'))) 
      .filter(Boolean);

    if(!('IntersectionObserver' in window) || links.length === 0) return;

    const byTop = (a,b)=> a.getBoundingClientRect().top - b.getBoundingClientRect().top;
    const observer = new IntersectionObserver((entries)=>{
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b)=> byTop(a.target,b.target));
      const current = (visible[0] && '#' + visible[0].target.id) || null;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === current));
    }, {root:null,rootMargin:'-20% 0px -70% 0px',threshold:[0,1]});

    sections.forEach(sec => observer.observe(sec));

    // Smooth scroll for sidebar links
    links.forEach(link => {
      link.addEventListener('click', (e)=>{
        const href = link.getAttribute('href');
        if(href && href.startsWith('#')){
          e.preventDefault();
          const target = document.querySelector(href);
          if(target){
            target.scrollIntoView({behavior:'smooth',block:'start'});
            history.replaceState(null,'',href);
          }
        }
      });
    });
  });

  // Theme toggle with persistence
  (function(){
    function applyTheme(theme){
      document.documentElement.setAttribute('data-theme', theme);
      const btn = document.getElementById('theme-toggle');
      if(btn){ btn.setAttribute('aria-label', theme === 'light' ? 'Passer en mode sombre' : 'Passer en mode clair'); }
    }

    function detectInitialTheme(){
      const saved = localStorage.getItem('theme');
      if(saved === 'light' || saved === 'dark') return saved;
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      return prefersLight ? 'light' : 'dark';
    }

    document.addEventListener('DOMContentLoaded', ()=>{
      const initial = detectInitialTheme();
      applyTheme(initial);
      const btn = document.getElementById('theme-toggle');
      if(btn){
        btn.addEventListener('click', ()=>{
          const current = document.documentElement.getAttribute('data-theme') || 'dark';
          const next = current === 'light' ? 'dark' : 'light';
          applyTheme(next);
          try{ localStorage.setItem('theme', next); }catch(e){}
        });
      }
    });
  })();
})();