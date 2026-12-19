# Vinay Jadhav — Next-Gen AI Personal Portfolio

A futuristic, cinematic personal portfolio built with **only HTML5, CSS3 and Vanilla JavaScript** — no frameworks, no build step.

## Features

- **Animated loading screen** with progress bar
- **Custom cursor** + magnetic buttons + 3D tilt cards
- **Interactive particle background** (canvas, mouse-reactive)
- **Hero** with glitch typography, typed role text, live clock, orbiting rings
- **Sections**: Home, About, Skills, Technology Universe, Projects Lab, AI Innovation Hub, Experience, Education, Achievements, Services, Resume, Contact
- **AI Innovation Hub** (all frontend demos — clearly labeled):
  - Portfolio Assistant chatbot (rule-based)
  - Resume Analyzer (local file analysis)
  - Cover Letter Generator
  - Interview Prep with model answers
  - Code Assistant explainer
  - Text Generator (bio / email / LinkedIn)
  - Voice Assistant (Web Speech API — where supported)
  - Smart Search across projects
  - Multilingual UI: English, Hindi, Marathi
  - Theme Generator (4 accent themes, persisted)
- **Contact form** — backend-ready (`fetch('/api/contact')` pattern included)
- **SEO meta tags**, semantic HTML, `prefers-reduced-motion` support, fully responsive

## Project Structure

```
portfolio/
├── index.html
├── css/
│   ├── style.css          # Design system + components
│   ├── animations.css     # Keyframes, reveals, glitch, reduced-motion
│   └── responsive.css     # Breakpoints
├── js/
│   ├── main.js            # Loader, clock, typed text, nav, contact form
│   ├── animations.js      # Particles, cursor, magnetic, tilt, observers
│   ├── ai-assistant.js    # Chatbot knowledge base
│   ├── language.js        # i18n dictionary (en/hi/mr)
│   └── features.js        # AI demo tools + modals + themes
├── assets/
│   ├── images/
│   ├── icons/
│   └── resume/            # Place Vinay_Jadhav_Resume.pdf here
└── README.md
```

## Setup

1. Place your resume PDF at `assets/resume/Vinay_Jadhav_Resume.pdf`.
2. Serve the folder with any static server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

3. Open `http://localhost:8000`.

## Production AI Integration

All AI features are **frontend demos** running locally. For real AI:

- Create a backend endpoint (e.g. `/api/ai/chat`) that proxies to an LLM API.
- **Never put API keys in JavaScript** — keep them server-side only.
- Update `AIAssistant.reply()` in `js/ai-assistant.js` to call your endpoint.
- Same pattern applies to resume analysis, cover letters and text generation.

## Customization

- **Themes**: click the ◐ button or the color presets in the AI Hub.
- **Language**: use the EN/हिं/मर selector (persisted in `localStorage`).
- **Colors**: edit CSS custom properties in `css/style.css` (`--accent`, `--accent-2`, `--accent-3`).
- **Content**: edit text directly in `index.html` or extend `js/language.js` for translations.
# VINAY-JADHAV-Portfolio-web
