window.sectionInits.project = function () {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `translateY(-5px) perspective(900px) rotateX(${-y * 2}deg) rotateY(${x * 2}deg)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
};
