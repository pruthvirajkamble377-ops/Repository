window.sectionInits.home = function () {
  const hero = document.querySelector('.hero-section');
  if (!hero || window.matchMedia('(pointer: coarse)').matches) return;
  hero.addEventListener('pointermove', event => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    hero.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
};
