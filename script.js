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
      title: 'Enterprise LLM Analytics Chatbot & Semantic Layer',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs'],
      impacts: ['80% Faster Ad-Hoc Reporting'],
      problem:
        'Business, Operations, and Marketing teams relied heavily on analysts for recurring ad-hoc SQL queries, creating reporting bottlenecks and slowing down day-to-day decision-making.',
      solution:
        'Architected a production NL-to-SQL analytics chatbot powered by LLM integration and structured prompt engineering, grounded in a governed semantic layer over PostgreSQL to ensure accurate, schema-aware query generation.',
      impactDetail:
        'Reduced ad-hoc reporting turnaround time by 80%, empowering non-technical stakeholders with reliable self-service data access while freeing analyst bandwidth for strategic modeling.',
      stack: ['LLM Integration', 'Prompt Engineering', 'SQL', 'PostgreSQL', 'NL-to-SQL']
    },
    'pipeline-diagnostics': {
      title: 'AI-Driven Pipeline Diagnostics & Anomaly Monitoring',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs', 'Data Engineering'],
      impacts: ['75% Less Triage Time'],
      problem:
        'Diagnosing daily data pipeline failures and metric anomalies required manual log inspection across multiple tables and jobs, delaying incident resolution.',
      solution:
        'Built an automated diagnostics workflow integrating Claude with real-time dashboard analytics and Python monitoring scripts to summarize root causes, surface affected downstream assets, and recommend remediation steps.',
      impactDetail:
        'Cut daily pipeline issue analysis and triage time by 75%, significantly improving data reliability and engineering response speed.',
      stack: ['Claude', 'Generative AI Integration', 'Real-time Dashboard Analytics', 'Python']
    },
    'snowflake-dbt': {
      title: 'Snowflake & DBT Warehouse Modernization (Metago)',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['Data Engineering'],
      impacts: ['95% Fewer Pipeline Failures', '50% Faster Report Delivery'],
      problem:
        'Legacy transformation jobs suffered from frequent failures—occurring roughly every other day—causing stale dashboards and eroding stakeholder trust in enterprise metrics.',
      solution:
        'Modernized the warehouse architecture on Snowflake and DBT with modular SQL models, incremental materializations, automated testing, and dependency-aware orchestration.',
      impactDetail:
        'Slashed DBT pipeline failure rates by 95% (from every other day down to 1–2 incidents per month) and accelerated end-to-end report delivery by 50%.',
      stack: ['Snowflake', 'DBT', 'SQL', 'Data Pipeline Engineering']
    },
    'bert-targeting': {
      title: 'BERT Audience Targeting & Donor Cohort ML Models',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['ML & Growth'],
      impacts: ['-30% Communication Volume', '+18% Telecalling Conversion', '+8% Donor Revenue'],
      problem:
        'Broad, untargeted donor outreach led to high communication volume, agent fatigue, and suboptimal telecalling conversion rates.',
      solution:
        'Trained BERT-based NLP representations combined with predictive propensity modeling, cohort analysis, and behavioral segmentation in Python to prioritize high-intent donor segments.',
      impactDetail:
        'Reduced overall communication volume by 30%, boosted telecalling conversion efficiency by 18%, and increased donor revenue by 8%.',
      stack: ['BERT', 'Python', 'Predictive Modeling', 'Cohort Analysis', 'Segmentation']
    },
    'marketing-attribution': {
      title: 'Multi-Channel Marketing Attribution & Retention Optimization',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['ML & Growth'],
      impacts: ['+12% Ads Team ROI', '+13% Subscription Retention', '+10% Intl. Agent Conversion'],
      problem:
        'Multi-channel acquisition spend and subscription funnels lacked unified causal attribution, making budget allocation and retention interventions difficult to optimize.',
      solution:
        'Implemented Google Meridian marketing attribution alongside granular SQL funnel analysis and controlled A/B testing across paid acquisition, subscription lifecycle, and international agent workflows.',
      impactDetail:
        'Drove a 12% lift in ads team ROI, a 13% increase in subscription retention, and a 10% boost in international agent conversion.',
      stack: ['Google Meridian', 'Marketing Attribution', 'Funnel Analysis', 'A/B Testing', 'SQL']
    },
    'content-gpt': {
      title: '"Content GPT" Internal App & Serverless Campaign Automation',
      meta: 'Ketto Online Ventures • Enterprise Production System',
      categories: ['GenAI & LLMs', 'Data Engineering'],
      impacts: ['+50% Internal Ops Productivity', '+20% Organic Traffic'],
      problem:
        'Internal operations teams spent excessive manual effort drafting campaign content, while campaign performance feeds lacked frequent automated refreshes.',
      solution:
        'Developed "Content GPT" using ChatGPT and Streamlit for guided internal content generation, paired with serverless AWS Lambda and AWS S3 pipelines executing automated 4-hour data refreshes.',
      impactDetail:
        'Delivered a 50% productivity surge for internal ops teams and a 20% organic traffic boost backed by fresh 4-hour serverless campaign updates.',
      stack: ['ChatGPT', 'Streamlit', 'AWS Lambda', 'AWS S3', 'Python']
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
     7. Case Studies Category Filter Tabs
     ======================================================================== */
  var projectFilterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));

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
     10. Languages & Technical Stack Filter Pills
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

  /* ========================================================================
     11. Copy Email Button + Mailto Message Composer
     ======================================================================== */
  var copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-copy') || 'chavanrs.91@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast('Email copied: ' + email);
          },
          function () {
            fallbackCopy(email);
          }
        );
      } else {
        fallbackCopy(email);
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
})();
