/* ===== PREMIUM PORTFOLIO ANIMATIONS & INTERACTIONS ===== */

// ===== ENHANCED CUSTOM CURSOR WITH GLOW =====
(function initCursor() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const glow = document.getElementById('cursorGlow');
  
  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate dot movement
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    glow.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.2;
    ringY += (mouseY - ringY) * 0.2;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverables = 'a, button, .tag, .skill-pill, .stat-card, .project-card, .glass-card, .timeline-item, .btn';
  
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) {
      dot.style.filter = 'drop-shadow(0 0 8px #c7ff4a) drop-shadow(0 0 18px #82aaff) brightness(1.35)';
      glow.style.opacity = '1';
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) {
      dot.style.filter = '';
      glow.style.opacity = '.55';
    }
  });
})();

// ===== SCROLL PROGRESS & NAVBAR =====
const scrollProgress = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
  
  navbar.classList.toggle('scrolled', h.scrollTop > 50);
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id], header[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 150) {
      current = sec.id;
    }
  });
  
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ===== REVEAL ON SCROLL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseFloat(entry.target.dataset.delay) || 0;
      
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay * 1000);
      
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -80px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== TYPEWRITER HERO HEADLINES =====
(function initRotatingHeadline() {
  const primary = document.querySelector('.hero-role-primary');
  const secondary = document.querySelector('.hero-role-secondary');
  if (!primary) return;

  const headlines = [
    'AI Engineer',
    'Backend Developer',
    'Full Stack Developer'
  ];

  let headlineIndex = 0;

  function typeText(element, text, speed = 48) {
    return new Promise(resolve => {
      element.textContent = '';
      element.classList.add('headline-typewriter');
      let characterIndex = 0;

      function typeNext() {
        if (characterIndex < text.length) {
          element.textContent += text[characterIndex];
          characterIndex += 1;
          setTimeout(typeNext, speed);
        } else resolve();
      }
      typeNext();
    });
  }

  async function eraseText(element, speed = 22) {
    const text = element.textContent;
    for (let characterIndex = text.length; characterIndex >= 0; characterIndex -= 1) {
      element.textContent = text.slice(0, characterIndex);
      await new Promise(resolve => setTimeout(resolve, speed));
    }
  }

  async function rotateHeadline() {
    await eraseText(primary);
    if (secondary) {
      secondary.textContent = '';
      secondary.style.display = 'none';
    }

    headlineIndex = (headlineIndex + 1) % headlines.length;
    await typeText(primary, headlines[headlineIndex], 55);

    setTimeout(() => primary.classList.remove('headline-typewriter'), 500);
  }

  setInterval(rotateHeadline, 4800);
})();

// ===== RUNTIME COUNT-UP ANIMATION =====
(function initCounters() {
  const counters = document.querySelectorAll('.stat-value[data-count]');

  function runCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0');
    const suffix = el.dataset.suffix || '';
    const prefix = el.closest('.stat-card')?.querySelector('.stat-label')?.textContent === 'Scholarship Won' ? '₹' : '';
    const duration = 1700;
    const start = performance.now();

    el.textContent = prefix + (0).toFixed(decimals) + suffix;

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.45 });

  counters.forEach(counter => observer.observe(counter));
})();

// ===== STAR / LIGHTNING CURSOR TRAIL =====
(function initCursorTrail() {
  if (!window.matchMedia('(pointer:fine)').matches) return;

  let lastSpark = 0;
  const symbols = ['✦', '·', '✧', '·'];

  window.addEventListener('pointermove', event => {
    const now = performance.now();
    if (now - lastSpark < 24) return;
    lastSpark = now;

    const spark = document.createElement('span');
    spark.className = 'cursor-spark';
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    spark.style.setProperty('--spark-x', `${(Math.random() - 0.5) * 34}px`);
    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 1150);
  });
})();

// ===== SMALL STAR-SNAKE CURSOR TRAIL =====
(function initCursorTrail() {
  if (!window.matchMedia('(pointer:fine)').matches) return;

  const symbols = ['✦', '·', '✧', '·', '✦'];
  const trail = [];
  const trailLength = 10;

  function addStar(event) {
    const star = document.createElement('span');
    star.className = 'cursor-spark';
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    star.style.left = `${event.clientX}px`;
    star.style.top = `${event.clientY}px`;
    star.style.transform = 'scale(.9)';
    document.body.appendChild(star);

    trail.push(star);
    if (trail.length > trailLength) {
      const oldStar = trail.shift();
      oldStar?.remove();
    }

    trail.forEach((item, index) => {
      item.style.opacity = `${((index + 1) / trail.length) * 0.8}`;
      item.style.transform = `scale(${0.55 + (index / trail.length) * 0.45})`;
    });

    setTimeout(() => {
      star.remove();
      const position = trail.indexOf(star);
      if (position >= 0) trail.splice(position, 1);
    }, 620);
  }

  let lastMove = 0;
  window.addEventListener('pointermove', event => {
    const now = performance.now();
    if (now - lastMove < 38) return;
    lastMove = now;
    addStar(event);
  });
})();

// ===== FOOTER YEAR =====
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
  });
} else {
  document.body.style.opacity = '1';
}

console.log('%c✨ Premium Portfolio by Sarthak Goel', 'color: #06b6d4; font-size: 16px; font-weight: bold;');
console.log('%cAwwwards-worthy design with premium dark theme & smooth animations', 'color: #7c3aed; font-size: 12px;');

// ===== RESUME-GROUNDED PORTFOLIO CHAT =====
const resumeKnowledge = {
  name: "Sarthak Goel",
  education: "B.Tech in Computer Engineering at Thapar Institute of Engineering and Technology (2022–2026), CGPA 9.01. Class XII CBSE at Silver Bells Public School with 95.0%.",
  currentRole: "Product Development Intern (Full Stack) at Eli Lilly and Company in Bangalore, since August 2026.",
  experience: "At Pibit.ai (January–July 2026), Sarthak built PyEval, an internal LLM evaluation system improving evaluation accuracy by 25%, an MCP server reducing manual analysis by 40%, prompt experiments improving response quality by 20%, and OCR/SQL evaluation workflows. At LG Electronics (June–July 2025), he built a multilingual voice assistant using FastWhisper, Mistral, MBART and IndicParler-TTS, integrated FAISS and SQLite RAG, and trained sentiment analysis models.",
  projects: "Key projects are a multilingual voice assistant using Whisper/Citrinet, RAG, and Indic-TTS; a customer sentiment analysis system comparing LG and Samsung with Selenium, NLP, TensorFlow/Keras and Power BI; a React, FastAPI and MongoDB student management system; and a Python/SQL cricket management system.",
  skills: "Python, C++, SQL, JavaScript, FastAPI, ReactJS, MongoDB, Selenium, TensorFlow, Pandas, NumPy, FAISS, RAG, LLM evaluation, Neo4j, Linux, Postman and Power BI.",
  achievements: "Solved 600+ DSA problems across LeetCode, GFG and Codeforces, earned 3.4 lakh+ in scholarships, and maintains a 9.01 CGPA.",
  availability: "Sarthak is open to full-time roles and freelance work in AI engineering, backend engineering, full-stack development and applied LLM systems."
};

function addChatMessage(text, type = 'assistant') {
  const box = document.getElementById('chatMessages');
  if (!box) return;
  const message = document.createElement('div');
  message.className = `chat-message ${type}`;
  message.textContent = text;
  box.appendChild(message);
  box.scrollTop = box.scrollHeight;
}

function answerPortfolioQuestion(question) {
  const q = question.toLowerCase().replace(/[^a-z0-9+.%\s]/g, " ");

  if (/12(th)?|twelve|class ?xii|school marks|board marks/.test(q) && /marks|percentage|percent|score|12|xii|twelve/.test(q)) {
    return "Sarthak scored 95.0% in Class XII (CBSE) from Silver Bells Public School, Shamli, Uttar Pradesh, in 2020–2022.";
  }
  if (/cgpa|gpa|btech|b tech|degree|graduated|completed|thapar/.test(q)) {
    if (/12|school|twelve|xii/.test(q)) {
      return "Sarthak scored 95.0% in Class XII (CBSE) from Silver Bells Public School, Shamli, Uttar Pradesh.";
    }
    return "Sarthak completed B.Tech in Computer Engineering from Thapar Institute of Engineering and Technology in 2022–2026 with a CGPA of 9.01.";
  }
  if (/marks|percentage|percent|score/.test(q) && (/12|xii|twelve|btech|b tech|cgpa|college|degree/.test(q))) {
    if (/12|xii|twelve/.test(q) && /btech|b tech|cgpa|degree/.test(q)) {
      return "Sarthak's academic marks are: B.Tech CGPA 9.01 and Class XII (CBSE) 95.0%.";
    }
    if (/12|xii|twelve/.test(q)) {
      return "Sarthak scored 95.0% in Class XII (CBSE) from Silver Bells Public School, Shamli, Uttar Pradesh.";
    }
    if (/btech|b tech|cgpa|degree/.test(q)) {
      return "Sarthak completed B.Tech in Computer Engineering from Thapar Institute of Engineering and Technology with a CGPA of 9.01.";
    }
  }

  if (/eli lilly|lilly|current role|current position|where.*work/.test(q)) {
    return "Sarthak is currently a Product Development Intern (Full Stack) at Eli Lilly and Company in Bangalore, starting August 2026.";
  }
  if (/pibit|mcp|pyeval|ocr|llm evaluation/.test(q)) {
    return "At Pibit.ai from January to July 2026, Sarthak built PyEval, an internal LLM evaluation system that improved evaluation accuracy by 25%. He also built an MCP server, reducing manual analysis by 40%, and prompt experiments that improved response quality by 20%.";
  }
  if (/lg electronics|voice assistant|multilingual|whisper|fastwhisper|indic/.test(q)) {
    return "At LG Electronics in June–July 2025, Sarthak built a multilingual voice assistant using FastWhisper, Mistral, MBART and IndicParler-TTS. It used FAISS and SQLite RAG and supported low-latency multilingual speech responses.";
  }
  if (/sentiment|lg vs samsung|selenium|power bi/.test(q)) {
    return "Sarthak's Customer Sentiment Analysis project scraped LG and Samsung customer reviews, used Selenium and NLP preprocessing, and compared Logistic Regression, Random Forest, Naive Bayes and a Keras deep-learning model. The deep-learning model reached 92% accuracy, with insights displayed in Power BI.";
  }
  if (/student management|cricket|project/.test(q)) {
    return "Sarthak's main projects include a React, FastAPI and MongoDB Student Management System, a Python and SQL Cricket Management System, a multilingual voice assistant, and a customer sentiment analysis platform.";
  }
  if (/skills|technology|technologies|tech stack|tools|languages|framework/.test(q)) {
    return "Sarthak's strongest skills are Python, C++, SQL, FastAPI, ReactJS, MongoDB, Selenium, TensorFlow, Pandas, NumPy, FAISS, RAG, LLM evaluation, Linux, Postman and Power BI.";
  }
  if (/experience|internship|internships|work history|employer/.test(q)) {
    return "Sarthak has four listed experience entries: Eli Lilly (Product Development Intern, Full Stack, August 2026–present), Pibit.ai (AI Intern, January–July 2026), LG Electronics (GenAI Intern, June–July 2025), and Samsung PRISM R&D (GenAI Chatbot Developer, November 2024–July 2025).";
  }
  if (/600|dsa|leetcode|scholarship|achievement|cgpa/.test(q)) {
    return "Sarthak solved 600+ DSA problems across LeetCode, GFG and Codeforces, earned 3.4 lakh+ in scholarships, and maintained a 9.01 CGPA.";
  }
  if (/hire|available|availability|role|opportunity|freelance/.test(q)) {
    return "Sarthak is open to AI engineering, backend engineering, full-stack development and applied LLM roles or freelance opportunities. He combines a 9.01 CGPA with internships across Eli Lilly, Pibit.ai, LG Electronics and Samsung PRISM R&D.";
  }
  if (/contact|email|phone|linkedin|github/.test(q)) {
    return "Sarthak's email is sarthakgoel20112004@gmail.com and phone is +91-7455858603. His LinkedIn and GitHub links are in the portfolio header and contact section.";
  }

  return "I can answer questions about Sarthak's 9.01 CGPA, 95.0% Class XII score, completed B.Tech degree, Eli Lilly role, internships, projects, skills, achievements, and contact details. Please ask one of those topics specifically.";
}

const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

chatForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addChatMessage(question, 'user');
  chatInput.value = '';
  setTimeout(() => addChatMessage(answerPortfolioQuestion(question)), 350);
});

document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    const question = button.dataset.question;
    addChatMessage(question, 'user');
    setTimeout(() => addChatMessage(answerPortfolioQuestion(question)), 350);
  });
});

// ===== LIVE GITHUB PROFILE =====
(async function loadGitHubProfile() {
  try {
    const response = await fetch('https://api.github.com/users/sarthakgoel075');
    if (!response.ok) return;
    const profile = await response.json();
    const repos = document.getElementById('githubRepos');
    const followers = document.getElementById('githubFollowers');
    if (repos) repos.textContent = profile.public_repos ?? '—';
    if (followers) followers.textContent = profile.followers ?? '—';
  } catch (_) {
    // Static portfolio content remains available if GitHub is unreachable.
  }
})();
