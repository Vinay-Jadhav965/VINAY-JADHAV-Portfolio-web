/* ============ AI FEATURES (frontend demos) ============ */
const AIFeatures = {
  init() {
    this.initModals();
    this.initResumeAnalyzer();
    this.initCoverLetter();
    this.initInterview();
    this.initCodeAssistant();
    this.initTextGenerator();
    this.initVoice();
    this.initSmartSearch();
    this.initThemeGenerator();
  },

  /* ---- Modal system ---- */
  initModals() {
    document.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => this.openModal(btn.dataset.open));
    });
    document.querySelectorAll('.modal').forEach(modal => {
      modal.querySelectorAll('[data-close]').forEach(el => {
        el.addEventListener('click', () => this.closeModal(modal.id));
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') document.querySelectorAll('.modal:not([hidden])').forEach(m => this.closeModal(m.id));
    });
  },
  openModal(id) { const m = document.getElementById(id); if (m) m.hidden = false; },
  closeModal(id) { const m = document.getElementById(id); if (m) m.hidden = true; },

  /* ---- 1. Resume Analyzer (local demo) ---- */
  initResumeAnalyzer() {
    const file = document.getElementById('resumeFile');
    const result = document.getElementById('resumeResult');
    file.addEventListener('change', () => {
      const f = file.files[0];
      if (!f) return;
      result.innerHTML = '<p class="modal-note">Analyzing…</p>';
      const reader = new FileReader();
      reader.onload = e => {
        const text = (e.target.result || '').toString().toLowerCase();
        const skills = ['javascript', 'html', 'css', 'react', 'python', 'node', 'git', 'figma', 'typescript', 'sql'];
        const found = skills.filter(s => text.includes(s));
        const words = text.split(/\s+/).filter(Boolean).length;
        const score = Math.min(98, Math.round((found.length / skills.length) * 70 + Math.min(words / 40, 28)));
        result.innerHTML = `
          <div class="resume-analysis">
            <div class="score">${score}%</div>
            <p><strong>File:</strong> ${f.name} · <strong>Words:</strong> ${words}</p>
            <p><strong>Skills detected (${found.length}/${skills.length}):</strong></p>
            <ul>${found.map(s => `<li>${s}</li>`).join('') || '<li>None detected — try a text resume</li>'}</ul>
            <p style="margin-top:0.6rem;color:var(--text-dim)">Demo analysis only. Connect a backend NLP API for real scoring.</p>
          </div>`;
      };
      reader.readAsText(f);
    });
  },

  /* ---- 2. Cover Letter Generator ---- */
  initCoverLetter() {
    document.getElementById('coverGen').addEventListener('click', () => {
      const role = document.getElementById('coverRole').value.trim() || 'Frontend Developer';
      const company = document.getElementById('coverCompany').value.trim() || 'your company';
      const letter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${role} position at ${company}. With hands-on experience building interactive web experiences and AI-powered interfaces, I bring a unique blend of creative design sense and solid engineering skills.

In my current work I craft responsive, accessible and motion-rich interfaces using HTML, CSS and modern JavaScript. I am passionate about emerging technologies — from LLM integrations to generative art — and I love turning ambitious ideas into polished digital products.

I would welcome the opportunity to discuss how my skills can contribute to ${company}'s mission. Thank you for your time and consideration.

Warm regards,
Vinay Jadhav
vinay.jadhav@example.com`;
      document.getElementById('coverOutput').textContent = letter;
    });
  },

  /* ---- 3. Interview Prep ---- */
  initInterview() {
    const area = document.getElementById('interviewArea');
    const questions = [
      { q: 'Tell me about yourself.', a: 'I\'m Vinay Jadhav, a creative technology enthusiast and frontend developer based in Pune. I build immersive digital experiences at the intersection of design, code and AI.' },
      { q: 'What is your biggest strength?', a: 'I turn complex ideas into intuitive, beautiful interfaces. My strength is combining technical skill with a strong eye for motion and interaction design.' },
      { q: 'How do you stay updated with technology?', a: 'I build side projects constantly — chatbots, generative art, 3D experiences — and follow the frontend and AI communities closely.' },
      { q: 'Describe a challenging project.', a: 'Building this portfolio itself was a challenge: a cinematic, framework-free experience with particles, 3D tilt, i18n and interactive AI demos — all in vanilla JS.' },
      { q: 'Where do you see yourself in 5 years?', a: 'As a creative technologist shaping how people experience the web — blending AI, design and engineering into products that feel magical.' },
      { q: 'Why should we hire you?', a: 'You get a developer who cares about craft: fast, accessible, animated interfaces — plus genuine curiosity about AI and emerging tech.' },
    ];
    let idx = 0;

    function render() {
      const item = questions[idx % questions.length];
      area.innerHTML = `
        <div class="interview-q">
          <div class="q">Q${idx % questions.length + 1}: ${item.q}</div>
          <div class="a" hidden>${item.a}</div>
          <button class="show-answer">Show Answer</button>
        </div>`;
      area.querySelector('.show-answer').addEventListener('click', function () {
        const a = area.querySelector('.a');
        a.hidden = !a.hidden;
        this.textContent = a.hidden ? 'Show Answer' : 'Hide Answer';
      });
    }
    render();
    document.getElementById('interviewNext').addEventListener('click', () => { idx++; render(); });
  },

  /* ---- 4. Code Assistant (demo explainer) ---- */
  initCodeAssistant() {
    document.getElementById('codeExplain').addEventListener('click', () => {
      const code = document.getElementById('codeInput').value.trim();
      const out = document.getElementById('codeOutput');
      if (!code) { out.textContent = 'Paste some code first.'; return; }
      const notes = [];
      if (/<[a-z][\s\S]*>/i.test(code)) notes.push('• HTML detected: defines structure/semantics of the page.');
      if (/[{};]\s*\n|\.[a-z-]+\s*\{|#[a-z]+\s*\{|@media/.test(code)) notes.push('• CSS detected: controls presentation — layout, colors, animations.');
      if (/function|const|let|=>|console\.log|document\.|window\./.test(code)) notes.push('• JavaScript detected: adds behavior and interactivity.');
      const lines = code.split('\n').length;
      notes.push(`• Snippet spans ~${lines} line(s). Consider splitting large functions and adding comments.`);
      notes.push('• Demo explanation only — connect an AI API for deep code review.');
      out.textContent = notes.join('\n');
    });
  },

  /* ---- 5. Text Generator ---- */
  initTextGenerator() {
    document.getElementById('textGen').addEventListener('click', () => {
      const type = document.getElementById('textType').value;
      const out = document.getElementById('textOutput');
      const templates = {
        bio: 'Vinay Jadhav is a creative technology enthusiast and frontend developer from Pune, India. He specializes in building immersive, AI-powered web experiences using HTML, CSS and vanilla JavaScript — blending motion design, interactivity and emerging AI tools into memorable digital products.',
        email: 'Subject: Exciting opportunity — Frontend Developer\n\nHi [Name],\n\nI came across your opening for a Frontend Developer and was excited to reach out. I build fast, accessible and beautifully animated web experiences with HTML, CSS and JavaScript, and I\'m passionate about AI integration.\n\nI\'d love to share my portfolio and discuss how I can contribute. Would you be open to a quick chat this week?\n\nBest regards,\nVinay Jadhav',
        linkedin: '🚀 Just shipped a new project: a cinematic, framework-free portfolio experience featuring particle backgrounds, 3D tilt cards, trilingual support and interactive AI demos — all in vanilla HTML/CSS/JS.\n\nSometimes the best way to learn is to build something ambitious. More soon. #WebDev #JavaScript #AIAssistant'
      };
      out.textContent = templates[type];
    });
  },

  /* ---- 6. Voice Assistant ---- */
  initVoice() {
    const btn = document.getElementById('voiceBtn');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const synth = window.speechSynthesis;

    btn.addEventListener('click', () => {
      if (SR) {
        const rec = new SR();
        rec.lang = 'en-US';
        rec.onresult = e => {
          const heard = e.results[0][0].transcript;
          if (synth) {
            const u = new SpeechSynthesisUtterance('You said: ' + heard + '. ' + AIAssistant.reply(heard));
            synth.speak(u);
          }
        };
        rec.onerror = () => { if (synth) synth.speak(new SpeechSynthesisUtterance('Sorry, I could not hear you. Please try again.')); };
        rec.start();
        btn.textContent = '🎙️ Listening…';
        rec.onend = () => { btn.textContent = 'Speak'; };
      } else if (synth) {
        synth.speak(new SpeechSynthesisUtterance('Hello, I am Vinay Jadhav\'s voice assistant demo. Speech recognition is not supported in this browser, but text-to-speech is working.'));
      } else {
        alert('Voice features are not supported in this browser.');
      }
    });
  },

  /* ---- 7. Smart Search ---- */
  initSmartSearch() {
    const input = document.getElementById('smartSearch');
    const cards = document.querySelectorAll('.project-card');
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      cards.forEach(card => {
        const hay = (card.textContent + ' ' + card.dataset.search).toLowerCase();
        card.classList.toggle('hidden-by-search', q && !hay.includes(q));
      });
    });
  },

  /* ---- 8. Theme Generator ---- */
  initThemeGenerator() {
    const btn = document.getElementById('themeBtn');
    const themes = ['midnight', 'violet', 'emerald', 'sunset'];
    const presets = document.querySelectorAll('.preset');

    function setTheme(t) {
      document.documentElement.dataset.theme = t;
      localStorage.setItem('vj-theme', t);
      presets.forEach(p => p.classList.toggle('active', p.dataset.theme === t));
    }

    const saved = localStorage.getItem('vj-theme');
    if (saved && themes.includes(saved)) setTheme(saved);
    else presets[0].classList.add('active');

    btn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || 'midnight';
      setTheme(themes[(themes.indexOf(cur) + 1) % themes.length]);
    });
    presets.forEach(p => p.addEventListener('click', () => setTheme(p.dataset.theme)));
  }
};
