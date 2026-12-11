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

const dialog = document.getElementById('project-dialog');
const dialogTitle = dialog?.querySelector('#dialog-title');
const dialogNotes = dialog?.querySelector('#dialog-notes');
const dialogDetail = dialog?.querySelector('#dialog-detail');
const dialogStack = dialog?.querySelector('#dialog-stack');
const dialogLink = dialog?.querySelector('#dialog-link');
const dialogVideo = dialog?.querySelector('#dialog-video');
const dialogVideoFrame = dialog?.querySelector('#dialog-video-frame');
const dialogVideoLink = dialog?.querySelector('#dialog-video-link');
const featuredNotes = document.querySelector('.featured-notes');
const featuredCases = new Map(Array.from(featuredNotes?.querySelectorAll('.inline-case') || [], section => [section.id, section]));

const openFeaturedCase = id => {
  const section = featuredCases.get(id);
  if (!section) return;
  const article = section.querySelector('.case-article').cloneNode(true);
  article.querySelectorAll('[id]').forEach(item => item.removeAttribute('id'));
  dialogTitle.textContent = section.querySelector('summary span').textContent;
  dialogNotes.replaceChildren(article);
  dialogNotes.hidden = false;
  dialogDetail.hidden = true;
  dialogStack.hidden = true;
  dialogLink.hidden = true;
  if (dialogVideo) dialogVideo.hidden = true;
  dialog.classList.add('case-dialog');
  if (dialog.open) dialog.close();
  dialog.showModal();
};

document.querySelectorAll('.project-card a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const id = link.getAttribute('href').slice(1);
    if (!featuredCases.has(id)) return;
    event.preventDefault();
    openFeaturedCase(id);
  });
});
if (featuredNotes && dialog) featuredNotes.hidden = true;
const openCaseFromHash = () => openFeaturedCase(window.location.hash.slice(1));
window.addEventListener('hashchange', openCaseFromHash);
openCaseFromHash();

dialog?.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener('close', () => {
  if (dialog.open) return;
  if (dialogVideoFrame) dialogVideoFrame.removeAttribute('src');
  dialogNotes?.querySelectorAll('iframe').forEach(frame => frame.removeAttribute('src'));
});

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

  cards.forEach(card => card.querySelector('.quick-view').addEventListener('click', () => {
    dialog.classList.remove('case-dialog');
    dialogTitle.textContent = card.dataset.title;
    if (dialogNotes) {
      dialogNotes.hidden = true;
      dialogNotes.replaceChildren();
    }
    dialogDetail.hidden = false;
    dialogDetail.textContent = card.dataset.detail;
    dialogStack.hidden = false;
    dialogStack.textContent = card.dataset.stack;
    dialogLink.hidden = false;
    dialogLink.textContent = card.dataset.linkLabel;
    dialogLink.href = card.dataset.link;
    if (dialogVideo && dialogVideoFrame && dialogVideoLink) {
      const video = card.dataset.video;
      dialogVideo.hidden = !video;
      if (video) {
        const match = video.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        dialogVideoFrame.src = match ? `https://drive.google.com/file/d/${match[1]}/preview` : video;
        dialogVideoFrame.title = `${card.dataset.title} demo video`;
        dialogVideoLink.href = video;
      } else {
        dialogVideoFrame.removeAttribute('src');
      }
    }
    if (dialogLink.href.startsWith('https://')) {
      dialogLink.target = '_blank';
      dialogLink.rel = 'noopener noreferrer';
    } else {
      dialogLink.removeAttribute('target');
      dialogLink.removeAttribute('rel');
    }
    dialog.showModal();
  }));
}

const interactiveCards = document.querySelectorAll('.project-card, .library-card, .smartstream-project');
const pointerTilt = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (pointerTilt.matches && !reduceMotion.matches) {
  interactiveCards.forEach(card => {
    card.classList.add('tilt-card');
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty('--tilt-x', ((0.5 - y) * 5).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-y', ((x - 0.5) * 6).toFixed(2) + 'deg');
      card.style.setProperty('--pointer-x', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--pointer-y', (y * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

document.querySelectorAll('.system-flow').forEach(flow => {
  flow.classList.add('flow-interactive');
  const steps = Array.from(flow.querySelectorAll('.flow-node'));
  steps.forEach((step, index) => {
    step.tabIndex = 0;
    step.setAttribute('role', 'button');
    step.setAttribute('aria-label', 'Highlight step ' + (index + 1) + ': ' + step.innerText.replace(/\s+/g, ' ').trim());
    const activate = () => {
      const wasActive = step.classList.contains('active-step');
      steps.forEach(item => {
        item.classList.remove('active-step');
        item.setAttribute('aria-pressed', 'false');
      });
      if (!wasActive) {
        step.classList.add('active-step');
        step.setAttribute('aria-pressed', 'true');
      }
    };
    step.setAttribute('aria-pressed', 'false');
    step.addEventListener('click', activate);
    step.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  });
});

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const activateTab = tab => {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
};
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[next].focus();
    activateTab(tabs[next]);
  });
});

const graphNodes = Array.from(document.querySelectorAll('.graph-node'));
graphNodes.forEach(node => node.addEventListener('click', () => {
  graphNodes.forEach(item => item.classList.toggle('selected', item === node));
  document.getElementById('graph-kind').textContent = node.dataset.kind;
  document.getElementById('graph-entity').textContent = node.dataset.entity;
  document.getElementById('graph-rel').textContent = node.dataset.rel;
}));

document.getElementById('run-extraction')?.addEventListener('click', () => {
  const mode = document.getElementById('extract-model').value;
  const output = document.getElementById('extract-output');
  output.classList.add('running');
  output.textContent = 'Reading synthetic sample…';
  window.setTimeout(() => {
    const result = mode === 'review'
      ? { status: 'needs_review', reason: 'Illustrative review step', fields: { issuer: 'Acme Industries', instrument: 'ACB-2030' } }
      : mode === 'schema'
        ? { schema_valid: true, required_fields: ['issuer', 'instrument', 'maturity_date', 'currency'] }
        : { issuer: 'Acme Industries', instrument: 'ACB-2030', maturity_date: '2030-06-30', currency: 'EUR' };
    output.textContent = JSON.stringify(result, null, 2);
    output.classList.remove('running');
  }, 450);
});

let agentTimer;
const agentStages = [
  'Planning agent created a three step task plan.',
  'Airflow style schedule triggered the research task.',
  'Research agent completed the synthetic entity lookup.',
  'Review agent checked the handoff payload.',
  'Task result handed to the next scheduled agent.'
];
const runAgents = document.getElementById('run-agent-demo');
const resetAgents = document.getElementById('reset-agent-demo');
const resetAgentState = () => {
  window.clearInterval(agentTimer);
  document.querySelectorAll('.agent-step').forEach((step, i) => step.classList.toggle('current', i === 0));
  document.getElementById('agent-status').textContent = 'A planning agent prepares a task sequence for the next run.';
  runAgents.disabled = false;
};
runAgents?.addEventListener('click', () => {
  resetAgentState();
  let stage = 0;
  const advance = () => {
    document.querySelectorAll('.agent-step').forEach((step, i) => {
      step.classList.toggle('current', i === stage);
      step.classList.toggle('complete', i < stage);
    });
    document.getElementById('agent-status').textContent = agentStages[stage];
    stage++;
    if (stage >= agentStages.length) {
      window.clearInterval(agentTimer);
      runAgents.disabled = false;
      document.querySelectorAll('.agent-step').forEach(step => step.classList.add('complete'));
    }
  };
  runAgents.disabled = true;
  advance();
  agentTimer = window.setInterval(advance, 850);
});
resetAgents?.addEventListener('click', resetAgentState);

document.getElementById('asset-filter')?.addEventListener('change', event => {
  const filter = event.target.value;
  let visible = 0;
  document.querySelectorAll('.chart-bar').forEach(bar => {
    const show = filter === 'all' || bar.dataset.class === filter;
    bar.hidden = !show;
    if (show) visible++;
  });
  document.getElementById('data-summary').textContent = filter === 'all'
    ? 'Showing all ' + visible + ' synthetic records'
    : 'Showing ' + visible + ' synthetic ' + filter.toLowerCase() + ' records';
});
