(function () {
  // Interactive Email Preview Studio (Case Study 1)
  const studio = document.getElementById('email-preview-studio');
  if (studio) {
    const emailCatalog = {
      welcome: {
        en: {
          file: '../emails/sola-wellness/welcome-en.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/welcome-en.html',
          subject: 'Your morning ritual, simplified (plus 10% off)',
          preheader: 'Your quiz result is ready: the easiest way to take collagen with morning coffee.',
          trigger: 'Quiz Submitted (Immediate) · Split on quiz_routine = coffee'
        },
        es: {
          file: '../emails/sola-wellness/welcome-es.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/welcome-es.html',
          subject: 'Tu ritual de cada mañana, sin complicaciones (y 10% dto.)',
          preheader: 'Tu resultado del test está listo: cómo tomar colágeno con el café de la mañana.',
          trigger: 'Test completado (Inmediato) · Segmento quiz_routine = coffee'
        }
      },
      replenishment: {
        en: {
          file: '../emails/sola-wellness/replenishment-en.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/replenishment-en.html',
          subject: 'About 5 mornings left in your jar',
          preheader: 'Order today so your next jar arrives before day 30 (or switch and save 15%).',
          trigger: 'Fulfilled Order + 25 days · Filter: Placed Order 0 times since & not active subscriber'
        },
        es: {
          file: '../emails/sola-wellness/replenishment-es.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/replenishment-es.html',
          subject: 'Te quedan unos 5 desayunos en tu bote',
          preheader: 'Repón hoy para que llegue antes del día 30 (o pásate al envío mensual con -15%).',
          trigger: 'Pedido entregado + 25 días · Filtro: sin nuevo pedido ni suscripción activa'
        }
      },
      winback: {
        en: {
          file: '../emails/sola-wellness/winback-en.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/winback-en.html',
          subject: 'Quick check-in: should we pause your emails?',
          preheader: 'Pick whether to restock with 15% off, pause for 30 days, or leave in one click.',
          trigger: 'Placed Order 60 days ago · Filter: 0 clicks in last 30 days (Sunset branch after 10 days)'
        },
        es: {
          file: '../emails/sola-wellness/winback-es.html',
          github: 'https://github.com/kannaary/kannaary.github.io/blob/main/emails/sola-wellness/winback-es.html',
          subject: 'Sin rodeos: ¿pausamos nuestros correos?',
          preheader: 'Tú eliges: reponer con 15% de descuento, pausar 30 días o salir en un clic.',
          trigger: 'Último pedido hace 60 días · Filtro: 0 clics en 30 días (baja automática en 10 días)'
        }
      }
    };

    let state = {
      email: 'welcome',
      lang: 'en',
      view: 'desktop',
      theme: 'light'
    };

    const iframe = document.getElementById('email-iframe');
    const frameWrap = document.getElementById('email-frame-wrap');
    const stage = document.getElementById('email-stage');
    const subjectEl = document.getElementById('meta-subject');
    const preheaderEl = document.getElementById('meta-preheader');
    const triggerEl = document.getElementById('meta-trigger');
    const rawLinkEl = document.getElementById('meta-raw-link');

    function applyThemeToIframe() {
      try {
        const doc = iframe.contentDocument;
        if (!doc || !doc.documentElement) return;
        if (state.theme === 'dark') {
          doc.documentElement.classList.add('force-dark');
        } else {
          doc.documentElement.classList.remove('force-dark');
        }
      } catch (e) {
        // Ignore cross-origin restrictions if opened via file://
      }
    }

    function renderStudio() {
      const item = emailCatalog[state.email][state.lang];
      subjectEl.textContent = item.subject;
      preheaderEl.textContent = item.preheader;
      triggerEl.textContent = item.trigger;
      rawLinkEl.href = item.file;
      rawLinkEl.setAttribute('data-github', item.github);

      frameWrap.classList.toggle('is-mobile', state.view === 'mobile');
      stage.classList.toggle('is-dark-stage', state.theme === 'dark');

      if (iframe.getAttribute('src') !== item.file) {
        iframe.setAttribute('src', item.file);
      } else {
        applyThemeToIframe();
      }
    }

    iframe.addEventListener('load', applyThemeToIframe);

    studio.querySelectorAll('[data-control]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const control = btn.getAttribute('data-control');
        const value = btn.getAttribute('data-value');
        state[control] = value;

        studio.querySelectorAll('[data-control="' + control + '"]').forEach(function (sibling) {
          sibling.classList.toggle('is-active', sibling === btn);
        });

        renderStudio();
      });
    });

    renderStudio();
  }

  // Interactive Teardown Tabs (Case Study 2)
  const tabBtns = document.querySelectorAll('[data-teardown-tab]');
  if (tabBtns.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-teardown-tab');
        tabBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        document.querySelectorAll('.teardown-panel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === target);
        });
      });
    });
  }

  // Interactive Anonymized Claude Dashboard Demo (Case Study 03)
  const dashShell = document.getElementById('claude-dash-demo');
  if (dashShell) {
    // Module tab switching
    const dashTabs = dashShell.querySelectorAll('[data-dash-tab]');
    dashTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-dash-tab');
        dashTabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        dashShell.querySelectorAll('.dash-panel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === target);
        });
      });
    });

    // Task selection -> update Call Transcript & Blocker Nudge side drawer
    const taskDetails = {
      'task-1': {
        source: 'Zoom Call Transcript · Tue 10:15',
        owner: 'Auto-checked from Stripo + HubSpot draft',
        quote: '"Let us keep the November release email focused on 2 concrete features and fix the dark-mode CTA contrast before Thursday."',
        action: 'Auto-marked Done after detecting updated dark-mode HTML uploaded to HubSpot draft #418.',
        nudge: null
      },
      'task-2': {
        source: 'Jira MKT-204 + Slack #product-launches',
        owner: 'Waiting on Product PM (Sam) · Blocked 3 days',
        quote: '"Sam confirmed on Monday call: I will drop the final benchmark chart in Jira MKT-204 by Tuesday afternoon so email copy can lock."',
        action: 'Blocker threshold reached (72 hours with no Jira attachment or Slack reply).',
        nudge: 'Drafted auto-nudge to @sam in Slack: "Hi Sam, quick check on MKT-204: we need the benchmark chart to lock Thursday\'s segment email. Can you drop it today or should we move this item to next month\'s digest?"'
      },
      'task-3': {
        source: 'Slack #webinars + Call Notes',
        owner: 'In Progress · Scheduled for Friday',
        quote: '"For next week\'s live workshop, split reminders into two segments: registered builders vs. non-openers from invite 1."',
        action: 'Listening for HubSpot workflow publish event to auto-check this task off.',
        nudge: null
      }
    };

    const drawerSource = document.getElementById('drawer-source');
    const drawerOwner = document.getElementById('drawer-owner');
    const drawerQuote = document.getElementById('drawer-quote');
    const drawerAction = document.getElementById('drawer-action');
    const drawerNudge = document.getElementById('drawer-nudge');

    function showTaskDetail(taskId) {
      const data = taskDetails[taskId];
      if (!data) return;
      drawerSource.textContent = data.source;
      drawerOwner.textContent = data.owner;
      drawerQuote.textContent = data.quote;
      drawerAction.textContent = data.action;
      if (data.nudge) {
        drawerNudge.style.display = 'block';
        drawerNudge.textContent = data.nudge;
      } else {
        drawerNudge.style.display = 'none';
      }
    }

    const taskRows = dashShell.querySelectorAll('[data-task-id]');
    taskRows.forEach(function (row) {
      row.addEventListener('click', function () {
        taskRows.forEach(function (r) { r.classList.remove('is-selected'); });
        row.classList.add('is-selected');
        showTaskDetail(row.getAttribute('data-task-id'));
      });
    });

    // Simulate auto-check completion on Task 3
    const simBtn = document.getElementById('sim-auto-complete');
    if (simBtn) {
      simBtn.addEventListener('click', function () {
        const row3 = dashShell.querySelector('[data-task-id="task-3"]');
        const chip3 = document.getElementById('task-3-chip');
        if (!row3 || !chip3) return;
        const alreadyDone = row3.classList.toggle('is-done');
        if (alreadyDone) {
          chip3.textContent = 'Auto-Done';
          chip3.className = 'status-chip done';
          simBtn.textContent = 'Reset Demo State';
          taskDetails['task-3'].owner = 'Auto-checked from HubSpot publish event';
          taskDetails['task-3'].action = 'Detected active HubSpot workflow "Workshop Reminder Split" and marked complete automatically.';
        } else {
          chip3.textContent = 'Tracking';
          chip3.className = 'status-chip open';
          simBtn.textContent = 'Simulate HubSpot Publish (Auto-Check)';
          taskDetails['task-3'].owner = 'In Progress · Scheduled for Friday';
          taskDetails['task-3'].action = 'Listening for HubSpot workflow publish event to auto-check this task off.';
        }
        taskRows.forEach(function (r) { r.classList.remove('is-selected'); });
        row3.classList.add('is-selected');
        showTaskDetail('task-3');
      });
    }

    // Calendar card click -> show HubSpot + Stripo + Slack detail
    const calCards = dashShell.querySelectorAll('[data-cal-id]');
    const calDetailEl = document.getElementById('cal-detail-box');
    const calData = {
      'cal-1': 'Tue Nov 03 · Monthly Product Digest (Developers) | Stripo: v2 Dark-Mode Approved | Slack: Signed off by PM | HubSpot Results: 4.8% CTR, 0.14% Unsub, top clicked block = API latency benchmark.',
      'cal-2': 'Thu Nov 05 · Live Workshop Invite (Enterprise) | Stripo: Single-Column Clean Layout | Slack: Reminder posted in #marketing | HubSpot Results: 3.9% CTR, 142 registrations, plain-text CTA beat banner button.',
      'cal-3': 'Tue Nov 10 · Customer Case Study Send (Active Accounts) | Stripo: QA Passed (9.8 KB) | Slack: Waiting on final quote sign-off | HubSpot Status: Scheduled for 11:00 EET.'
    };
    calCards.forEach(function (card) {
      card.addEventListener('click', function () {
        calCards.forEach(function (c) { c.classList.remove('is-selected'); });
        card.classList.add('is-selected');
        if (calDetailEl) {
          calDetailEl.textContent = calData[card.getAttribute('data-cal-id')] || '';
        }
      });
    });

    showTaskDetail('task-2');
  }

  // Interactive Bastion Edge Email Design System Preview Studio (Case Study 04)
  const bastionStudio = document.getElementById('bastion-preview-studio');
  if (bastionStudio) {
    const bastionCatalog = {
      verify1: {
        file: '../emails/bastion-edge/01-verify-welcome.html',
        subject: 'Confirm your email to start protecting your site',
        preheader: 'Confirm your email so we can hand you the controls. Four quick steps to keep your site safe.',
        context: 'Trigger: New Signup (Immediate) · Modules: Hero + 4-Step Progress + 24/7 Live Human Escape Hatch'
      },
      verify2: {
        file: '../emails/bastion-edge/02-verify-nudge.html',
        subject: 'One click and your dashboard opens',
        preheader: 'Quick reminder: confirm your email in one click to open your Bastion Edge dashboard.',
        context: 'Trigger: Signup + 24h (Unverified only) · Modules: Hero + Envelope Line-Art + Frictionless 2-Line CTA'
      },
      verify3: {
        file: '../emails/bastion-edge/03-verify-value.html',
        subject: 'See what the free plan protects right away',
        preheader: 'One domain, 500k monthly requests protected, and no credit card needed.',
        context: 'Trigger: Signup + 48h (Unverified only) · Modules: Hero + 3-Row Line-Art Value Stack'
      },
      domain: {
        file: '../emails/bastion-edge/04-add-domain.html',
        subject: 'Protect your site in 5 minutes (safe Monitor mode)',
        preheader: 'Two quick fields to connect your site. New domains start in Monitor mode, so nothing breaks.',
        context: 'Trigger: Email Verified (No Domain Added + 2h) · Modules: Annotated UI Card + Safe Monitor Reassurance'
      },
      digest: {
        file: '../emails/bastion-edge/05-monthly-digest.html',
        subject: 'Bastion Monthly: 18-point launch checklist & live sessions',
        preheader: 'Practical guides before your next launch, two product updates, and where to meet our team live.',
        context: 'Campaign: Monthly Knowledge Digest · Modules: 2-Col Guides + Dark Field Report + Live Q&A Rows'
      },
      community: {
        file: '../emails/bastion-edge/06-community-and-event.html',
        subject: 'Thank you for stopping by + your 7-minute setup demo',
        preheader: 'The 7-minute bot protection walkthrough we promised, our 3-step community room, and a direct line.',
        context: 'Trigger: Post-Event / Community Invite · Modules: 7-Min Video Card + 3-Step Starter Path + Direct Reply'
      }
    };

    let bState = {
      email: 'verify1',
      view: 'desktop',
      theme: 'light'
    };

    const bIframe = document.getElementById('bastion-iframe');
    const bWrap = document.getElementById('bastion-frame-wrap');
    const bStage = document.getElementById('bastion-stage');
    const bSubject = document.getElementById('bastion-subject');
    const bPreheader = document.getElementById('bastion-preheader');
    const bContext = document.getElementById('bastion-context');
    const bRawLink = document.getElementById('bastion-raw-link');

    function applyBastionTheme() {
      try {
        const doc = bIframe.contentDocument;
        if (!doc || !doc.documentElement) return;
        doc.documentElement.classList.toggle('force-dark', bState.theme === 'dark');
      } catch (e) {
        // Ignore if opened via file://
      }
    }

    function renderBastionStudio() {
      const item = bastionCatalog[bState.email];
      bSubject.textContent = item.subject;
      bPreheader.textContent = item.preheader;
      bContext.textContent = item.context;
      bRawLink.href = item.file;

      bWrap.classList.toggle('is-mobile', bState.view === 'mobile');
      bStage.classList.toggle('is-dark-stage', bState.theme === 'dark');

      if (bIframe.getAttribute('src') !== item.file) {
        bIframe.setAttribute('src', item.file);
      } else {
        applyBastionTheme();
      }
    }

    bIframe.addEventListener('load', applyBastionTheme);

    bastionStudio.querySelectorAll('[data-b-control]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const control = btn.getAttribute('data-b-control');
        const value = btn.getAttribute('data-b-value');
        bState[control] = value;

        bastionStudio.querySelectorAll('[data-b-control="' + control + '"]').forEach(function (sibling) {
          sibling.classList.toggle('is-active', sibling === btn);
        });

        renderBastionStudio();
      });
    });

    renderBastionStudio();
  }
})();
