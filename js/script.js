'use strict';

/* =========================================================
   DONNÉES — modifie uniquement ces tableaux pour mettre
   à jour le contenu des sections Compétences et Projets.
   ========================================================= */

const SKILLS_DATA = [
  {
    category: 'Langages',
    items: ['HTML5', 'CSS3', 'JavaScript (bases ES6)'],
  },
  {
    category: 'Concepts Frontend',
    items: ['Responsive design', 'Flexbox / Grid',  'Accessibilité (bases)'],
  },
  {
    category: 'Outils',
    items: ['Git & GitHub', 'VS Code', 'Chrome DevTools'],
  },
];

const PROJECTS_DATA = [
  {
    title: 'site restaurant',
    description: "Site vitrine responsive pour un restaurant béninois, avec carrousel de plats, menu façon ardoise et réservation simplifiée via WhatsApp (message pré-rempli)",
    stack: ['HTML', 'CSS','JavaScript'],
    image: 'images/restaurant-site.png',
    demoUrl: 'https://niya-kitchen.netlify.app/',
    repoUrl: 'https://github.com/achakemoustapha880-creator/site-Saveurs-Benin',
  },
  {
    title: 'Application de gestion de tache',
    description: "Application de gestion de tâches en JavaScript natif , installable et utilisable hors-ligne. Dates d'échéance, priorités, tags, sous-tâches et glisser-déposer.",
    stack: [ 'HTML', 'CSS','JavaScript'],
    image: 'images/todo-app.png',
    demoUrl: 'https://achakemoustapha880-creator.github.io/todo-list/',
    repoUrl: 'https://github.com/achakemoustapha880-creator/todo-list',
  },    
  {
    title: 'Site portfolio personnel',  
    description: "Portfolio personnel responsive avec sections Compétences et Projets rendues dynamiquement en JavaScript, formulaire de contact fonctionnel et navigation avec surlignage actif au scroll.",
    stack: ['HTML', 'CSS', 'JS vanilla '],
    image: 'images/portfolio-site.png',
    demoUrl: 'https://achake-portfolio.vercel.app/',
    repoUrl: 'https://github.com/achakemoustapha880-creator/-site-portfolio',
  },
];

/* =========================================================
   RENDU — Compétences
   ========================================================= */
function renderSkills() {
  const container = document.getElementById('skillsGroups');
  if (!container) return;

  const html = SKILLS_DATA.map((group) => `
    <div class="skill-group">
      <p class="skill-group__title">// ${escapeHtml(group.category.toLowerCase())}</p>
      <div class="skill-group__list">
        ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

/* =========================================================
   RENDU — Projets
   ========================================================= */
function renderProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  const html = PROJECTS_DATA.map((project) => `
    <article class="project-card">
      <div class="project-card__thumb">
        <span class="project-card__thumb-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 15 5-5 4 4 3-3 6 6"/><circle cx="8" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
          </svg>
        </span>
        ${project.image ? `<img src="${escapeAttr(project.image)}" alt="Aperçu du projet ${escapeAttr(project.title)}" loading="lazy" onerror="this.remove()">` : ''}
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
        <p class="project-card__description">${escapeHtml(project.description)}</p>
        <div class="project-card__tags">
          ${project.stack.map((tech) => `<span class="project-card__tag">${escapeHtml(tech)}</span>`).join('')}
        </div>
        <div class="project-card__links">
          ${project.demoUrl ? `<a href="${escapeAttr(project.demoUrl)}" target="_blank" rel="noopener noreferrer">Démo ↗</a>` : ''}
          ${project.repoUrl ? `<a href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  container.innerHTML = html;
}

/* Échappement basique pour éviter toute injection si les données
   venaient un jour d'une source externe (formulaire admin, CMS, etc.) */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}

/* =========================================================
   NAVIGATION MOBILE
   ========================================================= */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Ferme le menu après un clic sur un lien (utile en mobile)
  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   LIEN ACTIF AU SCROLL
   ========================================================= */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const linkFor = (id) =>
    document.querySelector(`.nav-link[href="#${id}"]`);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove('is-active'));
          const activeLink = linkFor(entry.target.id);
          if (activeLink) activeLink.classList.add('is-active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* =========================================================
   RÉVÉLATION AU SCROLL
   ========================================================= */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.about__grid, .skills__groups .skill-group, .projects__grid .project-card, .contact__grid'
  );
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  targets.forEach((el) => el.classList.add('reveal'));

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* =========================================================
   FORMULAIRE DE CONTACT (mailto)
   ========================================================= */
const CONTACT_EMAIL = 'achakemoustapha880@gmail.com';

function initContactForm() {
  const form = document.getElementById('contactForm');
  const errorEl = document.getElementById('formError');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    const validationError = validateContactFields(name, email, message);
    if (validationError) {
      showFormError(errorEl, validationError);
      return;
    }
    hideFormError(errorEl);

    // On retire les retours à la ligne des champs "à risque" pour éviter
    // toute injection d'en-tête dans le lien mailto généré.
    const safeName = stripNewlines(name);
    const safeEmail = stripNewlines(email);

    const subject = `Message depuis le portfolio de ${safeName}`;
    const body = `Nom : ${safeName}\nE-mail : ${safeEmail}\n\n${message}`;

    const mailtoUrl =
      `mailto:${encodeURIComponent(CONTACT_EMAIL)}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  });
}

function validateContactFields(name, email, message) {
  if (!name || !email || !message) {
    return 'Merci de remplir tous les champs.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return 'Merci de renseigner une adresse e-mail valide.';
  }
  return null;
}

function stripNewlines(str) {
  return str.replace(/[\r\n]+/g, ' ');
}

function showFormError(el, message) {
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
}

function hideFormError(el) {
  if (!el) return;
  el.hidden = true;
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderProjects();
  initMobileNav();
  initActiveNavHighlight();
  initContactForm();
  initScrollReveal();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});