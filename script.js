/* =========================================================
   A NIGHT WRITTEN IN STARS — Madam Ji
   Cinematic birthday experience · Vanilla JS
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Config ---------- */
  const CONFIG = {
    password: "madamji",
    starCount: 320,
    loadingDuration: 2800,
    storyLines: [
      { text: "Once upon a time…", delay: 2200 },
      { text: "There was someone…", delay: 2000 },
      { text: "Whose smile could brighten\neven the darkest night…", delay: 3200 },
      { text: "Someone whose kindness\nmade every moment\na little more beautiful…", delay: 3400 },
      { text: "And her name is…", delay: 2200 },
    ],
    name: "MADAM JI",
  };

  /* ---------- DOM refs ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const loadingScreen = $("#loadingScreen");
  const progressFill = $("#progressFill");
  const progressPercent = $("#progressPercent");
  const passwordScreen = $("#passwordScreen");
  const passwordForm = $("#passwordForm");
  const passwordInput = $("#passwordInput");
  const passwordError = $("#passwordError");
  const mainExperience = $("#mainExperience");
  const musicControl = $("#musicControl");
  const musicToggle = $("#musicToggle");
  const volumeSlider = $("#volumeSlider");
  const bgMusic = $("#bgMusic");
  const skyCanvas = $("#skyCanvas");
  const moonContainer = $("#moonContainer");
  const clouds = $("#clouds");
  const storyLine = $("#storyLine");
  const nameReveal = $("#nameReveal");
  const nameText = $("#nameText");
  const birthdayReveal = $("#birthdayReveal");
  const btnToLetter = $("#btnToLetter");
  const letterScene = $("#letterScene");
  const storyScene = $("#storyScene");
  const envelope = $("#envelope");
  const letterPaper = $("#letterPaper");
  const letterClose = $("#letterClose");
  const btnToGallery = $("#btnToGallery");
  const galleryScene = $("#galleryScene");
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxClose = $("#lightboxClose");
  const btnToReasons = $("#btnToReasons");
  const reasonsScene = $("#reasonsScene");
  const btnToCake = $("#btnToCake");
  const cakeScene = $("#cakeScene");
  const birthdayCake = $("#birthdayCake");
  const cakeStatus = $("#cakeStatus");
  const smokeLayer = $("#smokeLayer");
  const btnToGift = $("#btnToGift");
  const giftScene = $("#giftScene");
  const giftBox = $("#giftBox");
  const giftMessage = $("#giftMessage");
  const btnToEnding = $("#btnToEnding");
  const endingScene = $("#endingScene");
  const cursorGlow = $("#cursorGlow");
  const cursorDot = $("#cursorDot");
  const petalsContainer = $("#petalsContainer");
  const butterfliesContainer = $("#butterfliesContainer");
  const sparklesContainer = $("#sparklesContainer");
  const confettiContainer = $("#confettiContainer");
  const fireworksContainer = $("#fireworksContainer");
  const heartsContainer = $("#heartsContainer");

  /* ---------- State ---------- */
  let musicPlaying = false;
  let cakeBlown = false;
  let giftOpened = false;
  let stars = [];
  let shootingStars = [];
  let animFrameId = null;
  let ctx = null;

  /* =========================================================
     CURSOR
     ========================================================= */
  function initCursor() {
    if (window.matchMedia("(hover: none)").matches) {
      document.body.classList.add("cursor-default");
      return;
    }
    let mx = 0, my = 0, gx = 0, gy = 0;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.left = mx + "px";
      cursorDot.style.top = my + "px";
    });
    (function follow() {
      gx += (mx - gx) * 0.15;
      gy += (my - gy) * 0.15;
      cursorGlow.style.left = gx + "px";
      cursorGlow.style.top = gy + "px";
      requestAnimationFrame(follow);
    })();
  }

  /* =========================================================
     LOADING
     ========================================================= */
  function initLoadingStars() {
    const canvas = $("#loadingStars");
    if (!canvas) return;
    const c = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const dots = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
      s: Math.random() * 0.02 + 0.005,
    }));
    (function draw() {
      if (loadingScreen.classList.contains("fade-out")) return;
      c.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.a += d.s;
        c.beginPath();
        c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        c.fillStyle = `rgba(245,240,230,${0.3 + Math.sin(d.a) * 0.5})`;
        c.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  function runLoading() {
    initLoadingStars();
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / CONFIG.loadingDuration, 1);
      const pct = Math.round(t * 100);
      progressFill.style.width = pct + "%";
      progressPercent.textContent = pct + "%";
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loadingScreen.classList.add("fade-out");
          setTimeout(() => {
            loadingScreen.classList.add("hidden");
            showPassword();
          }, 1200);
        }, 300);
      }
    };
    requestAnimationFrame(tick);
  }

  /* =========================================================
     PASSWORD
     ========================================================= */
  function showPassword() {
    passwordScreen.classList.remove("hidden");
    passwordScreen.setAttribute("aria-hidden", "false");
    setTimeout(() => passwordInput.focus(), 400);
  }

  passwordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = passwordInput.value.trim().toLowerCase();
    if (val === CONFIG.password) {
      passwordError.textContent = "";
      passwordScreen.classList.add("fade-out");
      // Try start music on user gesture
      tryStartMusic();
      setTimeout(() => {
        passwordScreen.classList.add("hidden");
        passwordScreen.setAttribute("aria-hidden", "true");
        beginExperience();
      }, 900);
    } else {
      passwordError.textContent = "That key doesn't open the stars…";
      const card = passwordScreen.querySelector(".password-card");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  /* =========================================================
     MUSIC
     ========================================================= */
  function tryStartMusic() {
    bgMusic.volume = parseFloat(volumeSlider.value);
    const p = bgMusic.play();
    if (p !== undefined) {
      p.then(() => {
        musicPlaying = true;
        updateMusicUI();
      }).catch(() => {
        musicPlaying = false;
        updateMusicUI();
      });
    }
  }

  function updateMusicUI() {
    const playIcon = musicToggle.querySelector(".icon-play");
    const pauseIcon = musicToggle.querySelector(".icon-pause");
    if (musicPlaying) {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
      musicToggle.setAttribute("aria-label", "Pause music");
    } else {
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
      musicToggle.setAttribute("aria-label", "Play music");
    }
  }

  musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
      bgMusic.pause();
      musicPlaying = false;
    } else {
      bgMusic.play().then(() => {
        musicPlaying = true;
      }).catch(() => {});
    }
    updateMusicUI();
  });

  volumeSlider.addEventListener("input", () => {
    bgMusic.volume = parseFloat(volumeSlider.value);
  });

  /* =========================================================
     SKY CANVAS — stars, shooting stars
     ========================================================= */
  function initSky() {
    ctx = skyCanvas.getContext("2d");
    resizeSky();
    window.addEventListener("resize", resizeSky);

    stars = Array.from({ length: CONFIG.starCount }, () => createStar());
    shootingStars = [];

    function loop() {
      drawSky();
      animFrameId = requestAnimationFrame(loop);
    }
    loop();

    // Occasional shooting stars
    setInterval(() => {
      if (document.hidden) return;
      if (shootingStars.length < 3 && Math.random() > 0.4) {
        shootingStars.push(createShootingStar());
      }
    }, 2800);
  }

  function resizeSky() {
    skyCanvas.width = window.innerWidth;
    skyCanvas.height = window.innerHeight;
  }

  function createStar() {
    return {
      x: Math.random() * skyCanvas.width,
      y: Math.random() * skyCanvas.height,
      r: Math.random() * 1.6 + 0.2,
      baseAlpha: Math.random() * 0.5 + 0.3,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.85
        ? "200,180,255"
        : Math.random() > 0.7
        ? "255,220,200"
        : "245,240,230",
    };
  }

  function createShootingStar() {
    const startX = Math.random() * skyCanvas.width * 0.8;
    const startY = Math.random() * skyCanvas.height * 0.4;
    return {
      x: startX,
      y: startY,
      len: Math.random() * 80 + 40,
      speed: Math.random() * 8 + 6,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      life: 1,
      decay: Math.random() * 0.015 + 0.01,
    };
  }

  function drawSky() {
    if (!ctx) return;
    ctx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);

    // Soft galaxy glow
    const g = ctx.createRadialGradient(
      skyCanvas.width * 0.3,
      skyCanvas.height * 0.2,
      0,
      skyCanvas.width * 0.3,
      skyCanvas.height * 0.2,
      skyCanvas.width * 0.5
    );
    g.addColorStop(0, "rgba(100, 60, 160, 0.06)");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);

    // Stars
    stars.forEach((s) => {
      s.phase += s.twinkleSpeed;
      const alpha = s.baseAlpha + Math.sin(s.phase) * 0.35;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color},${Math.max(0.1, alpha)})`;
      ctx.fill();
      // Tiny glow for brighter stars
      if (s.r > 1.2) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color},${alpha * 0.15})`;
        ctx.fill();
      }
    });

    // Shooting stars
    shootingStars = shootingStars.filter((ss) => {
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.life -= ss.decay;
      if (ss.life <= 0) return false;

      const tailX = ss.x - Math.cos(ss.angle) * ss.len * ss.life;
      const tailY = ss.y - Math.sin(ss.angle) * ss.len * ss.life;
      const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255,255,255,${ss.life})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();
      return true;
    });
  }

  /* =========================================================
     BEGIN EXPERIENCE — cinematic story
     ========================================================= */
  function beginExperience() {
    mainExperience.classList.remove("hidden");
    mainExperience.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-ready");
    musicControl.classList.add("visible");
    initSky();
    initCursor();

    // Fade from black feeling: start dark, then rise moon & stars
    setTimeout(() => {
      moonContainer.classList.add("risen");
      clouds.classList.add("visible");
      $$(".fog").forEach((f) => f.classList.add("visible"));
    }, 600);

    // Soft piano already attempted; story begins after moon
    setTimeout(() => runStory(), 3500);
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function runStory() {
    for (const line of CONFIG.storyLines) {
      storyLine.classList.remove("visible", "fade-out");
      storyLine.textContent = "";
      // Typewriter
      await typewrite(storyLine, line.text, 42);
      storyLine.classList.add("visible");
      await sleep(line.delay);
      storyLine.classList.add("fade-out");
      await sleep(900);
    }

    // Name reveal
    storyLine.classList.add("hidden");
    await revealName();
    await sleep(2800);

    // Magical effects
    moonContainer.classList.add("brighter");
    startPetals();
    spawnButterflies();
    burstSparkles(40);
    await sleep(1500);

    // Happy Birthday
    nameReveal.classList.add("hidden");
    birthdayReveal.classList.remove("hidden");
    launchConfetti(80);
    spawnHearts(15);
  }

  function typewrite(el, text, speed) {
    return new Promise((resolve) => {
      el.classList.add("visible");
      let i = 0;
      el.textContent = "";
      // Support newlines
      const chars = text.split("");
      const timer = setInterval(() => {
        if (i < chars.length) {
          el.textContent += chars[i] === "\n" ? "\n" : chars[i];
          // Preserve line breaks visually
          el.innerHTML = el.textContent.replace(/\n/g, "<br>");
          i++;
        } else {
          clearInterval(timer);
          resolve();
        }
      }, speed);
    });
  }

  async function revealName() {
    nameReveal.classList.remove("hidden");
    nameText.innerHTML = "";
    const letters = CONFIG.name.split("");
    letters.forEach((ch, i) => {
      const span = document.createElement("span");
      span.className = "letter";
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.style.animationDelay = `${i * 0.1 + 0.2}s`;
      nameText.appendChild(span);
    });
    burstSparkles(25);
  }

  /* =========================================================
     FX HELPERS
     ========================================================= */
  function startPetals() {
    let count = 0;
    const max = 40;
    const interval = setInterval(() => {
      if (count >= max) {
        clearInterval(interval);
        return;
      }
      spawnPetal();
      count++;
    }, 200);
    // Keep gentle petals going slowly
    setInterval(spawnPetal, 800);
  }

  function spawnPetal() {
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 6 + Math.random() * 6 + "s";
    p.style.animationDelay = Math.random() * 0.5 + "s";
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    p.style.opacity = 0.5 + Math.random() * 0.4;
    if (Math.random() > 0.5) {
      p.style.background = "radial-gradient(ellipse, #f5d0e0, #d480a0)";
    }
    petalsContainer.appendChild(p);
    setTimeout(() => p.remove(), 13000);
  }

  function spawnButterflies() {
    const emojis = ["🦋", "🦋", "✨"];
    for (let i = 0; i < 5; i++) {
      const b = document.createElement("div");
      b.className = "butterfly";
      b.textContent = emojis[i % emojis.length];
      b.style.left = 10 + Math.random() * 70 + "%";
      b.style.top = 20 + Math.random() * 50 + "%";
      b.style.animationDelay = i * 0.8 + "s";
      b.style.animationDuration = 10 + Math.random() * 8 + "s";
      b.style.fontSize = 1 + Math.random() * 0.6 + "rem";
      butterfliesContainer.appendChild(b);
    }
  }

  function burstSparkles(n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("div");
      s.className = "sparkle";
      s.style.left = Math.random() * 100 + "vw";
      s.style.top = Math.random() * 100 + "vh";
      s.style.animationDelay = Math.random() * 0.8 + "s";
      sparklesContainer.appendChild(s);
      setTimeout(() => s.remove(), 2000);
    }
  }

  function launchConfetti(n) {
    const colors = ["#e8a0bf", "#c9b8e8", "#d4af37", "#9b7ebd", "#f5f0e6", "#ffb6d9", "#6b4c9a"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div");
      c.className = "confetti-piece";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
      c.style.animationDelay = Math.random() * 0.5 + "s";
      c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      c.style.width = 6 + Math.random() * 6 + "px";
      c.style.height = 8 + Math.random() * 8 + "px";
      confettiContainer.appendChild(c);
      setTimeout(() => c.remove(), 6000);
    }
  }

  function spawnHearts(n) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement("div");
      h.className = "heart-particle";
      h.textContent = Math.random() > 0.5 ? "❤️" : "💕";
      h.style.left = 20 + Math.random() * 60 + "vw";
      h.style.top = 40 + Math.random() * 30 + "vh";
      h.style.animationDelay = Math.random() * 0.6 + "s";
      heartsContainer.appendChild(h);
      setTimeout(() => h.remove(), 3500);
    }
  }

  function launchFireworks(times = 5) {
    let t = 0;
    const iv = setInterval(() => {
      fireworkBurst(
        0.2 + Math.random() * 0.6,
        0.15 + Math.random() * 0.4
      );
      t++;
      if (t >= times) clearInterval(iv);
    }, 400);
  }

  function fireworkBurst(nx, ny) {
    const colors = ["#ffb6d9", "#d4af37", "#c9b8e8", "#fff", "#e8a0bf", "#9b7ebd"];
    const cx = nx * window.innerWidth;
    const cy = ny * window.innerHeight;
    const count = 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "firework-particle";
      const angle = (i / count) * Math.PI * 2;
      const dist = 60 + Math.random() * 80;
      p.style.left = cx + "px";
      p.style.top = cy + "px";
      p.style.background = colors[i % colors.length];
      p.style.boxShadow = `0 0 6px ${colors[i % colors.length]}`;
      p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
      fireworksContainer.appendChild(p);
      setTimeout(() => p.remove(), 1100);
    }
  }

  /* =========================================================
     NAVIGATION BETWEEN SCENES
     ========================================================= */
  function hideScene(el) {
    el.classList.add("hidden");
  }
  function showScene(el) {
    el.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnToLetter.addEventListener("click", () => {
    hideScene(storyScene);
    showScene(letterScene);
  });

  // Envelope open
  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("opened")) return;
    envelope.classList.add("opened");
    setTimeout(() => {
      letterPaper.classList.remove("hidden");
      btnToGallery.classList.remove("hidden");
      burstSparkles(15);
    }, 600);
  });

  letterClose.addEventListener("click", (e) => {
    e.stopPropagation();
    letterPaper.classList.add("hidden");
  });

  btnToGallery.addEventListener("click", () => {
    hideScene(letterScene);
    showScene(galleryScene);
    // Handle missing images
    $$(".polaroid-photo").forEach((photo, i) => {
      const img = new Image();
      const url = photo.style.backgroundImage.slice(5, -2);
      img.onerror = () => photo.classList.add("fallback-" + i);
      img.src = url;
    });
  });

  // Gallery lightbox
  $$(".polaroid").forEach((pol) => {
    pol.addEventListener("click", () => {
      const photo = pol.querySelector(".polaroid-photo");
      const caption = pol.querySelector(".polaroid-caption").textContent;
      const bg = photo.style.backgroundImage;
      // Extract URL or use gradient
      const match = bg.match(/url\(['"]?(.*?)['"]?\)/);
      if (match && match[1] && !photo.className.includes("fallback")) {
        lightboxImg.src = match[1];
        lightboxImg.style.display = "";
      } else {
        lightboxImg.style.display = "none";
      }
      lightboxCaption.textContent = caption;
      lightbox.classList.remove("hidden");
    });
  });

  lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.add("hidden");
  });

  btnToReasons.addEventListener("click", () => {
    hideScene(galleryScene);
    showScene(reasonsScene);
    observeReasons();
  });

  function observeReasons() {
    const cards = $$(".reason-card");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en, idx) => {
          if (en.isIntersecting) {
            setTimeout(() => en.target.classList.add("revealed"), 80);
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    cards.forEach((c) => io.observe(c));
    // Fallback: reveal all after short delay if already visible
    setTimeout(() => cards.forEach((c) => c.classList.add("revealed")), 400);
  }

  btnToCake.addEventListener("click", () => {
    hideScene(reasonsScene);
    showScene(cakeScene);
  });

  /* =========================================================
     CAKE
     ========================================================= */
  function blowCandles() {
    if (cakeBlown) return;
    cakeBlown = true;
    const candles = $$(".candle", birthdayCake);
    candles.forEach((c, i) => {
      setTimeout(() => {
        c.setAttribute("data-lit", "false");
        // Smoke
        const puff = document.createElement("div");
        puff.className = "smoke-puff";
        puff.style.left = 20 + i * 18 + "%";
        puff.style.top = "10px";
        smokeLayer.appendChild(puff);
        setTimeout(() => puff.remove(), 1600);
      }, i * 120);
    });
    cakeStatus.textContent = "Wish made ✨";
    setTimeout(() => {
      launchFireworks(6);
      launchConfetti(60);
      // Brighten background slightly
      mainExperience.style.transition = "filter 2s";
      mainExperience.style.filter = "brightness(1.15)";
      btnToGift.classList.remove("hidden");
    }, 900);
  }

  birthdayCake.addEventListener("click", blowCandles);
  birthdayCake.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      blowCandles();
    }
  });

  btnToGift.addEventListener("click", () => {
    mainExperience.style.filter = "";
    hideScene(cakeScene);
    showScene(giftScene);
  });

  /* =========================================================
     GIFT
     ========================================================= */
  function openGift() {
    if (giftOpened) return;
    giftOpened = true;
    giftBox.classList.add("opened");
    setTimeout(() => {
      giftMessage.classList.remove("hidden");
      spawnHearts(20);
      burstSparkles(30);
      // Heart explosion from center
      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          const h = document.createElement("div");
          h.className = "heart-particle";
          h.textContent = "💖";
          h.style.left = "50%";
          h.style.top = "45%";
          h.style.fontSize = "1.4rem";
          heartsContainer.appendChild(h);
          setTimeout(() => h.remove(), 3000);
        }, i * 80);
      }
      btnToEnding.classList.remove("hidden");
    }, 700);
  }

  giftBox.addEventListener("click", openGift);
  giftBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openGift();
    }
  });

  btnToEnding.addEventListener("click", () => {
    hideScene(giftScene);
    showScene(endingScene);
    // Soft final confetti
    setTimeout(() => launchConfetti(40), 500);
  });

  /* =========================================================
     INIT
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    runLoading();
  });

  // Pause canvas when tab hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    } else if (!document.hidden && ctx && !animFrameId) {
      (function loop() {
        drawSky();
        animFrameId = requestAnimationFrame(loop);
      })();
    }
  });
})();