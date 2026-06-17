// Philip & Guy of Merivale — shared interactions

// Intro overlay
window.addEventListener('load', function () {
  var intro = document.querySelector('.intro');
  if (intro) {
    setTimeout(function () { intro.classList.add('done'); }, 1300);
  }
});

document.addEventListener('DOMContentLoaded', function () {
  // Nav scroll state
  var nav = document.querySelector('.nav');
  var hasHero = !!document.querySelector('.hero');
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
      nav.classList.remove('at-top');
    } else {
      nav.classList.remove('scrolled');
      if (hasHero) nav.classList.add('at-top');
    }
  }
  if (hasHero && nav) nav.classList.add('at-top');
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  // Hero rolling slides
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var idx = 0;
    setInterval(function () {
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }, 6000);
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('in'); });
  }

  // Footer year
  var y = document.querySelector('#year');
  if (y) y.textContent = new Date().getFullYear();
});
