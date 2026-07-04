// =============================================
// HAMBURGER MENU TOGGLE
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

/**
 * Toggles the mobile navigation menu open/closed.
 * Also toggles the overlay and updates ARIA attributes.
 */
function toggleMenu() {
  const isOpen = navLinks.classList.contains('open');

  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

function openMenu() {
  navLinks.classList.add('open');
  hamburger.classList.add('active');
  navOverlay.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('active');
  navOverlay.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = ''; // restore scroll
}

// Hamburger button click
hamburger.addEventListener('click', toggleMenu);

// Overlay click closes menu
navOverlay.addEventListener('click', closeMenu);

// Close menu when a nav link is clicked (for smooth scroll)
document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    closeMenu();
  });
});

// Close menu on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeMenu();
  }
});

// =============================================
// ACTIVE NAV LINK ON SCROLL
// =============================================
const sections = document.querySelectorAll('section[id]');
const navLinkElements = document.querySelectorAll('.nav-link');

/**
 * Highlights the nav link corresponding to the 
 * currently visible section while scrolling.
 */
function highlightNavOnScroll() {
  var scrollY = window.scrollY + 120;

  sections.forEach(function (section) {
    var sectionTop = section.offsetTop;
    var sectionHeight = section.offsetHeight;
    var sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinkElements.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavOnScroll);

// =============================================
// NAVBAR SHADOW ON SCROLL
// =============================================
var navbar = document.querySelector('.navbar');

function updateNavbarShadow() {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}

window.addEventListener('scroll', updateNavbarShadow);

// =============================================
// CONTACT FORM HANDLER
// =============================================
var contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');

  // Simple validation
  if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
    showToast('Please fill in all fields.');
    return;
  }

  // Simulate sending
  showToast('Message sent successfully! ✉️');

  // Reset form
  nameInput.value = '';
  emailInput.value = '';
  messageInput.value = '';
});

// =============================================
// TOAST NOTIFICATION
// =============================================
var toast = document.getElementById('toast');
var toastTimeout;

/**
 * Shows a brief toast notification at the bottom of the screen.
 * @param {string} message - Text to display in the toast.
 */
function showToast(message) {
  // Clear any existing timeout
  clearTimeout(toastTimeout);

  // Set message and show
  toast.textContent = message;
  toast.classList.add('show');

  // Auto-hide after 3 seconds
  toastTimeout = setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

// =============================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// (fallback for browsers without CSS scroll-behavior)
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href');
    if (targetId === '#') return;

    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      var offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// =============================================
// INITIAL CALLS
// =============================================
highlightNavOnScroll();
updateNavbarShadow();