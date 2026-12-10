const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const header = document.querySelector('.site-header');
if (header) {
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

const progress = document.querySelector('.scroll-progress') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'scroll-progress' }));
progress.setAttribute('aria-hidden', 'true');
const updateProgress = () => {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (distance > 0 ? Math.min(1, window.scrollY / distance) : 1) + ')';
};
updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);

const openCaseFromHash = () => {
  const id = window.location.hash.slice(1);
  if (!['landing-detail', 'fire-detail', 'rag-detail'].includes(id)) return;
  const section = document.getElementById(id);
  if (section) section.open = true;
};
window.addEventListener('hashchange', openCaseFromHash);
document.querySelectorAll('a[href="#landing-detail"], a[href="#fire-detail"], a[href="#rag-detail"]').forEach(link => {
  link.addEventListener('click', () => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) section.open = true;
  });
});
openCaseFromHash();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealItems = document.querySelectorAll('.project-card, .timeline-row, .research-topics article, .library-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 35px 0px' });
  revealItems.forEach(item => {
    item.classList.add('reveal-ready');
    observer.observe(item);
  });
}

const cards = Array.from(document.querySelectorAll('.library-card'));
if (cards.length) {
  const search = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('no-results');
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  let category = 'all';
  const updateLibrary = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const matches = (category === 'all' || card.dataset.category === category) && card.textContent.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) shown++;
    });
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
    empty.hidden = shown !== 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    updateLibrary();
  }));
  search.addEventListener('input', updateLibrary);
  updateLibrary();

  const dialog = document.getElementById('project-dialog');
  const close = dialog.querySelector('.dialog-close');
  cards.forEach(card => card.querySelector('.quick-view').addEventListener('click', () => {
    dialog.querySelector('#dialog-title').textContent = card.dataset.title;
    dialog.querySelector('#dialog-detail').textContent = card.dataset.detail;
    dialog.querySelector('#dialog-stack').textContent = card.dataset.stack;
    const link = dialog.querySelector('#dialog-link');
    link.textContent = card.dataset.linkLabel;
    link.href = card.dataset.link;
    if (link.href.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
    dialog.showModal();
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
}
