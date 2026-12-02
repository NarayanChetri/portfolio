/* ==========================================================================
   Narayan Chetri — Version 2 Interactions & Gentle Leaves Everywhere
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
  // 2. Pause / Resume Leaves Toggle (WCAG 2.2.2)
  // ------------------------------------------------------------------------
  var breezeToggle = document.getElementById('breezeToggle');
  if (breezeToggle) {
    var reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedQuery.matches) {
      document.body.classList.add('is-breeze-paused');
      breezeToggle.textContent = 'Resume leaves';
      breezeToggle.setAttribute('aria-label', 'Resume falling leaves and ambient animation');
    }

    breezeToggle.addEventListener('click', function () {
      var paused = document.body.classList.toggle('is-breeze-paused');
      breezeToggle.textContent = paused ? 'Resume leaves' : 'Pause leaves';
      breezeToggle.setAttribute(
        'aria-label',
        paused ? 'Resume falling leaves and ambient animation' : 'Pause falling leaves and ambient animation'
      );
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
  // 4. Sticky Project Scroll Spy (Smooth Crossfade Between Resume Projects)
  // ------------------------------------------------------------------------
  var projCards = document.querySelectorAll('.projects-desktop .proj-card[data-proj-index]');
  var projDescs = document.querySelectorAll('.proj-desc-sticky .proj-desc[data-desc-index]');

  if (projCards.length && projDescs.length && 'IntersectionObserver' in window) {
    var setActiveProject = function (index) {
      projDescs.forEach(function (desc) {
        desc.classList.toggle('is-active', desc.getAttribute('data-desc-index') === index);
      });
    };

    var projObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveProject(entry.target.getAttribute('data-proj-index'));
          }
        });
      },
      { root: null, rootMargin: '-28% 0px -42% 0px', threshold: 0 }
    );

    projCards.forEach(function (card) {
      projObs.observe(card);
      card.addEventListener('mouseenter', function () {
        setActiveProject(card.getAttribute('data-proj-index'));
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Interactive Veggity GeoJSON Proximity Preview
  // ------------------------------------------------------------------------
  var radiusBtns = document.querySelectorAll('[data-radius]');
  var veggityRows = document.querySelectorAll('#veggityPreviewList .ui-row');
  var veggityNote = document.getElementById('veggityPreviewNote');

  if (radiusBtns.length && veggityRows.length && veggityNote) {
    var applyRadius = function (maxKm) {
      var shown = 0;
      veggityRows.forEach(function (row) {
        var km = parseFloat(row.getAttribute('data-km') || '0');
        var visible = km <= maxKm;
        row.classList.toggle('is-hidden', !visible);
        if (visible) shown += 1;
      });
      veggityNote.textContent =
        'Showing ' + shown + ' active listing' + (shown === 1 ? '' : 's') +
        ' within ' + maxKm + ' km (expired produce filtered via expiresAt).';
    };

    radiusBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        radiusBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        applyRadius(parseFloat(btn.getAttribute('data-radius') || '3'));
      });
    });

    applyRadius(3);
  }

  // ------------------------------------------------------------------------
  // 6. Interactive OFFDP Sync Queue Preview
  // ------------------------------------------------------------------------
  var netBtns = document.querySelectorAll('[data-net]');
  var netState = document.getElementById('offdpNetState');
  var syncLabels = document.querySelectorAll('[data-sync-label]');
  var offdpNote = document.getElementById('offdpSyncNote');

  if (netBtns.length && netState && offdpNote) {
    netBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        netBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var isWifi = btn.getAttribute('data-net') === 'wifi';
        netState.textContent = isWifi ? 'Supabase Synced' : 'Offline Cache';
        syncLabels.forEach(function (lbl, idx) {
          lbl.textContent = isWifi ? 'Synced' : idx === 0 ? 'Queued (v1)' : 'Queued (v2)';
        });
        offdpNote.textContent = isWifi
          ? 'NetInfo Wi-Fi reconnection detected — delta queue pushed to Supabase with zero duplicates.'
          : 'Persisted in AsyncStorage; syncs every 15s on NetInfo Wi-Fi reconnection.';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. Side Quests Filter
  // ------------------------------------------------------------------------
  var sqCards = document.querySelectorAll('#sideQuestGrid .sq-card');
  var filterBtns = document.querySelectorAll('[data-sq-filter]');

  if (sqCards.length && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-sq-filter');
        sqCards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 8. Contact Form (Web3Forms) & Footer Year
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
