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
})();
