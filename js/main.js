/**
 * VALENTINE'S DAY WEBSITE — Main JavaScript
 * Emotionally immersive, intentional interactions
 * ================================================
 */

(function () {
  'use strict';

  // ========== UTILITY: Page Transition ==========
  function navigateWithTransition(nextUrl) {
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add('active');
    });

    setTimeout(() => {
      window.location.href = nextUrl;
    }, 600);
  }

  // ========== UTILITY: Floating Elements ==========
  function createFloatingElements(container) {
    if (!container) return;

    const hearts = ['❤️', '💕', '💗', '💖', '💝'];
    const sparkles = ['✦', '✧', '♥', '•', '✿'];

    for (let i = 0; i < 20; i++) {
      const el = document.createElement('span');
      el.className = Math.random() > 0.5 ? 'floating-heart' : 'floating-sparkle';
      el.textContent = el.classList.contains('floating-heart')
        ? hearts[Math.floor(Math.random() * hearts.length)]
        : sparkles[Math.floor(Math.random() * sparkles.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 6 + 's';
      el.style.animationDuration = (7 + Math.random() * 5) + 's';
      el.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
      container.appendChild(el);
    }
  }

  // ========== UTILITY: Parallax on Mouse Move ==========
  function initParallax() {
    const gradientBg = document.querySelector('.gradient-bg');
    if (!gradientBg) return;

    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      gradientBg.style.transform = `translate(${x}px, ${y}px)`;
    });

    document.addEventListener('mouseleave', () => {
      gradientBg.style.transform = 'translate(0, 0)';
    });
  }

  // ========== UTILITY: Cursor-Following Hearts (Story Page) ==========
  function initCursorHearts(container) {
    if (!container) return;

    const hearts = ['❤️', '💕', '💗'];
    const heartEls = [];

    for (let i = 0; i < 5; i++) {
      const el = document.createElement('span');
      el.className = 'heart-cursor';
      el.textContent = hearts[i % hearts.length];
      el.style.left = (20 + i * 15) + '%';
      el.style.top = (30 + i * 10) + '%';
      el.style.fontSize = (1 + Math.random() * 0.5) + 'rem';
      container.appendChild(el);
      heartEls.push({ el, baseX: 20 + i * 15, baseY: 30 + i * 10 });
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function updateHearts() {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const dx = (mouseX - centerX) / centerX;
      const dy = (mouseY - centerY) / centerY;

      heartEls.forEach(({ el }, i) => {
        const factor = 8 + i * 3;
        const tx = dx * factor * (i % 2 === 0 ? 1 : -1);
        const ty = dy * factor * (i % 3 === 0 ? 1 : -1);
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });

      requestAnimationFrame(updateHearts);
    }
    updateHearts();
  }

  // ========== UTILITY: YES Button Sparkle Burst ==========
  function initYesButtonSparkles(btn) {
    if (!btn) return;

    const sparkles = ['✦', '✧', '♥', '💕', '💖'];
    let sparkleTimeout;

    btn.addEventListener('mouseenter', () => {
      const burst = () => {
        for (let i = 0; i < 8; i++) {
          const el = document.createElement('span');
          el.className = 'sparkle-burst';
          el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
          const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
          const dist = 25 + Math.random() * 35;
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist;
          el.style.left = (50 + (tx / btn.offsetWidth) * 50) + '%';
          el.style.top = (50 + (ty / btn.offsetHeight) * 50) + '%';
          el.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1.2)`, opacity: 0 }
          ], { duration: 600, easing: 'ease-out', fill: 'forwards' });
          btn.appendChild(el);
          setTimeout(() => el.remove(), 650);
        }
      };
      burst();
      sparkleTimeout = setInterval(burst, 350);
    });

    btn.addEventListener('mouseleave', () => {
      clearInterval(sparkleTimeout);
    });
  }

  // ========== UTILITY: Button Ripple ==========
  function createRipple(btn, e) {
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const circle = document.createElement('span');
    circle.className = 'ripple-circle';
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = x + 'px';
    circle.style.top = y + 'px';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  }

  // ========== PAGE 1: INDEX ==========
  function initIndex() {
    const btn = document.getElementById('takeMyHand');
    const floatingContainer = document.getElementById('floatingElements');

    createFloatingElements(floatingContainer);
    initParallax();

    if (btn) {
      btn.addEventListener('click', (e) => {
        if (btn.classList.contains('cta-ripple')) createRipple(btn, e);
        const next = btn.getAttribute('data-next');
        if (next) navigateWithTransition(next);
      });
    }
  }

  // ========== PAGE 2: STORY ==========
  function initStory() {
    const floatingContainer = document.getElementById('floatingElements');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const sections = document.querySelectorAll('.story-section');
    const storyToMemories = document.getElementById('storyToMemories');

    createFloatingElements(floatingContainer);
    initParallax();
    initCursorHearts(floatingContainer);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    sections.forEach(section => observer.observe(section));

    if (musicToggle && bgMusic) {
      musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
          bgMusic.play().catch(() => {});
          musicToggle.classList.add('playing');
        } else {
          bgMusic.pause();
          musicToggle.classList.remove('playing');
        }
      });
    }

    if (storyToMemories) {
      storyToMemories.addEventListener('click', () => {
        const next = storyToMemories.getAttribute('data-next');
        if (next) navigateWithTransition(next);
      });
    }
  }

  // ========== PAGE 3: MEMORIES ==========
  function initMemories() {
    const floatingContainer = document.getElementById('floatingElements');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const nodes = document.querySelectorAll('[data-timeline]');
    const endMessage = document.querySelector('.timeline-end-message');
    const memoriesToFeelings = document.getElementById('memoriesToFeelings');

    createFloatingElements(floatingContainer);
    initParallax();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (endMessage && entry.target === nodes[nodes.length - 1]) {
            setTimeout(() => endMessage.classList.add('visible'), 400);
          }
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

    nodes.forEach(node => observer.observe(node));

    function updateParallax() {
      nodes.forEach((node) => {
        const wrap = node.querySelector('.timeline-parallax-wrap');
        if (!wrap) return;
        const rect = node.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const viewportCenter = window.innerHeight / 2;
        const offset = (centerY - viewportCenter) * 0.04;
        wrap.style.transform = `translateY(${offset}px)`;
      });
    }
    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();

    if (musicToggle && bgMusic) {
      musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
          bgMusic.play().catch(() => {});
          musicToggle.classList.add('playing');
        } else {
          bgMusic.pause();
          musicToggle.classList.remove('playing');
        }
      });
    }

    if (memoriesToFeelings) {
      memoriesToFeelings.addEventListener('click', () => {
        const next = memoriesToFeelings.getAttribute('data-next');
        if (next) navigateWithTransition(next);
      });
    }
  }

  // ========== PAGE 4: FEELINGS ==========
  function initFeelings() {
    initParallax();
    const typewriterEl = document.getElementById('typewriterText');
    const cursorEl = document.getElementById('cursor');
    const heartbeatEl = document.getElementById('heartbeatHeart');
    const ctaDiv = document.getElementById('feelingsCta');
    const readyBtn = document.getElementById('readyBtn');

    const lines = [
      'You are my safe place…',
      'My favorite thought…',
      'My calm and my chaos…',
      'My best feeling…',
      'And now… I have something important to ask you.',
      'Are you ready...?',

    ];

    let lineIndex = 0;
    let charIndex = 0;
    let isTyping = true;

    function typeNextChar() {
      if (lineIndex >= lines.length) {
        isTyping = false;
        if (cursorEl) cursorEl.style.display = 'none';
        setTimeout(() => {
          ctaDiv?.classList.remove('cta-hidden');
        }, 500);
        return;
      }

      const line = lines[lineIndex];
      if (charIndex < line.length) {
        typewriterEl.textContent += line[charIndex];
        charIndex++;
        const delay = lineIndex === lines.length - 1 ? 100 : 60;
        setTimeout(typeNextChar, delay);
      } else {
        charIndex = 0;
        lineIndex++;
        typewriterEl.textContent += '\n';
        const pauseBetween = lineIndex === lines.length - 1 ? 1200 : 800;
        setTimeout(typeNextChar, pauseBetween);
      }
    }

    setTimeout(typeNextChar, 800);

    if (heartbeatEl) {
      const heartInterval = setInterval(() => {
        if (!isTyping) clearInterval(heartInterval);
      }, 1200);
    }

    if (readyBtn) {
      readyBtn.addEventListener('click', () => {
        const next = readyBtn.getAttribute('data-next');
        if (next) navigateWithTransition(next);
      });
    }
  }

  // ========== PAGE 5: QUESTION ==========
  function initQuestion() {
    initParallax();
    const yesBtn = document.getElementById('yesButton');
    const noBtn = document.getElementById('noButton');
    const questionMain = document.getElementById('questionMain');
    const successOverlay = document.getElementById('successOverlay');
    const teaseOverlay = document.getElementById('teaseOverlay');
    const confettiContainer = document.getElementById('confettiContainer');
    const loveLetter = document.getElementById('loveLetter');

    if (yesBtn) {
      initYesButtonSparkles(yesBtn);
      yesBtn.addEventListener('click', () => {
        createConfettiExplosion(confettiContainer);
        questionMain.style.opacity = '0';
        questionMain.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          successOverlay?.classList.add('visible');
          setTimeout(() => loveLetter?.classList.remove('cta-hidden'), 1500);
        }, 800);
      });
    }

    // NO button: runs far and fast from cursor; still clickable for tease message
    if (noBtn) {
      const proximityRadius = 180;
      const moveCooldownMs = 180;
      const escapeDistMin = 280;
      const escapeDistMax = 420;
      const moveDurationMs = 180;
      let lastMoveTime = 0;
      let isFixed = false;

      function getEscapePosition(btnCenterX, btnCenterY, clientX, clientY) {
        const dx = btnCenterX - clientX;
        const dy = btnCenterY - clientY;
        const dist = Math.hypot(dx, dy) || 1;
        const escapeDist = escapeDistMin + Math.random() * (escapeDistMax - escapeDistMin);
        const nx = (dx / dist) * escapeDist;
        const ny = (dy / dist) * escapeDist;
        let newX = btnCenterX + nx;
        let newY = btnCenterY + ny;
        const margin = 60;
        newX = Math.max(margin, Math.min(window.innerWidth - margin, newX));
        newY = Math.max(margin, Math.min(window.innerHeight - margin, newY));
        return { x: newX, y: newY };
      }

      function moveButton(btnCenterX, btnCenterY, clientX, clientY) {
        const pos = getEscapePosition(btnCenterX, btnCenterY, clientX, clientY);
        if (!isFixed) {
          noBtn.style.position = 'fixed';
          noBtn.style.left = btnCenterX + 'px';
          noBtn.style.top = btnCenterY + 'px';
          noBtn.style.transform = 'translate(-50%, -50%)';
          noBtn.style.transition = 'none';
          noBtn.style.zIndex = '10';
          isFixed = true;
          requestAnimationFrame(() => {
            noBtn.style.transition = 'left ' + moveDurationMs + 'ms linear, top ' + moveDurationMs + 'ms linear';
            noBtn.style.left = pos.x + 'px';
            noBtn.style.top = pos.y + 'px';
          });
        } else {
          noBtn.style.transition = 'left ' + moveDurationMs + 'ms linear, top ' + moveDurationMs + 'ms linear';
          noBtn.style.left = pos.x + 'px';
          noBtn.style.top = pos.y + 'px';
        }
        lastMoveTime = Date.now();
      }

      function checkProximity(clientX, clientY) {
        if (Date.now() - lastMoveTime < moveCooldownMs) return;
        const btnRect = noBtn.getBoundingClientRect();
        const btnCenterX = btnRect.left + btnRect.width / 2;
        const btnCenterY = btnRect.top + btnRect.height / 2;
        const dist = Math.hypot(clientX - btnCenterX, clientY - btnCenterY);
        if (dist < proximityRadius) moveButton(btnCenterX, btnCenterY, clientX, clientY);
      }

      document.addEventListener('mousemove', (e) => {
        checkProximity(e.clientX, e.clientY);
      });

      document.addEventListener('touchmove', (e) => {
        if (e.touches.length) checkProximity(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      const teaseMessages = [
        'Hey… that wasn\'t part of the plan 😜',
        'Nice try! But I think you meant Yes 💕',
        'Oops! Wrong button, love 💖',
        'The Yes button is right over there… 👉',
        'I knew you\'d find a way to make me smile 😄',
      ];

      noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const msg = teaseMessages[Math.floor(Math.random() * teaseMessages.length)];
        const msgEl = teaseOverlay?.querySelector('.tease-message');
        if (msgEl) msgEl.textContent = msg;
        teaseOverlay?.classList.add('visible');
        setTimeout(() => teaseOverlay?.classList.remove('visible'), 2800);
      });
    }
  }

  // ========== Confetti Explosion ==========
  function createConfettiExplosion(container) {
    if (!container) return;

    const colors = ['#f8b4c4', '#e91e63', '#c2185b', '#ad1457', '#e1bee7', '#fce4ec', '#ff80ab'];
    const hearts = ['❤️', '💕', '💗', '💖', '💝'];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      const isHeart = Math.random() > 0.55;
      const el = document.createElement('div');

      if (isHeart) {
        el.className = 'confetti-heart';
        el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        el.style.fontSize = (1.2 + Math.random() * 0.8) + 'rem';
      } else {
        el.className = 'confetti-piece';
        el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        el.style.width = (8 + Math.random() * 6) + 'px';
        el.style.height = (8 + Math.random() * 6) + 'px';
      }

      el.style.left = '50%';
      el.style.top = '50%';

      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 2;
      const velocity = 180 + Math.random() * 350;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;

      el.animate([
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1.2) rotate(720deg)`, opacity: 0 }
      ], {
        duration: 2800 + Math.random() * 400,
        delay: Math.random() * 200,
        fill: 'forwards',
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });

      container.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }

    setTimeout(() => {
      for (let i = 0; i < 12; i++) {
        const el = document.createElement('div');
        el.className = 'confetti-heart lingering-heart';
        el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        el.style.left = (20 + Math.random() * 60) + '%';
        el.style.top = (30 + Math.random() * 40) + '%';
        el.style.fontSize = (1.5 + Math.random() * 1) + 'rem';
        el.style.opacity = '0.6';
        container.appendChild(el);
        el.animate([
          { transform: 'translateY(0) scale(0.5)', opacity: 0 },
          { transform: 'translateY(-30px) scale(1)', opacity: 0.6 },
          { transform: 'translateY(-80px) scale(0.8)', opacity: 0.3 }
        ], {
          duration: 2500,
          delay: i * 150,
          fill: 'forwards',
          easing: 'ease-out'
        });
        setTimeout(() => el.remove(), 3000);
      }
    }, 300);
  }

  // ========== Router ==========
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '') {
    initIndex();
  } else if (page === 'story.html') {
    initStory();
  } else if (page === 'memories.html') {
    initMemories();
  } else if (page === 'feelings.html') {
    initFeelings();
  } else if (page === 'question.html') {
    initQuestion();
  }

})();
