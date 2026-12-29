{
  const $ = id => document.getElementById(id);

  /* Theme */
  $('theme').addEventListener('click', () => {
    const light = document.documentElement.classList.toggle('light');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
  });

  /* Phone menu: closes on a choice, a tap outside, or Escape */
  const menu = $('menu'), nav = $('nav');
  const toggle = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
  addEventListener('click', e => { if (!e.target.closest('.bar')) toggle(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
  });

  /* Mark the section on screen in the bar */
  const links = [...document.querySelectorAll('.bar nav a')];
  const seen = new IntersectionObserver(entries => {
    for (const e of entries) links.find(l => l.hash === '#' + e.target.id)?.classList.toggle('here', e.isIntersecting);
  }, { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(l => seen.observe(document.querySelector(l.hash)));

  /* Copy email */
  const copy = $('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('iderventzis@hotmail.com'); copy.textContent = 'Email copied'; }
    catch { copy.textContent = 'Select the address to copy it'; }
    setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
  });
}
