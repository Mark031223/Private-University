const darkToggle = document.getElementById('darkToggle');

function setTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.theme = 'dark';
    darkToggle.innerHTML = '<i class="fa fa-sun"></i>';
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.theme = 'light';
    darkToggle.innerHTML = '<i class="fa fa-moon"></i>';
  }
}

darkToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.hasAttribute('data-theme') ? 'light' : 'dark';
  setTheme(currentTheme);
});

if (localStorage.theme === 'dark') {
  setTheme('dark');
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const href = anchor.getAttribute('href');
    if (href.length > 1) {
      event.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

function openModal(id) {
  const element = document.getElementById(id);
  if (element) {
    element.classList.add('open');
  }
}

function closeModal(id) {
  const element = document.getElementById(id);
  if (element) {
    element.classList.remove('open');
  }
}

window.openModal = openModal;
window.closeModal = closeModal;

const navToggle = document.getElementById('navToggle');
const siteHeader = document.querySelector('.site-header');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteHeader.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

function isMobile() {
  return window.matchMedia('(max-width:980px)').matches;
}

document.querySelectorAll('.drop-toggle').forEach(button => {
  button.addEventListener('click', event => {
    if (isMobile()) {
      event.preventDefault();
      const listItem = button.closest('.dropdown');
      const isOpen = listItem.classList.toggle('drop-open');
      button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  });
});

document.querySelectorAll('.main-nav a').forEach(anchor => {
  anchor.addEventListener('click', () => {
    if (isMobile() && siteHeader.classList.contains('nav-open')) {
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

function animateCounters() {
  document.querySelectorAll('.count').forEach(element => {
    const target = parseInt(element.dataset.target, 10) || 0;
    let value = 0;
    const step = Math.ceil(target / 120);
    const interval = setInterval(() => {
      value += step;
      if (value >= target) {
        element.textContent = target;
        clearInterval(interval);
      } else {
        element.textContent = value;
      }
    }, 12);
  });
}

animateCounters();

document.querySelectorAll('.tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.remove('active');
    });
    button.classList.add('active');
    const targetId = button.dataset.target;
    document.querySelectorAll('.tab-panels .panel').forEach(panel => {
      panel.classList.remove('active');
    });
    document.getElementById(targetId).classList.add('active');
  });
});

const slides = document.querySelectorAll('#testimonials .slide');
let slideIndex = 0;

function showSlide(index) {
  slides.forEach(slide => {
    slide.classList.remove('active');
  });
  slides[index].classList.add('active');
}

if (slides.length) {
  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }, 4500);
}

function initCharts() {
  const progressChart = document.getElementById('progressChart');
  if (progressChart) {
    new Chart(progressChart, {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'Remaining'],
        datasets: [{
          data: [72, 28],
          backgroundColor: ['#0b5ed7', '#e6eefc'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }

  const industryChart = document.getElementById('industryChart');
  if (industryChart) {
    new Chart(industryChart, {
      type: 'pie',
      data: {
        labels: ['Tech', 'Finance', 'Healthcare', 'Education'],
        datasets: [{
          data: [42, 18, 16, 24],
          backgroundColor: ['#0b5ed7', '#063a6b', '#0ea5e9', '#7dd3fc']
        }]
      },
      options: {
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }

  const employersChart = document.getElementById('employersChart');
  if (employersChart) {
    new Chart(employersChart, {
      type: 'bar',
      data: {
        labels: ['TechFront', 'FinCore', 'MarketHub', 'NetWave'],
        datasets: [{
          label: 'Alumni',
          data: [120, 80, 65, 50],
          backgroundColor: '#0b5ed7'
        }]
      },
      options: {
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
}

initCharts();

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(modal => {
      modal.classList.remove('open');
    });
  }
});

document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
  });
});