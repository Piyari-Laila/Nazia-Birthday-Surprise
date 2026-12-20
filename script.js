/* ========================================
BIRTHDAY SURPRISE - COMPLETE JAVASCRIPT
FIXED VERSION
======================================== */

/* 1. PASSWORD */

const SECRET_PASSWORD = "21122001";

/* 2. SONGS AND START POINTS */

const SONGS = {
  sPassword: { id: "00YaXEhauD0", start: 0 },
  sAge: { id: "4VwtfInG-LU", start: 15 },
  sBirthday: { id: "BPZkZpGMpXA", start: 6 },
  sQuiz: { id: "zdz8swOQUqw", start: 14 },
  sReady: { id: "L1O-Gfahrrw", start: 58 },
  sHappy: { id: "yeqmx4xBvJk", start: 11 },
  sCandle: { id: "MmdBrYiftzI", start: 6 },
  sLetter: { id: "Qwm6BSGrOq0", start: 21 },
  sReasons: { id: "2vKMY75kvjI", start: 21 },
  sPromise: { id: "iCQ1MfeI2d0", start: 49 },
  sCakeCut: { id: "aRzbHxJZSTo", start: 12 },
  sWishes: { id: "Ks09hCTzYpg", start: 48 },
  sForever: { id: "EgXkduRe9ZU", start: 17 },
  sFinal: { id: "RLzC55ai0eo", start: 20 },

  /* MPhil songs */
  sMphil: { id: "8DMF0U6xV78", start: 0 },

  /* Aashayein - first 10 seconds skipped */
  sMphilGift: { id: "bmyv0nRkDmc", start: 10 }
};

/* 3. SONG FOR EACH PAGE */

const PAGE_SONGS = {
  p1: "sPassword",
  pAge: "sAge",
  p2: "sBirthday",

  pMphil: "sMphil",
  pMphilGift: "sMphilGift",

  pLove: "sQuiz",
  p3: "sReady",
  p4: "sHappy",
  p5: "sCandle",
  p7: "sLetter",
  pReasons: "sReasons",
  pPromise: "sPromise",
  pCakeCut: "sCakeCut",
  pWishes: "sWishes",
  pTimeCapsule: "sForever",
  pForever: "sForever",
  p8: "sFinal"
};

/* 4. BUNNY GIFS */

const BUNNY_GIFS = {
  crying:
    "https://media1.tenor.com/m/5Opg0YpDmaEAAAAd/crying-bunny.gif",

  laughing:
    "https://media1.tenor.com/m/wAdVtajdcB0AAAAd/haha-bunny.gif",

  shy:
    "https://media1.tenor.com/m/AksUG62e9fcAAAAd/shy-bunny.gif",

  blushing:
    "https://media1.tenor.com/m/rk01NCWNpccAAAAd/bunny-blush.gif",

  surprised:
    "https://media1.tenor.com/m/2GHJCaOKz9IAAAAd/bambi-blushing.gif",

  birthdayBunny:
    "https://media.tenor.com/UEre-30hYrEAAAAj/happy-birthday-bunny.gif",

  partyTime:
    "https://media1.tenor.com/m/P0e2DCH4Tx8AAAAd/party-time-party.gif",

  graduation:
    "https://media.tenor.com/NL5ntfC_iQIAAAAj/class-of-2026-grad-cap.gif",

  graduationParty:
    "https://media.tenor.com/QeleqFdJ8FMAAAAj/confetti-celebration.gif",

  bunnyLove:
    "https://media1.tenor.com/m/wO4OjqskE1QAAAAd/bunny-love.gif",

  rabbitThinking:
    "https://media1.tenor.com/m/7x0Mdze7rrcAAAAd/rabbit-bunny.gif",

  danceBunny:
    "https://media.tenor.com/hQ_Uoo3-73MAAAAj/dance-bunny.gif",

  birthdayCake:
    "https://media1.tenor.com/m/YMdXvN3ojnwAAAAd/happy-birthday-cake.gif",

  shyBye:
    "https://media1.tenor.com/m/b62A5G2mVzUAAAAd/shy-bye.gif",

  bunnyHeart:
    "https://media1.tenor.com/m/H51aZs8FUDIAAAAd/bunny-heart.gif",

  kissHug:
    "https://media1.tenor.com/m/BsTpAzsH9YUAAAAd/kiss-hug.gif",

  birthdayEnvelope:
    "https://media1.tenor.com/m/cXhntRSK1lAAAAAd/happy-birthday-birthday-cake.gif",

  birthdayFlowers:
    "https://media1.tenor.com/m/Dr18l96focgAAAAd/happy-birthday-happybirthday.gif",

  myLove:
    "https://media1.tenor.com/m/Q-8piuO9rjIAAAAd/my-love-for-you-heart.gif"
};

const BUNNY_FALLBACKS = {
  crying: "🥺🐰",
  laughing: "🥰🐰",
  shy: "🙈🐰",
  blushing: "😊🐰",
  surprised: "😳🐰",

  birthdayBunny: "🎂🐰",
  partyTime: "🎉🐰",
  graduation: "🎓🐰",
  graduationParty: "🏆🐰",
  bunnyLove: "💗🐰",
  rabbitThinking: "🤔🐰",
  danceBunny: "💃🐰",
  birthdayCake: "🎂🎀",
  shyBye: "🙈💗",
  bunnyHeart: "💖🐰",
  kissHug: "💋🐰",
  birthdayEnvelope: "💌🎂",
  birthdayFlowers: "💐🐰",
  myLove: "❤️🐰"
};

/* 5. UNIQUE GIF FOR EVERY PAGE */

const PAGE_GIFS = {
  p1: "surprised",
  pAge: "birthdayBunny",
  p2: "partyTime",

  pMphil: "graduation",
  pMphilGift: "graduationParty",

  pLove: "bunnyHeart",
  p3: "rabbitThinking",
  p4: "danceBunny",

  p5: "birthdayCake",
  p7: "shyBye",

  pReasons: "bunnyLove",
  pPromise: "kissHug",

  pCakeCut: "birthdayEnvelope",
  pWishes: "birthdayFlowers",

  pTimeCapsule: "myLove",
  pForever: "blushing",
  p8: "laughing"
};

/* 6. DYNAMIC ANIMATION STYLES */

function addDynamicAnimationStyles() {
  if (document.getElementById("dynamicAnimationStyles")) return;

  const style = document.createElement("style");
  style.id = "dynamicAnimationStyles";

  style.textContent = `
    .ambient-piece {
      position: fixed;
      top: -45px;
      z-index: 5;
      pointer-events: none;
      animation: ambientFloat 6s linear forwards;
    }

    @keyframes ambientFloat {
      0% {
        transform: translateY(0) rotate(0deg);
        opacity: 0;
      }
      12% {
        opacity: .85;
      }
      85% {
        opacity: .7;
      }
      100% {
        transform: translateY(110vh) rotate(360deg);
        opacity: 0;
      }
    }

    .floating-reaction {
      position: fixed;
      bottom: -35px;
      z-index: 999;
      pointer-events: none;
      font-size: 25px;
      animation: floatingReactionUp 2.3s ease-out forwards;
    }

    @keyframes floatingReactionUp {
      0% {
        transform: translateY(0) scale(.6);
        opacity: 0;
      }
      20% {
        opacity: 1;
      }
      100% {
        transform: translateY(-85vh) scale(1.35) rotate(25deg);
        opacity: 0;
      }
    }

    .falling-confetti {
      position: fixed;
      top: -35px;
      z-index: 999;
      pointer-events: none;
      animation: cakeConfettiFall 3s ease-in forwards;
    }

    @keyframes cakeConfettiFall {
      0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
      }
      100% {
        transform: translateY(110vh) rotate(540deg);
        opacity: 0;
      }
    }
  `;

  document.head.appendChild(style);
}

addDynamicAnimationStyles();

/* 7. GIF FUNCTIONS */

function setBunnyGif(container, mood) {
  if (!container || !BUNNY_GIFS[mood]) return;

  container.innerHTML = "";

  const img = document.createElement("img");

  img.src = BUNNY_GIFS[mood];
  img.alt = mood + " bunny reaction";
  img.loading = "eager";

  img.onerror = function() {
    container.innerHTML = "";
    container.textContent =
      BUNNY_FALLBACKS[mood] || "🐰💗";
  };

  container.appendChild(img);
}

function catReaction(elementId, mood) {
  const container = document.getElementById(elementId);

  if (!container) return;

  setBunnyGif(container, mood);
}

/* GIF STAYS VISIBLE - NO AUTO REMOVAL */

function showPageGif(
  pageId,
  mood,
  anchorSelector = ".eyebrow"
) {
  const page = document.getElementById(pageId);

  if (!page) return;

  const anchor = page.querySelector(anchorSelector);

  if (!anchor || !anchor.parentNode) return;

  let wrapper = page.querySelector(".reaction-gif");

  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.className = "reaction-gif";
  }

  anchor.parentNode.insertBefore(wrapper, anchor);

  setBunnyGif(wrapper, mood);
}

/* 8. PAGE NAVIGATION */

const pages = document.querySelectorAll(".page");

let currentPage = "p1";

let fireworksTimer = null;

/* Clear all three fireworks layers */

function stopFireworks() {
  if (fireworksTimer) {
    clearInterval(fireworksTimer);
    fireworksTimer = null;
  }

  const layerIds = [
    "fireworksLayer",
    "mphilFireworksLayer",
    "mphilGiftFireworksLayer"
  ];

  layerIds.forEach(id => {
    const layer = document.getElementById(id);

    if (layer) {
      layer.innerHTML = "";
    }
  });
}

function showPage(pageId) {
  const target = document.getElementById(pageId);

  if (!target) {
    console.error("Page not found:", pageId);
    return;
  }

  stopFireworks();

  pages.forEach(page => page.classList.remove("active"));

  target.classList.add("active");

  currentPage = pageId;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  changePageSong(pageId);

  createPageAmbience(pageId);

  const pageGif = PAGE_GIFS[pageId];

  if (pageGif) {
    showPageGif(pageId, pageGif);
  }

  if (pageId === "pAge") {
    startFireworks("pAge", "fireworksLayer");
  }

  if (pageId === "pMphil") {
    startFireworks("pMphil", "mphilFireworksLayer");
  }

  if (pageId === "pMphilGift") {
    startFireworks("pMphilGift", "mphilGiftFireworksLayer");
  }
}

/* First page GIF and ambience */

if (PAGE_GIFS[currentPage]) {
  showPageGif(currentPage, PAGE_GIFS[currentPage]);
}

createPageAmbience(currentPage);

/* Navigation buttons */

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    const destination = button.getAttribute("data-next");

    showPage(destination);

    if (
      [
        "pMphilGift",
        "p5",
        "p7",
        "pReasons",
        "pPromise",
        "pCakeCut",
        "pWishes",
        "pTimeCapsule",
        "pForever"
      ].includes(destination)
    ) {
      createFloatingReaction("🎁");
      createFloatingReaction("💗");
    }
  });
});

/* 9. PAGE-SPECIFIC AMBIENCE */

function createPageAmbience(pageId) {
  const themes = {
    p1: ["💗", "🔮", "✨", "🌸"],
    pAge: ["🎀", "🌹", "✨", "💖"],
    p2: ["🎉", "🌸", "💗", "✨"],

    pMphil: ["🎓", "🏆", "💜", "✨", "🌟"],
    pMphilGift: ["🎓", "💛", "🌟", "🎉", "✨"],

    pLove: ["💗", "💕", "🥰", "🌷"],
    p3: ["🎁", "🎀", "✨", "💝"],
    p4: ["🌸", "🎀", "💗", "✨"],
    p5: ["🕯️", "✨", "🌷", "💗"],
    p7: ["💌", "🌹", "✨", "💗"],
    pReasons: ["🌷", "🦋", "💗", "✨"],
    pPromise: ["💙", "✨", "🌸", "💫"],
    pCakeCut: ["🎂", "🎉", "💗", "🎀"],
    pWishes: ["🌠", "✨", "🌸", "💖"],
    pTimeCapsule: ["⏳", "💌", "✨", "🌷"],
    pForever: ["💙", "🌹", "✨", "💖"],
    p8: ["💗", "🌸", "✨", "💙"]
  };

  const symbols = themes[pageId] || ["✨", "💗", "🌸"];

  for (let i = 0; i < 9; i++) {
    const piece = document.createElement("span");

    piece.className = "ambient-piece";

    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 1.8 + "s";
    piece.style.animationDuration = 4 + Math.random() * 3 + "s";
    piece.style.fontSize = 15 + Math.random() * 18 + "px";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 8000);
  }
}

/* 10. AGE + MPHIL PAGE FIREWORKS */

function createFireworkBurst(
  expectedPage = "pAge",
  layerId = "fireworksLayer"
) {
  const layer = document.getElementById(layerId);

  if (!layer || currentPage !== expectedPage) return;

  const burst = document.createElement("div");

  burst.className = "firework-burst";

  burst.style.left = (12 + Math.random() * 76) + "%";
  burst.style.top = (12 + Math.random() * 55) + "%";

  const hue = Math.floor(Math.random() * 360);

  burst.style.setProperty("--hue", hue);

  for (let i = 0; i < 18; i++) {
    const particle = document.createElement("i");

    const angle = i * 20;
    const distance = 35 + Math.random() * 55;

    particle.style.setProperty("--angle", angle + "deg");
    particle.style.setProperty("--distance", distance + "px");
    particle.style.setProperty("--hue", hue);

    burst.appendChild(particle);
  }

  layer.appendChild(burst);

  setTimeout(() => burst.remove(), 1900);
}

function startFireworks(
  expectedPage = "pAge",
  layerId = "fireworksLayer"
) {
  stopFireworks();

  if (currentPage !== expectedPage) return;

  createFireworkBurst(expectedPage, layerId);
  createFireworkBurst(expectedPage, layerId);

  fireworksTimer = setInterval(() => {
    if (currentPage !== expectedPage) {
      stopFireworks();
      return;
    }

    createFireworkBurst(expectedPage, layerId);

    if (Math.random() > 0.45) {
      setTimeout(() => {
        createFireworkBurst(expectedPage, layerId);
      }, 250);
    }
  }, 850);
}

/* 11. PASSWORD */

const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const passwordMessage = document.getElementById("passwordMessage");

function checkPassword() {
  if (!passwordInput || !unlockBtn || !passwordMessage) return;

  if (unlockBtn.disabled) return;

  const entered = passwordInput.value.trim();

  if (entered === SECRET_PASSWORD) {
    passwordMessage.textContent =
      "Password correct! Welcome ❤️";

    catReaction("passwordCat", "laughing");

    createFloatingReaction("💖");
    createFloatingReaction("🌸");

    unlockBtn.disabled = true;
    unlockBtn.textContent = "Unlocked ✓";

    setTimeout(() => {
      unlockBtn.disabled = false;
      unlockBtn.textContent = "Unlock My Surprise ✨";

      passwordInput.value = "";
      passwordMessage.textContent = "";

      showPage("pAge");
    }, 850);

  } else {
    passwordMessage.textContent =
      "Oops! Password sahi nahi hai. Dobara try karo ❤️";

    catReaction("passwordCat", "surprised");

    passwordInput.value = "";
    passwordInput.focus();
  }
}

if (unlockBtn) {
  unlockBtn.addEventListener("click", checkPassword);
}

if (passwordInput) {
  passwordInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      checkPassword();
    }
  });
}

/* 12. DO YOU LOVE ME */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const loveSticker = document.getElementById("loveSticker");
const loveMessage = document.getElementById("loveMessage");
const loveContinue = document.getElementById("loveContinue");
const sadScene = document.getElementById("sadScene");

let noClickCount = 0;

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    if (!loveSticker || !loveMessage || !loveContinue) return;

    const lovePage = document.getElementById("pLove");

    if (lovePage) {
      lovePage.classList.remove("sad-mode");
    }

    if (sadScene) {
      sadScene.classList.add("hidden");
    }

    loveSticker.textContent = "🥰💖";

    loveMessage.textContent =
      "Yayyy! Ye sun kar bohot khushi hui, meri jaan! ❤️";

    catReaction("loveCat", "blushing");

    createFloatingReaction("💗");
    createFloatingReaction("💕");
    createFloatingReaction("🌸");
    createFloatingReaction("💖");

    loveContinue.classList.remove("hidden");

    yesBtn.disabled = true;

    if (noBtn) {
      noBtn.disabled = true;
    }
  });
}

if (noBtn) {
  noBtn.addEventListener("click", () => {
    if (!loveSticker || !loveMessage) return;

    noClickCount++;

    const lovePage = document.getElementById("pLove");

    if (lovePage) {
      lovePage.classList.add("sad-mode");
    }

    if (sadScene) {
      sadScene.classList.remove("hidden");
    }

    loveSticker.textContent =
      noClickCount % 2 === 0 ? "😭💔" : "🥺☔";

    const messages = [
      "Awww! Ek baar phir soch lo, meri jaan? 🥺",
      "Itna bhi bura jawab? Bunny toh ro diya! 😭",
      "Dil ko chhoti si chot lagi hai... dobara socho! 🥺",
      "Bunny ki aankhon mein aansu aa gaye! 😭🐰"
    ];

    loveMessage.textContent =
      messages[(noClickCount - 1) % messages.length];

    catReaction("loveCat", "crying");

    createFloatingReaction("💧");
    createFloatingReaction("🥺");
  });
}

if (loveContinue) {
  loveContinue.addEventListener("click", () => {
    showPage("p3");
  });
}

/* 13. CANDLE */

let candleBlown = false;

const blowBtn = document.getElementById("blowBtn");
const candleVisual = document.getElementById("candleVisual");
const candleMessage = document.getElementById("candleMessage");

if (blowBtn) {
  blowBtn.addEventListener("click", function() {
    if (candleBlown) return;

    candleBlown = true;

    if (candleVisual) {
      candleVisual.classList.add("blown");
    }

    if (candleMessage) {
      candleMessage.textContent =
        "Yayyy! 🎉 Tumhari har achhi wish poori ho, meri jaan. Happy Birthday! ❤️";
    }

    this.textContent = "Wish Made! 💖";
    this.disabled = true;

    showPageGif(
      "p5",
      PAGE_GIFS.p5,
      ".glass-card .message"
    );

    createFloatingReaction("✨");
    createFloatingReaction("🌸");
    createFloatingReaction("💗");
    createFloatingReaction("🎀");
  });
}

/* 14. CAKE CUTTING */

let cakeCut = false;

const cutCakeBtn = document.getElementById("cutCakeBtn");
const cakeVisual = document.getElementById("cakeVisual");
const cakeMessage = document.getElementById("cakeMessage");

if (cutCakeBtn) {
  cutCakeBtn.addEventListener("click", function() {
    if (cakeCut) return;

    cakeCut = true;

    if (cakeVisual) {
      cakeVisual.classList.add("cut");
    }

    if (cakeMessage) {
      cakeMessage.textContent =
        "Cake cut ho gaya, meri jaan! 🎂 Happy Birthday, Nazia Sami! ❤️";
    }

    this.textContent = "Cake Cut! 🎉";
    this.disabled = true;

    showPageGif(
      "pCakeCut",
      PAGE_GIFS.pCakeCut,
      ".glass-card .message"
    );

    createCakeConfetti();

    createFloatingReaction("🥳");
    createFloatingReaction("💗");
    createFloatingReaction("🍰");
  });
}

function createCakeConfetti() {
  const symbols = ["✨", "💗", "🎉", "🌸", "⭐", "🎀"];

  for (let i = 0; i < 30; i++) {
    const piece = document.createElement("span");

    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.className = "falling-confetti";

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";
    piece.style.fontSize = 16 + Math.random() * 18 + "px";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4300);
  }
}

/* 15. TIME CAPSULE */

const openCapsuleBtn = document.getElementById("openCapsuleBtn");
const capsuleMessage = document.getElementById("capsuleMessage");

let capsuleOpened = false;

if (openCapsuleBtn) {
  openCapsuleBtn.addEventListener("click", () => {
    if (capsuleOpened) return;

    capsuleOpened = true;

    if (capsuleMessage) {
      capsuleMessage.classList.remove("hidden");

      capsuleMessage.textContent =
        "Capsule opened! Is din ko hamesha yaad rakhna. 💙";
    }

    openCapsuleBtn.textContent = "Time Capsule Opened ✓";
    openCapsuleBtn.disabled = true;

    createFloatingReaction("⏳");
    createFloatingReaction("💌");
    createFloatingReaction("✨");
    createFloatingReaction("💗");
  });
}
/* 16. FLOATING REACTIONS */

function createFloatingReaction(symbol) {
  const piece = document.createElement("span");

  piece.textContent = symbol;
  piece.className = "floating-reaction";

  piece.style.left = 40 + Math.random() * 20 + "vw";

  document.body.appendChild(piece);

  setTimeout(() => {
    piece.remove();
  }, 2300);
}

/* 17. MUSIC PANEL */

const musicToggle = document.getElementById("musicToggle");
const musicPanel = document.getElementById("musicPanel");
const musicClose = document.getElementById("musicClose");
const musicStatus = document.getElementById("musicStatus");
const musicRetry = document.getElementById("musicRetry");

/* Panel must start closed */

if (musicPanel) {
  musicPanel.classList.remove("open");
}

if (musicToggle) {
  musicToggle.textContent = "♫ MUSIC";
}

function openMusicPanel() {
  if (!musicPanel) return;

  musicPanel.classList.add("open");

  if (musicToggle) {
    musicToggle.textContent = "♫ PLAYER OPEN";
  }
}

function closeMusicPanel() {
  if (!musicPanel) return;

  musicPanel.classList.remove("open");

  if (musicToggle) {
    musicToggle.textContent = "♫ MUSIC";
  }

  /*
    Important:
    Player is NOT destroyed or paused here.
    Music continues in the background.
  */
}

if (musicToggle && musicPanel) {
  musicToggle.addEventListener("click", () => {
    if (musicPanel.classList.contains("open")) {
      closeMusicPanel();
    } else {
      openMusicPanel();
    }
  });
}

if (musicClose) {
  musicClose.addEventListener("click", closeMusicPanel);
}

/* 18. YOUTUBE PLAYER VARIABLES */

let youtubePlayer = null;
let youtubeReady = false;
let musicHasStarted = false;

let currentSongKey = null;
let loadedSongKey = null;

let youtubeApiLoading = false;
let playerCreationStarted = false;

let apiLoadTimer = null;
let retryTimer = null;

/* 19. MUSIC STATUS + RETRY BUTTON */

function setMusicStatus(message) {
  if (musicStatus) {
    musicStatus.textContent = message;
  }
}

function showMusicRetry() {
  if (!musicRetry) return;

  musicRetry.style.display = "inline-flex";
  musicRetry.disabled = false;
  musicRetry.textContent = "↻ Retry / Reload Music";
}

function hideMusicRetry() {
  if (!musicRetry) return;

  musicRetry.style.display = "none";
  musicRetry.disabled = false;
  musicRetry.textContent = "↻ Retry / Reload Music";
}

/* 20. LOAD YOUTUBE API */

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    youtubeApiLoading = false;
    createYouTubePlayer();
    return;
  }

  if (youtubeApiLoading) return;

  youtubeApiLoading = true;

  setMusicStatus("YouTube API load ho rahi hai...");

  window.onYouTubeIframeAPIReady = function() {
    youtubeApiLoading = false;

    if (apiLoadTimer) {
      clearTimeout(apiLoadTimer);
      apiLoadTimer = null;
    }

    createYouTubePlayer();
  };

  let existingScript = document.querySelector(
    'script[src="https://www.youtube.com/iframe_api"]'
  );

  if (!existingScript) {
    const apiScript = document.createElement("script");

    apiScript.src = "https://www.youtube.com/iframe_api";
    apiScript.async = true;

    apiScript.onerror = function() {
      youtubeApiLoading = false;

      setMusicStatus(
        "YouTube API load nahi ho saki. Retry button dabayein."
      );

      showMusicRetry();
    };

    document.head.appendChild(apiScript);
  }

  if (apiLoadTimer) {
    clearTimeout(apiLoadTimer);
  }

  apiLoadTimer = setTimeout(() => {
    if (!youtubeReady) {
      setMusicStatus(
        "Player load nahi hua. Internet check karke Retry dabayein."
      );

      youtubeApiLoading = false;

      showMusicRetry();
    }
  }, 18000);
}

/* 21. CREATE YOUTUBE PLAYER */

function createYouTubePlayer() {
  if (
    playerCreationStarted ||
    youtubePlayer ||
    !window.YT ||
    !window.YT.Player
  ) {
    return;
  }

  const playerContainer = document.getElementById("ytPlayer");

  if (!playerContainer) {
    setMusicStatus("YouTube player container nahi mila.");
    showMusicRetry();
    return;
  }

  playerCreationStarted = true;

  const initialSong =
    SONGS[PAGE_SONGS[currentPage]] || SONGS.sPassword;

  try {
    youtubePlayer = new YT.Player("ytPlayer", {
      width: "100%",
      height: "125",
      videoId: initialSong.id,

      playerVars: {
        autoplay: 0,
        controls: 1,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },

      events: {
        onReady: onYouTubeReady,
        onStateChange: onYouTubeStateChange,
        onError: onYouTubeError,
        onAutoplayBlocked: onAutoplayBlocked
      }
    });

    setMusicStatus("Player tayyar ho raha hai...");

  } catch (error) {
    playerCreationStarted = false;
    youtubePlayer = null;

    console.error("YouTube player creation error:", error);

    setMusicStatus(
      "Player create nahi ho saka. Retry button dabayein."
    );

    showMusicRetry();
  }
}

/* 22. PLAYER READY */

function onYouTubeReady() {
  youtubeReady = true;
  playerCreationStarted = true;

  if (apiLoadTimer) {
    clearTimeout(apiLoadTimer);
    apiLoadTimer = null;
  }

  hideMusicRetry();

  setMusicStatus(
    "Pehle YouTube ka Play button dabayein. 🎵"
  );

  /*
    Load the song for whichever page is currently active.
    This also handles page changes during player loading.
  */

  loadedSongKey = null;
  changePageSong(currentPage);
}

/* 23. CHANGE SONG WHEN PAGE CHANGES */

function changePageSong(pageId) {
  const songKey = PAGE_SONGS[pageId];

  if (!songKey) return;

  const song = SONGS[songKey];

  if (!song) {
    setMusicStatus("Is page ka song setting nahi mila.");
    return;
  }

  currentSongKey = songKey;

  if (!youtubeReady || !youtubePlayer) {
    setMusicStatus("Music player load ho raha hai...");
    return;
  }

  /* Avoid reloading the same song */

  if (loadedSongKey === songKey) {
    return;
  }

  const videoSettings = {
    videoId: song.id,
    startSeconds: Math.max(0, Number(song.start) || 0)
  };

  try {
    if (musicHasStarted) {
      youtubePlayer.loadVideoById(videoSettings);

      setMusicStatus("Naya page song load ho raha hai...");

    } else {
      youtubePlayer.cueVideoById(videoSettings);

      setMusicStatus(
        "Song ready hai. YouTube ka Play button dabayein."
      );
    }

    loadedSongKey = songKey;

  } catch (error) {
    console.error("Song change error:", error);

    setMusicStatus(
      "Song load nahi ho saka. Retry button dabayein."
    );

    showMusicRetry();
  }
}

/* 24. PLAYBACK STATUS */

function onYouTubeStateChange(event) {
  if (!window.YT || !event) return;

  const state = event.data;

  if (state === YT.PlayerState.PLAYING) {
    musicHasStarted = true;

    hideMusicRetry();

    setMusicStatus("♫ Music is playing");

  } else if (state === YT.PlayerState.PAUSED) {
    setMusicStatus("Music paused hai.");

  } else if (state === YT.PlayerState.ENDED) {
    setMusicStatus("Song poora khatam ho gaya. 🎵");

  } else if (state === YT.PlayerState.BUFFERING) {
    setMusicStatus("Song load ho raha hai...");

  } else if (state === YT.PlayerState.CUED) {
    setMusicStatus(
      "Song ready hai. Play button dabayein."
    );
  }
}

/* 25. AUTOPLAY BLOCKED */

function onAutoplayBlocked() {
  setMusicStatus(
    "Browser ne automatic playback roki hai. YouTube ka Play button dabayein."
  );
}

/* 26. YOUTUBE ERRORS */

function onYouTubeError(event) {
  const messages = {
    2: "Video ID mein problem hai.",
    5: "Video playback error. Dobara try karein.",
    100: "Ye video unavailable ya private ho sakti hai.",
    101: "Video owner ne embedding allow nahi ki.",
    150: "Video owner ne embedding allow nahi ki.",
    153: "Browser identification issue. Chrome mein page dobara open karein."
  };

  const message =
    messages[event.data] || "YouTube player error.";

  setMusicStatus(
    message + " (Error " + event.data + ")"
  );

  showMusicRetry();

  console.error(
    "YouTube player error:",
    event.data,
    currentSongKey
  );
}

/* 27. RETRY / RELOAD MUSIC */

function retryMusic() {
  if (!musicRetry || musicRetry.disabled) return;

  musicRetry.disabled = true;
  musicRetry.textContent = "Reloading...";

  setMusicStatus(
    "Music player dobara load ho raha hai..."
  );

  if (apiLoadTimer) {
    clearTimeout(apiLoadTimer);
    apiLoadTimer = null;
  }

  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }

  youtubeReady = false;
  playerCreationStarted = false;
  musicHasStarted = false;

  loadedSongKey = null;
  currentSongKey = null;

  if (youtubePlayer) {
    try {
      youtubePlayer.destroy();

    } catch (error) {
      console.warn("Old player cleanup:", error);
    }
  }

  youtubePlayer = null;

  /*
    Recreate the player container after destroying
    the old YouTube iframe.
  */

  const oldContainer = document.getElementById("ytPlayer");

  if (oldContainer) {
    const newContainer = document.createElement("div");

    newContainer.id = "ytPlayer";

    oldContainer.replaceWith(newContainer);
  }

  if (window.YT && window.YT.Player) {
    createYouTubePlayer();

  } else {
    youtubeApiLoading = false;

    const oldScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    if (oldScript) {
      oldScript.remove();
    }

    loadYouTubeAPI();
  }

  /*
    Re-enable Retry after a short delay.
    Player-ready and error callbacks also control visibility.
  */

  retryTimer = setTimeout(() => {
    if (musicRetry) {
      musicRetry.disabled = false;
      musicRetry.textContent = "↻ Retry / Reload Music";
    }
  }, 3000);
}

if (musicRetry) {
  musicRetry.addEventListener("click", retryMusic);
}

/* 28. START MUSIC API */

hideMusicRetry();

loadYouTubeAPI();

console.log(
  "Birthday Surprise Website Loaded Successfully ❤️"
);