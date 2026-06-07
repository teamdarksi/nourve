/**
 * NourVé Co. — Common JS
 * Cursor, nav, scroll reveal, page transitions, smooth scroll
 *
 * @package NourVe_Co
 */

(function(){
  'use strict';

  /* ── CURSOR ── */
  var cD = document.getElementById('cDot');
  var cR = document.getElementById('cRing');
  if (cD && cR) {
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
    document.addEventListener('mousemove', function(e) {
      mx = e.clientX; my = e.clientY;
      cD.style.transform = 'translate(calc(' + mx + 'px - 50%), calc(' + my + 'px - 50%))';
    });
    document.addEventListener('mousedown', function() { cR.classList.add('click'); });
    document.addEventListener('mouseup', function() { cR.classList.remove('click'); });
    (function loop() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      cR.style.transform = 'translate(calc(' + rx + 'px - 50%), calc(' + ry + 'px - 50%))';
      requestAnimationFrame(loop);
    })();

    // Enlarge cursor on interactive elements
    var interactiveEls = document.querySelectorAll('a,button,.pc,.bc,.tc,.cat-card,.ig-item');
    interactiveEls.forEach(function(el) {
      el.addEventListener('mouseenter', function() { cR.classList.add('big'); });
      el.addEventListener('mouseleave', function() { cR.classList.remove('big'); });
    });
  }

  /* ── NAV STICKY ── */
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      nav.classList.toggle('sticky', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── HAMBURGER ── */
  var ham = document.getElementById('hamburger');
  var mob = document.getElementById('mobNav');
  if (ham && mob) {
    ham.addEventListener('click', function() {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        ham.classList.remove('open');
        mob.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SCROLL REVEAL ── */
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(function(el) {
    obs.observe(el);
  });

  /* ── PAGE TRANSITIONS ── */
  var pt = document.getElementById('pageTransition');
  if (pt) {
    // Entry transition
    if (pt.classList.contains('entering')) {
      requestAnimationFrame(function() {
        requestAnimationFrame(function() {
          pt.classList.remove('entering');
          pt.classList.add('done');
        });
      });
    }

    // Exit transition on internal links
    document.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('javascript') || this.target === '_blank') return;
        // Only transition for internal links
        if (href.indexOf(window.location.hostname) !== -1 || href.startsWith('/') || (!href.startsWith('http') && !href.startsWith('mailto'))) {
          e.preventDefault();
          pt.classList.remove('done');
          pt.classList.add('leaving');
          setTimeout(function() { window.location.href = href; }, 500);
        }
      });
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── PARALLAX (hero glows) ── */
  window.addEventListener('scroll', function() {
    var y = window.scrollY;
    var g = document.querySelector('.hero-glow');
    var g2 = document.querySelector('.hero-glow2');
    if (g) g.style.transform = 'translateY(' + (y * 0.15) + 'px)';
    if (g2) g2.style.transform = 'translateY(' + (-y * 0.1) + 'px)';
  }, { passive: true });

  /* ── WISHLIST TOGGLE (global) ── */
  document.querySelectorAll('.pc-wishlist').forEach(function(b) {
    b.addEventListener('click', function(e) {
      e.stopPropagation();
      this.textContent = this.textContent === '♡' ? '♥' : '♡';
      this.style.color = this.textContent === '♥' ? 'var(--gold)' : '';
    });
  });

  /* ── CART ADD ANIMATION (global) ── */
  document.querySelectorAll('.pc-hbtn').forEach(function(b) {
    if (/cart|download/i.test(b.textContent)) {
      b.addEventListener('click', function() {
        var orig = this.textContent;
        this.textContent = '✓';
        this.style.background = 'var(--gold)';
        var self = this;
        setTimeout(function() { self.textContent = orig; self.style.background = ''; }, 1600);
      });
    }
  });

  /* ── BC ADD (bestsellers) ── */
  document.querySelectorAll('.bc-add').forEach(function(b) {
    b.addEventListener('click', function() {
      var orig = this.textContent;
      this.textContent = '✓';
      this.style.background = 'var(--gold)';
      var self = this;
      setTimeout(function() { self.textContent = orig; self.style.background = ''; }, 1600);
    });
  });

})();
