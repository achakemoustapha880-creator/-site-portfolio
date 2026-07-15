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
    items: ['Responsive design', 'Flexbox / Grid', 'Manipulation du DOM', 'Accessibilité (bases)'],
  },
  {
    category: 'Outils',
    items: ['Git & GitHub', 'VS Code', 'Chrome DevTools'],
  },
];

const PROJECTS_DATA = [
  {
    title: 'Landing page responsive',
    description: "Page vitrine construite en HTML/CSS pur, avec une mise en page qui s'adapte du mobile au grand écran (Flexbox et Grid).",
    stack: ['HTML', 'CSS'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Liste de tâches interactive',
    description: "Application de gestion de tâches en JavaScript vanilla : ajout, suppression, marquage 'terminé' et sauvegarde locale.",
    stack: ['JavaScript', 'HTML', 'CSS'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Clone d\'interface météo',
    description: "Reproduction d'une interface de météo à partir d'une maquette, avec récupération de données via une API publique.",
    stack: ['JavaScript', 'CSS', 'API'],
    demoUrl: '#',
    repoUrl: '#',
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
      <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
      <p class="project-card__description">${escapeHtml(project.description)}</p>
      <div class="project-card__tags">
        ${project.stack.map((tech) => `<span class="project-card__tag">${escapeHtml(tech)}</span>`).join('')}
      </div>
      <div class="project-card__links">
        ${project.demoUrl ? `<a href="${escapeAttr(project.demoUrl)}" target="_blank" rel="noopener noreferrer">Démo ↗</a>` : ''}
        ${project.repoUrl ? `<a href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ''}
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
const CONTACT_EMAIL = 'camille.rousseau@example.com'; // ⚠️ à remplacer par ta vraie adresse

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