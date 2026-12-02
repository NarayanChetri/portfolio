/* ==========================================================================
   Narayan Chetri — Version 2 Interactions, Dark Mode, Carousels & Leaves
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Minimal Gentle Falling Botanical Leaves (drifting over entire site)
  // ------------------------------------------------------------------------
  var leafLayer = document.getElementById('leafLayer');
  if (leafLayer) {
    var leafSpecs = [
      { left: '10%', size: 15, dur: '24s', delay: '-3s', swayA: '34px', swayB: '-24px', swayC: '20px', color: '#2d5f63', op: '0.32' },
      { left: '29%', size: 13, dur: '28s', delay: '-11s', swayA: '-28px', swayB: '22px', swayC: '-16px', color: '#588a8e', op: '0.30' },
      { left: '54%', size: 16, dur: '25s', delay: '-7s', swayA: '38px', swayB: '-30px', swayC: '24px', color: '#c2674a', op: '0.32' },
      { left: '76%', size: 14, dur: '27s', delay: '-16s', swayA: '-32px', swayB: '26px', swayC: '-18px', color: '#4c7c80', op: '0.30' },
      { left: '90%', size: 15, dur: '23s', delay: '-14s', swayA: '26px', swayB: '-22px', swayC: '18px', color: '#2d5f63', op: '0.28' }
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
      vein.setAttribute('stroke', '#172b33');
      vein.setAttribute('stroke-width', '0.8');
      vein.setAttribute('stroke-opacity', '0.45');

      svg.appendChild(path);
      svg.appendChild(vein);
      wrap.appendChild(svg);
      leafLayer.appendChild(wrap);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Dark / Light Mode Toggle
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
  // 3. Smooth Scroll-In & Scroll-Out Reveal Observer
  // ------------------------------------------------------------------------
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var revealObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
            } else {
              entry.target.classList.remove('is-in');
            }
          });
        },
        { threshold: 0.02, rootMargin: '40px 0px -10px 0px' }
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
  // 4. OFFDP Interactive Mobile Interface Walkthrough
  // ------------------------------------------------------------------------
  var offdpWalkthroughs = document.querySelectorAll('[data-offdp-walkthrough]');
  offdpWalkthroughs.forEach(function (offdpBox) {
    var offdpSteps = Array.prototype.slice.call(offdpBox.querySelectorAll('[data-offdp-step]'));
    var offdpScreens = Array.prototype.slice.call(offdpBox.querySelectorAll('.offdp-screen-img'));
    var offdpCountEl = offdpBox.querySelector('[data-offdp-count]');
    var offdpCaptionEl = offdpBox.querySelector('[data-offdp-caption]');

    var selectOffdpScreen = function (idx) {
      offdpSteps.forEach(function (btn, i) {
        var active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      offdpScreens.forEach(function (img, i) {
        img.classList.toggle('is-active', i === idx);
      });
      if (offdpCountEl) {
        offdpCountEl.textContent = (idx + 1) + ' / ' + offdpSteps.length + ' Screens';
      }
      var activeBtn = offdpSteps[idx];
      if (offdpCaptionEl && activeBtn) {
        var title = activeBtn.getAttribute('data-title') || '';
        var desc = activeBtn.getAttribute('data-caption') || '';
        offdpCaptionEl.innerHTML = '<strong>' + title + ':</strong> ' + desc;
      }
    };

    offdpSteps.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        selectOffdpScreen(i);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 4. Sticky Project Scroll Spy (Deterministic Position + Hysteresis)
  // ------------------------------------------------------------------------
  var desktopProjects = document.querySelector('.projects-desktop');
  var projCards = Array.prototype.slice.call(
    document.querySelectorAll('.projects-desktop .proj-card[data-proj-index]')
  );
  var projDescs = Array.prototype.slice.call(
    document.querySelectorAll('.proj-desc-sticky .proj-desc[data-desc-index]')
  );

  if (desktopProjects && projCards.length && projDescs.length) {
    var activeProjIndex = projCards[0].getAttribute('data-proj-index') || '0';
    var spyRaf = 0;

    var setActiveProject = function (index) {
      if (!index) {
        return;
      }
      activeProjIndex = index;
      projDescs.forEach(function (desc) {
        desc.classList.toggle('is-active', desc.getAttribute('data-desc-index') === index);
      });
    };

    var updateActiveProject = function () {
      spyRaf = 0;
      if (window.getComputedStyle(desktopProjects).display === 'none') {
        return;
      }

      var focusY = window.innerHeight * 0.42;
      var entries = projCards.map(function (card) {
        var r = card.getBoundingClientRect();
        var dist = 0;
        if (focusY < r.top) {
          dist = r.top - focusY;
        } else if (focusY > r.bottom) {
          dist = focusY - r.bottom;
        }
        return {
          index: card.getAttribute('data-proj-index'),
          rect: r,
          dist: dist
        };
      });

      // Clamp cleanly above first card and below last card
      var first = entries[0];
      var last = entries[entries.length - 1];
      if (focusY <= first.rect.top) {
        if (activeProjIndex !== first.index) {
          setActiveProject(first.index);
        }
        return;
      }
      if (focusY >= last.rect.bottom) {
        if (activeProjIndex !== last.index) {
          setActiveProject(last.index);
        }
        return;
      }

      // Direct hit inside a card wins immediately
      for (var i = 0; i < entries.length; i += 1) {
        if (entries[i].dist === 0) {
          if (activeProjIndex !== entries[i].index) {
            setActiveProject(entries[i].index);
          }
          return;
        }
      }

      // In the gap between cards: pick nearest edge with 14px hysteresis to avoid micro-scroll flicker
      var best = entries[0];
      var currentEntry = entries[0];
      entries.forEach(function (item) {
        if (item.dist < best.dist) {
          best = item;
        }
        if (item.index === activeProjIndex) {
          currentEntry = item;
        }
      });

      if (best.index !== activeProjIndex && best.dist + 14 < currentEntry.dist) {
        setActiveProject(best.index);
      }
    };

    var scheduleProjectSpy = function () {
      if (!spyRaf) {
        spyRaf = window.requestAnimationFrame(updateActiveProject);
      }
    };

    window.addEventListener('scroll', scheduleProjectSpy, { passive: true });
    window.addEventListener('resize', scheduleProjectSpy, { passive: true });
    window.addEventListener('load', updateActiveProject);

    projCards.forEach(function (card) {
      card.addEventListener('click', function () {
        setActiveProject(card.getAttribute('data-proj-index'));
      });
    });

    setActiveProject(activeProjIndex);
    updateActiveProject();
  }

  // ------------------------------------------------------------------------
  // 5. Project Screenshot Carousels (Previous / Next + Keyboard Arrows)
  // ------------------------------------------------------------------------
  var carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach(function (carousel) {
    var imgs = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-img'));
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    var countEl = carousel.querySelector('[data-carousel-count]');
    var captionEl = carousel.querySelector('[data-carousel-caption]');

    if (!imgs.length) return;
    var index = 0;

    var renderSlide = function (nextIndex) {
      index = (nextIndex + imgs.length) % imgs.length;
      imgs.forEach(function (img, i) {
        img.classList.toggle('is-active', i === index);
      });
      if (countEl) {
        countEl.textContent = (index + 1) + ' / ' + imgs.length;
      }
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
