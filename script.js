/**
 * Rahul Chavan Portfolio — Interactive Behavior (Vanilla JS)
 */
(function () {
  'use strict';

  /* ========================================================================
     1. Verified Case Study Data for Interactive Modal
     ======================================================================== */
  var CASE_STUDIES = {
    'llm-chatbot': {
      title: 'Enterprise LLM Backend, Semantic Engine & Anti-Hallucination Prompting',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs'],
      impacts: ['80% Faster Data Retrieval'],
      problem:
        'Business, Operations, and Marketing teams relied heavily on analysts for recurring ad-hoc SQL queries, creating reporting bottlenecks and slowing down day-to-day decision-making.',
      solution:
        'Architected an enterprise LLM backend featuring a database semantic abstraction layer, a Text-to-SQL query translation engine over PostgreSQL, and dynamic few-shot prompt templates with strict output schema constraints to eliminate LLM hallucinations.',
      impactDetail:
        'Cut ad-hoc data retrieval cycles by 80%, empowering non-technical stakeholders with reliable self-service data access while freeing data science bandwidth for modeling.',
      stack: ['Python', 'SQL', 'PostgreSQL', 'Text-to-SQL Pipelines', 'Prompt Engineering', 'Semantic Abstraction Layers']
    },
    'pipeline-diagnostics': {
      title: 'Agentic LLM Pipeline Triage & Anomaly Diagnostics',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs', 'Data Engineering'],
      impacts: ['75% Lower Triage Latency'],
      problem:
        'Diagnosing distributed data pipeline failures and telemetry anomalies required manual log inspection across multiple tables and jobs, delaying incident resolution.',
      solution:
        'Built an agentic diagnostics workflow integrating Claude via structured reasoning workflows and Python to ingest and parse distributed pipeline diagnostics, surface affected downstream assets, and pinpoint telemetry anomalies.',
      impactDetail:
        'Reduced pipeline triage latency by 75%, significantly improving data reliability and engineering response speed.',
      stack: ['Claude', 'LLM Integration', 'Python', 'Real-time Dashboard Analytics']
    },
    'snowflake-dbt': {
      title: 'Feature Store & Snowflake/dbt Warehouse Reliability (Metago)',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['Data Engineering'],
      impacts: ['95% Fewer dbt Failures', '50% Faster Model Ingestion & Compute'],
      problem:
        'Legacy transformation jobs suffered from frequent failures—occurring roughly every other day—causing stale dashboards, delayed ML feature ingestion, and eroded stakeholder trust.',
      solution:
        'Modernized the warehouse architecture by engineering optimized dimensional schemas in Snowflake and dbt with modular SQL models, incremental materializations, automated testing, and dependency-aware orchestration.',
      impactDetail:
        'Slashed dbt pipeline failure rates by 95% (from every other day down to 1–2 incidents per month) and accelerated downstream model ingestion and analytics compute by 50%.',
      stack: ['Snowflake', 'dbt', 'SQL', 'Dimensional Schemas', 'Data Pipeline Engineering']
    },
    'bert-targeting': {
      title: 'BERT Sequence Classification & Predictive Donation Cohort Models',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['ML & Growth'],
      impacts: ['-30% Communication Fatigue', '+18% Sales Conversion', '+8% Donor Revenue'],
      problem:
        'Broad, untargeted donor outreach led to high communication fatigue, agent bandwidth waste, and suboptimal sales conversion rates.',
      solution:
        'Fine-tuned BERT sequence classification models (PyTorch / Hugging Face) for customer demographic and community inference, paired with scikit-learn ML donor cohort propensity models and feature engineering.',
      impactDetail:
        'Reduced communication fatigue by 30%, lifted sales conversion by 18%, and increased donor conversion revenue by 8%.',
      stack: ['PyTorch / Hugging Face', 'BERT', 'scikit-learn', 'Cohort Modeling', 'Feature Engineering']
    },
    'marketing-attribution': {
      title: 'Google Meridian Bayesian MMM & Predictive Retention Telemetry',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['ML & Growth'],
      impacts: ['+12% Multi-Channel ROI', '+13% Subscription Retention', '+10% Intl. Conversion'],
      problem:
        'Multi-channel acquisition spend and subscription funnels lacked causal incrementality measurement, making budget allocation and retention interventions difficult to optimize.',
      solution:
        'Implemented Google Meridian Bayesian Marketing Mix Modeling (MMM) to estimate cross-channel incremental ROAS alongside predictive interaction matrices on behavioral telemetry and controlled A/B testing.',
      impactDetail:
        'Drove a 12% lift in multi-channel advertising ROI, a 13% increase in subscription retention, and a 10% lift in international conversion.',
      stack: ['Google Meridian MMM', 'Causal Inference', 'A/B Testing', 'Retention Modeling', 'SQL']
    },
    'content-gpt': {
      title: '"Content GPT" GenAI App, Batch Scoring & Pricing Elasticity',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs', 'Data Engineering'],
      impacts: ['+50% Ops Productivity', '+20% Organic Engagement', '+12% Tip Yield / +16% Premium Revenue'],
      problem:
        'Internal operations teams spent excessive manual effort drafting campaign content, campaign scoring feeds lacked frequent refreshes, and pricing tiers needed empirical elasticity validation.',
      solution:
        'Developed "Content GPT" using OpenAI APIs, Streamlit, and few-shot creative prompts; deployed automated batch scoring algorithms refreshed every 4 hours via AWS Lambda & S3; and executed pricing elasticity A/B hypothesis tests.',
      impactDetail:
        'Delivered a 50% operational productivity surge, a 20% lift in organic campaign engagement, a 12% tip yield expansion, and 16% premium tier revenue growth.',
      stack: ['OpenAI APIs', 'Streamlit', 'AWS Lambda', 'AWS S3', 'Hypothesis Testing']
    }
  };

  /* ========================================================================
     2. Utility: Toast Notification
     ======================================================================== */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 3000);
  }

  /* ========================================================================
     3. Calm Dark / Light Theme Toggle (Persisted in localStorage)
     ======================================================================== */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      var isDark = theme === 'dark';
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0F1716' : '#F6F8F7');
    }
  }

  var initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('rc-portfolio-theme', next);
      } catch (e) {}
    });
  }

  /* ========================================================================
     4. Mobile Hamburger Drawer
     ======================================================================== */
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        setMobileMenu(false);
      }
    });
  }

  /* ========================================================================
     5. Active Section Highlighting in Navbar
     ======================================================================== */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var trackedSections = navLinks
    .map(function (link) {
      var id = link.getAttribute('data-section');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var activeId = entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    trackedSections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* ========================================================================
     6. Animated KPI Count-Up Cards
     ======================================================================== */
  var kpiCounters = Array.prototype.slice.call(document.querySelectorAll('.kpi-counter'));
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';

    if (prefersReducedMotion) {
      el.textContent = prefix + target + suffix;
      return;
    }

    var duration = 950;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      el.textContent = prefix + current + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = prefix + target + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && kpiCounters.length > 0) {
    var kpiObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    kpiCounters.forEach(function (counter) {
      kpiObserver.observe(counter);
    });
  } else {
    kpiCounters.forEach(animateCounter);
  }

  /* ========================================================================
     7. Case Studies Category Filter Tabs & Horizontal Carousel
     ======================================================================== */
  var projectFilterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));
  var carouselEl = document.getElementById('projects-grid');
  var carouselWrapEl = document.querySelector('.projects-carousel-wrap');
  var carouselPrevBtn = document.getElementById('carousel-prev');
  var carouselNextBtn = document.getElementById('carousel-next');
  var carouselDotsEl = document.getElementById('carousel-dots');
  var carouselScrollTicking = false;

  // Live auto-rotating carousel state
  var autoScrollRafId = null;
  var autoScrollLastTs = 0;
  var autoScrollPos = 0;
  var autoScrollDir = 1; // 1 = forward, -1 = backward
  var autoScrollPauseUntil = 0;
  var isPointerInsideCarousel = false;
  var isFocusInsideCarousel = false;
  var isTouchPaused = false;
  var touchResumeTimer = null;

  function isCarouselPaused() {
    var modalOpen = modalBackdrop && !modalBackdrop.hidden;
    return (
      prefersReducedMotion ||
      isPointerInsideCarousel ||
      isFocusInsideCarousel ||
      isTouchPaused ||
      modalOpen
    );
  }

  function stepAutoCarousel(ts) {
    autoScrollRafId = null;
    if (!carouselEl || isCarouselPaused()) return;

    var maxScroll = Math.max(0, carouselEl.scrollWidth - carouselEl.clientWidth);
    if (maxScroll <= 6) {
      carouselEl.classList.remove('is-auto-scrolling');
      return;
    }

    if (!autoScrollLastTs) {
      autoScrollLastTs = ts;
      autoScrollPos = carouselEl.scrollLeft;
    }

    var dt = Math.min((ts - autoScrollLastTs) / 1000, 0.05);
    autoScrollLastTs = ts;

    if (ts >= autoScrollPauseUntil) {
      carouselEl.classList.add('is-auto-scrolling');
      var speedPxPerSec = 32;
      autoScrollPos += autoScrollDir * speedPxPerSec * dt;

      if (autoScrollPos >= maxScroll) {
        autoScrollPos = maxScroll;
        autoScrollDir = -1;
        autoScrollPauseUntil = ts + 950;
      } else if (autoScrollPos <= 0) {
        autoScrollPos = 0;
        autoScrollDir = 1;
        autoScrollPauseUntil = ts + 950;
      }

      carouselEl.scrollLeft = autoScrollPos;
    }

    autoScrollRafId = window.requestAnimationFrame(stepAutoCarousel);
  }

  function startAutoCarousel() {
    if (!carouselEl || isCarouselPaused() || autoScrollRafId) return;
    autoScrollLastTs = 0;
    autoScrollPos = carouselEl.scrollLeft;
    autoScrollRafId = window.requestAnimationFrame(stepAutoCarousel);
  }

  function stopAutoCarousel() {
    if (autoScrollRafId) {
      window.cancelAnimationFrame(autoScrollRafId);
      autoScrollRafId = null;
    }
    if (carouselEl) {
      carouselEl.classList.remove('is-auto-scrolling');
    }
  }

  function getVisibleProjectCards() {
    return projectCards.filter(function (card) {
      return !card.hidden;
    });
  }

  function getCarouselStep() {
    var visible = getVisibleProjectCards();
    if (visible.length === 0) return 380;
    var rect = visible[0].getBoundingClientRect();
    return rect.width + 20;
  }

  function updateCarouselUI() {
    carouselScrollTicking = false;
    if (!carouselEl) return;

    var visible = getVisibleProjectCards();
    var step = getCarouselStep();
    var scrollLeft = carouselEl.scrollLeft;
    var maxScroll = Math.max(0, carouselEl.scrollWidth - carouselEl.clientWidth);
    var activeIndex = step > 0 ? Math.round(scrollLeft / step) : 0;
    activeIndex = Math.max(0, Math.min(activeIndex, Math.max(0, visible.length - 1)));

    if (carouselPrevBtn) {
      carouselPrevBtn.disabled = scrollLeft <= 6;
    }
    if (carouselNextBtn) {
      carouselNextBtn.disabled = maxScroll <= 6 || scrollLeft >= maxScroll - 6;
    }

    if (carouselDotsEl) {
      var dots = Array.prototype.slice.call(carouselDotsEl.querySelectorAll('.carousel-dot'));
      dots.forEach(function (dot, idx) {
        var isActive = idx === activeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-pressed', String(isActive));
      });
    }
  }

  function rebuildCarouselDots() {
    if (!carouselDotsEl || !carouselEl) return;
    var visible = getVisibleProjectCards();
    carouselDotsEl.innerHTML = '';

    visible.forEach(function (card, idx) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Go to case study ' + (idx + 1));
      dot.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () {
        stopAutoCarousel();
        var targetLeft = idx * getCarouselStep();
        autoScrollPos = targetLeft;
        carouselEl.scrollTo({
          left: targetLeft,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
      carouselDotsEl.appendChild(dot);
    });

    updateCarouselUI();
  }

  if (carouselPrevBtn && carouselEl) {
    carouselPrevBtn.addEventListener('click', function () {
      stopAutoCarousel();
      carouselEl.scrollBy({
        left: -getCarouselStep(),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  if (carouselNextBtn && carouselEl) {
    carouselNextBtn.addEventListener('click', function () {
      stopAutoCarousel();
      carouselEl.scrollBy({
        left: getCarouselStep(),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  if (carouselEl) {
    carouselEl.addEventListener(
      'scroll',
      function () {
        if (!carouselEl.classList.contains('is-auto-scrolling')) {
          autoScrollPos = carouselEl.scrollLeft;
        }
        if (!carouselScrollTicking) {
          carouselScrollTicking = true;
          window.requestAnimationFrame(updateCarouselUI);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateCarouselUI, { passive: true });
    rebuildCarouselDots();

    if (carouselWrapEl) {
      carouselWrapEl.addEventListener('mouseenter', function () {
        isPointerInsideCarousel = true;
        stopAutoCarousel();
      });

      carouselWrapEl.addEventListener('mouseleave', function () {
        isPointerInsideCarousel = false;
        startAutoCarousel();
      });

      carouselWrapEl.addEventListener('focusin', function () {
        isFocusInsideCarousel = true;
        stopAutoCarousel();
      });

      carouselWrapEl.addEventListener('focusout', function (e) {
        if (!carouselWrapEl.contains(e.relatedTarget)) {
          isFocusInsideCarousel = false;
          startAutoCarousel();
        }
      });

      carouselWrapEl.addEventListener(
        'touchstart',
        function () {
          isTouchPaused = true;
          if (touchResumeTimer) clearTimeout(touchResumeTimer);
          stopAutoCarousel();
        },
        { passive: true }
      );

      carouselWrapEl.addEventListener(
        'touchend',
        function () {
          if (touchResumeTimer) clearTimeout(touchResumeTimer);
          touchResumeTimer = setTimeout(function () {
            isTouchPaused = false;
            startAutoCarousel();
          }, 1800);
        },
        { passive: true }
      );

      carouselWrapEl.addEventListener(
        'wheel',
        function () {
          isTouchPaused = true;
          if (touchResumeTimer) clearTimeout(touchResumeTimer);
          stopAutoCarousel();
          touchResumeTimer = setTimeout(function () {
            isTouchPaused = false;
            startAutoCarousel();
          }, 1800);
        },
        { passive: true }
      );
    }

    startAutoCarousel();
  }

  projectFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      projectFilterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach(function (card) {
        var cats = (card.getAttribute('data-categories') || '').split(',');
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        card.hidden = !show;
      });

      if (carouselEl) {
        carouselEl.scrollTo({ left: 0, behavior: 'auto' });
        autoScrollPos = 0;
        autoScrollDir = 1;
      }
      rebuildCarouselDots();
      startAutoCarousel();
    });
  });

  /* ========================================================================
     8. Interactive Case Study Modal
     ======================================================================== */
  var modalBackdrop = document.getElementById('case-study-modal');
  var modalCloseBtn = document.getElementById('modal-close-btn');
  var modalCategories = document.getElementById('modal-categories');
  var modalTitle = document.getElementById('modal-title');
  var modalMeta = document.getElementById('modal-meta');
  var modalImpactBar = document.getElementById('modal-impact-bar');
  var modalProblem = document.getElementById('modal-problem');
  var modalSolution = document.getElementById('modal-solution');
  var modalImpactDetail = document.getElementById('modal-impact-detail');
  var modalStack = document.getElementById('modal-stack');
  var caseStudyTriggers = Array.prototype.slice.call(document.querySelectorAll('.case-study-trigger'));
  var backgroundLandmarks = Array.prototype.slice.call(document.querySelectorAll('header, main, footer'));
  var lastFocusedElement = null;

  function setBackgroundInert(isInert) {
    backgroundLandmarks.forEach(function (el) {
      el.inert = isInert;
    });
  }

  function getModalFocusableElements() {
    if (!modalBackdrop) return [];
    return Array.prototype.slice.call(
      modalBackdrop.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
    );
  }

  function openCaseStudyModal(projectId) {
    var data = CASE_STUDIES[projectId];
    if (!data || !modalBackdrop) return;

    lastFocusedElement = document.activeElement;

    modalCategories.innerHTML = '';
    data.categories.forEach(function (cat) {
      var span = document.createElement('span');
      span.className = 'cat-pill';
      span.textContent = cat;
      modalCategories.appendChild(span);
    });

    modalTitle.textContent = data.title;
    if (modalMeta) {
      modalMeta.textContent = data.meta || '';
    }

    modalImpactBar.innerHTML = '';
    data.impacts.forEach(function (imp) {
      var pill = document.createElement('span');
      pill.className = 'impact-pill mono';
      pill.textContent = imp;
      modalImpactBar.appendChild(pill);
    });

    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;
    modalImpactDetail.textContent = data.impactDetail;

    modalStack.innerHTML = '';
    data.stack.forEach(function (tech) {
      var chip = document.createElement('span');
      chip.className = 'tech-chip';
      chip.textContent = tech;
      modalStack.appendChild(chip);
    });

    setBackgroundInert(true);
    modalBackdrop.hidden = false;
    stopAutoCarousel();
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeCaseStudyModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    startAutoCarousel();
  }

  caseStudyTriggers.forEach(function (trigger) {
    var id = trigger.getAttribute('data-project-id');
    trigger.addEventListener('click', function () {
      openCaseStudyModal(id);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCaseStudyModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) {
        closeCaseStudyModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (modalBackdrop && !modalBackdrop.hidden) {
      if (e.key === 'Escape') {
        closeCaseStudyModal();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getModalFocusableElements();
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (e.key === 'Escape' && mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
      setMobileMenu(false);
      mobileMenuBtn.focus();
    }
  });

  /* ========================================================================
     9. Earlier Experience Collapsible Accordion
     ======================================================================== */
  var accordionBtn = document.getElementById('earlier-exp-btn');
  var accordionPanel = document.getElementById('earlier-exp-panel');

  if (accordionBtn && accordionPanel) {
    accordionBtn.addEventListener('click', function () {
      var expanded = accordionBtn.getAttribute('aria-expanded') === 'true';
      accordionBtn.setAttribute('aria-expanded', String(!expanded));
      accordionPanel.hidden = expanded;
    });
  }

  /* ========================================================================
     10. Languages & Technical Stack Filter Pills + "Production Proof" Explorer
     ======================================================================== */
  var stackFilterBtns = Array.prototype.slice.call(document.querySelectorAll('.stack-filter-btn'));
  var stackCards = Array.prototype.slice.call(document.querySelectorAll('.stack-card'));

  stackFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-stack-filter');

      stackFilterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      stackCards.forEach(function (card) {
        var cat = card.getAttribute('data-stack-cat');
        card.hidden = filter !== 'all' && cat !== filter;
      });
    });
  });

  var SKILL_PROOFS = {
    'Python': {
      proof: 'Built the enterprise Text-to-SQL engine, Claude agentic diagnostics, BERT pipelines, and 4-hour AWS Lambda batch scoring at Ketto.',
      projectId: 'llm-chatbot'
    },
    'SQL': {
      proof: 'Engineered dimensional schemas in Snowflake/dbt (-95% failures) and delivered +16% premium tier revenue via exploratory pricing analysis.',
      projectId: 'snowflake-dbt'
    },
    'PostgreSQL': {
      proof: 'Powered the semantic abstraction layer & Text-to-SQL translation engine over PostgreSQL, cutting ad-hoc retrieval cycles by 80%.',
      projectId: 'llm-chatbot'
    },
    'pandas': {
      proof: 'Processed behavioral telemetry, cohort propensity features, and batch campaign scoring datasets in production Python pipelines.',
      projectId: 'bert-targeting'
    },
    'NumPy': {
      proof: 'Accelerated numerical feature engineering, interaction matrices, and statistical experimentation workflows.',
      projectId: 'marketing-attribution'
    },
    'scikit-learn': {
      proof: 'Trained ML donor cohort propensity models driving +8% donor conversion revenue alongside BERT targeting.',
      projectId: 'bert-targeting'
    },
    'PyTorch / Hugging Face': {
      proof: 'Fine-tuned BERT sequence classification models for demographic/community inference (-30% fatigue, +18% sales conversion).',
      projectId: 'bert-targeting'
    },
    'Prompt Engineering': {
      proof: 'Designed anti-hallucination prompt templates with strict output schema constraints for reliable Text-to-SQL generation.',
      projectId: 'llm-chatbot'
    },
    'LLM Integration': {
      proof: 'Integrated Claude & OpenAI APIs into production diagnostics and internal Content GPT workflows (+50% ops productivity).',
      projectId: 'pipeline-diagnostics'
    },
    'Text-to-SQL Pipelines': {
      proof: 'Architected production Text-to-SQL pipelines enabling non-technical teams to self-serve data 80% faster.',
      projectId: 'llm-chatbot'
    },
    'Claude': {
      proof: 'Built Claude structured reasoning workflows to parse distributed pipeline diagnostics, cutting triage latency by 75%.',
      projectId: 'pipeline-diagnostics'
    },
    'ChatGPT / OpenAI APIs': {
      proof: 'Developed "Content GPT" using OpenAI APIs and few-shot creative prompts, boosting operational productivity by 50%.',
      projectId: 'content-gpt'
    },
    'Streamlit': {
      proof: 'Shipped the interactive "Content GPT" GenAI web app with Streamlit for internal operations teams.',
      projectId: 'content-gpt'
    },
    'Dynamic Few-Shot Prompting': {
      proof: 'Implemented dynamic few-shot prompt selection with schema constraints to eliminate SQL query hallucinations.',
      projectId: 'llm-chatbot'
    },
    'BERT': {
      proof: 'Fine-tuned BERT sequence classification models at Ketto for demographic & community inference: -30% communication fatigue & +18% sales conversion.',
      projectId: 'bert-targeting'
    },
    'Transformer Models': {
      proof: 'Applied transformer architectures to unstructured user/campaign text for high-precision audience segmentation.',
      projectId: 'bert-targeting'
    },
    'Cohort Modeling': {
      proof: 'Built predictive donor cohort propensity models (+8% donor revenue) and subscription lifecycle cohorts.',
      projectId: 'bert-targeting'
    },
    'Feature Engineering': {
      proof: 'Engineered behavioral and demographic features powering Metago feature store ingestion (+50% faster compute) and cohort models.',
      projectId: 'snowflake-dbt'
    },
    'Supervised Learning': {
      proof: 'Deployed supervised classification and propensity models for sales conversion (+18%) and retention (+13%).',
      projectId: 'bert-targeting'
    },
    'Predictive Modeling': {
      proof: 'Developed predictive interaction matrices on behavioral telemetry (+13% subscription retention, +10% international conversion).',
      projectId: 'marketing-attribution'
    },
    'Time-Series Analysis': {
      proof: 'Modeled temporal campaign cadence, adstock/saturation effects, and multi-channel acquisition trends.',
      projectId: 'marketing-attribution'
    },
    'Google Meridian MMM': {
      proof: 'Implemented Google Meridian Bayesian MMM to estimate cross-channel incremental ROAS, lifting multi-channel ROI by +12%.',
      projectId: 'marketing-attribution'
    },
    'Causal Inference': {
      proof: 'Quantified true incremental marketing lift and pricing elasticity beyond correlation-based attribution.',
      projectId: 'marketing-attribution'
    },
    'A/B Testing & Experimentation': {
      proof: 'Executed controlled pricing elasticity A/B tests driving +12% tip yield expansion and +16% premium tier revenue.',
      projectId: 'content-gpt'
    },
    'Hypothesis Testing': {
      proof: 'Validated product, pricing, and retention hypotheses with rigorous statistical significance testing.',
      projectId: 'content-gpt'
    },
    'Marketing Attribution': {
      proof: 'Unified cross-channel attribution with Bayesian MMM to optimize budget allocation (+12% ads ROI).',
      projectId: 'marketing-attribution'
    },
    'Snowflake': {
      proof: 'Engineered Metago dimensional schemas in Snowflake & dbt: -95% dbt failures & +50% faster analytics compute.',
      projectId: 'snowflake-dbt'
    },
    'dbt': {
      proof: 'Modernized dbt transformation pipelines with modular models and automated tests, slashing failures by 95%.',
      projectId: 'snowflake-dbt'
    },
    'AWS (SageMaker, Redshift, Lambda, S3, Stitch)': {
      proof: 'Deployed automated 4-hour AWS Lambda & S3 batch scoring (+20% organic engagement) alongside SageMaker, Redshift & Stitch workflows.',
      projectId: 'content-gpt'
    },
    'Semantic Abstraction Layers': {
      proof: 'Designed a database semantic abstraction layer enabling accurate, hallucination-free enterprise Text-to-SQL.',
      projectId: 'llm-chatbot'
    },
    'User Segmentation': {
      proof: 'Segmented donor and fundraiser cohorts via ML & BERT inference, cutting communication fatigue by 30%.',
      projectId: 'bert-targeting'
    },
    'Funnel Analytics': {
      proof: 'Identified high-leverage conversion drop-offs across international and domestic donation funnels (+10% intl. conversion).',
      projectId: 'marketing-attribution'
    },
    'Cohort Analysis': {
      proof: 'Tracked long-term donor & subscriber retention cohorts to guide product and pricing interventions.',
      projectId: 'marketing-attribution'
    },
    'Retention Modeling': {
      proof: 'Built predictive retention telemetry models lifting subscription retention by +13%.',
      projectId: 'marketing-attribution'
    },
    'Tableau': {
      proof: 'Delivered executive KPI & funnel dashboards for Business, Operations, and Marketing leadership.',
      projectId: 'marketing-attribution'
    },
    'Metabase': {
      proof: 'Enabled self-service operational reporting and real-time pipeline health monitoring.',
      projectId: 'pipeline-diagnostics'
    },
    'MS Excel': {
      proof: 'Supported financial modeling, ad-hoc executive summaries, and pricing scenario analyses.',
      projectId: 'content-gpt'
    },
    'Real-time Dashboard Analytics': {
      proof: 'Paired Claude agentic triage with real-time diagnostic dashboards to cut pipeline triage latency by 75%.',
      projectId: 'pipeline-diagnostics'
    }
  };

  var skillPills = Array.prototype.slice.call(document.querySelectorAll('.skill-pill'));
  var stackSpotlight = document.getElementById('stack-spotlight');
  var stackSpotlightSkill = document.getElementById('stack-spotlight-skill');
  var stackSpotlightText = document.getElementById('stack-spotlight-text');
  var stackSpotlightCta = document.getElementById('stack-spotlight-cta');

  function selectSkillProof(pill) {
    if (!pill || !stackSpotlight) return;
    var skillName = pill.getAttribute('data-skill') || pill.textContent.trim();
    var entry = SKILL_PROOFS[skillName];
    if (!entry) return;

    skillPills.forEach(function (p) {
      p.classList.toggle('is-selected', p === pill);
    });

    stackSpotlight.classList.add('is-updating');
    if (stackSpotlightSkill) stackSpotlightSkill.textContent = skillName;
    if (stackSpotlightText) stackSpotlightText.textContent = entry.proof;
    if (stackSpotlightCta) {
      if (entry.projectId && CASE_STUDIES[entry.projectId]) {
        stackSpotlightCta.hidden = false;
        stackSpotlightCta.setAttribute('data-project-id', entry.projectId);
      } else {
        stackSpotlightCta.hidden = true;
      }
    }
    window.requestAnimationFrame(function () {
      stackSpotlight.classList.remove('is-updating');
    });
  }

  skillPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      selectSkillProof(pill);
    });
    pill.addEventListener('mouseenter', function () {
      selectSkillProof(pill);
    });
  });

  if (stackSpotlightCta) {
    stackSpotlightCta.addEventListener('click', function () {
      var id = stackSpotlightCta.getAttribute('data-project-id');
      if (id) openCaseStudyModal(id);
    });
  }

  /* ========================================================================
     10b. Interactive Career Progression Explorer (#about)
     ======================================================================== */
  var CAREER_STAGES = [
    {
      role: 'Data Analyst Intern',
      date: 'Dec 2020 – Mar 2021',
      desc: 'Delivered 16% revenue growth across premium tiers via SQL exploratory analysis and pricing elasticity evaluation.'
    },
    {
      role: 'Data Analyst',
      date: 'Mar 2021 – Jun 2023',
      desc: 'Built predictive retention telemetry (+13% subscription retention), cohort propensity modeling (+8% donor revenue), funnel analytics, and pricing elasticity A/B tests (+12% tip yield expansion).'
    },
    {
      role: 'Senior Data Analyst',
      date: 'Jul 2023 – Jun 2025',
      desc: 'Deployed fine-tuned BERT sequence classification (-30% fatigue, +18% conversion), Google Meridian Bayesian MMM (+12% ROI), 4-hour AWS Lambda/S3 batch scoring (+20% engagement), and Content GPT (+50% ops productivity); awarded Annual R&R (2023 & 2025).'
    },
    {
      role: 'Assistant Lead - Data Analyst',
      date: 'Jul 2025 – Sept 2026',
      desc: 'Engineered dynamic few-shot Text-to-SQL (80% faster retrieval), Claude agentic pipeline diagnostics (75% lower triage latency), and Snowflake/dbt dimensional schemas (95% fewer dbt failures); earned 3 consecutive Quarterly Excellence Awards.'
    },
    {
      role: 'Manager - Data Analyst',
      date: 'Promoted Oct 2026',
      desc: 'Leading enterprise AI integration, statistical modeling strategy, and resilient cloud data platform architecture across Business, Operations, Marketing, and Engineering.'
    }
  ];

  var progSteps = Array.prototype.slice.call(document.querySelectorAll('.prog-step'));
  var progTrackFill = document.getElementById('prog-track-fill');
  var progSpotlight = document.getElementById('prog-spotlight');
  var progSpotlightDate = document.getElementById('prog-spotlight-date');
  var progSpotlightRole = document.getElementById('prog-spotlight-role');
  var progSpotlightDesc = document.getElementById('prog-spotlight-desc');

  function selectCareerStage(idx) {
    var data = CAREER_STAGES[idx];
    if (!data) return;

    progSteps.forEach(function (step, i) {
      var active = i === idx;
      step.classList.toggle('is-selected', active);
      step.setAttribute('aria-pressed', String(active));
    });

    if (progTrackFill) {
      var pct = progSteps.length > 1 ? ((idx + 1) / progSteps.length) * 100 : 100;
      progTrackFill.style.height = pct.toFixed(1) + '%';
    }

    if (progSpotlight) {
      progSpotlight.classList.add('is-updating');
      if (progSpotlightDate) progSpotlightDate.textContent = data.date;
      if (progSpotlightRole) progSpotlightRole.textContent = data.role;
      if (progSpotlightDesc) progSpotlightDesc.textContent = data.desc;
      window.setTimeout(function () {
        progSpotlight.classList.remove('is-updating');
      }, 90);
    }
  }

  progSteps.forEach(function (step, idx) {
    step.addEventListener('click', function () {
      selectCareerStage(idx);
    });
    step.addEventListener('mouseenter', function () {
      selectCareerStage(idx);
    });
    step.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCareerStage(idx);
      }
    });
  });

  /* ========================================================================
     11. Copy Email Button, Quick-Intent Chips, Sparkles & Mailto Composer
     ======================================================================== */
  function spawnSparkles(anchorEl) {
    if (prefersReducedMotion || !anchorEl) return;
    var rect = anchorEl.getBoundingClientRect();
    var originX = rect.left + rect.width / 2;
    var originY = rect.top + rect.height / 2;
    var colors = ['#2D6A5F', '#68B0A0', '#B87D4B', '#D59B6A', '#8FB9AE'];
    var count = 14;

    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'sparkle-particle';
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      var dist = 26 + Math.random() * 38;
      p.style.left = originX + 'px';
      p.style.top = originY + 'px';
      p.style.backgroundColor = colors[i % colors.length];
      p.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      p.style.setProperty('--ty', (Math.sin(angle) * dist - 14).toFixed(1) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 320).toFixed(0) + 'deg');
      document.body.appendChild(p);
      (function (node) {
        window.setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 760);
      })(p);
    }
  }

  var copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-copy') || 'chavanrs.91@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast('Email copied: ' + email);
            spawnSparkles(copyEmailBtn);
          },
          function () {
            fallbackCopy(email);
            spawnSparkles(copyEmailBtn);
          }
        );
      } else {
        fallbackCopy(email);
        spawnSparkles(copyEmailBtn);
      }
    });
  }

  function fallbackCopy(text) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'absolute';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast('Email copied: ' + text);
    } catch (e) {
      showToast('Email: ' + text);
    }
    document.body.removeChild(temp);
  }

  var INTENT_PRESETS = {
    ds: {
      subject: 'Opportunity: Senior / Lead Data Scientist Role',
      body: 'We were impressed by your work on BERT sequence classification, Bayesian MMM, and predictive retention modeling. Would you be open to connecting about a Data Scientist opportunity?'
    },
    genai: {
      subject: 'Opportunity: Applied AI / LLM Systems Lead',
      body: 'Your experience building enterprise Text-to-SQL pipelines, semantic abstraction layers, and Claude agentic diagnostics stood out to us. Let us schedule a quick chat about our Applied AI / LLM roadmap.'
    },
    manager: {
      subject: 'Opportunity: Data Analytics & Engineering Manager',
      body: 'We noticed your progression to Manager - Data Analyst and your Snowflake/dbt warehouse reliability work. We would love to discuss a data leadership role on our team.'
    },
    intro: {
      subject: 'Quick Intro & Networking',
      body: 'I came across your portfolio and would love to connect briefly to exchange notes on Applied AI, ML systems, and data engineering.'
    }
  };

  var intentChips = Array.prototype.slice.call(document.querySelectorAll('.intent-chip'));
  var mailSubjectInput = document.getElementById('mail-subject');
  var mailBodyInput = document.getElementById('mail-body');

  intentChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-intent');
      var preset = INTENT_PRESETS[key];
      if (!preset) return;

      intentChips.forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
      });

      if (mailSubjectInput) mailSubjectInput.value = preset.subject;
      if (mailBodyInput) mailBodyInput.value = preset.body;
    });
  });

  var mailtoForm = document.getElementById('mailto-composer');
  if (mailtoForm) {
    mailtoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('sender-name').value || '').trim();
      var org = (document.getElementById('sender-org').value || '').trim();
      var subject = (document.getElementById('mail-subject').value || '').trim();
      var body = (document.getElementById('mail-body').value || '').trim();

      if (!name || !subject || !body) {
        showToast('Please fill in your name, subject, and message.');
        return;
      }

      var fullBody =
        'Hi Rahul,\n\n' +
        body +
        '\n\nBest regards,\n' +
        name +
        (org ? ' (' + org + ')' : '');

      var mailtoUrl =
        'mailto:chavanrs.91@gmail.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(fullBody);

      var submitBtn = mailtoForm.querySelector('button[type="submit"]');
      spawnSparkles(submitBtn || mailtoForm);
      window.location.href = mailtoUrl;
      showToast('Opening your default email client...');
    });
  }

  /* ========================================================================
     12. Print / Save CV & Dynamic Footer Year
     ======================================================================== */
  var printCvBtn = document.getElementById('print-cv-btn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', function () {
      window.print();
    });
  }

  var currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     13. Scroll Progress Bar
     ======================================================================== */
  var scrollProgressEl = document.getElementById('scroll-progress');
  var scrollTicking = false;

  function updateScrollProgress() {
    scrollTicking = false;
    if (!scrollProgressEl) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
    scrollProgressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  if (scrollProgressEl) {
    window.addEventListener(
      'scroll',
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateScrollProgress);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  /* ========================================================================
     14. Bidirectional Scroll Reveal Animations (Up & Down)
     ======================================================================== */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var lastScrollY = window.scrollY || 0;
    document.documentElement.setAttribute('data-scroll-dir', 'down');

    window.addEventListener(
      'scroll',
      function () {
        var currentY = window.scrollY || 0;
        if (Math.abs(currentY - lastScrollY) > 4) {
          document.documentElement.setAttribute('data-scroll-dir', currentY >= lastScrollY ? 'down' : 'up');
          lastScrollY = currentY;
        }
      },
      { passive: true }
    );

    var revealTargets = Array.prototype.slice.call(
      document.querySelectorAll(
        '.section-header, .section-header-row, .kpi-card, .about-narrative, .progression-card, .award-card, .project-card, .experience-org, .accordion-wrapper, .stack-card, .contact-card, .composer-card'
      )
    );

    if (revealTargets.length > 0) {
      revealTargets.forEach(function (el, idx) {
        el.classList.add('reveal-item');
        el.style.setProperty('--reveal-delay', String((idx % 5) * 45) + 'ms');
      });

      document.documentElement.classList.add('js-reveal-ready');

      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
            } else {
              entry.target.classList.remove('is-revealed');
            }
          });
        },
        { rootMargin: '-24px 0px -24px 0px', threshold: [0, 0.06] }
      );

      revealTargets.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ========================================================================
     14b. Stacked-First, Slow-Unstacking Experience Deck (Scroll Down)
     ======================================================================== */
  var timelineEl = document.querySelector('.timeline');
  var timelineItems = Array.prototype.slice.call(document.querySelectorAll('.timeline-item'));
  var stackTicking = false;

  function updateExperienceStack() {
    stackTicking = false;
    if (!timelineEl || timelineItems.length < 2) return;

    if (prefersReducedMotion) {
      timelineItems.forEach(function (item) {
        item.style.transform = '';
      });
      return;
    }

    var viewportH = window.innerHeight || document.documentElement.clientHeight || 800;
    var timelineRect = timelineEl.getBoundingClientRect();
    var startTrigger = viewportH * 0.72;
    var unstackRange = Math.max(460, Math.min(760, timelineEl.offsetHeight * 0.65));
    var globalProgress = Math.max(0, Math.min(1, (startTrigger - timelineRect.top) / unstackRange));

    var baseTop = timelineItems[0].offsetTop;
    var peekStep = window.innerWidth <= 768 ? 9 : 13;
    var totalCards = timelineItems.length;

    for (var i = 0; i < totalCards; i++) {
      var item = timelineItems[i];
      if (i === 0) {
        item.style.transform = 'translate3d(0, 0, 0) scale(1)';
        continue;
      }

      // Stagger each card so the deck peels open & unstacks slowly from top to bottom
      var winStart = ((i - 1) / (totalCards - 1)) * 0.48;
      var winEnd = Math.min(1, winStart + 0.52);
      var localP = Math.max(0, Math.min(1, (globalProgress - winStart) / (winEnd - winStart)));
      var easedP = 1 - Math.pow(1 - localP, 2);

      var naturalOffset = item.offsetTop - baseTop;
      var stackedY = -naturalOffset + i * peekStep;
      var currentY = stackedY * (1 - easedP);
      var startScale = 1 - i * 0.024;
      var currentScale = startScale + (1 - startScale) * easedP;

      item.style.transform =
        'translate3d(0, ' + currentY.toFixed(2) + 'px, 0) scale(' + currentScale.toFixed(4) + ')';
    }
  }

  if (timelineEl && timelineItems.length > 1) {
    window.addEventListener(
      'scroll',
      function () {
        if (!stackTicking) {
          stackTicking = true;
          window.requestAnimationFrame(updateExperienceStack);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateExperienceStack, { passive: true });
    updateExperienceStack();
  }

  /* ========================================================================
     14c. Education Fanning Card Deck (Scroll-Driven) & 3D Flip Cards
     ======================================================================== */
  var eduDeckEl = document.getElementById('education-deck');
  var eduCards = Array.prototype.slice.call(document.querySelectorAll('.edu-card'));
  var eduTicking = false;

  function updateEducationDeck() {
    eduTicking = false;
    if (!eduDeckEl || eduCards.length === 0) return;

    if (prefersReducedMotion) {
      eduCards.forEach(function (card) {
        card.style.transform = '';
      });
      return;
    }

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var rect = eduDeckEl.getBoundingClientRect();

    // Bell-curve progress: 0 (stacked above) -> 1 (fanned & settled in grid) -> 0 (stacked below)
    var enterStart = vh * 0.94;
    var enterEnd = vh * 0.56;
    var exitStart = vh * 0.44;
    var exitEnd = vh * 0.06;

    var enterP = Math.max(0, Math.min(1, (enterStart - rect.top) / Math.max(1, enterStart - enterEnd)));
    var exitP = Math.max(0, Math.min(1, (rect.bottom - exitEnd) / Math.max(1, exitStart - exitEnd)));
    var spread = Math.min(enterP, exitP);
    var easedSpread = 1 - Math.pow(1 - spread, 3);

    var centerX = eduDeckEl.clientWidth / 2;
    var centerY = eduDeckEl.clientHeight / 2;
    var midIdx = (eduCards.length - 1) / 2;

    eduCards.forEach(function (card, idx) {
      var cardCenterX = card.offsetLeft + card.offsetWidth / 2;
      var cardCenterY = card.offsetTop + card.offsetHeight / 2;

      var relIdx = idx - midIdx;
      var stackedX = centerX - cardCenterX + relIdx * 9;
      var stackedY = centerY - cardCenterY + relIdx * 6;

      var tx = stackedX * (1 - easedSpread);
      var ty = stackedY * (1 - easedSpread);
      var stackedRot = relIdx * 2.8 * (1 - easedSpread);
      var fanArcRot = Math.sin(spread * Math.PI) * relIdx * 5.2;
      var rot = stackedRot + fanArcRot;
      var scale = 0.93 + 0.07 * easedSpread;

      card.style.transform =
        'translate3d(' +
        tx.toFixed(2) +
        'px, ' +
        ty.toFixed(2) +
        'px, 0) rotate(' +
        rot.toFixed(2) +
        'deg) scale(' +
        scale.toFixed(4) +
        ')';
    });
  }

  if (eduDeckEl && eduCards.length > 0) {
    window.addEventListener(
      'scroll',
      function () {
        if (!eduTicking) {
          eduTicking = true;
          window.requestAnimationFrame(updateEducationDeck);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateEducationDeck, { passive: true });
    updateEducationDeck();

    eduCards.forEach(function (card) {
      function toggleFlip() {
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
      }

      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });
    });
  }

  /* ========================================================================
     15. Calm Cursor Glow & Card Pointer Highlight (Hover/Fine-Pointer Only)
     ======================================================================== */
  var canHoverFine =
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHoverFine && !prefersReducedMotion) {
    var cursorGlowEl = document.getElementById('cursor-glow');
    var targetX = -999;
    var targetY = -999;
    var currentX = -999;
    var currentY = -999;
    var glowRafId = null;

    function animateGlow() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      if (cursorGlowEl) {
        cursorGlowEl.style.transform =
          'translate3d(' + (currentX - 270).toFixed(1) + 'px, ' + (currentY - 270).toFixed(1) + 'px, 0)';
      }
      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        glowRafId = window.requestAnimationFrame(animateGlow);
      } else {
        glowRafId = null;
      }
    }

    document.addEventListener(
      'mousemove',
      function (e) {
        targetX = e.clientX;
        targetY = e.clientY;
        if (currentX < -500) {
          currentX = targetX;
          currentY = targetY;
        }
        if (cursorGlowEl && !cursorGlowEl.classList.contains('is-visible')) {
          cursorGlowEl.classList.add('is-visible');
        }
        if (!glowRafId) {
          glowRafId = window.requestAnimationFrame(animateGlow);
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', function () {
      if (cursorGlowEl) {
        cursorGlowEl.classList.remove('is-visible');
      }
    });

    var glowCards = Array.prototype.slice.call(document.querySelectorAll('.card'));
    glowCards.forEach(function (card) {
      card.addEventListener(
        'mousemove',
        function (e) {
          var rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', (e.clientX - rect.left).toFixed(1) + 'px');
          card.style.setProperty('--mouse-y', (e.clientY - rect.top).toFixed(1) + 'px');
        },
        { passive: true }
      );
    });
  }
})();
