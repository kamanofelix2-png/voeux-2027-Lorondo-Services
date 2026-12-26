const translations = {
  fr: {
    tagline: "L’assurance pour tous vos services", season: "En cette période de fêtes",
    headline: "Joyeuses fêtes !",
    message: "Pour Noël et les fêtes de fin d’année, Lorondo Services vous souhaite des moments remplis de joie, de douceur et de partage.",
    newYear: "Que la nouvelle année 2027 vous apporte de belles réussites, de nouvelles opportunités et de précieux moments de joie.",
    signature: "Avec toute notre gratitude,", closing: "Merci pour votre confiance. Au plaisir de vous accompagner en 2027.",
    countdownTitle: "Compte à rebours jusqu’à la fin de l’année",
    countdownDays: "jours", countdownHours: "heures", countdownMinutes: "minutes", countdownSeconds: "secondes",
    timezoneLabel: "Fuseau horaire", countdownYearLabel: "fin de",
    language: "Choisir la langue", share: "Partager", copied: "Lien copié !", footer: "Tous nos vœux pour les fêtes et la nouvelle année.",
    title: "Joyeuses fêtes & Bonne année 2027 — Lorondo Services",
    newYearGreeting: {
      season: "Une nouvelle année commence", headline: "Bonne année 2027 !",
      message: "Lorondo Services vous souhaite une merveilleuse année 2027, remplie de bonheur, de santé, de paix et de belles réussites.",
      newYear: "Que cette nouvelle année vous apporte de nouvelles opportunités et de précieux moments de joie à partager.",
      title: "Bonne année 2027 — Lorondo Services"
    }
  },
  en: {
    tagline: "Insurance for all your services", season: "During this festive season",
    headline: "Happy Holidays!",
    message: "For Christmas and the holiday season, Lorondo Services wishes you moments full of joy, warmth and togetherness.",
    newYear: "May 2027 bring you great achievements, new opportunities and many precious moments of joy.",
    signature: "With our heartfelt appreciation,", closing: "Thank you for your trust. We look forward to supporting you in 2027.",
    countdownTitle: "Countdown to the end of the year",
    countdownDays: "days", countdownHours: "hours", countdownMinutes: "minutes", countdownSeconds: "seconds",
    timezoneLabel: "Time zone", countdownYearLabel: "end of",
    language: "Choose language", share: "Share", copied: "Link copied!", footer: "Warmest wishes for the festive season and the New Year.",
    title: "Happy Holidays & Happy New Year 2027 — Lorondo Services",
    newYearGreeting: {
      season: "A new year begins", headline: "Happy New Year 2027!",
      message: "Lorondo Services wishes you a wonderful 2027, filled with happiness, good health, peace and success.",
      newYear: "May this new year bring you new opportunities and precious moments of joy to share.",
      title: "Happy New Year 2027 — Lorondo Services"
    }
  },
  ro: {
    tagline: "Asigurarea pentru toate serviciile dumneavoastră", season: "În această perioadă de sărbătoare",
    headline: "Sărbători fericite!",
    message: "De Crăciun și de sărbătorile de sfârșit de an, Lorondo Services vă dorește momente pline de bucurie, căldură și clipe frumoase alături de cei dragi.",
    newYear: "Fie ca anul 2027 să vă aducă realizări frumoase, noi oportunități și multe momente prețioase de bucurie.",
    signature: "Cu întreaga noastră recunoștință,", closing: "Vă mulțumim pentru încredere. Ne bucurăm să vă fim alături și în 2027.",
    countdownTitle: "Numărătoare inversă până la sfârșitul anului",
    countdownDays: "zile", countdownHours: "ore", countdownMinutes: "minute", countdownSeconds: "secunde",
    timezoneLabel: "Fus orar", countdownYearLabel: "sfârșitul anului",
    language: "Alegeți limba", share: "Distribuie", copied: "Link copiat!", footer: "Cele mai calde urări de sărbători și pentru Noul An.",
    title: "Sărbători fericite și La mulți ani 2027 — Lorondo Services",
    newYearGreeting: {
      season: "Începe un nou an", headline: "La mulți ani 2027!",
      message: "Lorondo Services vă dorește un an 2027 minunat, plin de fericire, sănătate, pace și realizări frumoase.",
      newYear: "Fie ca noul an să vă aducă noi oportunități și momente prețioase de bucurie alături de cei dragi.",
      title: "La mulți ani 2027 — Lorondo Services"
    }
  }
};

const languageSelect = document.getElementById("language");
const toast = document.getElementById("toast");
// Midnight on 31 December 2026 in Bucharest (UTC+2).
const newYearGreetingStart = Date.parse("2026-12-30T22:00:00Z");

function currentDictionary(lang) {
  const dictionary = translations[lang];
  return Date.now() >= newYearGreetingStart
    ? { ...dictionary, ...dictionary.newYearGreeting }
    : dictionary;
}

function setLanguage(lang) {
  if (!Object.hasOwn(translations, lang)) lang = "fr";
  const dictionary = currentDictionary(lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = dictionary[element.dataset.i18n];
  });
  languageSelect.value = lang;
  document.title = dictionary.title;
  document.getElementById("holidayIcon").textContent = Date.now() >= newYearGreetingStart ? "🎉" : "🎄";
  try { localStorage.setItem("lorondo-language", lang); } catch (_) {}
}

languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

document.getElementById("shareButton").addEventListener("click", async () => {
  const dictionary = currentDictionary(languageSelect.value);
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text: dictionary.message + " " + dictionary.newYear, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(url);
      showToast(dictionary.copied);
      return;
    } catch (_) {}
  }
  showToast(url);
});

const snowContainer = document.getElementById("snow");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const symbols = ["❄", "❅", "❆", "•", "✧", "✦"];
  for (let i = 0; i < 64; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${7 + Math.random() * 13}px`;
    flake.style.animationDuration = `${9 + Math.random() * 15}s`;
    flake.style.animationDelay = `${-Math.random() * 20}s`;
    flake.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
    snowContainer.appendChild(flake);
  }
}

let savedLanguage = "fr";
try { savedLanguage = localStorage.getItem("lorondo-language") || "fr"; } catch (_) {}
setLanguage(savedLanguage);

function scheduleNewYearGreeting() {
  const remaining = newYearGreetingStart - Date.now();
  if (remaining <= 0) {
    setLanguage(languageSelect.value);
    return;
  }
  window.setTimeout(scheduleNewYearGreeting, Math.min(remaining, 2147483647));
}

scheduleNewYearGreeting();
const countdownTimezone = document.getElementById("countdownTimezone");
countdownTimezone.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "local";

function updateCountdown() {
  const now = new Date();
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const remaining = Math.max(0, newYear.getTime() - now.getTime());
  const seconds = Math.floor(remaining / 1000);
  document.getElementById("countdownDaysValue").textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  document.getElementById("countdownHoursValue").textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  document.getElementById("countdownMinutesValue").textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  document.getElementById("countdownSecondsValue").textContent = String(seconds % 60).padStart(2, "0");
  document.getElementById("countdownYear").textContent = String(newYear.getFullYear());
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    setLanguage(languageSelect.value);
    updateCountdown();
  }
});
