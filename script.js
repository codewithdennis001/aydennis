/**
 * ==============================================================================
 * ANNIVERSARY & BIRTHDAY LOVE STORY — INTERACTIVE JAVASCRIPT
 * A bespoke romantic scrapbook and digital love story experience.
 * ==============================================================================
 */

// ==============================================================================
// 1. CONFIGURATION (EDIT YOUR PERSONAL DETAILS HERE)
// ==============================================================================
const CONFIG = {
  // Couple Names
  herName: "Ayomi",
  yourName: "Dennis",

  // Dates (Format: YYYY-MM-DD)
  // Relationship start date (used for the live "Days of Loving You" counter)
  relationshipStartDate: "2025-12-22",

  // Birthday date (Month and Day will be used for annual countdown calculation)
  birthdayDate: "2026-12-22",

  // Gate unlock date & time (Local time: YYYY-MM-DDTHH:MM:SS — 12:00 AM of Dec 22, 2026)
  unlockDateTime: "2026-12-22T00:00:00",

  // Soundtrack Playlist
  playlist: [
    {
      title: "Your favorite song",
      artist: "iseoluwa",
      albumArt: "images/story.jpg",
      src: "audio/our-song.mp3"
    },
    {
      title: "The Song That Reminds Me Of You",
      artist: "The Best Part",
      albumArt: "images/photo2.jpg",
      src: "audio/our-song.mp3"
    },
    {
      title: "A Song For Our Future",
      artist: "In the Name of Love",
      albumArt: "images/photo8.jpg",
      src: "audio/our-song.mp3"
    }
  ]
};

// ==============================================================================
// 2. INITIALIZATION ON DOM CONTENT LOADED
// ==============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initCountdownGate();
  initNavbar();
  initParticleSystem();
  initDaysCounter();
  initScrollReveal();
  initGalleryLightbox();
  initMusicPlayer();
  initBirthdaySection();
  initLoveLetter();
  initRestartButton();
});

// ==============================================================================
// 3. NAVIGATION BAR & SCROLL SPY
// ==============================================================================
function initNavbar() {
  const header = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-item");
  const desktopLinks = document.querySelectorAll(".nav-links .nav-item");
  const sections = document.querySelectorAll("section[id]");

  // Update header styling on scroll
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
    });

    // Close mobile menu when a navigation link is clicked
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
      });
    });

    // Dismiss drawer when clicking/tapping outside (iOS Sheet behavior)
    document.addEventListener("click", (e) => {
      if (
        mobileNav.classList.contains("open") &&
        !mobileNav.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        mobileNav.classList.remove("open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
      }
    });
  }

  // Scroll Spy for highlighting current section
  const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        desktopLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => spyObserver.observe(sec));
}

// ==============================================================================
// 4. FLOATING PETALS & PARTICLES CANVAS
// ==============================================================================
function initParticleSystem() {
  const canvas = document.getElementById("ambient-particles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Check reduced motion preference
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mediaQuery.matches) return;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = window.innerWidth < 768 ? 20 : 38;
  const particles = [];

  const petalColors = [
    "rgba(250, 219, 208, 0.45)",
    "rgba(247, 197, 181, 0.40)",
    "rgba(252, 238, 233, 0.55)",
    "rgba(224, 142, 121, 0.25)"
  ];

  class PetalParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 8 + 5;
      this.speedY = Math.random() * 0.8 + 0.4;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 1.5;
      this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
      this.isHeart = Math.random() < 0.2; // 20% are tiny glowing hearts
      this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.5 + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 25 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;

      if (this.isHeart) {
        ctx.fillStyle = "rgba(224, 142, 121, 0.5)";
        ctx.beginPath();
        const s = this.size * 0.5;
        ctx.moveTo(0, s / 2);
        ctx.bezierCurveTo(-s, -s, -s * 2, s / 3, 0, s * 2);
        ctx.bezierCurveTo(s * 2, s / 3, s, -s, 0, s / 2);
        ctx.fill();
      } else {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new PetalParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

// ==============================================================================
// 5. OUR STORY DYNAMIC METRIC COUNTER
// ==============================================================================
function initDaysCounter() {
  const counterEl = document.getElementById("days-counter");
  if (!counterEl) return;

  const startDate = new Date(CONFIG.relationshipStartDate);
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let started = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      let count = 0;
      const duration = 1800; // ms
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = diffDays / totalSteps;

      const timer = setInterval(() => {
        count += increment;
        if (count >= diffDays) {
          counterEl.textContent = diffDays.toLocaleString();
          clearInterval(timer);
        } else {
          counterEl.textContent = Math.floor(count).toLocaleString();
        }
      }, stepTime);
    }
  });

  observer.observe(counterEl);
}

// ==============================================================================
// 6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
// ==============================================================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// ==============================================================================
// 7. PHOTO GALLERY LIGHTBOX MODAL
// ==============================================================================
function initGalleryLightbox() {
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const backdrop = document.getElementById("lightbox-backdrop");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (!lightbox || !lightboxImg) return;

  let currentIndex = 0;
  const total = galleryItems.length;

  const showImage = (index) => {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    currentIndex = index;

    const item = galleryItems[currentIndex];
    const imgEl = item.querySelector("img");
    const caption = item.getAttribute("data-caption") || "";

    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt;
    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
  };

  const openLightbox = (index) => {
    showImage(index);
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });
}

// ==============================================================================
// 8. OUR SOUNDTRACK (CUSTOM MUSIC PLAYER + WEB AUDIO ROMANTIC SYNTH FALLBACK)
// ==============================================================================
function initMusicPlayer() {
  const audio = document.getElementById("bg-audio");
  const playerCard = document.querySelector(".custom-music-player");
  const playBtn = document.getElementById("player-play-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const prevBtn = document.getElementById("player-prev-btn");
  const nextBtn = document.getElementById("player-next-btn");
  const progressContainer = document.getElementById("player-progress-container");
  const progressFill = document.getElementById("player-progress-fill");
  const scrubber = document.getElementById("player-scrubber");
  const currentTimeEl = document.getElementById("player-current-time");
  const durationEl = document.getElementById("player-duration");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeBtn = document.getElementById("volume-icon-btn");
  const titleEl = document.getElementById("player-title");
  const artistEl = document.getElementById("player-artist");
  const albumArtEl = document.getElementById("player-album-art");
  const playlistItems = document.querySelectorAll(".playlist-item");
  const toggleAmbientBtn = document.getElementById("toggle-ambient-btn");
  const siteHeader = document.getElementById("navbar");

  let currentTrackIndex = 0;
  let isPlaying = false;
  let audioContext = null;
  let synthInterval = null;

  // Web Audio Romantic Ambient Melody Fallback
  // If the user hasn't added an mp3 file yet or file fails, this synthesizes
  // a dreamy, soft acoustic piano/chime progression so it works right out of the box!
  const playWebAudioRomanticChimes = () => {
    try {
      if (!audioContext) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioCtx();
      }
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      // Gentle romantic chord progression: Cmaj9 - Am9 - Fmaj7 - Gsus4
      const notes = [
        [261.63, 329.63, 392.0, 493.88], // C, E, G, B
        [220.0, 261.63, 329.63, 440.0],  // A, C, E, A
        [174.61, 261.63, 329.63, 349.23],// F, C, E, F
        [196.0, 293.66, 392.0, 440.0]    // G, D, G, A
      ];
      let chordIndex = 0;

      const triggerChord = () => {
        if (!isPlaying || !audioContext) return;
        const currentChord = notes[chordIndex % notes.length];
        chordIndex++;

        currentChord.forEach((freq, i) => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.12);

          gain.gain.setValueAtTime(0, audioContext.currentTime + i * 0.12);
          gain.gain.linearRampToValueAtTime(0.04, audioContext.currentTime + i * 0.12 + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + i * 0.12 + 3.5);

          osc.connect(gain);
          gain.connect(audioContext.destination);

          osc.start(audioContext.currentTime + i * 0.12);
          osc.stop(audioContext.currentTime + i * 0.12 + 3.6);
        });
      };

      triggerChord();
      synthInterval = setInterval(triggerChord, 3800);
    } catch (e) {
      console.warn("Web Audio not supported or blocked", e);
    }
  };

  const stopWebAudio = () => {
    if (synthInterval) clearInterval(synthInterval);
    synthInterval = null;
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const loadTrack = (index) => {
    currentTrackIndex = index;
    const track = CONFIG.playlist[currentTrackIndex];
    if (!track) return;

    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;
    if (albumArtEl) albumArtEl.src = track.albumArt;

    playlistItems.forEach((item, idx) => {
      item.classList.toggle("active", idx === currentTrackIndex);
    });

    if (audio) {
      audio.src = track.src;
      audio.load();
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const playMusic = () => {
    isPlaying = true;
    if (playIcon) playIcon.classList.add("hidden");
    if (pauseIcon) pauseIcon.classList.remove("hidden");
    if (playerCard) playerCard.classList.add("is-playing");
    if (siteHeader) siteHeader.classList.add("music-active");

    if (audio) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Audio file playback fallback to Web Audio generator", err);
          playWebAudioRomanticChimes();
        });
      }
    } else {
      playWebAudioRomanticChimes();
    }
  };

  const pauseMusic = () => {
    isPlaying = false;
    if (playIcon) playIcon.classList.remove("hidden");
    if (pauseIcon) pauseIcon.classList.add("hidden");
    if (playerCard) playerCard.classList.remove("is-playing");
    if (siteHeader) siteHeader.classList.remove("music-active");

    if (audio) audio.pause();
    stopWebAudio();
  };

  if (playBtn) playBtn.addEventListener("click", togglePlay);
  if (toggleAmbientBtn) toggleAmbientBtn.addEventListener("click", togglePlay);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentTrackIndex = (currentTrackIndex - 1 + CONFIG.playlist.length) % CONFIG.playlist.length;
      loadTrack(currentTrackIndex);
      if (isPlaying) playMusic();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentTrackIndex = (currentTrackIndex + 1) % CONFIG.playlist.length;
      loadTrack(currentTrackIndex);
      if (isPlaying) playMusic();
    });
  }

  playlistItems.forEach((item, idx) => {
    item.addEventListener("click", () => {
      loadTrack(idx);
      playMusic();
    });
  });

  if (audio) {
    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      const progressPercent = (audio.currentTime / audio.duration) * 100;
      if (progressFill) progressFill.style.width = `${progressPercent}%`;
      if (scrubber) scrubber.style.left = `${progressPercent}%`;
      if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
      if (durationEl) durationEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("ended", () => {
      currentTrackIndex = (currentTrackIndex + 1) % CONFIG.playlist.length;
      loadTrack(currentTrackIndex);
      playMusic();
    });
  }

  if (progressContainer) {
    progressContainer.addEventListener("click", (e) => {
      if (!audio || !audio.duration) return;
      const rect = progressContainer.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const seekTime = (clickX / width) * audio.duration;
      audio.currentTime = seekTime;
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (audio) audio.volume = val;
    });
  }

  if (volumeBtn) {
    volumeBtn.addEventListener("click", () => {
      if (!audio) return;
      audio.muted = !audio.muted;
      volumeBtn.style.opacity = audio.muted ? "0.4" : "1";
    });
  }

  loadTrack(0);
}

// ==============================================================================
// 9. HER BIRTHDAY CELEBRATION (CAKE, CANDLES, CONFETTI & COUNTDOWN)
// ==============================================================================
function initBirthdaySection() {
  initBirthdayCountdown();

  const cakeStage = document.getElementById("cake-interactive");
  const blowBtn = document.getElementById("blow-candles-btn");
  const relightBtn = document.getElementById("relight-candles-btn");
  const wishRevealBox = document.getElementById("wish-reveal-box");

  if (!cakeStage) return;

  const blowOutCandles = () => {
    if (cakeStage.classList.contains("extinguished")) return;

    cakeStage.classList.add("extinguished");
    if (blowBtn) blowBtn.classList.add("hidden");
    if (relightBtn) relightBtn.classList.remove("hidden");
    if (wishRevealBox) wishRevealBox.classList.remove("hidden");

    triggerConfettiExplosion();
  };

  const relightCandles = () => {
    cakeStage.classList.remove("extinguished");
    if (blowBtn) blowBtn.classList.remove("hidden");
    if (relightBtn) relightBtn.classList.add("hidden");
    if (wishRevealBox) wishRevealBox.classList.add("hidden");
  };

  cakeStage.addEventListener("click", blowOutCandles);
  if (blowBtn) blowBtn.addEventListener("click", blowOutCandles);
  if (relightBtn) relightBtn.addEventListener("click", relightCandles);
}

function initBirthdayCountdown() {
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const celebrationMsg = document.getElementById("countdown-celebration-msg");
  const countdownClock = document.getElementById("birthday-countdown");
  const statusLabel = document.getElementById("countdown-status-text");

  if (!cdDays || !cdHours) return;

  const updateCountdown = () => {
    const now = new Date();
    const currentYear = now.getFullYear();

    const bdayParts = CONFIG.birthdayDate.split("-");
    const bMonth = parseInt(bdayParts[1], 10) - 1;
    const bDay = parseInt(bdayParts[2], 10);

    let nextBirthday = new Date(currentYear, bMonth, bDay, 0, 0, 0);

    // If today is the birthday
    if (now.getMonth() === bMonth && now.getDate() === bDay) {
      if (countdownClock) countdownClock.classList.add("hidden");
      if (celebrationMsg) celebrationMsg.classList.remove("hidden");
      if (statusLabel) statusLabel.textContent = "Today is your day! 🎂❤️";
      return;
    }

    if (now > nextBirthday) {
      nextBirthday = new Date(currentYear + 1, bMonth, bDay, 0, 0, 0);
    }

    const diff = nextBirthday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, "0");
    cdHours.textContent = String(hours).padStart(2, "0");
    cdMinutes.textContent = String(minutes).padStart(2, "0");
    cdSeconds.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Pure Vanilla Canvas Confetti Explosion
function triggerConfettiExplosion() {
  const confettiCanvas = document.createElement("canvas");
  confettiCanvas.style.position = "fixed";
  confettiCanvas.style.top = "0";
  confettiCanvas.style.left = "0";
  confettiCanvas.style.width = "100vw";
  confettiCanvas.style.height = "100vh";
  confettiCanvas.style.pointerEvents = "none";
  confettiCanvas.style.zIndex = "6000";
  document.body.appendChild(confettiCanvas);

  const ctx = confettiCanvas.getContext("2d");
  const width = (confettiCanvas.width = window.innerWidth);
  const height = (confettiCanvas.height = window.innerHeight);

  const confettiPieces = [];
  const colors = ["#DFBE76", "#E08E79", "#FADBD0", "#FFFFFF", "#F7C5B5", "#FDF5E6"];

  for (let i = 0; i < 90; i++) {
    confettiPieces.push({
      x: width / 2,
      y: height / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -14 - 4,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.35,
      opacity: 1
    });
  }

  let animationFrameId;
  const renderConfetti = () => {
    ctx.clearRect(0, 0, width, height);
    let allFinished = true;

    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.007;

      if (p.opacity > 0) {
        allFinished = false;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    });

    if (!allFinished) {
      animationFrameId = requestAnimationFrame(renderConfetti);
    } else {
      cancelAnimationFrame(animationFrameId);
      confettiCanvas.remove();
    }
  };

  renderConfetti();
}

// ==============================================================================
// 10. LETTER FROM ME TO YOU (3D ENVELOPE OPENING & FOLDING)
// ==============================================================================
function initLoveLetter() {
  const envelope3D = document.getElementById("envelope-3d");
  const openBtn = document.getElementById("open-letter-btn");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const fullLoveLetter = document.getElementById("full-love-letter");
  const closeLetterBtn = document.getElementById("close-letter-btn");

  if (!envelope3D) return;

  const openLetter = () => {
    envelope3D.classList.add("envelope-open");

    setTimeout(() => {
      if (envelopeWrapper) envelopeWrapper.classList.add("hidden");
      if (fullLoveLetter) {
        fullLoveLetter.classList.remove("hidden");
        fullLoveLetter.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 700);
  };

  const foldBackLetter = () => {
    if (fullLoveLetter) fullLoveLetter.classList.add("hidden");
    if (envelopeWrapper) {
      envelopeWrapper.classList.remove("hidden");
      envelope3D.classList.remove("envelope-open");
      envelopeWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (openBtn) openBtn.addEventListener("click", openLetter);
  if (waxSealBtn) waxSealBtn.addEventListener("click", openLetter);
  if (closeLetterBtn) closeLetterBtn.addEventListener("click", foldBackLetter);
}

// ==============================================================================
// 11. RESTRICTED ACCESS COUNTDOWN GATE (12:00 AM OF 22ND DECEMBER, 2026)
// ==============================================================================
function parseLocalDateTime(isoLocalStr) {
  const [datePart, timePart = "00:00:00"] = String(isoLocalStr).split("T");
  const [year, month, day] = datePart.split("-").map((n) => parseInt(n, 10));
  const [hour = 0, minute = 0, second = 0] = timePart.split(":").map((n) => parseInt(n, 10));
  return new Date(year, month - 1, day, hour, minute, second, 0);
}

function initCountdownGate() {
  const gate = document.getElementById("countdown-gate");
  const daysEl = document.getElementById("gate-days");
  const hoursEl = document.getElementById("gate-hours");
  const minutesEl = document.getElementById("gate-minutes");
  const secondsEl = document.getElementById("gate-seconds");

  if (!gate) return;

  const targetDate = parseLocalDateTime(CONFIG.unlockDateTime || "2026-12-22T00:00:00");
  const protectedRegions = [
    document.querySelector(".site-header"),
    document.querySelector("main"),
    document.querySelector(".site-footer")
  ].filter(Boolean);

  const setSiteLocked = (locked) => {
    document.documentElement.classList.toggle("is-locked-countdown", locked);
    protectedRegions.forEach((el) => {
      if (locked) {
        el.setAttribute("aria-hidden", "true");
        el.setAttribute("inert", "");
      } else {
        el.removeAttribute("aria-hidden");
        el.removeAttribute("inert");
      }
    });
  };

  const unlockSite = (withCelebration) => {
    if (withCelebration) {
      gate.style.display = "flex";
      setSiteLocked(false);
      requestAnimationFrame(() => {
        gate.classList.add("unlocking");
      });
      if (typeof triggerConfettiExplosion === "function") {
        triggerConfettiExplosion();
      }
      setTimeout(() => {
        gate.style.display = "none";
        gate.classList.remove("unlocking");
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 800);
    } else {
      setSiteLocked(false);
      gate.style.display = "none";
    }
  };

  if (new Date() >= targetDate) {
    unlockSite(false);
    return;
  }

  setSiteLocked(true);

  let timerId = null;
  const updateGateClock = () => {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      if (timerId) clearInterval(timerId);
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
      unlockSite(true);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  };

  updateGateClock();
  timerId = setInterval(updateGateClock, 250);
}

// ==============================================================================
// 12. RESTART STORY BUTTON
// ==============================================================================
function initRestartButton() {
  const restartBtn = document.getElementById("restart-story-btn");
  if (!restartBtn) return;

  restartBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
