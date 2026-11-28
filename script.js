/* ============================================================
   THE ROYAL WEDDING INVITATION — JAVASCRIPT MASTER ENGINE
   Irfan Hameed & Fathima Finu M K
   Kinematics, 3D Paper Unfolding, Sound Synthesis & Realtime Systems
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. SOUND FX ENGINE (WEB AUDIO API SYNTHESIZER)
  // ============================================================
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playChime(freq = 528, type = 'sine', duration = 0.6) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // AudioContext unavailable or blocked
    }
  }

  function playCelebrationChord() {
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      setTimeout(() => playChime(freq, 'triangle', 0.7), idx * 90);
    });
  }

  // ============================================================
  // 2. AMBIENT ROSE PETALS & GOLDEN STARLIGHT PARTICLES CANVAS
  // ============================================================
  const canvas = document.getElementById('ambientCanvas');
  let ctx = null;
  let particles = [];
  let sparkles = [];
  let width = window.innerWidth;
  let height = window.innerHeight;

  if (canvas) {
    ctx = canvas.getContext('2d');

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Floating Rose Petal Particle
    class Petal {
      constructor() {
        this.reset(true);
      }
      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -20;
        this.size = Math.random() * 8 + 6;
        this.speedY = Math.random() * 0.8 + 0.5;
        this.speedX = Math.random() * 0.7 - 0.35;
        this.angle = Math.random() * 360;
        this.angularSpeed = (Math.random() - 0.5) * 1.2;
        this.opacity = Math.random() * 0.35 + 0.25;
        
        const colors = [
          'rgba(235, 175, 185, ',
          'rgba(215, 140, 155, ',
          'rgba(245, 220, 195, ',
          'rgba(210, 170, 120, '
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.35;
        this.angle += this.angularSpeed;

        if (this.y > height + 20) {
          this.reset();
        }
      }
      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.angle * Math.PI) / 180);
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(this.size, -this.size / 2, this.size, this.size, 0, this.size * 1.2);
        ctx.bezierCurveTo(-this.size, this.size, -this.size, -this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    }

    // Touch / Cursor Sparkle
    class Sparkle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3.5 + 2;
        this.vx = (Math.random() - 0.5) * 1.6;
        this.vy = (Math.random() - 0.5) * 1.6 - 0.4;
        this.alpha = 1;
        this.color = Math.random() > 0.4 ? '#FFDF9E' : '#FFFFFF';
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.025;
      }
      draw() {
        if (!ctx || this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const petalCount = window.innerWidth < 768 ? 16 : 24;
    for (let i = 0; i < petalCount; i++) {
      particles.push(new Petal());
    }

    function addSparkles(x, y, count = 2) {
      for (let i = 0; i < count; i++) {
        sparkles.push(new Sparkle(x, y));
      }
      if (sparkles.length > 50) sparkles.splice(0, sparkles.length - 50);
    }

    window.addEventListener('mousemove', (e) => addSparkles(e.clientX, e.clientY, 1), { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches[0]) addSparkles(e.touches[0].clientX, e.touches[0].clientY, 2);
    }, { passive: true });

    function renderParticles() {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
        }
        for (let i = sparkles.length - 1; i >= 0; i--) {
          sparkles[i].update();
          sparkles[i].draw();
          if (sparkles[i].alpha <= 0) sparkles.splice(i, 1);
        }
      }
      requestAnimationFrame(renderParticles);
    }
    renderParticles();
  }

  // ============================================================
  // 3. BACKGROUND MUSIC CONTROLLER
  // ============================================================
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const bgMusic = document.getElementById('bgMusic');
  let isMusicPlaying = false;
  let wasPlayingBeforeLeave = false;

  function forcePlayAudio() {
    if (!bgMusic) return;
    bgMusic.muted = false;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isMusicPlaying = true;
        if (musicToggleBtn) musicToggleBtn.classList.add('playing');
      }).catch(err => {
        console.warn("Audio autoplay policy prevented immediate playback:", err);
      });
    }
  }

  function pauseAudio() {
    if (bgMusic && isMusicPlaying) {
      bgMusic.pause();
      isMusicPlaying = false;
      if (musicToggleBtn) musicToggleBtn.classList.remove('playing');
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playChime(640, 'sine', 0.2);
      if (isMusicPlaying) {
        wasPlayingBeforeLeave = false;
        pauseAudio();
      } else {
        forcePlayAudio();
      }
    });
  }

  // Auto Pause on Tab Switch
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (isMusicPlaying) {
        wasPlayingBeforeLeave = true;
        pauseAudio();
      }
    } else {
      if (wasPlayingBeforeLeave) {
        wasPlayingBeforeLeave = false;
        forcePlayAudio();
      }
    }
  });

  // Global Audio Unlock
  const unlockAudio = () => {
    getAudioContext();
    if (!isMusicPlaying && bgMusic) forcePlayAudio();
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
  };
  document.addEventListener('click', unlockAudio, { once: true, passive: true });
  document.addEventListener('touchstart', unlockAudio, { once: true, passive: true });

  // ============================================================
  // 4. REALISTIC HANDS OPENING & 3D PAPER UNFOLDING (GSAP 3)
  // ============================================================
  const openingOverlay = document.getElementById('openingOverlay');
  const openingStage = document.getElementById('openingStage');
  const physicalAssembly = document.getElementById('physicalAssembly');
  const bespokeEnvelope = document.getElementById('bespokeEnvelope');
  const bespokeCardPacket = document.getElementById('bespokeCardPacket');
  const cardFlapTop = document.getElementById('cardFlapTop');
  const cardFlapBottom = document.getElementById('cardFlapBottom');
  const envTriFlap = document.getElementById('envTriFlap');
  const goldenWaxSeal = document.getElementById('goldenWaxSeal');
  const handLeft = document.getElementById('handLeft');
  const handRight = document.getElementById('handRight');
  const openingPrompt = document.getElementById('openingPrompt');

  let isOpening = false;
  let isFinished = false;
  let idleTimeline = null;

  // Initial Card Setup: Flaps start folded inward from their outer hinges
  if (window.gsap && cardFlapTop && cardFlapBottom) {
    gsap.set(cardFlapTop, { rotateX: -178, transformOrigin: 'bottom center' });
    gsap.set(cardFlapBottom, { rotateX: 178, transformOrigin: 'top center' });
  }

  // Idle Floating Animation before visitor taps
  if (window.gsap && bespokeEnvelope && handLeft && handRight) {
    idleTimeline = gsap.timeline({ repeat: -1, yoyo: true });
    idleTimeline
      .to(bespokeEnvelope, { y: -4, duration: 2.2, ease: 'sine.inOut' }, 0)
      .to(handLeft, { y: -3, rotate: -1, duration: 2.2, ease: 'sine.inOut' }, 0)
      .to(handRight, { y: -5, rotate: 1.5, duration: 2.0, ease: 'sine.inOut' }, 0);
  }

  function startOpeningChoreography() {
    if (isOpening || isFinished) return;
    isOpening = true;

    // Stop idle motion
    if (idleTimeline) {
      idleTimeline.kill();
      idleTimeline = null;
    }

    // Sound & Music Trigger
    playCelebrationChord();
    forcePlayAudio();

    // Fade out tap prompt
    if (openingPrompt && window.gsap) {
      gsap.to(openingPrompt, { opacity: 0, duration: 0.35, ease: 'power2.out' });
    }

    if (!window.gsap) {
      finishIntro();
      return;
    }

    // MASTER KINEMATICS & 3D PAPER UNFOLDING TIMELINE
    const openTL = gsap.timeline({
      onComplete: finishIntro
    });

    // PHASE 1: Right hand moves smoothly toward the golden wax seal
    openTL.to(handRight, {
      x: -25,
      y: 40,
      rotate: -6,
      duration: 0.6,
      ease: 'power2.out'
    });

    // PHASE 2: Right fingers press wax seal -> seal cracks with golden sparkle explosion
    openTL.to(goldenWaxSeal, {
      scale: 1.18,
      duration: 0.18,
      yoyo: true,
      repeat: 1,
      onStart: () => {
        playChime(660, 'triangle', 0.4);
        if (window.confetti) {
          window.confetti({
            particleCount: 45,
            spread: 60,
            origin: { y: 0.5, x: 0.5 },
            colors: ['#FFDF9E', '#C5A059', '#D4AF37', '#FFFDF9']
          });
        }
      }
    });

    // PHASE 3: Right hand grasps flap tip and pulls upward in an arc;
    // Envelope top flap rotates open in 3D (180deg)
    openTL.to(handRight, {
      x: -5,
      y: -75,
      rotate: 12,
      duration: 0.85,
      ease: 'power1.inOut'
    }, '+=0.05');

    openTL.to(envTriFlap, {
      rotateX: 180,
      duration: 0.85,
      ease: 'power1.inOut',
      onUpdate: function() {
        if (this.progress() >= 0.5 && envTriFlap) {
          envTriFlap.style.zIndex = '2';
        }
      }
    }, '<');

    // Left hand counters with natural stabilizing tilt
    openTL.to(handLeft, {
      rotate: -2,
      y: 3,
      duration: 0.5,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut'
    }, '<');

    // PHASE 4: Right hand descends into envelope pocket to grip card
    openTL.to(handRight, {
      x: -15,
      y: -20,
      rotate: -4,
      duration: 0.4,
      ease: 'power2.out'
    });

    // PHASE 5: Right hand lifts up, extracting card out of the pocket!
    openTL.to(handRight, {
      x: 0,
      y: -180,
      rotate: 0,
      duration: 1.0,
      ease: 'power2.out'
    }, '+=0.05');

    openTL.to(bespokeCardPacket, {
      y: -155,
      duration: 1.0,
      ease: 'power2.out',
      onUpdate: function() {
        if (this.progress() >= 0.4 && bespokeCardPacket) {
          bespokeCardPacket.style.zIndex = '10';
        }
      }
    }, '<');

    // PHASE 6: Envelope shell fades & drops subtly while hands part gracefully;
    // Card centers itself in view ready to unfold!
    openTL.to(['.env-interior-liner', '.env-front-pocket', envTriFlap], {
      opacity: 0,
      y: 45,
      duration: 0.7,
      ease: 'power2.in'
    }, '+=0.05');

    openTL.to(bespokeEnvelope, {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      boxShadow: '0 0 0 rgba(0,0,0,0)',
      duration: 0.6,
      ease: 'power2.in'
    }, '<');

    openTL.to(handLeft, {
      x: -160,
      y: 60,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.in'
    }, '<');

    openTL.to(handRight, {
      x: 160,
      y: -100,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.in'
    }, '<');

    openTL.to(bespokeCardPacket, {
      y: 0,
      scale: 1.04,
      boxShadow: '0 30px 80px rgba(0,0,0,0.65), 0 0 55px rgba(197, 160, 89, 0.45)',
      duration: 0.8,
      ease: 'power2.out'
    }, '<');

    // PHASE 7: REALISTIC 3D PAPER UNFOLDING!
    // Top flap unfolds upward and bottom flap unfolds downward smoothly
    openTL.to(cardFlapTop, {
      rotateX: 0,
      duration: 0.85,
      ease: 'power2.out'
    }, '-=0.2');

    openTL.to(cardFlapBottom, {
      rotateX: 0,
      duration: 0.85,
      ease: 'power2.out',
      onStart: () => {
        playCelebrationChord();
        if (window.confetti) {
          window.confetti({
            particleCount: 65,
            spread: 85,
            origin: { y: 0.45, x: 0.5 },
            colors: ['#3E0F1A', '#C5A059', '#E7D19E', '#FAF6F0']
          });
        }
      }
    }, '<');

    // PHASE 8: Brief awe pause, then dissolve smoothly into main wedding website
    openTL.to(openingOverlay, {
      opacity: 0,
      duration: 0.85,
      ease: 'power2.inOut',
      delay: 1.0
    });
  }

  function finishIntro() {
    if (isFinished) return;
    isFinished = true;
    forcePlayAudio();

    if (idleTimeline) {
      idleTimeline.kill();
      idleTimeline = null;
    }

    if (openingOverlay) {
      openingOverlay.classList.add('hide-opening');
      setTimeout(() => {
        openingOverlay.style.display = 'none';
        triggerSiteEntranceAnimations();
      }, 700);
    } else {
      triggerSiteEntranceAnimations();
    }
  }

  // Interactive Click Handlers for Opening Stage
  if (physicalAssembly) physicalAssembly.addEventListener('click', startOpeningChoreography);
  if (goldenWaxSeal) goldenWaxSeal.addEventListener('click', startOpeningChoreography);
  if (openingStage) openingStage.addEventListener('click', startOpeningChoreography);

  // ============================================================
  // 5. MAIN WEBSITE ENTRANCE & SCROLL REVEALS
  // ============================================================
  function triggerSiteEntranceAnimations() {
    if (window.gsap) {
      // Staggered entrance for hero proclamation
      gsap.from('.hero-proclamation .scroll-reveal', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power2.out'
      });

      // Ken Burns subtle zoom on hero portrait
      const heroPortraitImg = document.getElementById('heroPortraitImg');
      if (heroPortraitImg) {
        gsap.to(heroPortraitImg, {
          scale: 1.08,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }
  }

  // Intersection Observer for Scroll Reveals
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================================
  // 6. INTERACTIVE NAMES TAP CELEBRATION
  // ============================================================
  const proclamationNamesBox = document.getElementById('proclamationNamesBox');
  if (proclamationNamesBox) {
    proclamationNamesBox.addEventListener('click', () => {
      playCelebrationChord();
      if (window.confetti) {
        window.confetti({
          particleCount: 85,
          spread: 80,
          origin: { y: 0.55 },
          colors: ['#3E0F1A', '#C5A059', '#E7D19E', '#FAF6F0']
        });
      }
      showToast("Blessings & prayers for Irfan & Finu! ✨");
    });
  }

  // Aameen Badge Tap
  const aameenBadge = document.getElementById('aameenBadge');
  if (aameenBadge) {
    aameenBadge.addEventListener('click', () => {
      playChime(784, 'triangle', 0.5);
      if (window.confetti) {
        window.confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.65 },
          colors: ['#C5A059', '#FFD700', '#FFFDF9']
        });
      }
      showToast("Allahumma Aameen! 🤲");
    });
  }

  // ============================================================
  // 7. REAL-TIME COUNTDOWN CHRONOMETER
  // ============================================================
  const targetNikahDate = new Date('2027-01-14T11:00:00+05:30').getTime();

  function updateChronometer() {
    const now = new Date().getTime();
    const distance = targetNikahDate - now;

    const elDays = document.getElementById('cdDays');
    const elHours = document.getElementById('cdHours');
    const elMins = document.getElementById('cdMinutes');
    const elSecs = document.getElementById('cdSeconds');

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (elDays) elDays.textContent = String(days).padStart(2, '0');
      if (elHours) elHours.textContent = String(hours).padStart(2, '0');
      if (elMins) elMins.textContent = String(minutes).padStart(2, '0');
      if (elSecs) elSecs.textContent = String(seconds).padStart(2, '0');
    } else {
      if (elDays) elDays.textContent = "00";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elSecs) elSecs.textContent = "00";
    }
  }
  updateChronometer();
  setInterval(updateChronometer, 1000);

  // ============================================================
  // 8. 1-CLICK CALENDAR INTEGRATION (GOOGLE & APPLE .ICS)
  // ============================================================
  const addToGoogleCalBtn = document.getElementById('addToGoogleCalBtn');
  const downloadIcsBtn = document.getElementById('downloadIcsBtn');

  const eventTitle = "Wedding — Irfan Hameed & Fathima Finu M K";
  const eventDetails = "Wedding Solemnization & Nikah Ceremony of Irfan Hameed with Fathima Finu M K on Thursday, Jan 14, 2027 at 11:00 AM IST. Venue: Meruzila Convention Center, Elettil.";
  const eventLocation = "Meruzila Convention Center, Elettil, Kozhikode, Kerala";
  const startDate = "20270114T053000Z"; // 11:00 AM IST = 05:30 UTC
  const endDate = "20270114T113000Z";

  if (addToGoogleCalBtn) {
    addToGoogleCalBtn.addEventListener('click', () => {
      playCelebrationChord();
      if (window.confetti) {
        window.confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 }, colors: ['#C5A059', '#3E0F1A', '#FAF6F0'] });
      }
      const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(eventDetails)}&location=${encodeURIComponent(eventLocation)}`;
      window.open(googleCalendarUrl, '_blank');
      showToast("Opening Google Calendar... 📅");
    });
  }

  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener('click', () => {
      playCelebrationChord();
      if (window.confetti) {
        window.confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 }, colors: ['#C5A059', '#3E0F1A', '#FAF6F0'] });
      }
      const icsData = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Royal Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:wedding-irfan-finu-20270114@wedding",
        "SUMMARY:" + eventTitle,
        "DESCRIPTION:" + eventDetails,
        "LOCATION:" + eventLocation,
        "DTSTART:" + startDate,
        "DTEND:" + endDate,
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute('download', 'wedding-save-the-date-irfan-finu.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Downloaded Wedding Calendar (.ics) 🍏");
    });
  }

  // ============================================================
  // 9. COPY VENUE ADDRESS TO CLIPBOARD
  // ============================================================
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const copyBtnText = document.getElementById('copyBtnText');
  const venueAddressString = "Meruzila Convention Center, Elettil, Kozhikode, Kerala 673572";

  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      playChime(580, 'sine', 0.2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(venueAddressString).then(() => {
          if (copyBtnText) copyBtnText.textContent = "Address Copied! ✓";
          showToast("Venue address copied to clipboard! 📍");
          setTimeout(() => {
            if (copyBtnText) copyBtnText.textContent = "Copy Address";
          }, 2500);
        });
      } else {
        showToast("Address: Meruzila Convention Center, Elettil");
      }
    });
  }

  // ============================================================
  // 10. WHATSAPP SHARE & TOAST NOTIFICATION
  // ============================================================
  const whatsappShareBtn = document.getElementById('whatsappShareBtn');
  const toastNotification = document.getElementById('toastNotification');

  function showToast(message) {
    if (!toastNotification) return;
    toastNotification.textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2800);
  }

  if (whatsappShareBtn) {
    whatsappShareBtn.addEventListener('click', () => {
      playChime(600, 'sine', 0.2);
      const shareMessage = "Wedding Invitation: You are cordially invited to celebrate the Nikah of Irfan Hameed & Fathima Finu M K on Thursday, January 14, 2027 at Meruzila Convention Center, Elettil. Join us in your prayers! 💍✨ " + window.location.href;
      const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
      window.open(whatsappUrl, '_blank');
      showToast("Opening WhatsApp Share... 💬");
    });
  }

});
