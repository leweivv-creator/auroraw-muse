// Theme toggle: 'bw' (black-white) or 'pink' (pink-gold)
(function(){
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const q = new URLSearchParams(location.search);
  const themeFromQuery = q.get('theme');
  const saved = localStorage.getItem('theme');
  const initial = themeFromQuery || saved || 'bw';
  root.setAttribute('data-theme', initial);
  updateBtn(initial);
  btn.addEventListener('click', ()=>{
    const next = root.getAttribute('data-theme') === 'bw' ? 'pink' : 'bw';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateBtn(next);
  });
  function updateBtn(t){ btn.textContent = (t === 'bw') ? 'BW' : 'PG'; } // PG = pink-gold
  document.getElementById('year').textContent = new Date().getFullYear();
})();
