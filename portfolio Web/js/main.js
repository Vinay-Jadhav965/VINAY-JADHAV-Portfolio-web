/* ============ MAIN ============ */
const Main = {
  init() {
    this.initLoader();
    this.initClock();
    this.initTypedRole();
    this.initNavToggle();
    this.initContactForm();
    this.initYear();

    // Init subsystems once DOM ready
    LanguageManager.init();
    Animations.init();
    AIFeatures.init();
  },

  /* ---- Loading Screen ---- */
  initLoader() {
    const loader = document.getElementById('loader');
    const bar = document.getElementById('loaderProgress');
    const status = document.getElementById('loaderStatus');
    const messages = ['Initializing universe…', 'Loading particles…', 'Calibrating AI…', 'Almost there…'];
    let p = 0, mi = 0;

    const tick = setInterval(() => {
      p = Math.min(p + Math.random() * 22 + 8, 100);
      bar.style.width = p + '%';
      if (p > mi * 25 && mi < messages.length - 1) {
        mi++;
        status.textContent = messages[mi];
      }
      if (p >= 100) {
        clearInterval(tick);
        setTimeout(() => loader.classList.add('done'), 300);
      }
    }, 180);
  },

  /* ---- Live Clock ---- */
  initClock() {
    const el = document.getElementById('liveClock');
    function update() {
      el.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false });
    }
    update();
    setInterval(update, 1000);
  },

  /* ---- Typed Role Text ---- */
  initTypedRole() {
    const el = document.getElementById('typedRole');
    const roles = [
      'I am Web Developer',
      'Freelancer',
      'Business Developer',
      'Entrepreneur',
    ];
    let r = 0, c = 0, deleting = false;

    function tick() {
      const word = roles[r];
      el.textContent = word.slice(0, c);
      let delay = deleting ? 40 : 90;
      if (!deleting && c === word.length) { delay = 1600; deleting = true; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
      c += deleting ? -1 : 1;
      setTimeout(tick, delay);
    }
    tick();
  },

  /* ---- Mobile Nav ---- */
  initNavToggle() {
    const btn = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    btn.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  },

  /* ---- Contact Form (backend-ready) ---- */
  initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.name || !data.email || !data.message) {
        status.textContent = 'Please fill in all required fields.';
        status.className = 'form-status error';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        status.textContent = 'Please enter a valid email address.';
        status.className = 'form-status error';
        return;
      }
      status.textContent = 'Sending…';
      status.className = 'form-status';

      // Backend-ready: POST to your API endpoint.
      // Example: fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) })
      setTimeout(() => {
        status.textContent = '✓ Message received! Vinay will get back to you soon. (Demo mode — wire up /api/contact for production.)';
        status.className = 'form-status success';
        form.reset();
      }, 1200);
    });
  },

  initYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
  }
};

document.addEventListener('DOMContentLoaded', () => Main.init());
