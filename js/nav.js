    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');

    function setTheme(theme) {
      if (theme === 'dark') {
        root.setAttribute('data-theme', 'dark');
        sessionStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      } else {
        root.removeAttribute('data-theme');
        sessionStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      }
    }

    function toggleTheme() {
      const isDark = root.hasAttribute('data-theme');
      setTheme(isDark ? 'light' : 'dark');
    }

    // Initialize theme
    const savedTheme = sessionStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
    }

    themeToggle.addEventListener('click', toggleTheme);

    // Hamburger Menu Management
    const hamburger = document.getElementById('hamburger');
    const headerNav = document.getElementById('headerNav');

    function toggleNav() {
      hamburger.classList.toggle('active');
      headerNav.classList.toggle('active');
      document.body.classList.toggle('nav-open');
    }

    function closeNav() {
      hamburger.classList.remove('active');
      headerNav.classList.remove('active');
      document.body.classList.remove('nav-open');
    }

    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleNav();
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (headerNav.classList.contains('active') && 
          !headerNav.contains(e.target) && 
          !hamburger.contains(e.target)) {
        closeNav();
      }
    });

    // Close menu when clicking nav links (mobile)
    document.querySelectorAll('.header-nav a').forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
          closeNav();
        }
      });
    });

    // Close menu on window resize if switching to desktop view
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        closeNav();
      }
    });

    // Set active nav link based on current page
    function setActiveNav() {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('.header-nav a');
      
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href.replace('.html', ''))) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    setActiveNav();


function handleMobileDropdowns() {
  const dropdownToggles = document.querySelectorAll('.drop-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      if (window.innerWidth <= 980) {
        e.preventDefault();
        const dropdown = this.closest('.dropdown');
        const isOpen = dropdown.classList.toggle('drop-open');
        this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
    });
  });
}

function showModal(modalId) {
  const modal = document.getElementById(`${modalId}Modal`) || document.getElementById(modalId);
  if (modal) {
    modal.classList.add('show', 'open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(`${modalId}Modal`) || document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show', 'open');
    document.body.style.overflow = '';
  }
}

function openModal(id) {
  showModal(id);
}


// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

function initializeApp() {
  initTheme();
  initNav();
  setCurrentPageActive();
  updateUserDisplay();
  initModals();
  initSmoothScroll();
  preventFormSubmit();
}

function initModals() {
  // Close modal when clicking outside
  document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
      event.target.classList.remove('show', 'open');
      document.body.style.overflow = '';
    }
  });

  // Close modal on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open, .modal.show').forEach(modal => {
        modal.classList.remove('open', 'show');
        document.body.style.overflow = '';
      });
    }
  });
}

function initSmoothScroll() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

function preventFormSubmit() {
  // Prevent actual form submissions (demo mode)
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => e.preventDefault());
  });
}


window.checkAuth = checkAuth;
window.getAuthKey = getAuthKey;
window.logout = logout;
window.requireAuth = requireAuth;
window.getUserInfo = getUserInfo;
window.validateEmail = validateEmail;
window.validatePassword = validatePassword;
window.validateForm = validateForm;
window.showMessage = showMessage;
window.submitForm = submitForm;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;
window.debounce = debounce;
window.navigate = navigate;
window.setActiveNav = setActiveNav;
window.setCurrentPageActive = setCurrentPageActive;
window.updateUserDisplay = updateUserDisplay;
window.setTheme = setTheme;
window.toggleTheme = toggleTheme;
window.initTheme = initTheme;
window.showModal = showModal;
window.closeModal = closeModal;
window.openModal = openModal;