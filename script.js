/* ==========================================================================
   Narayan Chetri — Version 2 Interactions, Dark Mode, Project Catalog & Leaves
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Minimal Gentle Falling Botanical Leaves (drifting over entire site)
  // ------------------------------------------------------------------------
  var leafLayer = document.getElementById('leafLayer');
  if (leafLayer) {
    var leafSpecs = [
      { left: '10%', size: 15, dur: '24s', delay: '-3s', swayA: '34px', swayB: '-24px', swayC: '20px', color: '#86a083', op: '0.38' },
      { left: '29%', size: 13, dur: '28s', delay: '-11s', swayA: '-28px', swayB: '22px', swayC: '-16px', color: '#a5b795', op: '0.34' },
      { left: '54%', size: 16, dur: '25s', delay: '-7s', swayA: '38px', swayB: '-30px', swayC: '24px', color: '#7b997a', op: '0.36' },
      { left: '76%', size: 14, dur: '27s', delay: '-16s', swayA: '-32px', swayB: '26px', swayC: '-18px', color: '#b09b79', op: '0.33' },
      { left: '90%', size: 15, dur: '23s', delay: '-14s', swayA: '26px', swayB: '-22px', swayC: '18px', color: '#86a083', op: '0.35' }
    ];

    var svgNS = 'http://www.w3.org/2000/svg';
    leafSpecs.forEach(function (spec) {
      var wrap = document.createElement('span');
      wrap.className = 'botanical-leaf';
      wrap.style.left = spec.left;
      wrap.style.setProperty('--dur', spec.dur);
      wrap.style.setProperty('--delay', spec.delay);
      wrap.style.setProperty('--sway-a', spec.swayA);
      wrap.style.setProperty('--sway-b', spec.swayB);
      wrap.style.setProperty('--sway-c', spec.swayC);
      wrap.style.setProperty('--leaf-opacity', spec.op);

      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('width', String(spec.size));
      svg.setAttribute('height', String(spec.size));

      var path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M4 20 C6 10 12 4 20 4 C20 12 14 18 4 20 Z');
      path.setAttribute('fill', spec.color);

      var vein = document.createElementNS(svgNS, 'path');
      vein.setAttribute('d', 'M4 20 Q11 13 18 6');
      vein.setAttribute('fill', 'none');
      vein.setAttribute('stroke', '#3b4e3e');
      vein.setAttribute('stroke-width', '0.8');
      vein.setAttribute('stroke-opacity', '0.45');

      svg.appendChild(path);
      svg.appendChild(vein);
      wrap.appendChild(svg);
      leafLayer.appendChild(wrap);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Dark / Light Nature Theme Toggle
  // ------------------------------------------------------------------------
  var themeToggle = document.getElementById('themeToggle');
  var themeLabel = document.getElementById('themeLabel');

  var syncThemeButton = function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  };

  if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener('click', function () {
      var currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var nextTheme = currentlyDark ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('nc-theme', nextTheme);
      } catch (e) {}
      syncThemeButton();
    });
  }

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var revealObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach(function (el) {
        revealObs.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-in');
      });
    }
  }

  // ------------------------------------------------------------------------
  // 4. Project Catalog Selector + Overview / Live View / Repository Modes
  // ------------------------------------------------------------------------
  var projectTabs = document.querySelectorAll('[data-project-tab]');
  var projectPanels = document.querySelectorAll('[data-project-panel]');

  if (projectTabs.length && projectPanels.length) {
    projectTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('data-project-tab');
        projectTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        projectPanels.forEach(function (panel) {
          panel.classList.toggle('is-active', panel.getAttribute('data-project-panel') === targetId);
        });
      });
    });

    projectPanels.forEach(function (panel) {
      var modeBtns = panel.querySelectorAll('[data-mode-btn]');
      var modePanes = panel.querySelectorAll('[data-mode-pane]');

      modeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var mode = btn.getAttribute('data-mode-btn');
          modeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          modePanes.forEach(function (pane) {
            var isMatch = pane.getAttribute('data-mode-pane') === mode;
            pane.classList.toggle('is-active', isMatch);
            if (isMatch && mode === 'live') {
              var iframe = pane.querySelector('iframe[data-src]');
              if (iframe && !iframe.getAttribute('src')) {
                iframe.setAttribute('src', iframe.getAttribute('data-src'));
              }
            }
          });
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Project Screenshot Carousels (Arrows + Dots + Keyboard)
  // ------------------------------------------------------------------------
  var carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach(function (carousel) {
    var imgs = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-img'));
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    var dotsWrap = carousel.querySelector('[data-carousel-dots]');
    var captionEl = carousel.querySelector('[data-carousel-caption]');

    if (!imgs.length) return;
    var index = 0;
    var dots = [];

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      imgs.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'View screenshot ' + (i + 1));
        dot.addEventListener('click', function () {
          renderSlide(i);
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    var renderSlide = function (nextIndex) {
      index = (nextIndex + imgs.length) % imgs.length;
      imgs.forEach(function (img, i) {
        img.classList.toggle('is-active', i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
      if (captionEl) {
        captionEl.textContent = imgs[index].getAttribute('data-caption') || imgs[index].alt || '';
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderSlide(index - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderSlide(index + 1);
      });
    }

    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderSlide(index - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderSlide(index + 1);
      }
    });

    renderSlide(0);
  });

  // ------------------------------------------------------------------------
  // 6. Contact Form (Web3Forms) & Footer Year
  // ------------------------------------------------------------------------
  var form = document.getElementById('contactform');
  if (form) {
    var submitBtn = document.getElementById('formSubmitBtn');
    var btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    var status = document.getElementById('formStatus');

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (form.botcheck && form.botcheck.checked) return;

      if (submitBtn) submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Sending...';
      if (status) {
        status.textContent = '';
        status.className = 'form-status small';
      }

      var formData = new FormData(form);
      var json = JSON.stringify(Object.fromEntries(formData));

      try {
        var response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: json
        });
        var result = await response.json();

        if (response.status === 200) {
          if (status) {
            status.textContent = "Message sent — I'll get back to you soon.";
            status.classList.add('is-success');
          }
          form.reset();
        } else {
          if (status) {
            status.textContent = result.message || 'Something went wrong. Please try again.';
            status.classList.add('is-error');
          }
        }
      } catch (err) {
        if (status) {
          status.textContent = 'Network error — please try again in a moment.';
          status.classList.add('is-error');
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Send message';
      }
    });
  }

  var yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
