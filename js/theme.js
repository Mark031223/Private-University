let themeInitialized = false;

function setTheme(theme) {
  const root = document.documentElement;
  const darkToggle = document.getElementById('darkToggle');
  const themeToggles = document.querySelectorAll('[data-toggle="theme"], .theme-toggle');
  
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    sessionStorage.setItem('theme', 'dark');
    
    // Update toggle button icons
    if (darkToggle) {
      darkToggle.innerHTML = '<i class="fa fa-sun"></i>';
    }
    themeToggles.forEach(toggle => {
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = 'fas fa-sun';
      }
    });
  } else {
    root.removeAttribute('data-theme');
    sessionStorage.setItem('theme', 'light');
    
    // Update toggle button icons
    if (darkToggle) {
      darkToggle.innerHTML = '<i class="fa fa-moon"></i>';
    }
    themeToggles.forEach(toggle => {
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = 'fas fa-moon';
      }
    });
  }
}

function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.hasAttribute('data-theme') ? 'dark' : 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function initTheme() {
  if (themeInitialized) return;
  themeInitialized = true;
  
  // Check saved theme preference
  const savedTheme = sessionStorage.getItem('theme');
  
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }
  
  // Attach event listeners to all theme toggles
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) {
    darkToggle.removeEventListener('click', toggleTheme); // Remove existing listener
    darkToggle.addEventListener('click', toggleTheme);
  }
  
  const themeToggles = document.querySelectorAll('[data-toggle="theme"], .theme-toggle');
  themeToggles.forEach(toggle => {
    toggle.removeEventListener('click', toggleTheme); // Remove existing listener
    toggle.addEventListener('click', toggleTheme);
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!sessionStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}