// ============================================================
// MOHAMMED TABIBI PORTFOLIO — MAIN JS
// ============================================================

/* ─── Translations ─── */
const translations = {
  fr: {
    // Nav
    "nav.about":    "À propos",
    "nav.projects": "Projets",
    "nav.skills":   "Compétences",
    "nav.contact":  "Contact",
    "nav.cv":       "📄 Télécharger CV",

    // Hero
    "hero.badge":    "🎓 Élève Ingénieur Informatique",
    "hero.title1":   "Building Digital Solutions",
    "hero.title2":   "with Technical Depth",
    "hero.subtitle": "Passionné par le Backend, les APIs et l'architecture logicielle scalable. Transformons vos idées en solutions durables.",
    "hero.cta1":     "Voir mes projets",
    "hero.cta2":     "Me contacter",
    "hero.stat1":    "Projets",
    "hero.stat2":    "Technologies",
    "hero.stat3":    "Disponible",

    // About
    "about.title":    "À Propos",
    "about.subtitle": "Mon parcours & ma vision",
    "about.role":     "Élève Ingénieur en Informatique",
    "about.p1": "Je suis élève ingénieur en informatique, passionné par la conception et le développement de solutions digitales de bout en bout, capables de répondre à des problématiques réelles.",
    "about.p2": "Je développe mes compétences avec un intérêt particulier pour les systèmes backend, l'architecture logicielle, les APIs et les applications web modernes.",
    "about.p3": "Je m'intéresse à la qualité des systèmes : scalabilité, maintenabilité, performance et expérience utilisateur.",
    "about.p4": "Mon objectif est de transformer des idées en solutions concrètes et performantes.",
    "about.h1.label": "Backend",
    "about.h1.desc":  "Java, Python, ASP.NET",
    "about.h2.label": "Architecture",
    "about.h2.desc":  "Design Patterns, APIs",
    "about.h3.label": "Frontend",
    "about.h3.desc":  "Angular, HTML/CSS/JS",
    "about.h4.label": "Agile",
    "about.h4.desc":  "Git, GitHub, Scrum",

    // Skills
    "skills.title":    "Compétences",
    "skills.subtitle": "Technologies & outils maîtrisés",
    "skills.cat.human": "Compétences Humaines",
    "skills.cat.office": "Bureautique",
    "skills.cat.lang": "Langages",
    "skills.cat.fw": "Frameworks / Technologies",
    "skills.cat.arch": "Architecture & Concepts",
    "skills.cat.db": "Bases de données",
    "skills.cat.model": "Modélisation",
    "skills.cat.tools": "DevOps & Outils",

    // Projects
    "projects.title":    "Projets",
    "projects.subtitle": "Solutions développées avec passion",
    "proj1.num":   "Projet 01",
    "proj1.title": "Système de Gestion de Transport de Marchandises",
    "proj1.desc":  "Application web complète de gestion logistique permettant le suivi en temps réel des livraisons et la coordination de la chaîne d'approvisionnement.",
    "proj1.f1":    "Gestion logistique complète",
    "proj1.f2":    "Suivi des livraisons en temps réel",
    "proj1.f3":    "Interface d'administration intuitive",
    "proj1.badge": "Web App",

    "proj2.num":   "Projet 02",
    "proj2.title": "Système Intelligent de Transport Scolaire",
    "proj2.desc":  "Plateforme intelligente de suivi des transports scolaires avec architecture microservices scalable, notifications en temps réel et APIs REST robustes.",
    "proj2.f1":    "Suivi en temps réel",
    "proj2.f2":    "Architecture scalable",
    "proj2.f3":    "APIs REST robustes",
    "proj2.badge": "Full Stack",

    // Contact
    "contact.title":       "Contact",
    "contact.subtitle":    "Travaillons ensemble",
    "contact.h3":          "Restons en contact",
    "contact.p":           "Disponible pour des opportunités de stage, des collaborations ou simplement pour échanger sur la tech. N'hésitez pas à me contacter !",
    "contact.form.title":  "Envoyer un message",
    "contact.name":        "Votre nom",
    "contact.email":       "Votre email",
    "contact.message":     "Votre message",
    "contact.send":        "Envoyer le message",
    "contact.success":     "✅ Message envoyé ! Je vous répondrai dès que possible.",

    // Footer
    "footer.dev": "Développé avec ❤️ et passion",
    "footer.hosted": "Hébergé sur Netlify"
  },
  en: {
    "nav.about":    "About",
    "nav.projects": "Projects",
    "nav.skills":   "Skills",
    "nav.contact":  "Contact",
    "nav.cv":       "📄 Download CV",

    "hero.badge":    "🎓 Computer Engineering Student",
    "hero.title1":   "Building Digital Solutions",
    "hero.title2":   "with Technical Depth",
    "hero.subtitle": "Passionate about Backend, APIs and scalable software architecture. Let's turn your ideas into lasting solutions.",
    "hero.cta1":     "View my projects",
    "hero.cta2":     "Contact me",
    "hero.stat1":    "Projects",
    "hero.stat2":    "Technologies",
    "hero.stat3":    "Available",

    "about.title":    "About Me",
    "about.subtitle": "My journey & vision",
    "about.role":     "Computer Engineering Student",
    "about.p1": "I am a computer engineering student, passionate about designing and developing end-to-end digital solutions capable of addressing real-world challenges.",
    "about.p2": "I'm developing my skills with a particular interest in backend systems, software architecture, APIs, and modern web applications.",
    "about.p3": "I care about system quality: scalability, maintainability, performance, and user experience.",
    "about.p4": "My goal is to transform ideas into concrete, high-performance solutions.",
    "about.h1.label": "Backend",
    "about.h1.desc":  "Java, Python, ASP.NET",
    "about.h2.label": "Architecture",
    "about.h2.desc":  "Design Patterns, APIs",
    "about.h3.label": "Frontend",
    "about.h3.desc":  "Angular, HTML/CSS/JS",
    "about.h4.label": "Agile",
    "about.h4.desc":  "Git, GitHub, Scrum",

    "skills.title":    "Skills",
    "skills.subtitle": "Technologies & tools I work with",
    "skills.cat.human": "Soft Skills",
    "skills.cat.office": "Office Software",
    "skills.cat.lang": "Languages",
    "skills.cat.fw": "Frameworks / Technologies",
    "skills.cat.arch": "Architecture & Concepts",
    "skills.cat.db": "Databases",
    "skills.cat.model": "Modeling",
    "skills.cat.tools": "DevOps & Tools",

    "projects.title":    "Projects",
    "projects.subtitle": "Solutions built with passion",
    "proj1.num":   "Project 01",
    "proj1.title": "Freight Transport Management System",
    "proj1.desc":  "Complete logistics management web application enabling real-time delivery tracking and supply chain coordination.",
    "proj1.f1":    "Complete logistics management",
    "proj1.f2":    "Real-time delivery tracking",
    "proj1.f3":    "Intuitive admin interface",
    "proj1.badge": "Web App",

    "proj2.num":   "Project 02",
    "proj2.title": "Intelligent School Transport System",
    "proj2.desc":  "Smart school transport tracking platform with scalable microservices architecture, real-time notifications and robust REST APIs.",
    "proj2.f1":    "Real-time tracking",
    "proj2.f2":    "Scalable architecture",
    "proj2.f3":    "Robust REST APIs",
    "proj2.badge": "Full Stack",

    "contact.title":       "Contact",
    "contact.subtitle":    "Let's work together",
    "contact.h3":          "Let's stay in touch",
    "contact.p":           "Available for internship opportunities, collaborations, or simply to discuss tech. Feel free to reach out!",
    "contact.form.title":  "Send a message",
    "contact.name":        "Your name",
    "contact.email":       "Your email",
    "contact.message":     "Your message",
    "contact.send":        "Send message",
    "contact.success":     "✅ Message sent! I'll get back to you as soon as possible.",

    "footer.dev": "Built with ❤️ and passion",
    "footer.hosted": "Hosted on Netlify"
  }
};

/* ─── State ─── */
let currentLang = localStorage.getItem('lang') || 'fr';
let currentTheme = localStorage.getItem('theme') || 'light';

/* ─── Apply Theme ─── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  currentTheme = theme;
  localStorage.setItem('theme', theme);

  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* ─── Apply Language ─── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Update lang button
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';

  // Update html lang attribute
  document.documentElement.lang = lang;
}

/* ─── Dark Mode Toggle ─── */
document.getElementById('theme-toggle').addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* ─── Language Toggle ─── */
document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLang(currentLang === 'fr' ? 'en' : 'fr');
});

/* ─── Init ─── */
applyTheme(currentTheme);
applyLang(currentLang);

/* ─── Navbar scroll effect ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── Active nav link ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.id;
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

/* ─── Mobile menu toggle ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ─── Scroll Reveal ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ─── Animated Counter (stats) ─── */
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = start + (el.dataset.suffix || '');
    }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.counter');
      counters.forEach(c => {
        animateCounter(c, parseInt(c.dataset.target), 1000);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

/* ─── Contact Form ─── */
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  const success = document.querySelector('.form-success');

  btn.disabled = true;
  btn.textContent = '⏳ Envoi...';

  setTimeout(() => {
    this.style.display = 'none';
    success.style.display = 'block';
    success.style.animation = 'fadeIn 0.5s ease';
  }, 1200);
});

/* ─── Typed text effect (hero) ─── */
const roles = {
  fr: ['Développeur Backend', 'Architecte Logiciel', 'Passionné API REST', 'Élève Ingénieur'],
  en: ['Backend Developer', 'Software Architect', 'REST API Enthusiast', 'Engineering Student']
};

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-role');

function typeEffect() {
  if (!typedEl) return;
  const currentRoles = roles[currentLang];
  const currentRole = currentRoles[roleIndex % currentRoles.length];

  if (isDeleting) {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1800);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex++;
    setTimeout(typeEffect, 400);
    return;
  }

  setTimeout(typeEffect, isDeleting ? 60 : 80);
}

typeEffect();

/* ─── Particle canvas (subtle background) ─── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1
    };
  }

  for (let i = 0; i < 80; i++) particles.push(createParticle());

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const color = isDark ? '6,182,212' : '30,64,175';

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${p.opacity})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${color},${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
})();
