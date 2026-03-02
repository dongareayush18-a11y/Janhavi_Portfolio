/* =============================================
   JANHAVI VAIDYA — PORTFOLIO JS
   Loader | Theme Toggle | Matrix Rain | Animations
   ============================================= */

// ── Theme Toggle ──────────────────────────────
(function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const thumb = document.getElementById('theme-thumb');
  if (!btn) return;

  const saved = localStorage.getItem('jv-theme');
  if (saved === 'light') {
    document.body.classList.add('light');
    thumb.textContent = '☀️';
  }

  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    thumb.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('jv-theme', isLight ? 'light' : 'dark');
  });
})();


// ── Page Loader Boot Sequence ─────────────────
(function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  document.body.style.overflow = 'hidden';

  const steps = [
    { id: 'lc1', line: 'll1', text: 'cd ~/janhavi-portfolio' },
    { id: 'lc2', line: 'll2', text: 'npm install dependencies...' },
    { id: 'lc3', line: 'll3', text: 'node server.js --env=production' },
  ];

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  async function typeInLoader(elId, text, speed = 40) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = '';
    for (let i = 0; i < text.length; i++) {
      el.textContent += text[i];
      await sleep(speed);
    }
  }

  async function runLoaderProgress() {
    const fill = document.getElementById('lpf');
    const pct = document.getElementById('lpct');
    const wrap = document.getElementById('ll4');
    if (!fill || !pct || !wrap) return;
    wrap.style.display = 'flex';
    let p = 0;
    while (p < 100) {
      p += Math.floor(Math.random() * 8) + 3;
      if (p > 100) p = 100;
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      await sleep(50);
    }
  }

  async function bootSequence() {
    await sleep(200);
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      const lineEl = document.getElementById(s.line);
      if (lineEl) lineEl.style.display = 'flex';
      await typeInLoader(s.id, s.text, 36);
      await sleep(200);
    }
    await runLoaderProgress();
    await sleep(300);
    const ready = document.getElementById('ll5');
    if (ready) ready.style.display = 'flex';
    await sleep(650);
    loader.classList.add('loader-hidden');
    document.body.style.overflow = '';
    setTimeout(() => { loader.style.display = 'none'; }, 750);
  }

  bootSequence();
})();


// ── Matrix Canvas Rain ────────────────────────
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]()=+*#@!?;:$%^&|';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function drawMatrix() {
    const isLight = document.body.classList.contains('light');
    ctx.fillStyle = isLight ? 'rgba(250,250,248,0.07)' : 'rgba(8,8,16,0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = isLight ? 'rgba(124,58,237,0.12)' : 'rgba(167,139,250,0.2)';
    ctx.font = `${fontSize}px "Fira Code", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  setInterval(drawMatrix, 55);

  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  });
})();


// ── Navbar Scroll + Active Section ───────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-section') === current);
    });
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksEl.classList.toggle('open');
  });

  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksEl.classList.remove('open');
    });
  });
})();


// ── Terminal Typing (Hero) ────────────────────
(function initTerminal() {
  const cmdEl = document.getElementById('typed-cmd');
  const outputEl = document.getElementById('terminal-output');
  if (!cmdEl || !outputEl) return;

  const sequence = [
    {
      cmd: 'whoami',
      output: '<span style="color:#f0f0f0">janhavi_vaidya</span>',
      delay: 900
    },
    {
      cmd: 'cat skills.json',
      output: `<span style="color:#93c5fd">["JavaScript", "React", "Node.js",</span>
<span style="color:#93c5fd"> "Python", "MongoDB", "Docker"]</span>`,
      delay: 900
    },
    {
      cmd: 'git log --oneline -3',
      output: `<span style="color:#fbbf24">a3f12bc</span> Add AI chat module
<span style="color:#fbbf24">7e9d0f1</span> Fix performance bugs
<span style="color:#fbbf24">2c84a5e</span> Deploy e-commerce app`,
      delay: 900
    },
    {
      cmd: 'echo "Available for work 🚀"',
      output: '<span style="color:#86efac">Available for work 🚀</span>',
      delay: 0
    },
  ];

  let seqIdx = 0;

  async function typeText(el, text, speed = 60) {
    el.textContent = '';
    for (let i = 0; i < text.length; i++) {
      el.textContent += text[i];
      await sleep(speed);
    }
  }

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  async function runSequence() {
    while (seqIdx < sequence.length) {
      const step = sequence[seqIdx];
      outputEl.innerHTML = '';
      await typeText(cmdEl, step.cmd, 65);
      await sleep(300);
      const out = document.createElement('div');
      out.innerHTML = step.output;
      out.style.opacity = '0';
      out.style.transition = 'opacity 0.3s';
      outputEl.appendChild(out);
      requestAnimationFrame(() => { out.style.opacity = '1'; });
      await sleep(step.delay + 1200);
      seqIdx++;
    }
    seqIdx = 0;
    outputEl.innerHTML = '';
    await sleep(1000);
    runSequence();
  }

  setTimeout(runSequence, 900);
})();


// ── Role Typing Effect ────────────────────────
(function initRoleTyper() {
  const roles = [
    'Full-Stack Developer',
    'Problem Solver',
    'Open Source Contributor',
    'Code Craftsman',
    'Tech Enthusiast',
  ];

  const el = document.getElementById('role-text');
  if (!el) return;
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const role = roles[roleIdx];
    if (!deleting) {
      el.textContent = role.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === role.length) { deleting = true; setTimeout(type, 1800); return; }
      setTimeout(type, 80);
    } else {
      el.textContent = role.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(type, 300); return; }
      setTimeout(type, 40);
    }
  }

  setTimeout(type, 1200);
})();


// ── Scroll Reveal ─────────────────────────────
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.skill-category, .project-card, .about-grid, .contact-grid, .section-header, .edu-card'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => observer.observe(el));

  document.querySelectorAll('.skill-card').forEach(card => {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelector('.skill-fill')?.classList.add('animated');
        }
      });
    }, { threshold: 0.5 });
    barObserver.observe(card);
  });
})();


// ── Project Card 3D Tilt ──────────────────────
(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch devices
  const cards = document.querySelectorAll('.project-card, .skill-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();


// ── Contact Form ──────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  if (!form || !submitBtn) return;
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const successMsg = document.getElementById('form-success');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
    form.reset();
    successMsg.style.display = 'block';

    setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
  });
})();


// ── Set initial active nav ────────────────────
(function setInitialNav() {
  const first = document.querySelector('.nav-link[data-section="home"]');
  if (first) first.classList.add('active');
})();


// ── Glitch on hero name hover ─────────────────
(function initGlitch() {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  name.addEventListener('mouseenter', () => {
    name.style.animation = 'glitch 0.4s ease';
    setTimeout(() => { name.style.animation = ''; }, 400);
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes glitch {
      0%   { transform: translate(0); }
      20%  { transform: translate(-3px, 2px); filter: hue-rotate(30deg); }
      40%  { transform: translate(3px, -2px); filter: hue-rotate(-30deg); }
      60%  { transform: translate(-2px, 1px); }
      80%  { transform: translate(2px, -1px); }
      100% { transform: translate(0); filter: none; }
    }
  `;
  document.head.appendChild(style);
})();


// ── Particle Cursor Trail ─────────────────────
(function initCursorTrail() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  let particles = [];

  window.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 2; i++) {
      const p = document.createElement('div');
      const isLight = document.body.classList.contains('light');
      p.style.cssText = `
        position:fixed;pointer-events:none;z-index:9999;
        width:5px;height:5px;border-radius:50%;
        background:${isLight ? 'rgba(124,58,237,0.5)' : 'rgba(167,139,250,0.6)'};
        left:${e.clientX}px;top:${e.clientY}px;
        opacity:.8;transform:translate(-50%,-50%);
      `;
      document.body.appendChild(p);
      particles.push({ el: p, life: 1, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3 });
    }
  });

  function animateParticles() {
    particles = particles.filter(p => {
      p.life -= 0.05;
      p.el.style.opacity = p.life;
      p.el.style.left = (parseFloat(p.el.style.left) + p.vx) + 'px';
      p.el.style.top = (parseFloat(p.el.style.top) + p.vy) + 'px';
      p.el.style.width = (5 * p.life) + 'px';
      p.el.style.height = (5 * p.life) + 'px';
      if (p.life <= 0) { p.el.remove(); return false; }
      return true;
    });
    requestAnimationFrame(animateParticles);
  }

  animateParticles();
})();
