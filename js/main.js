/* ============================
   main.js — Nav, Animations, Modals, Particles, Forms
   ============================ */

// ─── Navbar ───────────────────────────────────────────────
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled shadow
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active link highlighting
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// Mobile toggle
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ─── Intersection Observer — Reveal ───────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger items within a grid
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, idx) => { if (sib === entry.target) delay = idx * 80; });
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ─── Timeline expand/collapse ──────────────────────────────
function toggleTimeline(header) {
  const card = header.closest('.timeline-card');
  const isOpen = card.classList.contains('open');

  // Close all
  document.querySelectorAll('.timeline-card.open').forEach(c => c.classList.remove('open'));

  // Open clicked if it was closed
  if (!isOpen) card.classList.add('open');
}

// Auto-open first timeline item
window.addEventListener('load', () => {
  const first = document.querySelector('.timeline-card');
  if (first) first.classList.add('open');
});

// ─── Project Modals ────────────────────────────────────────
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event, id) {
  // If called from overlay click, only close if target is the overlay itself
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

// ─── Contact Forms → mailto ────────────────────────────────
document.getElementById('scheduleForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name  = document.getElementById('sch-name').value.trim();
  const email = document.getElementById('sch-email').value.trim();
  const topic = document.getElementById('sch-topic').value.trim();
  const time  = document.getElementById('sch-time').value.trim();

  const subject = encodeURIComponent(`Meeting Request from ${name}`);
  const body = encodeURIComponent(
    `Hi Chandra,\n\nI'd like to schedule a meeting with you.\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\nPreferred Time: ${time || 'Flexible'}\n\nLooking forward to connecting!\n\n${name}`
  );
  window.open(`mailto:pchandrashekhar21@gmail.com?subject=${subject}&body=${body}`, '_blank');
  showFormSuccess('scheduleForm', 'Meeting request sent! Check your email client.');
});

document.getElementById('collaborateForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('col-name').value.trim();
  const email   = document.getElementById('col-email').value.trim();
  const message = document.getElementById('col-msg').value.trim();

  const subject = encodeURIComponent(`Project Collaboration – ${name}`);
  const body = encodeURIComponent(
    `Hi Chandra,\n\nI'm reaching out about a potential collaboration.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nBest,\n${name}`
  );
  window.open(`mailto:pchandrashekhar21@gmail.com?subject=${subject}&body=${body}`, '_blank');
  showFormSuccess('collaborateForm', 'Opening your email client...');
});

function showFormSuccess(formId, msg) {
  const form = document.getElementById(formId);
  const existing = form.querySelector('.form-success');
  if (existing) existing.remove();
  const el = document.createElement('p');
  el.className = 'form-success';
  el.style.cssText = 'color:#64FFDA;font-size:0.85rem;padding:10px;background:rgba(100,255,218,0.08);border-radius:8px;border:1px solid rgba(100,255,218,0.2);margin-top:8px;';
  el.textContent = '✓ ' + msg;
  form.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

// ─── Copy Email ────────────────────────────────────────────
function copyEmail() {
  const email = 'pchandrashekhar21@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    const btn = document.querySelector('.copy-btn');
    const orig = btn.textContent;
    btn.textContent = '✓';
    btn.style.color = 'var(--accent)';
    setTimeout(() => { btn.textContent = orig; btn.style.color = ''; }, 2000);
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = email;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  });
}

// ─── Particle Canvas ───────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.8 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(100, 255, 218, ${this.alpha})`;
      ctx.fill();
    }
  }

  function initParticleArray() {
    const count = Math.min(Math.floor((W * H) / 12000), 90);
    particles = Array.from({ length: count }, () => new Particle());
  }

  function drawLines() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(100, 255, 218, ${0.06 * (1 - dist / maxDist)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  }

  resize();
  initParticleArray();
  loop();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); initParticleArray(); }, 200);
  }, { passive: true });
})();

// ─── Smooth scroll offset (account for sticky nav) ────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});
