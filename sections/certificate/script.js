window.sectionInits.certificate = function () {
  document.querySelectorAll('.certificate-card button').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.certificate-card');
      const open = card.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });
  });
};
