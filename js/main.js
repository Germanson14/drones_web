// Altura Drones — interacciones de la página
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Borde de la navegación al hacer scroll
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú móvil
  const toggle = $('.menu-toggle');
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open);
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  // Aparición al hacer scroll
  const targets = $$('.section-head, .service, .step, .product, .workshop-copy, .figures div, .contact-info, .form');
  targets.forEach((el, i) => {
    el.classList.add('on-scroll');
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  targets.forEach(el => io.observe(el));

  // Contadores del hero
  const fmt = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    const start = performance.now();
    const dur = 1600;
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt.format(Math.round(end * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 600);
  });

  // Filtros de la tienda
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const f = btn.dataset.filter;
    $$('.product').forEach(p => {
      const show = f === 'all' || p.dataset.cat === f;
      p.classList.toggle('hidden', !show);
      if (show) p.classList.add('in');
    });
  }));

  // Carrito (solo visual)
  const toast = $('.toast');
  let cart = 0, toastTimer;
  const showToast = html => {
    toast.innerHTML = html;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  $$('.add').forEach(btn => btn.addEventListener('click', () => {
    cart++;
    const name = btn.closest('.product').querySelector('h3').textContent;
    showToast(`${name} añadido · <b>${cart} en el carrito</b>`);
  }));

  // Testimonios rotativos
  const quotes = $$('.quote');
  const dots = $$('.quote-dots button');
  let current = 0, rotation;
  const show = i => {
    quotes[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = i;
    quotes[current].classList.add('active');
    dots[current].classList.add('active');
  };
  const start = () => { rotation = setInterval(() => show((current + 1) % quotes.length), 6000); };
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(rotation); show(i); start(); }));
  start();

  // Formulario (validación en cliente; no envía datos a ningún servidor)
  const form = $('.form');
  const status = $('.form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['name', 'email'].forEach(id => {
      const input = $('#' + id);
      const valid = id === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value) : input.value.trim().length > 1;
      input.parentElement.classList.toggle('error', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = 'Revisa tu nombre y email.'; return; }
    const ref = 'AD-' + Math.floor(10000 + Math.random() * 89999);
    status.textContent = `Solicitud registrada (${ref}). Te contestamos en menos de 24 h laborables.`;
    form.reset();
  });
})();
