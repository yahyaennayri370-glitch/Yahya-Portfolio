/* =====================================================================
   Portfolio — interactions
   ===================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav : stuck state + burger ---------- */
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');

  function onScroll() {
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    if (!links) return;
    links.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var sibs = Array.prototype.slice.call(el.parentNode.children).filter(function (n) {
            return n.classList && n.classList.contains('reveal');
          });
          var idx = sibs.indexOf(el);
          el.style.transitionDelay = Math.min(idx < 0 ? 0 : idx, 5) * 75 + 'ms';
          el.classList.add('is-in');
          io.unobserve(el);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length) {
    var ticking = false;
    function updateActive() {
      ticking = false;
      var probe = window.scrollY + window.innerHeight * 0.38;
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top + window.scrollY <= probe) current = sections[i];
      }
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', !!current && a.getAttribute('href') === '#' + current.id);
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateActive); }
    }, { passive: true });
    updateActive();
  }

  /* ---------- parallax sur les cartes flottantes ---------- */
  var stage = document.querySelector('.stage');
  var floaters = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (stage && floaters.length && !reduced && window.matchMedia('(pointer:fine)').matches) {
    var raf = null;
    stage.addEventListener('mousemove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        floaters.forEach(function (el) {
          var f = parseFloat(el.getAttribute('data-parallax')) || 0;
          var sp = parseFloat(el.getAttribute('data-speed')) || 1;
          el.style.transform = 'translate3d(' + (x * f * 120 * sp) + 'px,' + (y * f * 120 * sp) + 'px,0)';
        });
        raf = null;
      });
    });
    stage.addEventListener('mouseleave', function () {
      floaters.forEach(function (el) { el.style.transform = ''; });
    });
  }

  /* ---------- copier l'email ---------- */
  var toast = document.getElementById('toast');
  var copyBtn = document.getElementById('copyMail');
  var copyHint = document.getElementById('copyHint');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (err) { /* noop */ }
    document.body.removeChild(ta);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var mail = copyBtn.getAttribute('data-mail') || '';
      var done = function () {
        showToast('Adresse copiée : ' + mail);
        if (copyHint) copyHint.textContent = 'Copié ✓';
        setTimeout(function () { if (copyHint) copyHint.textContent = "Copier l'adresse"; }, 2600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done, function () { fallbackCopy(mail); done(); });
      } else {
        fallbackCopy(mail);
        done();
      }
    });
  }

  /* ---------- mailto : le clic sur la carte doit aussi ouvrir le mail ---------- */
  if (copyBtn) {
    copyBtn.addEventListener('dblclick', function () {
      window.location.href = 'mailto:' + copyBtn.getAttribute('data-mail');
    });
  }

  /* ----------.year sur le footer ---------- */
  var copy = document.querySelector('.foot__copy');
  if (copy) copy.textContent = '© ' + new Date().getFullYear() + ' Yahya Ennayri — Conçu et développé en propre.';
})();
