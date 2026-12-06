const COPY = {
  tr: {
    role: "Software Engineer · C#/.NET, Go, C++, Python",
    meta: "Hacettepe '27 · Ankara",
    edgeLabel: "En büyük yetenek",
    edgeText:
      "Bilmediğim bir konu söyleyin — 2 günde çalışan proje çıkarır, 3. gün anlatacak hale gelirim.",
    claimLabel: "Not",
    claimText:
      "Görebileceğiniz en iyi ikinci adayım. Benden iyi bir kişi çıkabilir; iki kişi çıkmaz.",
    saveBtn: "Rehbere kaydet",
    copyBtn: "E-posta kopyala",
    copiedBtn: "Kopyalandı",
    copiedAnnounce: "rizgarozan7@gmail.com panoya kopyalandı",
    portfolioTitle: "Portföy",
    portfolioNote: "Seçili projeler ve teknik yazılar",
    cvTitle: "CV (PDF)",
    cvNote: "Tek sayfa, güncel özgeçmiş",
    linkedinTitle: "LinkedIn",
    linkedinNote: "Barko Elektronik staj ve iletişim",
    githubTitle: "GitHub",
    githubNote: "167 merged OSS PR · Nöbet, WaveBench, Lockstep",
    demosLabel: "Canlı demo",
    qrTitle: "Kartı paylaş",
    qrCloseLabel: "Kapat",
    langToggle: "EN",
    langAria: "Switch language to English",
  },
  en: {
    role: "Software Engineer · C#/.NET, Go, C++, Python",
    meta: "Hacettepe '27 · Ankara, TR",
    edgeLabel: "Core edge",
    edgeText:
      "Name a domain I don't know — working project in 2 days, ready to defend the architecture on day 3.",
    claimLabel: "Fair warning",
    claimText:
      "The second-best candidate you'll meet. One person might beat me; two won't.",
    saveBtn: "Save contact",
    copyBtn: "Copy email",
    copiedBtn: "Copied",
    copiedAnnounce: "rizgarozan7@gmail.com copied to clipboard",
    portfolioTitle: "Portfolio",
    portfolioNote: "Selected projects and engineering notes",
    cvTitle: "CV (PDF)",
    cvNote: "One-page resume",
    linkedinTitle: "LinkedIn",
    linkedinNote: "Barko Elektronik internship and messages",
    githubTitle: "GitHub",
    githubNote: "167 merged OSS PRs · Nöbet, WaveBench, Lockstep",
    demosLabel: "Live demos",
    qrTitle: "Share card",
    qrCloseLabel: "Close",
    langToggle: "TR",
    langAria: "Dili Türkçeye çevir",
  },
};

const EMAIL = "rizgarozan7@gmail.com";
const cardEl = document.getElementById("card-pass");
const langBtn = document.getElementById("btn-lang");
const copyBtn = document.getElementById("btn-copy-email");
const copyLabel = document.getElementById("copy-email-label");
const liveStatus = document.getElementById("live-status");
const qrBtn = document.getElementById("btn-qr");
const qrDialog = document.getElementById("qr-dialog");
const qrClose = document.getElementById("btn-qr-close");

let currentLang = detectInitialLang();
let copyResetTimer = null;

function detectInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "tr") return param;
  try {
    const saved = window.localStorage.getItem("card-lang");
    if (saved === "en" || saved === "tr") return saved;
  } catch {
    // Ignore storage restriction
  }
  return "tr";
}

function applyLang(lang) {
  currentLang = lang;
  const t = COPY[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && key in t) {
      el.textContent = t[key];
    }
  });

  langBtn.textContent = t.langToggle;
  langBtn.setAttribute("aria-label", t.langAria);
  qrClose.setAttribute("aria-label", t.qrCloseLabel);

  if (copyBtn.dataset.copied === "true") {
    copyLabel.textContent = t.copiedBtn;
  } else {
    copyLabel.textContent = t.copyBtn;
  }
}

langBtn.addEventListener("click", () => {
  const next = currentLang === "tr" ? "en" : "tr";
  try {
    window.localStorage.setItem("card-lang", next);
  } catch {
    // Ignore storage restriction
  }
  applyLang(next);
});

async function copyEmail() {
  let ok = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      ok = false;
    }
  }
  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
  }

  if (ok) {
    const t = COPY[currentLang];
    copyBtn.dataset.copied = "true";
    copyLabel.textContent = t.copiedBtn;
    liveStatus.textContent = t.copiedAnnounce;
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      copyBtn.dataset.copied = "false";
      copyLabel.textContent = COPY[currentLang].copyBtn;
    }, 2200);
  } else {
    window.location.href = `mailto:${EMAIL}`;
  }
}

copyBtn.addEventListener("click", copyEmail);

qrBtn.addEventListener("click", () => {
  if (typeof qrDialog.showModal === "function") {
    qrDialog.showModal();
  }
});

qrClose.addEventListener("click", () => qrDialog.close());

qrDialog.addEventListener("click", (event) => {
  if (event.target === qrDialog) {
    qrDialog.close();
  }
});

// Subtle brushed-metal specular light tracking
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && cardEl) {
  cardEl.addEventListener("pointermove", (e) => {
    const rect = cardEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardEl.style.setProperty("--mx", `${x.toFixed(1)}%`);
    cardEl.style.setProperty("--my", `${y.toFixed(1)}%`);
    cardEl.style.setProperty("--sheen-opacity", "1");
  });

  cardEl.addEventListener("pointerleave", () => {
    cardEl.style.setProperty("--sheen-opacity", "0");
  });
}

applyLang(currentLang);
