/* ================================================
   Smart Parking System — script.js
   Features: Nav scroll, mobile menu, particles,
             scroll reveal, copy code, active links
   ================================================ */

'use strict';

/* ── Navbar: scroll class & active link ──────── */
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightActiveSection();
}

function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();


/* ── Mobile Hamburger Menu ───────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close menu when a link is clicked
navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});


/* ── Scroll Reveal Animation ─────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Un-observe after first reveal for performance
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ── Hero Particles ──────────────────────────── */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = [
    'rgba(0, 212, 255, 0.5)',   // blue
    'rgba(57, 255, 20, 0.5)',   // green
    'rgba(0, 127, 255, 0.4)',   // blue-dim
    'rgba(255, 107, 0, 0.3)',   // orange
  ];

  const count = window.innerWidth < 640 ? 18 : 32;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size  = Math.random() * 4 + 2;   // 2–6px
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left  = Math.random() * 100;
    const delay = Math.random() * 8;
    const dur   = Math.random() * 10 + 8;   // 8–18s

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 3}px ${color};
    `;
    container.appendChild(particle);
  }
}

createParticles();


/* ── Copy Code Button ────────────────────────── */
function copyCode() {
  const btn      = document.getElementById('copyBtn');
  const codeBlock = document.getElementById('codeBlock');

  // Extract text without HTML tags
  const rawText = codeBlock.innerText || codeBlock.textContent;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(rawText).then(() => {
      showCopied(btn);
    }).catch(() => {
      fallbackCopy(rawText, btn);
    });
  } else {
    fallbackCopy(rawText, btn);
  }
}

function fallbackCopy(text, btn) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showCopied(btn);
  } catch (e) {
    btn.innerHTML = '<i class="fas fa-times"></i> Failed';
  }
  document.body.removeChild(ta);
}

function showCopied(btn) {
  btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
  btn.classList.add('copied');
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-copy"></i> Copy Code';
    btn.classList.remove('copied');
  }, 2500);
}


/* ── Smooth Anchor Scroll ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ── Step Hover Glow ─────────────────────────── */
document.querySelectorAll('.step').forEach(step => {
  step.addEventListener('mouseenter', () => {
    step.querySelector('.step-icon').style.transform = 'scale(1.1)';
  });
  step.addEventListener('mouseleave', () => {
    step.querySelector('.step-icon').style.transform = 'scale(1)';
  });
});


/* ── Gallery Item Click Hint ─────────────────── */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.setAttribute('title', 'Click to view full image (add src in production)');
  item.style.cursor = 'pointer';
});


/* ── Cost Table Row Highlight on Click ───────── */
document.querySelectorAll('.cost-table tbody tr').forEach(row => {
  row.addEventListener('click', function () {
    document.querySelectorAll('.cost-table tbody tr').forEach(r => r.style.background = '');
    this.style.background = 'rgba(57, 255, 20, 0.06)';
    this.style.transition = 'background 0.3s';
  });
});


/* ── Arduino Board Interactive Pin Animation ─── */
(function animatePins() {
  const pins = document.querySelectorAll('.pin');
  if (!pins.length) return;

  function randomBlink() {
    const pin = pins[Math.floor(Math.random() * pins.length)];
    pin.style.boxShadow = '0 0 10px var(--green), 0 0 20px var(--green)';
    pin.style.opacity = '1';
    setTimeout(() => {
      pin.style.boxShadow = '';
      pin.style.opacity = '';
    }, 200 + Math.random() * 400);
  }

  setInterval(randomBlink, 600);
})();


/* ── Stat Counter Animation ──────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-val').forEach(el => {
    const text = el.innerText;
    const num  = parseInt(text);
    if (isNaN(num)) return;

    const suffix = text.replace(/[0-9]/g, '');
    let current  = 0;
    const step   = Math.ceil(num / 40);
    const timer  = setInterval(() => {
      current = Math.min(current + step, num);
      el.innerText = current + suffix;
      if (current >= num) clearInterval(timer);
    }, 30);
  });
}

// Trigger counter when hero stats become visible
const statsEl = document.querySelector('.hero-stats');
if (statsEl) {
  const counterObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      counterObserver.disconnect();
    }
  }, { threshold: 0.5 });
  counterObserver.observe(statsEl);
}


/* ── Typing Effect for Hero Badge ────────────── */
(function typingEffect() {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;

  const text = ' University Engineering Project';
  const dot  = badge.querySelector('.badge-dot');
  badge.innerHTML = '';
  badge.appendChild(dot);

  let i = 0;
  const span = document.createElement('span');
  badge.appendChild(span);

  function type() {
    if (i < text.length) {
      span.textContent += text[i++];
      setTimeout(type, 55);
    }
  }

  setTimeout(type, 800);
})();


/* ── Parallax tilt on Arduino Board ─────────── */
(function boardTilt() {
  const board = document.querySelector('.arduino-board');
  const hero  = document.getElementById('hero');
  if (!board || !hero) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    board.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  });

  hero.addEventListener('mouseleave', () => {
    board.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
  });
})();


/* ── Progress bar for scroll position ───────── */
(function scrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    background: linear-gradient(90deg, #00d4ff, #39ff14);
    width: 0%;
    z-index: 9999;
    transition: width 0.1s linear;
    box-shadow: 0 0 10px rgba(57,255,20,0.5);
    pointer-events: none;
  `;
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / maxScroll * 100) + '%';
  }, { passive: true });
})();


/* ── Navbar resize recalc ────────────────────── */
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});


/* ── Console Easter Egg ──────────────────────── */
console.log('%c⚡ Smart Parking System', 'color:#39ff14;font-size:18px;font-weight:bold;');
console.log('%cBuilt with Arduino Uno + HTML/CSS/JS', 'color:#00d4ff;font-size:12px;');
console.log('%c🎓 University Engineering Project 2024-25', 'color:#aaa;font-size:11px;');
