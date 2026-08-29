/* ===== NOVEA — interactions & animations ===== */
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Preloader ---------- */
  const pre = document.getElementById('preloader');
  const bar = document.getElementById('preBar');
  const count = document.getElementById('preCount');
  let p = 0;
  const tick = setInterval(() => {
    p += Math.floor(Math.random() * 12) + 4;
    if (p >= 100) { p = 100; clearInterval(tick); setTimeout(revealSite, 400); }
    if (bar) bar.style.width = p + '%';
    if (count) count.textContent = p + '%';
  }, 90);

  function revealSite() {
    pre.classList.add('done');
    document.body.style.overflow = '';
    initAnimations();
  }
  document.body.style.overflow = 'hidden';

  /* ---------- Custom cursor ---------- */
  const cur = document.getElementById('cursor');
  const fol = document.getElementById('cursorFollow');
  if (cur && window.matchMedia('(pointer:fine)').matches) {
    let mx = 0, my = 0, fx = 0, fy = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cur.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    const loop = () => {
      fx += (mx - fx) * 0.15; fy += (my - fy) * 0.15;
      fol.style.transform = `translate(${fx}px,${fy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll('a,button,[data-tilt]').forEach(el => {
      el.addEventListener('mouseenter', () => fol.classList.add('grow'));
      el.addEventListener('mouseleave', () => fol.classList.remove('grow'));
    });
  }

  /* ---------- Navbar scroll ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ---------- Burger / overlay menu ---------- */
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('menuOverlay');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
  });
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = '';
  }));

  /* ---------- Tilt effect ---------- */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });

  /* ---------- Swiper ---------- */
  if (window.Swiper) {
    new Swiper('.testiSwiper', {
      slidesPerView: 1, spaceBetween: 24, loop: true,
      autoplay: { delay: 4200 },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }
    });
  }
});

/* ---------- GSAP animations ---------- */
function initAnimations() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  /* Hero split lines rise */
  gsap.set('.hero__title .line span, .hero__title .line', {});
  const heroLines = document.querySelectorAll('.hero__title .line');
  gsap.from(heroLines, { yPercent: 120, opacity: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.1 });

  /* eyebrow + sub + button */
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  /* Counters */
  gsap.utils.toArray('.stat__num').forEach(el => {
    const target = +el.dataset.count;
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.to({ v: 0 }, {
          v: target, duration: 1.6, ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.floor(this.targets()[0].v); }
        });
      }
    });
  });

  /* Marquee subtle scroll speed */
  gsap.to('.marquee__track', {
    xPercent: -6, ease: 'none',
    scrollTrigger: { trigger: '.marquee', scrub: 1, start: 'top bottom', end: 'bottom top' }
  });

  /* CTA title line reveal */
  const cta = document.querySelector('[data-split-lines]');
  if (cta) gsap.from(cta, { opacity: 0, y: 40, duration: 1, scrollTrigger: { trigger: cta, start: 'top 85%' } });

  ScrollTrigger.refresh();
}
