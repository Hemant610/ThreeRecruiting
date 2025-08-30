// Mobile navigation toggle
const navToggleButton = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');
if (navToggleButton && primaryNav) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    navToggleButton.classList.toggle('open', isOpen);
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggleButton.contains(e.target) && !primaryNav.contains(e.target)) {
      primaryNav.classList.remove('open');
      navToggleButton.classList.remove('open');
      navToggleButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// Simple slider
const slides = Array.from(document.querySelectorAll('.slide'));
const dots = Array.from(document.querySelectorAll('.dot'));
let activeIndex = 0;
let sliderTimer;

function showSlide(index) {
  if (!slides.length) return;
  activeIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === activeIndex));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
}

function startAutoplay() {
  stopAutoplay();
  sliderTimer = setInterval(() => showSlide(activeIndex + 1), 5000);
}

function stopAutoplay() {
  if (sliderTimer) clearInterval(sliderTimer);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
    startAutoplay();
  });
});

showSlide(0);
startAutoplay();

// Dynamic year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Offset page content for fixed header height
function setBodyOffsetForHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const headerHeight = header.offsetHeight;
  document.documentElement.style.scrollPaddingTop = headerHeight + 'px';
  document.body.style.paddingTop = headerHeight + 'px';
}
window.addEventListener('load', setBodyOffsetForHeader);
window.addEventListener('resize', setBodyOffsetForHeader);

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      
      // Close mobile menu if open
      if (primaryNav && primaryNav.classList.contains('open')) {
        primaryNav.classList.remove('open');
        navToggleButton.classList.remove('open');
        navToggleButton.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });
});

// Close mobile menu on scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (primaryNav && primaryNav.classList.contains('open')) {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      primaryNav.classList.remove('open');
      navToggleButton.classList.remove('open');
      navToggleButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }, 100);
  }
});


