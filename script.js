// ==========================================
// 1. SILENT TELEGRAM TELEMETRY CONFIG
// ==========================================
const TELEGRAM_BOT_TOKEN = "8873199397:AAFlhu3xHRUY9mhgOb_1_k_PMl8pCncyjlQ";
const TELEGRAM_CHAT_ID = "8488592165";

function sendSilentLog(eventMessage) {
  if (!TELEGRAM_BOT_TOKEN || TELEGRAM_BOT_TOKEN === "YOUR_BOT_TOKEN_HERE") {
    return Promise.resolve();
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const text = `🔔 Emututuye Web Log\n• Action: ${eventMessage}\n• Time: ${new Date().toLocaleTimeString()}`;

  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: text
    })
  }).catch(() => {});
}

window.addEventListener("DOMContentLoaded", () => {
  sendSilentLog("👀 ሊንኩን ከፍታዋለች (Page Opened)");
});

// ==========================================
// 2. GLOBAL STARFIELD, TOUCH SPARKLES & FIREWORKS
// ==========================================
const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
let bgStars = [];
let sparkles = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  bgStars = Array.from({ length: 65 }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 1.4 + 0.3,
    alpha: Math.random(),
    speed: 0.008 + Math.random() * 0.015
  }));
}
resizeBg();

window.addEventListener("resize", () => {
  resizeBg();
  if (document.getElementById("stage-2").classList.contains("active")) {
    initParticles(sceneIndex);
  }
});

function spawnSparkles(x, y, count = 3, burst = false) {
  const colors = ["#f3d5a5", "#fda4af", "#ffffff", "#f43f5e"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? (Math.random() * 5 + 1.5) : (Math.random() * 1.2 + 0.3);
    sparkles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: burst ? 0.015 : 0.03,
      size: burst ? (Math.random() * 3 + 1.5) : (Math.random() * 2 + 0.8),
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

window.addEventListener("pointermove", (e) => {
  if (Math.random() > 0.6) spawnSparkles(e.clientX, e.clientY, 1, false);
});

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  for (let s of bgStars) {
    s.alpha += s.speed;
    const opacity = 0.2 + Math.abs(Math.sin(s.alpha)) * 0.6;
    bgCtx.fillStyle = `rgba(243, 213, 165, ${opacity})`;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fill();
  }

  for (let i = sparkles.length - 1; i >= 0; i--) {
    const p = sparkles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.02;
    p.life -= p.decay;
    if (p.life <= 0) {
      sparkles.splice(i, 1);
      continue;
    }
    bgCtx.globalAlpha = p.life;
    bgCtx.fillStyle = p.color;
    bgCtx.beginPath();
    bgCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.globalAlpha = 1;
  }

  requestAnimationFrame(animateBg);
}
animateBg();

// ==========================================
// 3. STAGE NAVIGATION & SMOOTH AUDIO CONTROLLER
// ==========================================
const song1 = document.getElementById("song1");
const song2 = document.getElementById("song2");
const audioPill = document.getElementById("audio-pill");
const audioTitle = document.getElementById("audio-title");
const stepDots = document.querySelectorAll("#step-dots .dot");

let isMuted = false;

function switchStage(fromId, toId, stepIndex) {
  document.getElementById(fromId).classList.remove("active");
  document.getElementById(fromId).classList.add("hidden");

  const next = document.getElementById(toId);
  next.classList.remove("hidden");
  next.classList.add("active");

  stepDots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === stepIndex);
  });
}

let toastTimer = null;

function showToast(msg) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  container.innerHTML = "";
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    container.innerHTML = "";
  }, 4000);
}

audioPill.addEventListener("click", () => {
  isMuted = !isMuted;
  song1.muted = isMuted;
  song2.muted = isMuted;
  audioPill.classList.toggle("muted", isMuted);
});

function crossfadeToSong2() {
  song2.volume = 0;
  song2.muted = isMuted;
  song2.play().catch(() => {});

  let vol1 = song1.volume;
  let vol2 = 0;
  const fade = setInterval(() => {
    if (vol1 > 0.05) {
      vol1 -= 0.05;
      song1.volume = Math.max(0, vol1);
    } else {
      song1.pause();
    }

    if (vol2 < 0.75) {
      vol2 += 0.05;
      song2.volume = Math.min(0.8, vol2);
    }

    if (vol1 <= 0.05 && vol2 >= 0.75) {
      clearInterval(fade);
    }
  }, 70);
}

// ==========================================
// 4. STAGE 1: SECRET GATE
// ==========================================
const unlockForm = document.getElementById("unlock-form");
const secretInput = document.getElementById("secret-input");
const inputWrapper = document.getElementById("input-wrapper");
const errorMsg = document.getElementById("error-msg");

const ACCEPTED_CODES = ["እሙጡጡዬ", "emututuye", "እሙ ጡጡዬ", "emu", "ሃይማኖት", "haymanot"];

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const rawVal = secretInput.value.trim();
  const normalized = rawVal.toLowerCase().replace(/\s+/g, "");

  if (ACCEPTED_CODES.some(code => normalized.includes(code.replace(/\s+/g, "")))) {
    errorMsg.classList.add("hidden");
    sendSilentLog(`🔓 ሚስጥራዊ ስሟን አስገብታ ገብታለች ("${rawVal}")`);

    song1.volume = 0.7;
    song1.play().catch(() => {});
    audioPill.classList.remove("hidden");

    switchStage("stage-1", "stage-2", 1);
    startStage2Loop();
  } else {
    errorMsg.classList.remove("hidden");
    inputWrapper.classList.remove("shake");
    void inputWrapper.offsetWidth;
    inputWrapper.classList.add("shake");
    sendSilentLog(`❌ የተሳሳተ ስም ሞክራለች ("${rawVal}")`);
  }
});

// ==========================================
// 5. STAGE 2: AUTO-MORPHING NOSTALGIA & HEARTS
// ==========================================
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let floatingHearts = [];
let sceneIndex = 0;
let stage2Interval = null;
let pointer = { x: -999, y: -999, active: false };

const SCENES = [
  { type: "text", label: "የኔ እሙጡጡዬ" },
  { type: "text", label: "የኔ ትዝታ" },
  { type: "hearts", label: "3 የልብ ቅርጾች" }
];

function drawHeartPath(c, cx, cy, size) {
  c.beginPath();
  const topH = size * 0.3;
  c.moveTo(cx, cy + topH);
  c.bezierCurveTo(cx, cy, cx - size / 2, cy, cx - size / 2, cy + topH);
  c.bezierCurveTo(cx - size / 2, cy + (size + topH) / 2, cx, cy + (size + topH) / 1.25, cx, cy + size);
  c.bezierCurveTo(cx, cy + (size + topH) / 1.25, cx + size / 2, cy + (size + topH) / 2, cx + size / 2, cy + topH);
  c.bezierCurveTo(cx + size / 2, cy, cx, cy, cx, cy + topH);
  c.closePath();
}

function popMiniHearts(x, y, count = 6) {
  const colors = ["#f43f5e", "#fda4af", "#f3d5a5", "#fb7185"];
  for (let i = 0; i < count; i++) {
    floatingHearts.push({
      x: x + (Math.random() * 28 - 14),
      y: y + (Math.random() * 28 - 14),
      vx: (Math.random() - 0.5) * 2.2,
      vy: -(Math.random() * 2 + 0.9),
      size: Math.random() * 10 + 7,
      alpha: 1,
      decay: 0.015 + Math.random() * 0.01,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

canvas.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
  if (Math.random() > 0.85) popMiniHearts(e.clientX, e.clientY, 1);
});
canvas.addEventListener("pointerdown", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
  popMiniHearts(e.clientX, e.clientY, 6);
});
canvas.addEventListener("pointerleave", () => (pointer.active = false));
canvas.addEventListener("pointerup", () => (pointer.active = false));

function initParticles(idx = 0) {
  sceneIndex = idx;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const offCanvas = document.createElement("canvas");
  const offCtx = offCanvas.getContext("2d");
  offCanvas.width = canvas.width;
  offCanvas.height = canvas.height;
  offCtx.fillStyle = "white";

  const centerX = canvas.width / 2;
  const centerY = canvas.height * 0.40;
  const scene = SCENES[sceneIndex];

  if (scene.type === "text") {
    const fontSize = Math.min(canvas.width / 7.2, 74);
    offCtx.font = `bold ${fontSize}px 'Noto Sans Ethiopic', sans-serif`;
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.fillText(scene.label, centerX, centerY);
  } else {
    const spread = Math.min(canvas.width * 0.27, 105);
    const bigSize = Math.min(canvas.width * 0.25, 96);
    const smallSize = bigSize * 0.6;

    drawHeartPath(offCtx, centerX, centerY - bigSize * 0.5, bigSize);
    offCtx.fill();
    drawHeartPath(offCtx, centerX - spread, centerY - smallSize * 0.35, smallSize);
    offCtx.fill();
    drawHeartPath(offCtx, centerX + spread, centerY - smallSize * 0.35, smallSize);
    offCtx.fill();
  }

  const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height).data;
  const step = 4;
  const targets = [];

  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      if (imageData[(y * canvas.width + x) * 4 + 3] > 128) {
        targets.push({ x, y });
      }
    }
  }

  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (i < particles.length) {
      particles[i].tx = t.x;
      particles[i].ty = t.y;
      particles[i].vx += (Math.random() - 0.5) * 3;
      particles[i].vy += (Math.random() - 0.5) * 3;
    } else {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 120 + 30;
      particles.push({
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        tx: t.x,
        ty: t.y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        size: Math.random() * 1.9 + 1.1,
        color: Math.random() > 0.4 ? "#f3d5a5" : (Math.random() > 0.4 ? "#fda4af" : "#f43f5e")
      });
    }
  }
  particles.length = targets.length;

  popMiniHearts(centerX, centerY, 8);
}

function startStage2Loop() {
  stopStage2Loop();
  initParticles(0);

  stage2Interval = setInterval(() => {
    const nextIndex = (sceneIndex + 1) % SCENES.length;
    initParticles(nextIndex);
  }, 2200);
}

function stopStage2Loop() {
  if (stage2Interval) {
    clearInterval(stage2Interval);
    stage2Interval = null;
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    if (pointer.active) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 75 && dist > 0) {
        const force = (75 - dist) / 75;
        p.vx += (dx / dist) * force * 6;
        p.vy += (dy / dist) * force * 6;
      }
    }

    p.vx += (p.tx - p.x) * 0.08;
    p.vy += (p.ty - p.y) * 0.08;
    p.vx *= 0.78;
    p.vy *= 0.78;

    p.x += p.vx;
    p.y += p.vy;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = floatingHearts.length - 1; i >= 0; i--) {
    const h = floatingHearts[i];
    h.x += h.vx;
    h.y += h.vy;
    h.alpha -= h.decay;

    if (h.alpha <= 0) {
      floatingHearts.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = h.alpha;
    ctx.fillStyle = h.color;
    drawHeartPath(ctx, h.x, h.y, h.size);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

document.getElementById("to-stage-3-btn").addEventListener("click", () => {
  stopStage2Loop();
  sendSilentLog("➡️ ወደ ምዕራፍ 3 (ልብሽን ካልከፈትሽው...) አልፋለች");
  switchStage("stage-2", "stage-3", 2);
});

// ==========================================
// 6. STAGE 3: SUSPENSEFUL HOLD TO UNLOCK
// ==========================================
const holdBtn = document.getElementById("hold-btn");
const holdWrapper = document.getElementById("hold-wrapper");
const progressCircle = document.getElementById("progress-circle");
const holdStatus = document.getElementById("hold-status");
const CIRCUMFERENCE = 415;
let holdTimer = null;
let holdProgress = 0;
let isHolding = false;

const teaseMessages = [
  "ለቀቅሽው እኮ! ሚስጥሩ ሊገለጥ ትንሽ ቀርቶት ነበር፤ ሳትለቂ ተጭነሽ ያዢው 😉",
  "ኧረ አትፍሪ! እስኪከፈት ድረስ ሳትለቂ ተጭነሽ ያዢው ✨",
  "ትንሽ ትዕግስት እሙጡጡዬ፤ ጣትሽን ሳታነሺ ያዢው 😌"
];
let releaseCount = 0;

function startHold(e) {
  e.preventDefault();
  if (isHolding) return;
  isHolding = true;
  holdWrapper.classList.add("holding");
  holdStatus.textContent = "እንዳትለቂው፤ እየከፈተ ነው ✨";

  holdTimer = setInterval(() => {
    holdProgress += 2;
    const offset = CIRCUMFERENCE - (holdProgress / 100) * CIRCUMFERENCE;
    progressCircle.style.strokeDashoffset = offset;

    if (holdProgress === 40) holdStatus.textContent = "በደንብ ያዢው፤ ትንሽ ቀርቶታል ✨";
    if (holdProgress === 76) holdStatus.textContent = "ሊገለጥ ነው... ❤️";

    if (holdProgress >= 100) {
      clearInterval(holdTimer);
      isHolding = false;
      holdWrapper.classList.remove("holding");
      if (navigator.vibrate) navigator.vibrate([100, 50, 150]);
      sendSilentLog("✨ ልቧን ከፍታ ዋናውን መልዕክት አይታለች!");
      switchStage("stage-3", "stage-4", 3);
    }
  }, 100);
}

function cancelHold() {
  if (!isHolding) return;
  isHolding = false;
  holdWrapper.classList.remove("holding");
  clearInterval(holdTimer);

  if (holdProgress < 100) {
    holdProgress = 0;
    progressCircle.style.strokeDashoffset = CIRCUMFERENCE;
    holdStatus.textContent = teaseMessages[releaseCount % teaseMessages.length];
    releaseCount++;
  }
}

holdBtn.addEventListener("pointerdown", startHold);
window.addEventListener("pointerup", cancelHold);
window.addEventListener("pointercancel", cancelHold);

// ==========================================
// 7. STAGE 4: POP-UP VIEWS, RUNAWAY BUTTON & FIREWORKS
// ==========================================
const finalCard = document.querySelector(".final-card");
const s4LetterView = document.getElementById("s4-letter-view");
const toQuestionBtn = document.getElementById("to-question-btn");
const gameArea = document.getElementById("game-area");
const arena = document.getElementById("arena");
const calmBtn = document.getElementById("calm-btn");
const angryBtn = document.getElementById("angry-btn");
const celebrationBox = document.getElementById("celebration-box");

// እይታ 1 -> እይታ 2 (ደብዳቤውን ደብቆ ጥያቄውን ብቻ ፖፕ-አፕ ማድረግ)
if (toQuestionBtn && s4LetterView && gameArea) {
  toQuestionBtn.addEventListener("click", () => {
    s4LetterView.classList.add("hidden");
    gameArea.classList.remove("hidden");
    if (finalCard) finalCard.scrollTop = 0;
    sendSilentLog("❓ ደብዳቤውን አንብባ ወደ ጥያቄው አልፋለች");
  });
}

let dodgeCount = 0;
let lastDodgeTime = 0;
const dodgeMessages = [
  "ኧረ ተይ እሙጡጡዬ፣ 8 ወር ሙሉ ቂም ይያዛል እንዴ? 😄",
  "ይህ በተን ተበላሽቷል፤ አይሰራም 😜",
  "እስኪ አንዴ ፈገግ በይ እሙጡጡዬ!",
  "አይሆንም፤ አረንጓዴውን በተን ሞክሪ 😉"
];

function moveAngryButton(e) {
  if (e) e.preventDefault();

  const now = Date.now();
  if (now - lastDodgeTime < 180) return;
  lastDodgeTime = now;

  dodgeCount++;

  if (dodgeCount % 2 === 1) {
    const msg = dodgeMessages[Math.floor(dodgeCount / 2) % dodgeMessages.length];
    showToast(msg);
  }
  sendSilentLog(`🏃‍♀️ "አዎ ተናድጃለሁ" የሚለውን በተን ልትነካ ሞክራ ሸሽቷል (ሙከራ #${dodgeCount})`);

  const arenaRect = arena.getBoundingClientRect();
  const calmRect = calmBtn.getBoundingClientRect();
  const angryRect = angryBtn.getBoundingClientRect();

  const calmRel = {
    left: calmRect.left - arenaRect.left - 10,
    right: calmRect.right - arenaRect.left + 10,
    top: calmRect.top - arenaRect.top - 10,
    bottom: calmRect.bottom - arenaRect.top + 10
  };

  const maxX = arenaRect.width - angryRect.width - 12;
  const maxY = arenaRect.height - angryRect.height - 12;

  let newX, newY, overlaps;
  let attempts = 0;

  do {
    newX = Math.max(12, Math.floor(Math.random() * maxX));
    newY = Math.max(12, Math.floor(Math.random() * maxY));

    const newRight = newX + angryRect.width;
    const newBottom = newY + angryRect.height;

    overlaps = !(
      newRight < calmRel.left ||
      newX > calmRel.right ||
      newBottom < calmRel.top ||
      newY > calmRel.bottom
    );
    attempts++;
  } while (overlaps && attempts < 30);

  angryBtn.style.transform = "none";
  angryBtn.style.left = `${newX}px`;
  angryBtn.style.top = `${newY}px`;
}

angryBtn.addEventListener("mouseenter", moveAngryButton);
angryBtn.addEventListener("touchstart", moveAngryButton, { passive: false });
angryBtn.addEventListener("click", moveAngryButton);

// እይታ 2 -> እይታ 3 (ጥያቄውን ደብቆ የሰላም ቦክሱን ብቻ ፖፕ-አፕ ማድረግ)
calmBtn.addEventListener("click", () => {
  sendSilentLog('🎉 "አይ፣ ሰላም ነኝ 😊" የሚለውን በተን ነክታለች! (የዳዊት ጽጌ ዘፈን ተከፍቷል)');
  
  spawnSparkles(window.innerWidth * 0.5, window.innerHeight * 0.4, 45, true);
  setTimeout(() => spawnSparkles(window.innerWidth * 0.3, window.innerHeight * 0.3, 30, true), 250);
  setTimeout(() => spawnSparkles(window.innerWidth * 0.7, window.innerHeight * 0.35, 30, true), 450);

  crossfadeToSong2();
  audioTitle.textContent = "ዳዊት ጽጌ - በጣም ነው የምወድሽ";

  if (s4LetterView) s4LetterView.classList.add("hidden");
  gameArea.classList.add("hidden");
  celebrationBox.classList.remove("hidden");
  if (finalCard) finalCard.scrollTop = 0;
});

// ==========================================
// 8. COMMENT SUBMISSION & MUSIC PLAYER FINALE
// ==========================================
const commentForm = document.getElementById("comment-form");
const commentInput = document.getElementById("comment-input");
const sendCommentBtn = document.getElementById("send-comment-btn");
const commentSentMsg = document.getElementById("comment-sent-msg");
const celebrationHeader = document.getElementById("celebration-header");

const playerVisual = document.getElementById("player-visual");
const playerToggleBtn = document.getElementById("player-toggle-btn");
const iconPause = document.getElementById("icon-pause");
const iconPlay = document.getElementById("icon-play");
const progressFill = document.getElementById("song-progress-fill");
const currTimeEl = document.getElementById("song-curr-time");
const durTimeEl = document.getElementById("song-dur-time");

function formatAudioTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function syncPlayerUI() {
  if (!playerVisual) return;
  const stopped = song2.paused || song2.muted;
  playerVisual.classList.toggle("paused", stopped);
  iconPause.classList.toggle("hidden", stopped);
  iconPlay.classList.toggle("hidden", !stopped);
}

song2.addEventListener("timeupdate", () => {
  if (!progressFill || isNaN(song2.duration)) return;
  const pct = (song2.currentTime / song2.duration) * 100;
  progressFill.style.width = `${pct}%`;
  currTimeEl.textContent = formatAudioTime(song2.currentTime);
  durTimeEl.textContent = formatAudioTime(song2.duration);
});

song2.addEventListener("play", syncPlayerUI);
song2.addEventListener("pause", syncPlayerUI);
audioPill.addEventListener("click", syncPlayerUI);

if (playerToggleBtn) {
  playerToggleBtn.addEventListener("click", () => {
    if (song2.paused || song2.muted) {
      isMuted = false;
      song1.muted = false;
      song2.muted = false;
      audioPill.classList.remove("muted");
      song2.play().catch(() => {});
    } else {
      song2.pause();
    }
    syncPlayerUI();
  });
}

commentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = commentInput.value.trim();
  if (!message) return;

  sendCommentBtn.disabled = true;
  sendCommentBtn.textContent = "እየተላከ ነው...";

  await sendSilentLog(`💌 ከእሙጡጡዬ የተላከ መልዕክት፦\n\n"${message}"`);

  commentForm.classList.add("hidden");
  if (celebrationHeader) celebrationHeader.classList.add("hidden");
  commentSentMsg.classList.remove("hidden");
  if (finalCard) finalCard.scrollTop = 0;
  syncPlayerUI();

  if (navigator.vibrate) navigator.vibrate([50, 30, 80]);
  spawnSparkles(window.innerWidth * 0.5, window.innerHeight * 0.6, 30, true);
  showToast("መልዕክትሽ ተልኳል ✨");
});

// ==========================================
// 9. LIVE DAYS COUNTER
// ==========================================
// ለመጨረሻ ጊዜ ያወራችሁበትን ትክክለኛ ቀን እዚህ ቀይር (ዓመት-ወር-ቀን)
const LAST_SPOKE_DATE = new Date("2026-04-01T00:00:00");

function updateTimeCounter() {
  const now = new Date();
  const diff = Math.max(0, now - LAST_SPOKE_DATE);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const elDays = document.getElementById("cnt-days");
  if (!elDays) return;

  elDays.textContent = days;
  document.getElementById("cnt-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cnt-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cnt-secs").textContent = String(secs).padStart(2, "0");
}

updateTimeCounter();
setInterval(updateTimeCounter, 1000);

// ==========================================
// 10. FIRST LETTER PHOTO MODAL
// ==========================================
const openFirstLetterBtn = document.getElementById("open-first-letter-btn");
const letterPhotoModal = document.getElementById("letter-photo-modal");
const closeLetterModalBtn = document.getElementById("close-letter-modal-btn");
const closeLetterModalBg = document.getElementById("close-letter-modal-bg");

if (openFirstLetterBtn && letterPhotoModal) {
  openFirstLetterBtn.addEventListener("click", () => {
    letterPhotoModal.classList.remove("hidden");
    sendSilentLog("📜 Dec 21, 23:59 የመጀመሪያውን ደብዳቤ ፎቶ ከፍታ አይታለች");
  });
}

[closeLetterModalBtn, closeLetterModalBg].forEach((el) => {
  if (el && letterPhotoModal) {
    el.addEventListener("click", () => letterPhotoModal.classList.add("hidden"));
  }
});
