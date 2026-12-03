const printButton = document.querySelector('.print-button');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}
const links = [...document.querySelectorAll('.dock-item')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

const dock = document.querySelector('.dock');
if (dock && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = [...dock.querySelectorAll('.dock-item')];
  dock.addEventListener('pointermove', event => {
    const dockLeft = dock.getBoundingClientRect().left;
    for (const item of items) {
      const distance = Math.abs(event.clientX - (dockLeft + item.offsetLeft + item.offsetWidth / 2));
      const influence = Math.max(0, 1 - distance / 115);
      const scale = (1 + influence * 0.55).toFixed(3);
      item.style.setProperty('--dock-scale', scale);
      item.style.transform = `translateY(${-influence * 9}px) scale(${scale})`;
    }
  });
  dock.addEventListener('pointerleave', () => items.forEach(item => {
    item.style.removeProperty('--dock-scale');
    item.style.removeProperty('transform');
  }));
}
