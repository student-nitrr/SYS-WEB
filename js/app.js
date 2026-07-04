(() => {
  const DESIGN_W = 1440;
  const DESIGN_H = 900;

  function fitStage() {
    const stage = document.querySelector('.viewport');
    if (!stage) return;
    const pad = 10;
    const scale = Math.min((window.innerWidth - pad * 2) / DESIGN_W, (window.innerHeight - pad * 2) / DESIGN_H);
    const x = (window.innerWidth - DESIGN_W * scale) / 2;
    const y = (window.innerHeight - DESIGN_H * scale) / 2;
    stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }

  function setupPageTransitions() {
    document.querySelectorAll('a[data-page]').forEach(link => {
      link.addEventListener('click', event => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#')) return;
        event.preventDefault();
        document.body.classList.add('page-leave');
        setTimeout(() => { window.location.href = href; }, 220);
      });
    });
  }

  function setupLightbox() {
    const modal = document.getElementById('imageModal');
    const modalImg = modal?.querySelector('img');
    if (!modal || !modalImg) return;
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        const source = el.dataset.lightbox || el.querySelector('img')?.src;
        if (!source) return;
        modalImg.src = source;
        modal.classList.add('open');
      });
    });
    modal.addEventListener('click', event => {
      if (event.target === modal || event.target.closest('.modal-close')) modal.classList.remove('open');
    });
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape') modal.classList.remove('open');
    });
  }

  function setupFormModal() {
    const modal = document.getElementById('applyModal');
    const toast = document.querySelector('.toast');
    if (!modal) return;
    document.querySelectorAll('[data-open-form]').forEach(button => {
      button.addEventListener('click', () => modal.classList.add('open'));
    });
    modal.addEventListener('click', event => {
      if (event.target === modal || event.target.closest('[data-close-form]')) modal.classList.remove('open');
    });
    const form = modal.querySelector('form');
    form?.addEventListener('submit', event => {
      event.preventDefault();
      modal.classList.remove('open');
      form.reset();
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2600);
      }
    });
  }

  function setupReviewCarousel() {
    const cards = [...document.querySelectorAll('.review-card')];
    const prev = document.querySelector('[data-review-prev]');
    const next = document.querySelector('[data-review-next]');
    if (!cards.length || !prev || !next) return;
    let focus = 2;
    const render = () => cards.forEach((card, index) => card.classList.toggle('dim', Math.abs(index - focus) > 2));
    prev.addEventListener('click', () => { focus = (focus - 1 + cards.length) % cards.length; render(); });
    next.addEventListener('click', () => { focus = (focus + 1) % cards.length; render(); });
    render();
  }

  function setupDsaPath() {
    const cards = [...document.querySelectorAll('.path-card')];
    const title = document.querySelector('[data-path-title]');
    const copy = document.querySelector('[data-path-copy]');
    const percent = document.querySelector('[data-path-percent]');
    if (!cards.length || !title || !copy || !percent) return;
    const details = {
      foundation: ['Foundations', 'Build strong complexity, arrays, strings, recursion and sorting fundamentals.', '72%'],
      structures: ['Core Structures', 'Master linked lists, stacks, queues, hash maps, trees and heaps.', '58%'],
      graphs: ['Graphs & Algorithms', 'Learn BFS, DFS, shortest paths, greedy methods and dynamic programming.', '41%'],
      patterns: ['Interview Patterns', 'Recognize reusable patterns and solve unfamiliar problems with confidence.', '64%'],
      practice: ['Guided Practice', 'Solve curated questions with hints, walkthroughs and revision checkpoints.', '76%'],
      mocks: ['Mock Interviews', 'Practice timed coding rounds and communicate your approach clearly.', '35%']
    };
    cards.forEach(card => card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const [t, c, p] = details[card.dataset.path];
      title.textContent = t;
      copy.textContent = c;
      percent.textContent = p;
      const bar = document.querySelector('[data-selected-progress]');
      if (bar) bar.style.width = p;
    }));
  }

  function setupHoverParallax() {
    document.querySelectorAll('[data-parallax]').forEach(card => {
      card.addEventListener('mousemove', event => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
      });
      card.addEventListener('mouseleave', () => card.style.transform = '');
    });
  }

  window.addEventListener('resize', fitStage);
  window.addEventListener('load', () => {
    fitStage();
    setupPageTransitions();
    setupLightbox();
    setupFormModal();
    setupReviewCarousel();
    setupDsaPath();
    setupHoverParallax();
    requestAnimationFrame(() => document.body.classList.add('ready'));
  });
})();
