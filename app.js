const $ = (id) => document.getElementById(id);

const STORAGE = {
  tasks: "lifeos_v2_tasks",
  habits: "lifeos_v2_habits",
  dhikr: "lifeos_v2_dhikr",
  xp: "lifeos_v2_xp",
  language: "lifeos_v2_language"
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

let tasks = readStorage(STORAGE.tasks, []);
let habits = readStorage(STORAGE.habits, []);
let dhikr = readStorage(STORAGE.dhikr, {
  morning: 0,
  evening: 0
});
let xp = readStorage(STORAGE.xp, 0);
let language = readStorage(STORAGE.language, "ar");

if (!Array.isArray(tasks)) tasks = [];
if (!Array.isArray(habits)) habits = [];
if (!dhikr || typeof dhikr !== "object") {
  dhikr = { morning: 0, evening: 0 };
}
if (typeof xp !== "number") xp = 0;

const translations = {
  ar: {
    navHome: "الرئيسية",
    navTasks: "مهامي",
    navHabits: "عاداتي",
    navDhikr: "أذكاري",
    navFocus: "تركيزي",
    welcomeEyebrow: "مساحتك الصغيرة للراحة والإنجاز",
    hello: "أهلًا يا جميلة",
    welcomeText: "خذي يومك خطوة بخطوة. مش مطلوب منك تكوني مثالية، بس استمري.",
    startDay: "ابدئي يومك",
    level: "المستوى",
    totalXP: "نقاطك",
    tasksDone: "مهام مكتملة",
    littleProgress: "إنجازاتك الصغيرة",
    dailyProgress: "تقدم اليوم",
    progressMessage: "كل خطوة صغيرة بتفرق، كمّلي بلطف مع نفسك.",
    makeItHappen: "خطوة بخطوة",
    myTasks: "قائمة مهامي",
    taskPlaceholder: "اكتبي مهمة جديدة...",
    emptyTasks: "ما في مهام لسه، أضيفي أول مهمة ♡",
    smallSteps: "عادات تصنع فرقًا",
    myHabits: "عاداتي اليومية",
    habitPlaceholder: "أضيفي عادة جديدة...",
    peacefulHeart: "طمأنينة لقلبك",
    myDhikr: "مساحة الأذكار",
    morningDhikr: "أذكار الصباح",
    eveningDhikr: "أذكار المساء",
    dhikrNote: "خذي وقتك، واذكري الله بقلب حاضر ♡",
    deepBreath: "نَفَس هادئ وإنجاز",
    focusTime: "وقت التركيز",
    minutesFocus: "دقيقة تركيز",
    start: "ابدئي",
    pause: "إيقاف مؤقت",
    reset: "إعادة",
    focusMessage: "اختاري مهمة واحدة وامنحيها تركيزك.",
    focusDone: "أحسنتِ! انتهت جلسة التركيز، خذي استراحة صغيرة ♡",
    footerText: "صُنعت بحب، ليوم ألطف وحياة أهدأ",
    taskAdded: "تمت إضافة المهمة ♡",
    habitAdded: "تمت إضافة العادة ♡",
    taskDone: "رائعة! كسبتِ 10 نقاط ⭐",
    taskUndone: "تم إلغاء إنجاز المهمة",
    deleted: "تم الحذف",
    morningDone: "أذكار الصباح مكتملة، تقبل الله ♡",
    eveningDone: "أذكار المساء مكتملة، تقبل الله ♡",
    musicOn: "الموسيقى تعمل ♫",
    musicOff: "تم إيقاف الموسيقى",
    musicHint: "اضغطي مرة أخرى للتشغيل",
    quotes: [
      "أنتِ تستحقين حياة مليئة بالطمأنينة والإنجاز.",
      "لا تقارني بدايتك بمنتصف طريق شخص آخر.",
      "القليل المستمر أجمل من الكثير المنقطع.",
      "كوني لطيفة مع نفسك، أنتِ تتعلمين وتنموين.",
      "كل يوم جديد فرصة صغيرة لبداية أجمل."
    ],
    dateLocale: "ar"
  },
  en: {
    navHome: "Home",
    navTasks: "My Tasks",
    navHabits: "Habits",
    navDhikr: "Dhikr",
    navFocus: "Focus",
    welcomeEyebrow: "Your little space for peace and progress",
    hello: "Hello, lovely",
    welcomeText: "Take your day one step at a time. You don't have to be perfect. Just keep going.",
    startDay: "Start your day",
    level: "Level",
    totalXP: "Your points",
    tasksDone: "Tasks completed",
    littleProgress: "Your little wins",
    dailyProgress: "Daily progress",
    progressMessage: "Every little step matters. Be gentle with yourself.",
    makeItHappen: "One step at a time",
    myTasks: "My Tasks",
    taskPlaceholder: "Write a new task...",
    emptyTasks: "No tasks yet. Add your first one ♡",
    smallSteps: "Small steps, big changes",
    myHabits: "Daily Habits",
    habitPlaceholder: "Add a new habit...",
    peacefulHeart: "Peace for your heart",
    myDhikr: "Dhikr Corner",
    morningDhikr: "Morning Dhikr",
    eveningDhikr: "Evening Dhikr",
    dhikrNote: "Take your time and remember Allah with a present heart ♡",
    deepBreath: "Breathe, focus, grow",
    focusTime: "Focus Time",
    minutesFocus: "minutes of focus",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    focusMessage: "Choose one task and give it your attention.",
    focusDone: "Well done! Your focus session is complete. Take a little break ♡",
    footerText: "Made with love, for a softer and calmer day",
    taskAdded: "Task added ♡",
    habitAdded: "Habit added ♡",
    taskDone: "Amazing! You earned 10 points ⭐",
    taskUndone: "Task marked as incomplete",
    deleted: "Deleted",
    morningDone: "Morning Dhikr completed. May Allah accept it ♡",
    eveningDone: "Evening Dhikr completed. May Allah accept it ♡",
    musicOn: "Music is playing ♫",
    musicOff: "Music stopped",
    musicHint: "Press again to play",
    quotes: [
      "You deserve a life full of peace and little victories.",
      "Don't compare your beginning to someone else's middle.",
      "Small consistent steps are better than occasional big ones.",
      "Be kind to yourself. You are learning and growing.",
      "Every new day is a little chance for a fresh start."
    ],
    dateLocale: "en"
  }
};

const t = (key) => translations[language][key] || key;

function saveAll() {
  localStorage.setItem(STORAGE.tasks, JSON.stringify(tasks));
  localStorage.setItem(STORAGE.habits, JSON.stringify(habits));
  localStorage.setItem(STORAGE.dhikr, JSON.stringify(dhikr));
  localStorage.setItem(STORAGE.xp, JSON.stringify(xp));
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function updateDate() {
  const now = new Date();
  const locale = language === "ar" ? "ar" : "en";
  const date = now.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  $("todayDate").textContent = date;
  $("welcomeDate").textContent = date;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";
  $("languageBtn").textContent = language === "ar" ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (t(key)) element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  $("timerStart").textContent = timerRunning ? t("pause") : t("start");
  updateDate();
  updateQuote();
  renderTasks();
  renderHabits();
  updateDhikr();
  updateStats();
}

$("languageBtn").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  localStorage.setItem(STORAGE.language, language);
  applyLanguage();
});

function renderTasks() {
  const list = $("taskList");
  list.innerHTML = "";

  $("emptyTasks").style.display = tasks.length ? "none" : "block";

  tasks.forEach((task) => {
    const item = document.createElement("div");
    item.className = `task-item${task.done ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.done);

    checkbox.addEventListener("change", () => {
      const wasDone = Boolean(task.done);
      const nowDone = checkbox.checked;

      if (wasDone !== nowDone) {
        xp = Math.max(0, xp + (nowDone ? 10 : -10));
      }

      task.done = nowDone;

      saveAll();
      renderTasks();
      updateStats();

      if (task.done) showToast(t("taskDone"));
      else showToast(t("taskUndone"));
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete task");

    remove.addEventListener("click", () => {
      if (task.done) xp = Math.max(0, xp - 10);

      tasks = tasks.filter((entry) => entry.id !== task.id);

      saveAll();
      renderTasks();
      updateStats();
      showToast(t("deleted"));
    });

    item.append(checkbox, text, remove);
    list.appendChild(item);
  });
}

$("taskForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = $("taskInput").value.trim();
  if (!value) return;

  tasks.unshift({
    id: Date.now(),
    text: value,
    done: false
  });

  $("taskInput").value = "";
  saveAll();
  renderTasks();
  updateStats();
  showToast(t("taskAdded"));
});

function renderHabits() {
  const list = $("habitList");
  list.innerHTML = "";

  habits.forEach((habit) => {
    const item = document.createElement("div");
    item.className = "habit-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(habit.done);

    checkbox.addEventListener("change", () => {
      habit.done = checkbox.checked;
      saveAll();
      renderHabits();
      updateStats();
    });

    const text = document.createElement("span");
    text.textContent = habit.text;

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete habit");
    remove.addEventListener("click", () => {
      habits = habits.filter((entry) => entry.id !== habit.id);
      saveAll();
      renderHabits();
      updateStats();
      showToast(t("deleted"));
    });

    item.append(checkbox, text, remove);
    list.appendChild(item);
  });
}

$("habitForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = $("habitInput").value.trim();
  if (!value) return;

  habits.push({
    id: Date.now(),
    text: value,
    done: false
  });

  $("habitInput").value = "";
  saveAll();
  renderHabits();
  updateStats();
  showToast(t("habitAdded"));
});

function updateStats() {
  const completedTasks = tasks.filter((task) => task.done).length;
  const total = tasks.length;
  const percent = total ? Math.round((completedTasks / total) * 100) : 0;
  const level = Math.floor(xp / 100) + 1;

  $("levelValue").textContent = level;
  $("xpValue").textContent = `${xp} XP`;
  $("doneValue").textContent = completedTasks;
  $("progressPercent").textContent = `${percent}%`;
  $("progressBar").style.width = `${percent}%`;
}

function updateDhikr() {
  dhikr.morning = Math.max(0, Math.min(10, Number(dhikr.morning) || 0));
  dhikr.evening = Math.max(0, Math.min(10, Number(dhikr.evening) || 0));

  $("morningCount").textContent = dhikr.morning;
  $("eveningCount").textContent = dhikr.evening;

  saveAll();
}

function changeDhikr(type, amount) {
  dhikr[type] = Math.max(0, Math.min(10, dhikr[type] + amount));
  updateDhikr();

  if (dhikr[type] === 10) {
    showToast(type === "morning" ? t("morningDone") : t("eveningDone"));
  }
}

$("morningPlus").addEventListener("click", () => changeDhikr("morning", 1));
$("morningMinus").addEventListener("click", () => changeDhikr("morning", -1));
$("eveningPlus").addEventListener("click", () => changeDhikr("evening", 1));
$("eveningMinus").addEventListener("click", () => changeDhikr("evening", -1));

let timerSeconds = 25 * 60;
let timerRunning = false;
let timerInterval = null;

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  $("timerDisplay").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    $("timerStart").textContent = t("start");
    return;
  }

  if (timerSeconds <= 0) timerSeconds = 25 * 60;

  timerRunning = true;
  $("timerStart").textContent = t("pause");

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerDisplay();

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      $("timerStart").textContent = t("start");
      showToast(t("focusDone"));
    }
  }, 1000);
}

$("timerStart").addEventListener("click", startTimer);

$("timerReset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = 25 * 60;
  $("timerStart").textContent = t("start");
  updateTimerDisplay();
});

const quoteIndex = new Date().getDate() % translations.ar.quotes.length;

function updateQuote() {
  $("dailyQuote").textContent = t("quotes")[quoteIndex];
}

/* Soft offline background music */
let audioContext = null;
let masterGain = null;
let musicNodes = [];
let musicRunning = false;
let musicTimer = null;
let musicStep = 0;

const melody = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23];

function playSoftNote(frequency, startTime, duration) {
  if (!audioContext || !masterGain) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.045, startTime + 0.12);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(masterGain);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
  musicNodes.push(oscillator);
}

async function startMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    showToast("Audio is not supported in this browser");
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.35;
    masterGain.connect(audioContext.destination);
  }

  await audioContext.resume();
  musicRunning = true;
  $("musicBtn").textContent = "♫";

  const playNext = () => {
    if (!musicRunning) return;
    const frequency = melody[musicStep % melody.length];
    const now = audioContext.currentTime;
    playSoftNote(frequency, now, 1.7);
    if (musicStep % 2 === 0) {
      playSoftNote(frequency / 2, now + 0.04, 2.2);
    }
    musicStep++;
  };

  playNext();
  musicTimer = setInterval(playNext, 1500);
  showToast(t("musicOn"));
}

function stopMusic() {
  musicRunning = false;
  clearInterval(musicTimer);
  $("musicBtn").textContent = "♫";
  showToast(t("musicOff"));
}

$("musicBtn").addEventListener("click", async () => {
  if (musicRunning) {
    stopMusic();
  } else {
    await startMusic();
  }
});

/* Light and Dark Theme */
const THEME_KEY = "lifeos_theme";

function applyTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  const isDark = savedTheme === "dark";

  document.body.classList.toggle("dark-theme", isDark);
  $("themeBtn").textContent = isDark ? "☀️" : "🌙";
  $("themeBtn").title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
}

$("themeBtn").addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark-theme");
  localStorage.setItem(THEME_KEY, isDark ? "light" : "dark");
  applyTheme();
});

// Soft UI click sound
let clickAudioContext;

function playClickSound() {
  try {
    clickAudioContext ??= new (window.AudioContext || window.webkitAudioContext)();

    if (clickAudioContext.state === "suspended") {
      clickAudioContext.resume();
    }

    const oscillator = clickAudioContext.createOscillator();
    const gain = clickAudioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, clickAudioContext.currentTime);

    gain.gain.setValueAtTime(0.035, clickAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      clickAudioContext.currentTime + 0.07
    );

    oscillator.connect(gain);
    gain.connect(clickAudioContext.destination);

    oscillator.start();
    oscillator.stop(clickAudioContext.currentTime + 0.08);
  } catch (error) {
    console.log("Click sound unavailable");
  }
}

document.addEventListener("click", (event) => {
  if (event.target.closest("button, .navigation a, .primary-btn, .secondary-btn")) {
    playClickSound();
  }
});



/* Start the app */
function init() {
  applyLanguage();
  applyTheme();
  updateTimerDisplay();
  updateStats();
  updateDhikr();
}

init();

/* LifeOS Smart Mascot */

(() => {
  const bubble = document.getElementById("mascotBubble");
  const done = document.getElementById("doneValue");
  const mascot = document.querySelector(".lifeos-side-mascot img");

  if (!bubble || !done) return;

 
const messages = {
  ar: {
    morning: [
      "صباحك ورد يا جميلة 🌷",
      "يوم جديد وأحلام جديدة 💗",
      "قومي نبدأ يومنا بطاقة حلوة ✨",
      "ربنا يجعل يومك مليان خير وبركة 🌸",
      "ابتسمي، اليوم إلك ♡"
    ],
    afternoon: [
      "كيف يومك لحد الآن؟ 💗",
      "خدي نفس عميق وكمّلي براحتك 🌸",
      "كل خطوة صغيرة إلها قيمة ♡",
      "شربتي مي اليوم يا حلوة؟ 💧",
      "لسه في وقت نعمل أشياء حلوة ✨",
      "إنتِ عم تعملي أحسن ما عندك، وهذا بكفي 💕"
    ],
    evening: [
      "مساء الهدوء والراحة 🌙",
      "فخورة بكل خطوة عملتيها اليوم ♡",
      "لا تنسي تعطي نفسك وقت للراحة 💕",
      "كيف كان يومك يا قمر؟ 🌷",
      "حتى لو كان يومك صعب، إنتِ قوية 💗"
    ],
    focus: [
      "يلا نركز شوي، أنا معك ✨",
      "مهمة واحدة، خطوة واحدة ♡",
      "إنتِ قدها يا جميلة 💪",
      "خلينا ننجز شغلة صغيرة سوا 🌸"
    ],
    success: [
      "يا سلام! فخورة فيكِ 💗",
      "إنجاز جديد! إنتِ رائعة 🌸",
      "شوفي قديش عم تتقدمي! ✨",
      "بطلة! كمّلي يا قمر 🥰",
      "كل إنجاز إلك بستاهل الاحتفال 🎉"
    ]
  },
  en: {
    morning: [
      "Good morning, lovely! 🌷",
      "A new day, new dreams 💗",
      "Let's start today with positive energy ✨",
      "May your day be full of blessings 🌸",
      "Smile, today is yours ♡"
    ],
    afternoon: [
      "How is your day going? 💗",
      "Take a breath and go gently 🌸",
      "Every little step matters ♡",
      "Have you had some water today? 💧",
      "There's still time for lovely things ✨",
      "You're doing your best, and that's enough 💕"
    ],
    evening: [
      "Wishing you a peaceful evening 🌙",
      "I'm proud of your progress ♡",
      "Remember to rest and care for yourself 💕",
      "How was your day, sunshine? 🌷",
      "Even after a hard day, you're still strong 💗"
    ],
    focus: [
      "Let's focus together ✨",
      "One task, one little step ♡",
      "You've got this, lovely 💪",
      "Let's get one little thing done 🌸"
    ],
    success: [
      "Amazing! I'm proud of you 💗",
      "Another little achievement! 🌸",
      "Look how far you're going! ✨",
      "You're a superstar! 🥰",
      "Every achievement deserves a celebration 🎉"
    ]
  }
};


  function getLang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }

  function getTimePeriod() {
    const hour = new Date().getHours();

    if (hour < 12) return "morning";
    if (hour < 18) return "afternoon";
    return "evening";
  }

  function showMessage(type) {
    const lang = getLang();
    const list = messages[lang][type];
    const message = list[Math.floor(Math.random() * list.length)];

    bubble.textContent = message;
    bubble.style.animation = "none";
    void bubble.offsetWidth;
    bubble.style.animation = "bubbleAppear 0.5s ease";
  }

  // Greeting based on local time
  showMessage(getTimePeriod());

  // Encourage when task count changes
  let previousDone = done.textContent.trim();

  new MutationObserver(() => {
    const currentDone = done.textContent.trim();

    if (currentDone !== previousDone) {
      previousDone = currentDone;
      showMessage("success");
    }
  }).observe(done, {
    childList: true,
    characterData: true,
    subtree: true
  });

  // Click the mascot for a friendly message
  if (mascot) {
    mascot.style.pointerEvents = "auto";
    mascot.style.cursor = "pointer";

    mascot.addEventListener("click", () => {
      showMessage("focus");
    });
  }

  // Update greeting when language changes
  new MutationObserver(() => {
    showMessage(getTimePeriod());
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

})();