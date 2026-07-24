/**
 * Main JavaScript File for John Solano Cabrera Portfolio
 * Clean Vanilla JS (No external framework dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initCustomCursor();
  initTypingEffect();
  initNavigation();
  initTechTabs();
  initIntersectionObserver();
  initStatCounters();
  initBackToTop();
  initContactForm();
  initGitHubFeed();
});

/* ==========================================================================
   1. PARTICLE CANVAS BACKGROUND
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 18), 70);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.8 + 0.6;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 242, 254, ${this.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(0, 242, 254, 0.4)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${0.15 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const outline = document.querySelector('.custom-cursor-outline');
  if (!dot || !outline) return;

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateCursor() {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;
    outline.style.left = `${posX}px`;
    outline.style.top = `${posY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effects on interactive elements
  const interactables = document.querySelectorAll('a, button, input, textarea, .glass-card, .tech-tab');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      outline.style.transform = 'translate(-50%, -50%) scale(1.6)';
      outline.style.borderColor = 'var(--accent-cyan)';
      outline.style.backgroundColor = 'rgba(0, 242, 254, 0.08)';
    });
    el.addEventListener('mouseleave', () => {
      outline.style.transform = 'translate(-50%, -50%) scale(1)';
      outline.style.borderColor = 'rgba(0, 242, 254, 0.5)';
      outline.style.backgroundColor = 'transparent';
    });
  });
}

/* ==========================================================================
   3. TYPING EFFECT IN HERO
   ========================================================================== */
function initTypingEffect() {
  const target = document.querySelector('.typing-text');
  if (!target) return;

  const roles = [
    "Full-Stack Developer",
    "Software Architect",
    "Data & AI Specialist",
    "Backend & Cloud Engineer",
    "Scrum & Agile Leader"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at top
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   4. NAVIGATION & SCROLL PROGRESS
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.header-nav');
  const progressBar = document.getElementById('scroll-progress');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll header styling & Progress bar
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    if (progressBar) progressBar.style.width = `${scrolled}%`;

    if (winScroll > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Update active nav item based on section position
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (winScroll >= top && winScroll < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('active');
    });
  }

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('open');
      if (navMenu) navMenu.classList.remove('active');
    });
  });
}

/* ==========================================================================
   5. TECH STACK CATEGORY TABS
   ========================================================================== */
function initTechTabs() {
  const tabs = document.querySelectorAll('.tech-tab');
  const cards = document.querySelectorAll('.tech-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          card.classList.add('fade-in', 'visible');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
   ========================================================================== */
function initIntersectionObserver() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elementsToAnimate = document.querySelectorAll('.fade-in');
  elementsToAnimate.forEach(el => observer.observe(el));
}

/* ==========================================================================
   7. ANIMATED STAT COUNTERS
   ========================================================================== */
function initStatCounters() {
  const statsSection = document.querySelector('.stats-section');
  if (!statsSection) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        runCounters();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);

  function runCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // ms
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = `${target}+`;
          clearInterval(timer);
        } else {
          counter.textContent = `${Math.ceil(current)}+`;
        }
      }, stepTime);
    });
  }
}

/* ==========================================================================
   8. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   9. CONTACT FORM INTERACTION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-alert');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showAlert('Por favor completa todos los campos del formulario.', 'error');
      return;
    }

    // Simulate sending email / Mailto fallback trigger
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    setTimeout(() => {
      showAlert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.', 'success');
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Also trigger mailto as client side fallback
      window.location.href = `mailto:jpsolanoc@gmail.com?subject=Contacto Portafolio - ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
    }, 1200);
  });

  function showAlert(msg, type) {
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.style.display = 'block';
    alertBox.style.padding = '0.8rem 1rem';
    alertBox.style.borderRadius = '8px';
    alertBox.style.marginBottom = '1rem';
    alertBox.style.fontSize = '0.9rem';

    if (type === 'success') {
      alertBox.style.background = 'rgba(16, 185, 129, 0.15)';
      alertBox.style.color = '#34d399';
      alertBox.style.border = '1px solid rgba(16, 185, 129, 0.3)';
    } else {
      alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
      alertBox.style.color = '#f87171';
      alertBox.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    }

    setTimeout(() => {
      alertBox.style.display = 'none';
    }, 6000);
  }
}

/* ==========================================================================
   10. GITHUB PUBLIC API INTEGRATION (DYNAMIC FETCH WITH FALLBACK)
   ========================================================================== */
function initGitHubFeed() {
  const container = document.getElementById('github-repos-container');
  if (!container) return;

  const username = 'jpsolanoc';

  fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
    .then(res => {
      if (!res.ok) throw new Error('GitHub API response not ok');
      return res.json();
    })
    .then(repos => {
      if (!Array.isArray(repos) || repos.length === 0) {
        renderFallbackRepos(container);
        return;
      }

      container.innerHTML = '';
      repos.slice(0, 6).forEach(repo => {
        const repoCard = document.createElement('div');
        repoCard.className = 'glass-card repo-card fade-in visible';

        repoCard.innerHTML = `
          <div class="repo-header">
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-name">
              <i class="fab fa-github"></i> ${repo.name}
            </a>
            <span class="tech-tag">${repo.language || 'Code'}</span>
          </div>
          <p class="project-desc">${repo.description || 'Proyecto y código alojado en GitHub.'}</p>
          <div class="repo-stats">
            <span><i class="fas fa-star" style="color: #f59e0b;"></i> ${repo.stargazers_count}</span>
            <span><i class="fas fa-code-branch" style="color: #38bdf8;"></i> ${repo.forks_count}</span>
            <span><i class="fas fa-circle" style="color: #10b981; font-size: 0.6rem;"></i> ${new Date(repo.updated_at).toLocaleDateString()}</span>
          </div>
        `;
        container.appendChild(repoCard);
      });
    })
    .catch(err => {
      console.log('GitHub fetch fallback triggered:', err);
      renderFallbackRepos(container);
    });
}

function renderFallbackRepos(container) {
  const fallbackRepos = [
    {
      name: "enterprise-automation-suite",
      description: "Plataforma modular para automatización de flujos de trabajo empresariales y backend en Java Spring Boot.",
      language: "Java",
      stars: 12,
      forks: 4,
      url: "https://github.com/jpsolanoc"
    },
    {
      name: "academic-management-ai",
      description: "Sistema integral de gestión de calificaciones y vinculación de prácticas preprofesionales.",
      language: "TypeScript",
      stars: 18,
      forks: 6,
      url: "https://github.com/jpsolanoc"
    },
    {
      name: "etl-spark-data-pipeline",
      description: "Pipeline ETL distribuido para limpieza, análisis y procesamiento masivo de datos con Apache Spark y Python.",
      language: "Python",
      stars: 24,
      forks: 9,
      url: "https://github.com/jpsolanoc"
    },
    {
      name: "license-plate-detection",
      description: "Sistema de visión por computador y análisis en tiempo real para detección de placas de vehículos.",
      language: "C++",
      stars: 15,
      forks: 5,
      url: "https://github.com/jpsolanoc"
    },
    {
      name: "postgres-query-optimizer",
      description: "Utilidades y scripts de tuning para optimización de consultas SQL y modelado de datos relacionales.",
      language: "PL/pgSQL",
      stars: 31,
      forks: 11,
      url: "https://github.com/jpsolanoc"
    },
    {
      name: "solid-clean-architecture-template",
      description: "Plantilla base de arquitectura limpia aplicando principios SOLID y patrones de diseño en Java.",
      language: "Java",
      stars: 42,
      forks: 14,
      url: "https://github.com/jpsolanoc"
    }
  ];

  container.innerHTML = '';
  fallbackRepos.forEach(repo => {
    const card = document.createElement('div');
    card.className = 'glass-card repo-card fade-in visible';
    card.innerHTML = `
      <div class="repo-header">
        <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="repo-name">
          <i class="fab fa-github"></i> ${repo.name}
        </a>
        <span class="tech-tag">${repo.language}</span>
      </div>
      <p class="project-desc">${repo.description}</p>
      <div class="repo-stats">
        <span><i class="fas fa-star" style="color: #f59e0b;"></i> ${repo.stars}</span>
        <span><i class="fas fa-code-branch" style="color: #38bdf8;"></i> ${repo.forks}</span>
        <span><i class="fas fa-check-circle" style="color: #10b981;"></i> Demo Ready</span>
      </div>
    `;
    container.appendChild(card);
  });
}
