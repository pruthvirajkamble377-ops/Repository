window.sectionInits.about = function () {
  const facts = document.querySelectorAll('.about-facts [data-count]');
  facts.forEach(fact => {
    const target = Number(fact.dataset.count);
    fact.textContent = target === 1 ? '1+' : '0';
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      let current = 0;
      const timer = setInterval(() => {
        current += 1;
        fact.textContent = current === target && target === 1 ? '1+' : String(current);
        if (current >= target) clearInterval(timer);
      }, 180);
      observer.disconnect();
    }, { threshold: .8 });
    observer.observe(fact);
  });
};
