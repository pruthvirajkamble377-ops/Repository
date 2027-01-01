const main = document.querySelector('#main-content');
const loader = document.querySelector('.section-loader');
const sections = [
  ['home', 'sections/home/index.html', 'sections/home/script.js'],
  ['about', 'sections/about/index.html', 'sections/about/script.js'],
  ['certificate', 'sections/certificate/index.html', 'sections/certificate/script.js'],
  ['project', 'sections/project/index.html', 'sections/project/script.js'],
  ['contact', 'sections/contact/index.html', 'sections/contact/script.js']
];

async function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = path;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Could not load ${path}`));
    document.body.appendChild(script);
  });
}

async function loadPortfolio() {
  try {
    for (const [name, htmlPath, scriptPath] of sections) {
      const response = await fetch(htmlPath);
      if (!response.ok) throw new Error(`Could not load ${htmlPath}`);
      const wrapper = document.createElement('div');
      wrapper.innerHTML = await response.text();
      wrapper.querySelectorAll('[data-section]').forEach(element => {
        element.dataset.sectionName = name;
        main.appendChild(element);
      });
      await loadScript(scriptPath);
    }
    loader.remove();
    initSharedBehavior();
  } catch (error) {
    loader.textContent = 'Portfolio could not load. Run this website through a local web server.';
    loader.classList.add('error');
    console.error(error);
  }
}

function initSharedBehavior() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('is-open', !open);
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('is-open');
  }));

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll('a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  document.querySelectorAll('section[id]').forEach(section => sectionObserver.observe(section));

  Object.values(window.sectionInits || {}).forEach(init => init());
}

window.sectionInits = {};
loadPortfolio();
