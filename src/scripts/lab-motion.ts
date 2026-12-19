// Motion helpers for the /lab/ prototypes: scroll reveals and the pause switch.
const root = document.documentElement;

function syncToggles() {
  const paused = root.classList.contains('motion-paused');
  document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((b) => {
    b.setAttribute('aria-pressed', String(paused));
    const label = b.querySelector('.mt-label');
    if (label) label.textContent = paused ? 'Play animation' : 'Pause animation';
  });
}
document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest?.('[data-motion-toggle]');
  if (!btn) return;
  const paused = root.classList.toggle('motion-paused');
  try { localStorage.setItem('bk-motion', paused ? 'paused' : 'on'); } catch {}
  syncToggles();
});
syncToggles();

// Reveal on scroll: content is visible by default; it is only hidden for the
// entrance when JavaScript runs, motion is allowed and the browser supports it.
const items = document.querySelectorAll<HTMLElement>('.rv');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}

// Tabbed showcases (direction B): switch on click or arrow keys, never automatically.
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((box) => {
  const tabs = Array.from(box.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(box.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = i !== j; });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        select((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true);
      }
    });
  });
});
