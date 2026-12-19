(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Parallax leve do skyline do hero.
  function initParallax() {
    const layers = [
      [document.querySelector('.sky-layer.back'), 0.05],
      [document.querySelector('.sky-layer.mid'), 0.09],
      [document.querySelector('.sky-layer.front'), 0.14],
    ].filter(([el]) => el);
    if (!layers.length) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        layers.forEach(([el, speed]) => { el.style.transform = `translateY(${y * speed}px)`; });
        ticking = false;
      });
    }, { passive: true });
  }

  // Glitch periodico no titulo.
  function initGlitch() {
    const title = document.getElementById('heroName');
    if (!title) return;
    setInterval(() => {
      title.classList.add('glitching');
      setTimeout(() => title.classList.remove('glitching'), 220);
    }, 5000);
  }

  // Formulario de contato (Formspree).
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formSuccess');
    if (!form || !status) return;

    const button = form.querySelector('.submit-btn');
    let hideTimer;

    const show = (text) => {
      status.textContent = text;
      status.classList.add('show');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => status.classList.remove('show'), 5000);
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements._gotcha && form.elements._gotcha.value) return; // bot

      button.disabled = true;
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        show('✓ Mensagem enviada.');
      } catch {
        show('Não deu pra enviar agora. Tenta de novo em instantes.');
      } finally {
        button.disabled = false;
      }
    });
  }

  if (!reduceMotion) { initParallax(); initGlitch(); }
  initContactForm();
})();
