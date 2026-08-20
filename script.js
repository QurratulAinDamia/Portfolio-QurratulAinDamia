/* ==========================================================================
   Portfolio Interactivity & Space Management Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initScrollSpy();
  initSkillsFilter();
});

/* ==========================================================================
   Theme Toggle (Dark/Light)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const icon = themeToggleBtn.querySelector('i');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('qd_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme, icon);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('qd_theme', newTheme);
    updateThemeIcon(newTheme, icon);
  });
}

function updateThemeIcon(theme, icon) {
  if (theme === 'dark') {
    icon.className = 'fa-solid fa-sun';
    icon.style.color = '#f59e0b';
  } else {
    icon.className = 'fa-solid fa-moon';
    icon.style.color = '#6366f1';
  }
}

/* ==========================================================================
   Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when clicking nav items
  document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

/* ==========================================================================
   Quick Space Switcher Logic
   ========================================================================== */
function switchSpace(spaceName) {
  // Deactivate all space buttons
  document.querySelectorAll('.space-btn').forEach(btn => btn.classList.remove('active'));
  
  // Activate target space button
  const targetBtn = Array.from(document.querySelectorAll('.space-btn')).find(btn => btn.getAttribute('onclick').includes(spaceName));
  if (targetBtn) targetBtn.classList.add('active');

  // Navigate smooth to section
  let sectionId = 'about';
  if (spaceName === 'skills') sectionId = 'skills';
  if (spaceName === 'resume') sectionId = 'resume-section';

  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==========================================================================
   Resume Space Toggle (Document vs Quick View)
   ========================================================================== */
function toggleResumeTab(viewType) {
  const docView = document.getElementById('resumeDocumentView');
  const quickView = document.getElementById('resumeQuickView');
  const tabBioBtn = document.getElementById('tabBioBtn');
  const tabSummaryBtn = document.getElementById('tabSummaryBtn');

  if (viewType === 'document') {
    docView.classList.remove('hidden');
    quickView.classList.add('hidden');
    tabBioBtn.classList.add('active');
    tabSummaryBtn.classList.remove('active');
  } else {
    docView.classList.add('hidden');
    quickView.classList.remove('hidden');
    tabBioBtn.classList.remove('active');
    tabSummaryBtn.classList.add('active');
  }
}

/* ==========================================================================
   Resume Modal Window Logic
   ========================================================================== */
const openResumeBtn = document.getElementById('openResumeBtn');
if (openResumeBtn) {
  openResumeBtn.addEventListener('click', openResumeModal);
}

function openResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

/* ==========================================================================
   Project Modal Window Logic
   ========================================================================== */
function openProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

/* ==========================================================================
   Poster Lightbox Modal Logic
   ========================================================================== */
function openPosterLightbox() {
  const lightbox = document.getElementById('posterLightbox');
  if (lightbox) {
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closePosterLightbox() {
  const lightbox = document.getElementById('posterLightbox');
  if (lightbox) {
    lightbox.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

// Close modals when clicking outside content
window.addEventListener('click', (e) => {
  const resumeModal = document.getElementById('resumeModal');
  const projectModal = document.getElementById('projectModal');
  const posterLightbox = document.getElementById('posterLightbox');
  if (e.target === resumeModal) closeResumeModal();
  if (e.target === projectModal) closeProjectModal();
  if (e.target === posterLightbox) closePosterLightbox();
});

/* ==========================================================================
   Skills Filtering Logic
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   Navbar Scroll Spy
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });
}
