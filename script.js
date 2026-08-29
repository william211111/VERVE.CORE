(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // stagger siblings slightly for a more choreographed feel
          const delay = Array.from(entry.target.parentElement?.children || [])
            .filter(c => c.hasAttribute('data-reveal'))
            .indexOf(entry.target);
          entry.target.style.transitionDelay = `${Math.min(delay, 5) * 60}ms`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Custom cursor (desktop only) ---------- */
  const cursor = document.querySelector('[data-cursor]');
  if (cursor && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.classList.add('is-active');
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  }

  /* ---------- Product variant selector ---------- */
  document.querySelectorAll('[data-variant]').forEach(card => {
    card.addEventListener('click', () => {
      card.closest('.variant-row').querySelectorAll('[data-variant]').forEach(c => c.setAttribute('aria-pressed', 'false'));
      card.setAttribute('aria-pressed', 'true');
    });
  });

  /* ---------- Compound explorer ---------- */
  const compoundData = [
    {
      id: 'A01', name: 'Yerba Mate Extract', amount: '1,500 mg',
      purpose: 'Included as the formula\u2019s primary source of natural caffeine, for daily energy and focus.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE — one or two sentences describing the supporting research, with citation]'
    },
    {
      id: 'A02', name: 'Green Tea Extract', amount: '500 mg',
      purpose: 'A natural source of caffeine and polyphenols, included alongside L-theanine in the formula.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A03', name: 'Inulin / Chicory Fiber', amount: '2,000 mg',
      purpose: 'A prebiotic fiber, included as the formula\u2019s primary fiber source and for texture.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A04', name: 'Lemon Juice Powder', amount: '500 mg',
      purpose: 'Included for flavor and natural acidity.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A05', name: 'Ginger Extract', amount: '100 mg',
      purpose: 'A traditional botanical, included for flavor and formulation balance.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A06', name: 'Hibiscus Extract', amount: '100 mg',
      purpose: 'A traditional botanical, included for flavor and color.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A07', name: 'L-Theanine', amount: '100 mg',
      purpose: 'An amino acid commonly paired with caffeine sources in the formula.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A08', name: 'Magnesium Citrate', amount: '300 mg*',
      purpose: 'A mineral compound included in the formula. *See product label for footnote detail.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A09', name: 'Vitamin C', amount: '80 mg',
      purpose: 'An essential vitamin, included as part of the formula\u2019s nutrient profile.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A10', name: 'Natural Citrus Flavor', amount: '200 mg',
      purpose: 'Included for flavor.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A11', name: 'Citric Acid', amount: '300 mg',
      purpose: 'Included for flavor and acidity regulation.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A12', name: 'Steviol Glycosides', amount: 'To taste',
      purpose: 'A natural, stevia-derived sweetener, added to taste.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    },
    {
      id: 'A13', name: 'Natural Flavor', amount: 'To taste',
      purpose: 'Added to taste, as part of the overall flavor profile.',
      source: '[SOURCE / ORIGIN]', sourcing: '[SOURCING INFORMATION]',
      evidence: '[RELEVANT EVIDENCE]'
    }
  ];

  const compoundIndex = document.querySelector('[data-compound-index]');
  const compoundDetail = document.querySelector('[data-compound-detail]');

  function renderCompoundTabs() {
    if (!compoundIndex) return;
    compoundIndex.innerHTML = compoundData.map((c, i) => `
      <button class="compound-tab" role="tab" aria-selected="${i === 0}" data-compound="${i}">
        <span class="compound-tab__id">${c.id}</span>
        <span class="compound-tab__name">${c.name}</span>
      </button>`).join('');
    compoundIndex.querySelectorAll('[data-compound]').forEach(tab => {
      tab.addEventListener('click', () => {
        compoundIndex.querySelectorAll('[data-compound]').forEach(t => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        renderCompound(Number(tab.dataset.compound));
      });
    });
  }

  function renderCompound(index) {
    const c = compoundData[index];
    if (!c || !compoundDetail) return;
    compoundDetail.innerHTML = `
      <div class="compound-card" data-compound-panel="${index}">
        <div class="compound-card__visual"><span>[INGREDIENT PHOTOGRAPHY / ILLUSTRATION]</span></div>
        <div class="compound-card__body">
          <span class="compound-card__id">Specimen ${c.id}</span>
          <h3>${c.name}</h3>
          <p class="compound-card__purpose">${c.purpose}</p>
          <dl class="compound-card__meta">
            <div><dt>Amount per serving</dt><dd>${c.amount}</dd></div>
            <div><dt>Source</dt><dd>${c.source}</dd></div>
            <div><dt>Sourcing method</dt><dd>${c.sourcing}</dd></div>
          </dl>
          <p class="compound-card__evidence"><span class="tag-dotted">Evidence</span>${c.evidence}</p>
        </div>
      </div>`;
  }

  if (compoundIndex) {
    renderCompoundTabs();
    renderCompound(0);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('[data-faq]').forEach(item => {
    const trigger = item.querySelector('.faq-item__trigger');
    const panel = item.querySelector('.faq-item__panel');
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? '0px' : panel.scrollHeight + 'px';
    });
  });

  /* ---------- Product finder (personalization stepper) ---------- */
  const finderStages = document.querySelectorAll('[data-finder-stage]');
  const finderResult = document.querySelector('[data-finder-result]');
  const finderProgress = document.querySelector('[data-finder-progress]');
  const finderRestart = document.querySelector('[data-finder-restart]');
  const finderAnswers = [];

  function showFinderStage(index) {
    finderStages.forEach(stage => {
      stage.hidden = Number(stage.dataset.finderStage) !== index;
    });
    if (finderResult) finderResult.hidden = true;
    if (finderProgress) finderProgress.style.width = `${Math.min(((index + 1) / finderStages.length) * 100, 100)}%`;
  }

  function showFinderResult() {
    finderStages.forEach(s => s.hidden = true);
    if (finderProgress) finderProgress.style.width = '100%';
    if (finderResult) {
      finderResult.hidden = false;
      const title = finderResult.querySelector('[data-finder-result-title]');
      const body = finderResult.querySelector('[data-finder-result-body]');
      // Non-diagnostic: maps answer pattern to a placeholder variant suggestion only.
      const wantsProfessional = finderAnswers.some(a => /professional/i.test(a));
      if (wantsProfessional) {
        if (title) title.textContent = 'Speak with a professional first';
        if (body) body.textContent = 'Based on what you shared, we\'d recommend checking with a healthcare professional before choosing a format. In the meantime, you\'re welcome to browse the full ingredient disclosure.';
      } else {
        if (title) title.textContent = '[RECOMMENDED VARIANT NAME]';
        if (body) body.textContent = `Based on your preferences (${finderAnswers.join(', ')}), [RECOMMENDED VARIANT NAME] is a reasonable starting point. [RESULT DESCRIPTION]`;
      }
    }
  }

  document.querySelectorAll('[data-finder-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      finderAnswers.push(btn.textContent.trim());
      const currentStage = btn.closest('[data-finder-stage]');
      const currentIndex = Number(currentStage.dataset.finderStage);
      if (currentIndex + 1 < finderStages.length) {
        showFinderStage(currentIndex + 1);
      } else {
        showFinderResult();
      }
    });
  });

  if (finderRestart) {
    finderRestart.addEventListener('click', () => {
      finderAnswers.length = 0;
      showFinderStage(0);
    });
  }
  if (finderStages.length) showFinderStage(0);

  /* ---------- Shop configurator ---------- */
  const purchaseButtons = document.querySelectorAll('[data-purchase]');
  const frequencyField = document.querySelector('[data-frequency-field]');
  purchaseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      purchaseButtons.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-checked', 'false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');
      if (frequencyField) frequencyField.style.display = btn.dataset.purchase === 'subscribe' ? '' : 'none';
    });
  });

  document.querySelectorAll('.shop__pill-group .shop__pill').forEach(pill => {
    pill.addEventListener('click', () => {
      pill.closest('.shop__pill-group').querySelectorAll('.shop__pill').forEach(p => p.setAttribute('aria-checked', 'false'));
      pill.setAttribute('aria-checked', 'true');
    });
  });

  const qtyValue = document.querySelector('[data-qty-value]');
  document.querySelector('[data-qty-decrease]')?.addEventListener('click', () => {
    if (!qtyValue) return;
    qtyValue.textContent = Math.max(1, Number(qtyValue.textContent) - 1);
  });
  document.querySelector('[data-qty-increase]')?.addEventListener('click', () => {
    if (!qtyValue) return;
    qtyValue.textContent = Number(qtyValue.textContent) + 1;
  });

  /* ---------- Nav background on scroll (subtle state, not required but nice) ---------- */
  const nav = document.querySelector('[data-nav]');
  if (nav) {
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.style.boxShadow = y > 40 ? '0 1px 0 rgba(18,22,15,.08)' : 'none';
      lastY = y;
    }, { passive: true });
  }
})();
