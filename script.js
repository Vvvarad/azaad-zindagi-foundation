/* ─── NAVBAR SCROLL ──────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── HAMBURGER ──────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
hamburger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});

/* ─── SCROLL REVEAL ──────────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─── COUNTER ────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.counting').forEach(animateCounter);
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.impact-card').forEach(card => counterObs.observe(card));

/* ─── FORM SUBMIT ────────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  e.target.reset();
  return false;
}

/* ─── INTERACTIVE PORTRAIT ───────────────────── */
const portraitContainer = document.getElementById('heroPortraitContainer');
const portraitWrapper = document.getElementById('childPortraitWrapper');
const portraitGlare = document.getElementById('portraitGlare');

if (portraitContainer && portraitWrapper) {
  document.addEventListener('mousemove', (e) => {
    const rect = portraitContainer.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const maxRotation = 15;
    const rotX = Math.max(-maxRotation, Math.min(maxRotation, -(y / (rect.height / 2)) * maxRotation));
    const rotY = Math.max(-maxRotation, Math.min(maxRotation, (x / (rect.width / 2)) * maxRotation));
    
    portraitWrapper.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    
    if (portraitGlare) {
      const glareX = (x / rect.width) * 100 + 50;
      const glareY = (y / rect.height) * 100 + 50;
      portraitGlare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15), transparent 60%)`;
    }
  });

  document.addEventListener('mouseleave', () => {
    portraitWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    portraitWrapper.style.transition = 'transform 0.5s ease-out';
    if (portraitGlare) {
      portraitGlare.style.background = `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15), transparent 60%)`;
    }
  });

  document.addEventListener('mouseenter', () => {
    portraitWrapper.style.transition = 'transform 0.1s ease-out';
  });
}

/* ─── ACTIVE NAV LINK ────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--text)' : '';
  });
});
