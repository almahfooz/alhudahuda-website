(() => {
  'use strict';
  const root = document.querySelector('#hero-carousel');
  if (!root) return;
  const slides = [...root.querySelectorAll('.hero-slide')];
  const controls = root.querySelector('.hero-carousel-controls');
  const dots = [...controls.querySelectorAll('[data-slide-index]')];
  const previous = controls.querySelector('[data-carousel-prev]');
  const next = controls.querySelector('[data-carousel-next]');
  const play = controls.querySelector('[data-carousel-play]');
  const status = controls.querySelector('.hero-carousel-status');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, timer = null, paused = motion.matches, hover = false, focused = false;
  const isArabic = () => document.documentElement.lang === 'ar';
  const tr = (en, ar) => isArabic() ? ar : en;
  function translate() {
    root.setAttribute('aria-label', tr('Discover alhudahuda', 'اكتشف alhudahuda'));
    root.querySelectorAll('[data-carousel-en]').forEach(el => {
      el.textContent = isArabic() ? el.dataset.carouselAr : el.dataset.carouselEn;
    });
    root.querySelectorAll('[data-carousel-alt-en]').forEach(el => {
      el.alt = isArabic() ? el.dataset.carouselAltAr : el.dataset.carouselAltEn;
    });
    previous.setAttribute('aria-label', tr('Previous slide', 'الشريحة السابقة'));
    next.setAttribute('aria-label', tr('Next slide', 'الشريحة التالية'));
    previous.textContent = isArabic() ? '→' : '←';
    next.textContent = isArabic() ? '←' : '→';
    play.textContent = paused ? tr('Play', 'تشغيل') : tr('Pause', 'إيقاف مؤقت');
    play.setAttribute('aria-label', paused ? tr('Start automatic slides', 'تشغيل الشرائح تلقائياً') : tr('Pause automatic slides', 'إيقاف الشرائح التلقائية'));
  }
  function show(index, announce = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      slide.inert = i !== current;
      slide.setAttribute('aria-hidden', String(i !== current));
      dots[i].setAttribute('aria-current', String(i === current));
    });
    if (announce) status.textContent = tr(`Slide ${current + 1} of ${slides.length}: `, `الشريحة ${current + 1} من ${slides.length}: `) + dots[current].textContent;
  }
  function schedule() {
    clearInterval(timer); timer = null;
    if (!paused && !hover && !focused && !document.hidden) timer = setInterval(() => show(current + 1), 7500);
  }
  function manual(index) { paused = true; show(index, true); translate(); schedule(); }
  dots.forEach((dot, i) => dot.addEventListener('click', () => manual(i)));
  previous.addEventListener('click', () => manual(current - 1));
  next.addEventListener('click', () => manual(current + 1));
  play.addEventListener('click', () => { paused = !paused; translate(); schedule(); });
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const direction = (event.key === 'ArrowRight' ? 1 : -1) * (isArabic() ? -1 : 1);
    manual(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + direction);
    dots[current].focus();
  });
  root.addEventListener('mouseenter', () => { hover = true; schedule(); });
  root.addEventListener('mouseleave', () => { hover = false; schedule(); });
  root.addEventListener('focusin', () => { focused = true; schedule(); });
  root.addEventListener('focusout', event => { if (!root.contains(event.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { if (motion.matches) paused = true; translate(); schedule(); });
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  root.classList.add('is-ready'); controls.hidden = false; translate(); show(0); schedule();
})();
