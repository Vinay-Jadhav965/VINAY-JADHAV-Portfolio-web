/* ============ LANGUAGE / I18N ============ */
const translations = {
  en: {
    'nav.home': 'Home', 'nav.about': 'About', 'nav.skills': 'Skills', 'nav.universe': 'Universe',
    'nav.projects': 'Projects', 'nav.aiHub': 'AI Hub', 'nav.experience': 'Experience', 'nav.contact': 'Contact',
    'hero.available': 'Available for new opportunities',
    'hero.headline': '"Turning Ideas Into Powerful Web Experiences."',
    'hero.location': 'Pune, India',
    'hero.downloadResume': 'Download Resume', 'hero.explore': 'Explore My Universe',
    'about.tag': '01 // Identity', 'about.title': 'About Me',
    'about.p1': "I'm Vinay Jadhav — a creative technology enthusiast who lives at the intersection of design, code and artificial intelligence. I craft immersive digital experiences that feel alive.",
    'about.p2': 'My journey spans frontend engineering, AI experimentation and motion design. I believe the web should feel like a universe you can explore, not a page you scroll.',
    'about.statYears': 'Years Building', 'about.statProjects': 'Projects Shipped', 'about.statTech': 'Technologies',
    'skills.tag': '02 // Arsenal', 'skills.title': 'My Skills',
    'universe.tag': '03 // Galaxy', 'universe.title': 'Technology Universe',
    'projects.tag': '04 // Missions', 'projects.title': 'Projects Lab',
    'proj1.desc': 'Context-aware chatbot with personality, memory and voice interface.',
    'proj2.desc': 'Generative art engine driven by neural network outputs in real time.',
    'proj3.desc': 'This very universe — a cinematic, interactive portfolio experience.',
    'proj4.desc': 'Frontend ATS-style resume analyzer with skill gap detection.',
    'ai.tag': '05 // Intelligence', 'ai.title': 'AI Innovation Hub',
    'ai.sub': 'Interactive AI-powered tools. Demo features run locally in your browser — connect a secure backend API for production AI.',
    'ai.assistant': 'AI Portfolio Assistant', 'ai.assistantDesc': 'Ask anything about skills, projects and experience.',
    'ai.resume': 'AI Resume Analyzer', 'ai.resumeDesc': 'Upload a resume for instant frontend analysis.',
    'ai.cover': 'AI Cover Letter Generator', 'ai.coverDesc': 'Generate tailored cover letters in seconds.',
    'ai.interview': 'AI Interview Prep', 'ai.interviewDesc': 'Practice questions with model answers.',
    'ai.code': 'AI Code Assistant', 'ai.codeDesc': 'Explain HTML, CSS and JavaScript snippets.',
    'ai.text': 'AI Text Generator', 'ai.textDesc': 'Bios, emails and LinkedIn content.',
    'ai.voice': 'Voice Assistant', 'ai.voiceDesc': 'Speech recognition & text-to-speech.',
    'ai.search': 'Smart Search', 'ai.searchDesc': 'Search projects and portfolio content.',
    'ai.searchPh': 'Search…', 'ai.translate': 'AI Translation', 'ai.translateDesc': 'Interface in English, Hindi, Marathi.',
    'ai.theme': 'AI Theme Generator', 'ai.themeDesc': 'Customize accent colors and mood.',
    'ai.demoNote': 'Frontend demo — runs locally in your browser.',
    'ai.rolePh': 'Target role (e.g. Frontend Developer)', 'ai.companyPh': 'Company name',
    'ai.chatPh': 'Ask about skills, projects…',
    'exp.tag': '06 // Timeline', 'exp.title': 'Experience',
    'exp1.desc': 'Building interactive web experiences, AI-powered UIs and motion-rich interfaces for clients.',
    'exp2.desc': 'Developed responsive web apps, learned agile workflows and shipped production features.',
    'exp3.desc': 'Mastered HTML, CSS, JavaScript through projects — from landing pages to interactive demos.',
    'edu.tag': '07 // Foundation', 'edu.title': 'Education',
    'ach.tag': '08 // Milestones', 'ach.title': 'Achievements',
    'ach1.desc': '1st place — National Student Hackathon 2024, AI track.',
    'ach2.desc': 'Featured project on community showcase platforms.',
    'ach3.desc': 'Contributed to popular frontend libraries.',
    'ach4.desc': 'Certified in modern JavaScript and web performance.',
    'srv.tag': '09 // Offerings', 'srv.title': 'Services',
    'srv1.title': 'Web Development', 'srv1.desc': 'Fast, accessible, beautifully crafted websites and web apps.',
    'srv2.title': 'AI Integration', 'srv2.desc': 'Chatbots, text generation and intelligent UI features.',
    'srv3.title': 'UI/UX Design', 'srv3.desc': 'Futuristic interfaces with cinematic motion design.',
    'srv4.title': 'Performance', 'srv4.desc': 'Optimization, Core Web Vitals and buttery animations.',
    'res.tag': '10 // Dossier', 'res.title': 'Resume',
    'res.sub': 'Creative Technology Enthusiast · AI Explorer · Developer',
    'con.tag': '11 // Transmission', 'con.title': 'Contact',
    'con.name': 'Your Name', 'con.email': 'Your Email', 'con.subject': 'Subject', 'con.message': 'Your message…',
    'con.send': 'Send Transmission',
    'footer.rights': 'All rights reserved.',
    'footer.note': 'Built with HTML · CSS · Vanilla JS — no frameworks.',
  },
  hi: {
    'nav.home': 'होम', 'nav.about': 'परिचय', 'nav.skills': 'कौशल', 'nav.universe': 'ब्रह्मांड',
    'nav.projects': 'प्रोजेक्ट', 'nav.aiHub': 'AI हब', 'nav.experience': 'अनुभव', 'nav.contact': 'संपर्क',
    'hero.available': 'नए अवसरों के लिए उपलब्ध',
    'hero.headline': '"विचारों को शक्तिशाली वेब अनुभवों में बदलना।"',
    'hero.location': 'पुणे, भारत',
    'hero.downloadResume': 'रिज़्यूमे डाउनलोड करें', 'hero.explore': 'मेरा ब्रह्मांड देखें',
    'about.tag': '01 // पहचान', 'about.title': 'मेरे बारे में',
    'about.p1': 'मैं विनय जाधव हूँ — एक रचनात्मक तकनीक उत्साही जो डिज़ाइन, कोड और कृत्रिम बुद्धिमत्ता के संगम पर काम करता हूँ।',
    'about.p2': 'मेरी यात्रा फ्रंटएंड इंजीनियरिंग, AI प्रयोग और मोशन डिज़ाइन में फैली है।',
    'about.statYears': 'वर्ष निर्माण', 'about.statProjects': 'प्रोजेक्ट पूरे', 'about.statTech': 'तकनीकें',
    'skills.tag': '02 // शस्त्रागार', 'skills.title': 'मेरे कौशल',
    'universe.tag': '03 // आकाशगंगा', 'universe.title': 'टेक्नोलॉजी ब्रह्मांड',
    'projects.tag': '04 // मिशन', 'projects.title': 'प्रोजेक्ट लैब',
    'proj1.desc': 'व्यक्तित्व, मेमोरी और वॉइस इंटरफ़ेस वाला संदर्भ-जागरूक चैटबॉट।',
    'proj2.desc': 'न्यूरल नेटवर्क आउटपुट द्वारा संचालित रीयल-टाइम जेनरेटिव आर्ट इंजन।',
    'proj3.desc': 'यही ब्रह्मांड — एक सिनेमैटिक, इंटरैक्टिव पोर्टफोलियो अनुभव।',
    'proj4.desc': 'स्किल गैप डिटेक्शन के साथ फ्रंटएंड ATS-स्टाइल रिज़्यूमे एनालाइज़र।',
    'ai.tag': '05 // बुद्धिमत्ता', 'ai.title': 'AI इनोवेशन हब',
    'ai.sub': 'इंटरैक्टिव AI-संचालित टूल। डेमो सुविधाएँ आपके ब्राउज़र में स्थानीय रूप से चलती हैं।',
    'ai.assistant': 'AI पोर्टफोलियो सहायक', 'ai.assistantDesc': 'कौशल, प्रोजेक्ट और अनुभव के बारे में पूछें।',
    'ai.resume': 'AI रिज़्यूमे एनालाइज़र', 'ai.resumeDesc': 'तुरंत फ्रंटएंड विश्लेषण के लिए रिज़्यूमे अपलोड करें।',
    'ai.cover': 'AI कवर लेटर जनरेटर', 'ai.coverDesc': 'सेकंडों में कस्टमाइज़्ड कवर लेटर बनाएं।',
    'ai.interview': 'AI इंटरव्यू तैयारी', 'ai.interviewDesc': 'मॉडल उत्तरों के साथ अभ्यास प्रश्न।',
    'ai.code': 'AI कोड सहायक', 'ai.codeDesc': 'HTML, CSS और JavaScript स्निपेट समझाएं।',
    'ai.text': 'AI टेक्स्ट जनरेटर', 'ai.textDesc': 'बायो, ईमेल और LinkedIn कंटेंट।',
    'ai.voice': 'वॉइस सहायक', 'ai.voiceDesc': 'स्पीच रिकग्निशन और टेक्स्ट-टू-स्पीच।',
    'ai.search': 'स्मार्ट सर्च', 'ai.searchDesc': 'प्रोजेक्ट और पोर्टफोलियो कंटेंट खोजें।',
    'ai.searchPh': 'खोजें…', 'ai.translate': 'AI अनुवाद', 'ai.translateDesc': 'अंग्रेज़ी, हिंदी, मराठी में इंटरफ़ेस।',
    'ai.theme': 'AI थीम जनरेटर', 'ai.themeDesc': 'एक्सेंट रंग और मूड कस्टमाइज़ करें।',
    'ai.demoNote': 'फ्रंटएंड डेमो — आपके ब्राउज़र में स्थानीय रूप से चलता है।',
    'ai.rolePh': 'लक्ष्य भूमिका (जैसे फ्रंटएंड डेवलपर)', 'ai.companyPh': 'कंपनी का नाम',
    'ai.chatPh': 'कौशल, प्रोजेक्ट के बारे में पूछें…',
    'exp.tag': '06 // समयरेखा', 'exp.title': 'अनुभव',
    'exp1.desc': 'क्लाइंट्स के लिए इंटरैक्टिव वेब अनुभव, AI-संचालित UI और मोशन-रिच इंटरफ़ेस बनाना।',
    'exp2.desc': 'रिस्पॉन्सिव वेब ऐप विकसित किए, एजाइल वर्कफ़्लो सीखे।',
    'exp3.desc': 'प्रोजेक्ट्स के माध्यम से HTML, CSS, JavaScript में महारत हासिल की।',
    'edu.tag': '07 // नींव', 'edu.title': 'शिक्षा',
    'ach.tag': '08 // उपलब्धियाँ', 'ach.title': 'उपलब्धियाँ',
    'ach1.desc': 'प्रथम स्थान — राष्ट्रीय छात्र हैकाथॉन 2024, AI ट्रैक।',
    'ach2.desc': 'कम्युनिटी शोकेस प्लेटफॉर्म पर फीचर्ड प्रोजेक्ट।',
    'ach3.desc': 'लोकप्रिय फ्रंटएंड लाइब्रेरी में योगदान।',
    'ach4.desc': 'आधुनिक JavaScript और वेब परफॉर्मेंस में प्रमाणित।',
    'srv.tag': '09 // सेवाएँ', 'srv.title': 'सेवाएँ',
    'srv1.title': 'वेब डेवलपमेंट', 'srv1.desc': 'तेज़, सुलभ, सुंदरता से निर्मित वेबसाइट और वेब ऐप।',
    'srv2.title': 'AI इंटीग्रेशन', 'srv2.desc': 'चैटबॉट, टेक्स्ट जनरेशन और बुद्धिमान UI सुविधाएँ।',
    'srv3.title': 'UI/UX डिज़ाइन', 'srv3.desc': 'सिनेमैटिक मोशन डिज़ाइन के साथ भविष्यवादी इंटरफ़ेस।',
    'srv4.title': 'परफॉर्मेंस', 'srv4.desc': 'ऑप्टिमाइज़ेशन, Core Web Vitals और सुचारू एनिमेशन।',
    'res.tag': '10 // दस्तावेज़', 'res.title': 'रिज़्यूमे',
    'res.sub': 'रचनात्मक तकनीक उत्साही · AI अन्वेषक · डेवलपर',
    'con.tag': '11 // संचार', 'con.title': 'संपर्क',
    'con.name': 'आपका नाम', 'con.email': 'आपका ईमेल', 'con.subject': 'विषय', 'con.message': 'आपका संदेश…',
    'con.send': 'संदेश भेजें',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
    'footer.note': 'HTML · CSS · Vanilla JS से निर्मित — कोई फ्रेमवर्क नहीं।',
  },
  mr: {
    'nav.home': 'मुख्यपृष्ठ', 'nav.about': 'माझ्याबद्दल', 'nav.skills': 'कौशल्ये', 'nav.universe': 'विश्व',
    'nav.projects': 'प्रकल्पना', 'nav.aiHub': 'AI हब', 'nav.experience': 'अनुभव', 'nav.contact': 'संपर्क',
    'hero.available': 'नवीन संधींसाठी उपलब्ध',
    'hero.headline': '"विचारांना शक्तिशाली वेब अनुभवांमध्ये रूपांतरित करणे."',
    'hero.location': 'पुणे, भारत',
    'hero.downloadResume': 'रेझ्युमे डाउनलोड करा', 'hero.explore': 'माझे विश्व पहा',
    'about.tag': '01 // ओळख', 'about.title': 'माझ्याबद्दल',
    'about.p1': 'मी विनय जाधव — डिझाइन, कोड आणि कृत्रिम बुद्धिमत्तेच्या संगमावर काम करणारा रचनात्मक तंत्रज्ञान उत्साही.',
    'about.p2': 'माझा प्रवास फ्रंटएंड इंजिनिअरिंग, AI प्रयोग आणि मोशन डिझाइनमध्ये पसरलेला आहे.',
    'about.statYears': 'वर्षे बांधणी', 'about.statProjects': 'प्रकल्पना पूर्ण', 'about.statTech': 'तंत्रज्ञाने',
    'skills.tag': '02 // शस्त्रागार', 'skills.title': 'माझी कौशल्ये',
    'universe.tag': '03 // आकाशगंगा', 'universe.title': 'तंत्रज्ञान विश्व',
    'projects.tag': '04 // मिशन', 'projects.title': 'प्रकल्पना प्रयोगशाळा',
    'proj1.desc': 'व्यक्तिमत्व, मेमरी आणि व्हॉइस इंटरफेससह संदर्भ-जागरूक चॅटबॉट.',
    'proj2.desc': 'न्यूरल नेटवर्क आउटपुटद्वारे चालणारा रिअल-टाइम जनरेटिव्ह आर्ट इंजिन.',
    'proj3.desc': 'हेच विश्व — एक सिनेमॅटिक, इंटरॅक्टिव्ह पोर्टफोलिओ अनुभव.',
    'proj4.desc': 'स्किल गॅप डिटेक्शनसह फ्रंटएंड ATS-स्टाइल रेज्युमे विश्लेषक.',
    'ai.tag': '05 // बुद्धिमत्ता', 'ai.title': 'AI इनोव्हेशन हब',
    'ai.sub': 'इंटरॅक्टिव्ह AI-चालित साधने. डेमो वैशिष्ट्ये तुमच्या ब्राउझरमध्ये स्थानिक चालतात.',
    'ai.assistant': 'AI पोर्टफोलिओ सहाय्यक', 'ai.assistantDesc': 'कौशल्ये, प्रकल्पना आणि अनुभवाबद्दल विचारा.',
    'ai.resume': 'AI रेज्युमे विश्लेषक', 'ai.resumeDesc': 'तात्काळ फ्रंटएंड विश्लेषणासाठी रेज्युमे अपलोड करा.',
    'ai.cover': 'AI कव्हर लेटर जनरेटर', 'ai.coverDesc': 'सेकंदांत सानुकूल कव्हर लेटर तयार करा.',
    'ai.interview': 'AI मुलाखत तयारी', 'ai.interviewDesc': 'मॉडेल उत्तरसह सराव प्रश्न.',
    'ai.code': 'AI कोड सहाय्यक', 'ai.codeDesc': 'HTML, CSS आणि JavaScript स्निपेट समजावून सांगा.',
    'ai.text': 'AI टेक्स्ट जनरेटर', 'ai.textDesc': 'बायो, ईमेल आणि LinkedIn मजकूर.',
    'ai.voice': 'व्हॉइस सहाय्यक', 'ai.voiceDesc': 'स्पीच रिकग्निशन आणि टेक्स्ट-टू-स्पीच.',
    'ai.search': 'स्मार्ट सर्च', 'ai.searchDesc': 'प्रकल्पना आणि पोर्टफोलिओ मजकूर शोधा.',
    'ai.searchPh': 'शोधा…', 'ai.translate': 'AI भाषांतर', 'ai.translateDesc': 'इंग्रजी, हिंदी, मराठीत इंटरफेस.',
    'ai.theme': 'AI थीम जनरेटर', 'ai.themeDesc': 'अ‍ॅक्सेंट रंग आणि मूड सानुकूल करा.',
    'ai.demoNote': 'फ्रंटएंड डेमो — तुमच्या ब्राउझरमध्ये स्थानिक चालते.',
    'ai.rolePh': 'लक्ष्य भूमिका (उदा. फ्रंटएंड डेव्हलपर)', 'ai.companyPh': 'कंपनीचे नाव',
    'ai.chatPh': 'कौशल्ये, प्रकल्पना बद्दल विचारा…',
    'exp.tag': '06 // टाइमलाइन', 'exp.title': 'अनुभव',
    'exp1.desc': 'क्लायंटसाठी इंटरॅक्टिव्ह वेब अनुभव, AI-चालित UI आणि मोशन-रिच इंटरफेस तयार करणे.',
    'exp2.desc': 'रिस्पॉन्सिव्ह वेब अ‍ॅप विकसित केले, agile वर्कफ्लो शिकलो.',
    'exp3.desc': 'प्रकल्पनांद्वारे HTML, CSS, JavaScript मध्ये पारंगतता मिळवली.',
    'edu.tag': '07 // पाया', 'edu.title': 'शिक्षण',
    'ach.tag': '08 // टप्पे', 'ach.title': 'यशस्वीता',
    'ach1.desc': 'पहिले स्थान — राष्ट्रीय विद्यार्थी हॅकॅथॉन 2024, AI ट्रॅक.',
    'ach2.desc': 'कम्युनिटी शोकेस प्लॅटफॉर्मवर वैशिष्ट्यीकृत प्रकल्पना.',
    'ach3.desc': 'लोकप्रिय फ्रंटएंड लायब्ररीमध्ये योगदान.',
    'ach4.desc': 'आधुनिक JavaScript आणि वेब परफॉर्मन्समध्ये प्रमाणित.',
    'srv.tag': '09 // सेवा', 'srv.title': 'सेवा',
    'srv1.title': 'वेब डेव्हलपमेंट', 'srv1.desc': 'जलद, सुलभ, सुंदरतेने बनवलेल्या वेबसाइट आणि वेब अ‍ॅप.',
    'srv2.title': 'AI इंटिग्रेशन', 'srv2.desc': 'चॅटबॉट, टेक्स्ट जनरेशन आणि बुद्धिमान UI वैशिष्ट्ये.',
    'srv3.title': 'UI/UX डिझाइन', 'srv3.desc': 'सिनेमॅटिक मोशन डिझाइनसह भविष्यवादी इंटरफेस.',
    'srv4.title': 'परफॉर्मन्स', 'srv4.desc': 'ऑप्टिमायझेशन, Core Web Vitals आणि सुरळीत अ‍ॅनिमेशन.',
    'res.tag': '10 // कागदपत्रे', 'res.title': 'रेझ्युमे',
    'res.sub': 'रचनात्मक तंत्रज्ञान उत्साही · AI संशोधक · डेव्हलपर',
    'con.tag': '11 // संदेश', 'con.title': 'संपर्क',
    'con.name': 'तुमचे नाव', 'con.email': 'तुमचा ईमेल', 'con.subject': 'विषय', 'con.message': 'तुमचा संदेश…',
    'con.send': 'संदेश पाठवा',
    'footer.rights': 'सर्व हक्क राखीव.',
    'footer.note': 'HTML · CSS · Vanilla JS ने बनवले — कोणतेही फ्रेमवर्क नाही.',
  }
};

const LanguageManager = {
  current: 'en',

  init() {
    const saved = localStorage.getItem('vj-lang');
    if (saved && translations[saved]) this.current = saved;
    this.apply();
    document.querySelectorAll('#langSelect, #langSelect2').forEach(sel => {
      sel.value = this.current;
      sel.addEventListener('change', e => this.set(e.target.value));
    });
  },

  set(lang) {
    if (!translations[lang]) return;
    this.current = lang;
    localStorage.setItem('vj-lang', lang);
    document.querySelectorAll('#langSelect, #langSelect2').forEach(sel => { sel.value = lang; });
    this.apply();
  },

  t(key) {
    return (translations[this.current] && translations[this.current][key]) || translations.en[key] || key;
  },

  apply() {
    document.documentElement.lang = this.current === 'hi' ? 'hi' : this.current === 'mr' ? 'mr' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = this.t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      const val = this.t(key);
      if (val) el.placeholder = val;
    });
  }
};
