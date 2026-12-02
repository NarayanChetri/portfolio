/* ==========================================================================
   Narayan Chetri — Version 2 Interactions & Gentle Nature Atmosphere
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Gentle Falling Botanical Leaves (lightweight, calm, non-intrusive)
  // ------------------------------------------------------------------------
  var leafLayer = document.getElementById('leafLayer');
  if (leafLayer) {
    var leafSpecs = [
      { left: '8%', size: 16, dur: '19s', delay: '-2s', swayA: '36px', swayB: '-28px', swayC: '22px', color: '#8ba488', op: '0.45' },
      { left: '19%', size: 13, dur: '24s', delay: '-9s', swayA: '-32px', swayB: '26px', swayC: '-18px', color: '#a5b795', op: '0.4' },
      { left: '32%', size: 18, dur: '21s', delay: '-5s', swayA: '44px', swayB: '-34px', swayC: '30px', color: '#7b997a', op: '0.42' },
      { left: '47%', size: 14, dur: '26s', delay: '-14s', swayA: '-26px', swayB: '38px', swayC: '-24px', color: '#b49f7d', op: '0.38' },
      { left: '61%', size: 15, dur: '20s', delay: '-11s', swayA: '32px', swayB: '-30px', swayC: '20px', color: '#8ba488', op: '0.44' },
      { left: '74%', size: 17, dur: '23s', delay: '-4s', swayA: '-40px', swayB: '28px', swayC: '-20px', color: '#6e8c6d', op: '0.42' },
      { left: '86%', size: 13, dur: '22s', delay: '-16s', swayA: '30px', swayB: '-26px', swayC: '18px', color: '#a5b795', op: '0.38' },
      { left: '93%', size: 16, dur: '25s', delay: '-7s', swayA: '-34px', swayB: '24px', swayC: '-22px', color: '#b49f7d', op: '0.36' }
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
      vein.setAttribute('stroke-opacity', '0.5');

      svg.appendChild(path);
      svg.appendChild(vein);
      wrap.appendChild(svg);
      leafLayer.appendChild(wrap);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Pause / Resume Breeze Toggle (WCAG 2.2.2)
  // ------------------------------------------------------------------------
  var breezeToggle = document.getElementById('breezeToggle');
  if (breezeToggle) {
    var reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedQuery.matches) {
      document.body.classList.add('is-breeze-paused');
      breezeToggle.textContent = 'Resume breeze';
      breezeToggle.setAttribute('aria-label', 'Resume ambient nature motion');
    }

    breezeToggle.addEventListener('click', function () {
      var paused = document.body.classList.toggle('is-breeze-paused');
      breezeToggle.textContent = paused ? 'Resume breeze' : 'Pause breeze';
      breezeToggle.setAttribute(
        'aria-label',
        paused ? 'Resume ambient nature motion' : 'Pause ambient nature motion'
      );
    });
  }

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Observer (safe fallback so content never stays hidden)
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
        { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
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
  // 4. Nav Active State on Scroll
  // ------------------------------------------------------------------------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
  if (navLinks.length) {
    var navTargets = navLinks
      .map(function (link) {
        var id = link.getAttribute('href').slice(1);
        return { link: link, el: document.getElementById(id) };
      })
      .filter(function (item) {
        return Boolean(item.el);
      });

    var updateNav = function () {
      var pos = window.scrollY + 150;
      var active = navTargets[0];
      navTargets.forEach(function (item) {
        if (item.el.offsetTop <= pos) {
          active = item;
        }
      });
      navTargets.forEach(function (item) {
        item.link.classList.toggle('is-active', item === active && window.scrollY > 180);
      });
    };

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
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
        ' within ' + maxKm + ' km (expired items auto-filtered via expiresAt).';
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
          : 'Stored locally in AsyncStorage; auto-syncs every 15s on NetInfo Wi-Fi reconnection.';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. Side Quests Ledger + Filter + Side Preview Switcher
  // ------------------------------------------------------------------------
  var ledgerRows = Array.prototype.slice.call(document.querySelectorAll('#sideQuestList .ledger-row'));
  var filterBtns = document.querySelectorAll('[data-sq-filter]');
  var previewImg = document.getElementById('sideQuestImg');
  var previewTitle = document.getElementById('sideQuestTitle');
  var previewNote = document.getElementById('sideQuestNote');

  if (ledgerRows.length && previewImg && previewTitle && previewNote) {
    var selectSideQuest = function (row) {
      ledgerRows.forEach(function (r) { r.classList.remove('is-active'); });
      row.classList.add('is-active');
      var img = row.getAttribute('data-img');
      var alt = row.getAttribute('data-alt');
      var title = row.getAttribute('data-title');
      var note = row.getAttribute('data-note');
      if (img) previewImg.src = img;
      if (alt) previewImg.alt = alt;
      if (title) previewTitle.textContent = title;
      if (note) previewNote.textContent = note;
    };

    ledgerRows.forEach(function (row) {
      row.addEventListener('mouseenter', function () { selectSideQuest(row); });
      row.addEventListener('focus', function () { selectSideQuest(row); });
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-sq-filter');
        var firstVisible = null;
        ledgerRows.forEach(function (row) {
          var match = filter === 'all' || row.getAttribute('data-category') === filter;
          row.classList.toggle('is-hidden', !match);
          if (match && !firstVisible) firstVisible = row;
        });
        if (firstVisible) selectSideQuest(firstVisible);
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
