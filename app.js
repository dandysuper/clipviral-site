/* ==========================================================================
   Clicked 5.1 (rulebook edition, signal-blue accent)
   Bilingual EN/RU, Theme Sync, html.fw Guard, Staged Goo Nav, 20-Card Bento,
   12-Col Engine Goo Grid, WebGL Rays, and Three.js r186 3D tape-mark icon
   ========================================================================== */

import { ICONS } from "./icons.js";
import { initHeroRays } from "./rays.js";

const APK_URL = "https://github.com/dandysuper/clicked-android/releases/download/v5.1.0/clicked-android-5.1.0.apk";
const PRO_BOT_URL = "https://t.me/viralclibot";
const APK_SHA256 = "8e467e5525ee619528e535a1056ee786e1a88f965ae1e4e5ab3942418697d802";

const docEl = document.documentElement;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --------------------------------------------------------------------------
// 1. Bilingual Copy Dictionary (EN + RU, declarative sentence-case voice)
// --------------------------------------------------------------------------
const COPY = {
  en: {
    skip: "Skip to content",
    themeLabel: "Theme",
    langLabel: "Language",
    navFeatures: "Features",
    navEngine: "Engine",
    navPricing: "Pricing",
    lead: "Clip studio + AI code workspace, right on Android.",
    heroBtn: "Download",
    heroCodeBtn: "Check releases",
    featTitle: "What's inside",
    showAll: "Show all 20",
    collapse: "Collapse",
    engineTitle: "Engine & Pro",
    engineLead: "Built to cut, caption, code, and post straight from your phone.",
    abTitle: "What the engine handles",
    howTitle: "How to install",
    pricingTitle: "Clicked Pro",
    pricingText:
      "Sign in with Google for free daily clips, agent runs and chat messages, or unlock everything with a card or @CryptoBot (USDT, TON, USDC): unlimited AI clips, Clicked AI cloud models, background agents, 720p. $1.69 weekly, $4.29 monthly, $12.99 lifetime.",
    modelsTitle: "Scripts and models",
    modelsText:
      "Clicked AI cloud models work with no keys. Script your edits in the built-in JavaScript VM, or bring Gemini and any OpenAI-compatible endpoint.",
    codeNote: "// Clicked VM · sandboxed JavaScript",
    dlTitle: "Android 8.0+",
    dlOpt0: "APK v5.1.0",
    dlOpt1: "Pro Bot",
    dlCta0: "Download clicked-android-5.1.0.apk",
    dlCta1: "Open @viralclibot",
    copySha: "Copy SHA-256",
    copiedSha: "Copied",
    features: [
      { icon: "codeagent", title: "Agentic AI coder", body: "Plans, edits and tests your project, even with the app closed." },
      { icon: "aichat", title: "AI chat agent", body: "A dedicated chat tab that answers, writes and runs code for you." },
      { icon: "vm", title: "JavaScript VM", body: "Run scripts on the phone in a locked-down sandbox." },
      { icon: "heatmap", title: "YouTube heatmaps", body: "Finds Most Replayed spikes automatically." },
      { icon: "gpu", title: "On-device GPU", body: "Media3 hardware rendering with no cloud queue." },
      { icon: "karaoke", title: "Karaoke captions", body: "Word-by-word pop synced to speech, in English, Russian, Hindi, Tamil and more." },
      { icon: "live", title: "Live capture", body: "Clip YouTube Live and .m3u8 streams in real time." },
      { icon: "instant", title: "Instant Cut", body: "Zero re-encode audio pass when speed stays 1.0x." },
      { icon: "sponsor", title: "SponsorBlock skip", body: "Drops sponsor reads before scoring moments." },
      { icon: "score", title: "Viral score", body: "Breaks each clip into hook, retention, shareability." },
      { icon: "vision", title: "Clicked AI cloud", body: "Hosted vision and code models, no keys required." },
      { icon: "apikey", title: "Own API keys", body: "Connect Gemini or any OpenAI-compatible endpoint." },
      { icon: "fallback", title: "Auto fallback", body: "Switches AI providers quietly if one hits limits." },
      { icon: "presets", title: "Creator presets", body: "Hormozi Reel, Anti-Copyright Max, Clean Original." },
      { icon: "styles", title: "Four caption styles", body: "Karaoke Pop, Dark Pill, Bold Outline, Neon Glow." },
      { icon: "grading", title: "Color grading", body: "Vibrant Pop, Cinema Warm, Crisp Cool, Punchy HDR." },
      { icon: "aspect", title: "Four aspect ratios", body: "9:16 Fill, 9:16 Fit, 1:1 Square, and Original." },
      { icon: "hd720", title: "Up to 720p HD", body: "Express 360p, Fast 480p, Balanced 540p, HD 720p." },
      { icon: "studio", title: "Viral Studio", body: "Hooks, captions, and hashtags across six tones." },
      { icon: "posting", title: "Direct posting", body: "Opens right into TikTok, Reels, Shorts, X, Threads." },
    ],
    abilities: [
      { icon: "abCode", title: "Background agent", body: "Agent tasks keep running in the cloud and notify you when they finish." },
      { icon: "abPeaks", title: "Peak detection", body: "Combines YouTube replay heatmaps, SponsorBlock skips, and vision frames." },
      { icon: "abGpu", title: "Hardware rendering", body: "Media3 Transformer runs locally on Android GPU at 24 to 30 fps." },
      { icon: "abPro", title: "Instant Pro unlock", body: "Pay by card or crypto and Pro switches on inside the app in seconds." },
    ],
    steps: [
      { title: "Download the APK", body: "4.9 MB release build for Android 8.0 and newer." },
      { title: "Allow unknown apps", body: "Tap the file once and confirm install in Android settings." },
      { title: "Paste a link or open Code", body: "Clip a YouTube video, or hand a coding task to the agent." },
    ],
    payTitle: "Pricing & payment",
    payLead: "Card or crypto. Pro unlocks inside the app in seconds.",
    payCard: "Card",
    payCrypto: "Crypto",
    payNoteCard: "Visa, Mastercard, Apple Pay and Google Pay through Whop.",
    payNoteCrypto: "USDT, TON or USDC through @CryptoBot, credited in seconds.",
    payPay: "Pay",
    payByCard: "by card",
    payInCrypto: "in USDT",
    payFoot: "Opens @viralclibot · instant activation in Clicked · cancel anytime · prices in USD",
    plans: [
      {
        id: "weekly",
        name: "Pro Weekly",
        price: "1.69",
        per: "/week",
        badge: "7 days",
        perks: "Unlimited AI clips, Clicked AI cloud models, HD 720p, karaoke captions.",
      },
      {
        id: "monthly",
        name: "Pro Monthly",
        price: "4.29",
        per: "/month",
        badge: "Most popular",
        pop: true,
        perks: "Everything in Weekly, background agents, priority models, Batch Render All.",
      },
      {
        id: "lifetime",
        name: "Pro Lifetime",
        price: "12.99",
        per: "once",
        badge: "Best value",
        perks: "One payment, lifetime Pro, PRO ULTRA tag in the group.",
      },
    ],
  },
  ru: {
    skip: "К содержанию",
    themeLabel: "Тема",
    langLabel: "Язык",
    navFeatures: "Фичи",
    navEngine: "Движок",
    navPricing: "Тарифы",
    lead: "Клип-студия и AI-редактор кода прямо на Android.",
    heroBtn: "Скачать",
    heroCodeBtn: "Смотреть релизы",
    featTitle: "Что внутри",
    showAll: "Показать все 20",
    collapse: "Свернуть",
    engineTitle: "Движок и Pro",
    engineLead: "Режет, титрует, пишет код и публикует прямо с телефона.",
    abTitle: "Что берёт на себя движок",
    howTitle: "Как поставить",
    pricingTitle: "Clicked Pro",
    pricingText:
      "Войди через Google — бесплатные клипы, запуски агента и сообщения в чате каждый день. Или открой всё картой либо через @CryptoBot (USDT, TON, USDC): безлимитные AI-клипы, облачные модели Clicked AI, фоновые агенты, 720p. $1.69 в неделю, $4.29 в месяц, $12.99 навсегда.",
    modelsTitle: "Скрипты и модели",
    modelsText:
      "Облачные модели Clicked AI работают без ключей. Автоматизируй монтаж во встроенной JavaScript-VM или подключи Gemini и любой OpenAI-совместимый URL.",
    codeNote: "// Clicked VM · изолированный JavaScript",
    dlTitle: "Android 8.0+",
    dlOpt0: "APK v5.1.0",
    dlOpt1: "Pro-бот",
    dlCta0: "Скачать clicked-android-5.1.0.apk",
    dlCta1: "Открыть @viralclibot",
    copySha: "Копировать SHA-256",
    copiedSha: "Скопировано",
    features: [
      { icon: "codeagent", title: "AI-агент для кода", body: "Планирует, правит и тестирует проект, даже когда приложение закрыто." },
      { icon: "aichat", title: "AI-чат агент", body: "Отдельная вкладка чата: отвечает, пишет и запускает код." },
      { icon: "vm", title: "JavaScript-VM", body: "Запуск скриптов прямо на телефоне в закрытой песочнице." },
      { icon: "heatmap", title: "Карта повторов", body: "Сама находит пики просмотров на YouTube." },
      { icon: "gpu", title: "Рендер на GPU", body: "Аппаратный рендер Media3 без облачных очередей." },
      { icon: "karaoke", title: "Караоке-субтитры", body: "Пословная подсветка в такт речи: английский, русский, хинди, тамильский и другие." },
      { icon: "live", title: "Захват стримов", body: "Нарезка YouTube Live и .m3u8 прямо в эфире." },
      { icon: "instant", title: "Мгновенная резка", body: "Без перекодировки звука на обычной скорости." },
      { icon: "sponsor", title: "Пропуск рекламы", body: "SponsorBlock убирает интеграции до анализа." },
      { icon: "score", title: "Оценка виральности", body: "Раскладывает клип на хук, удержание и репосты." },
      { icon: "vision", title: "Облако Clicked AI", body: "Облачные модели для видео и кода без ключей." },
      { icon: "apikey", title: "Свои API-ключи", body: "Gemini или любой OpenAI-совместимый URL." },
      { icon: "fallback", title: "Авто-фолбэк", body: "Переключает провайдера сам при лимите запросов." },
      { icon: "presets", title: "Пресеты авторов", body: "Hormozi Reel, Anti-Copyright Max и чистый оригинал." },
      { icon: "styles", title: "Четыре стиля титров", body: "Karaoke Pop, Dark Pill, Bold Outline и Neon Glow." },
      { icon: "grading", title: "Цветокоррекция", body: "Vibrant Pop, Cinema Warm, Crisp Cool и Punchy HDR." },
      { icon: "aspect", title: "Четыре формата", body: "9:16 Fill, 9:16 Fit, 1:1 квадрат и оригинал." },
      { icon: "hd720", title: "До 720p HD", body: "Express 360p, Fast 480p, Balanced 540p и HD 720p." },
      { icon: "studio", title: "Вирусная студия", body: "Хуки, описания и хештеги в шести тональностях." },
      { icon: "posting", title: "Прямой постинг", body: "Отправка сразу в TikTok, Reels, Shorts, X и Threads." },
    ],
    abilities: [
      { icon: "abCode", title: "Фоновый агент", body: "Задачи агента выполняются в облаке, а по готовности приходит уведомление." },
      { icon: "abPeaks", title: "Поиск пиков", body: "Совмещает карту повторов YouTube, пропуски SponsorBlock и кадры AI." },
      { icon: "abGpu", title: "Аппаратный рендер", body: "Media3 Transformer рендерит локально на GPU Android в 24–30 fps." },
      { icon: "abPro", title: "Мгновенный Pro", body: "Оплата картой или криптой — Pro включается в приложении за секунды." },
    ],
    steps: [
      { title: "Скачай APK", body: "Релизная сборка 4.9 MB для Android 8.0 и выше." },
      { title: "Разреши установку", body: "Открой файл один раз и подтверди установку в настройках Android." },
      { title: "Вставь ссылку или открой Code", body: "Нарежь ролик с YouTube или поручи задачу по коду агенту." },
    ],
    payTitle: "Тарифы и оплата",
    payLead: "Карта или крипта. Pro включается в приложении за секунды.",
    payCard: "Карта",
    payCrypto: "Крипта",
    payNoteCard: "Visa, Mastercard, Apple Pay и Google Pay через Whop.",
    payNoteCrypto: "USDT, TON или USDC через @CryptoBot — зачисление за секунды.",
    payPay: "Оплатить",
    payByCard: "картой",
    payInCrypto: "в USDT",
    payFoot: "Откроется @viralclibot · мгновенная активация в Clicked · отмена в любой момент · цены в USD",
    plans: [
      {
        id: "weekly",
        name: "Pro Weekly",
        price: "1.69",
        per: "/неделя",
        badge: "7 дней",
        perks: "Безлимитные AI-клипы, облако Clicked AI, HD 720p, караоке-титры.",
      },
      {
        id: "monthly",
        name: "Pro Monthly",
        price: "4.29",
        per: "/месяц",
        badge: "Популярный",
        pop: true,
        perks: "Всё из Weekly, фоновые агенты, приоритетные модели, Batch Render All.",
      },
      {
        id: "lifetime",
        name: "Pro Lifetime",
        price: "12.99",
        per: "разово",
        badge: "Выгода",
        perks: "Один платёж, Pro навсегда, тег PRO ULTRA в группе.",
      },
    ],
  },
};

// --------------------------------------------------------------------------
// 2. State: Theme, Language, Download Option, Mobile Bento Expansion
// --------------------------------------------------------------------------
let currentLang = docEl.getAttribute("lang") === "ru" ? "ru" : "en";
let currentTheme = docEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
let currentDlOpt = 0;
let bentoOpen = false;
let icon3dController = null;
let raysController = null;

// --------------------------------------------------------------------------
// 3. Build 20-Card Goo-Blob Feature Grid (#goo-b)
// --------------------------------------------------------------------------
const bentoGrid = document.getElementById("bentoGrid");
const bentoGooLayer = document.getElementById("bentoGooLayer");
const bentoContentLayer = document.getElementById("bentoContentLayer");
const bentoMoreBtn = document.getElementById("bentoMoreBtn");

function buildBentoGooLayer() {
  if (!bentoGooLayer) return;
  const frag = document.createDocumentFragment();

  // 20 rounded goo rectangles matching the 4x5 cells
  for (let i = 0; i < 20; i += 1) {
    const cell = document.createElement("i");
    cell.className = i >= 4 ? "gc x" : "gc";
    frag.appendChild(cell);
  }

  // 16 desktop vertical bridges (4 row gaps x 4 cols) centered on each column
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const br = document.createElement("i");
      br.className = "br dsk v";
      br.style.left = `calc(${c} * ((100% - 3 * var(--g)) / 4 + var(--g)) + (100% - 3 * var(--g)) / 8 - var(--bw) / 2)`;
      br.style.top = `calc(${r} * (var(--r) + var(--g)) + var(--r) - 4px)`;
      frag.appendChild(br);
    }
  }

  // 15 desktop horizontal bridges (5 rows x 3 col gaps) centered on each row
  for (let r = 0; r < 5; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const br = document.createElement("i");
      br.className = "br dsk h";
      br.style.left = `calc(${c + 1} * ((100% - 3 * var(--g)) / 4) + ${c} * var(--g) - 4px)`;
      br.style.top = `calc(${r} * (var(--r) + var(--g)) + var(--r) / 2 - var(--bw) / 2)`;
      frag.appendChild(br);
    }
  }

  // 19 mobile vertical connectors
  for (let m = 0; m < 19; m += 1) {
    const br = document.createElement("i");
    br.className = m >= 3 ? "br mob x" : "br mob";
    br.style.top = `calc(${m + 1} * var(--r) + ${m} * var(--g) - 4px)`;
    frag.appendChild(br);
  }

  bentoGooLayer.innerHTML = "";
  bentoGooLayer.appendChild(frag);
}

function renderBentoContent(lang) {
  if (!bentoContentLayer) return;
  const items = COPY[lang].features;
  bentoContentLayer.innerHTML = items
    .map((item, idx) => {
      const extraClass = idx >= 4 ? " x" : "";
      const delayAttr = idx >= 4 ? ` style="--d:${(idx - 4) * 45}ms"` : "";
      return `
        <article class="bc${extraClass}"${delayAttr}>
          <span class="ico-f">${ICONS[item.icon] || ""}</span>
          <div class="bc-t">
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </div>
        </article>`;
    })
    .join("");
}

buildBentoGooLayer();

// --------------------------------------------------------------------------
// 4. Build 12-Col 4-Tile Engine & Pro Goo Grid (#goo-p)
// --------------------------------------------------------------------------
const engineGooLayer = document.getElementById("engineGooLayer");
const engineContentLayer = document.getElementById("engineContentLayer");

function buildEngineTilesMarkup(lang, isGhost) {
  const dict = COPY[lang];
  const tag = isGhost ? "div" : "article";
  const abList = dict.abilities
    .map(
      (ab) => `
        <li>
          <span class="ico-f">${isGhost ? "" : ICONS[ab.icon] || ""}</span>
          <div><b>${ab.title}</b><span>${ab.body}</span></div>
        </li>`
    )
    .join("");

  const stList = dict.steps
    .map(
      (st, idx) => `
        <li>
          <i>${idx + 1}</i>
          <div><b>${st.title}</b><span>${st.body}</span></div>
        </li>`
    )
    .join("");

  const codeMarkup = `<pre class="code"><span class="c">${dict.codeNote}</span>
<span class="k">const</span> clips = clicked.<span class="n">clip</span>({
  source: <span class="s">"youtube.com/watch?v=…"</span>,
  preset: <span class="s">"hormozi-reel"</span>,
  captions: <span class="s">"karaoke"</span>,
  quality: <span class="s">"720p"</span>,
  hook: <span class="k">true</span>,
  maxClips: <span class="n">5</span>
})</pre>`;

  return `
    <${tag} class="pt pt-a">
      <h3>${dict.abTitle}</h3>
      <ul class="ab">${abList}</ul>
    </${tag}>
    <${tag} class="pt pt-b">
      <h3>${dict.howTitle}</h3>
      <ol class="st">${stList}</ol>
    </${tag}>
    <${tag} class="pt pt-c">
      <span class="ico-f">${isGhost ? "" : ICONS.tilePricing}</span>
      <h3>${dict.pricingTitle}</h3>
      <p>${dict.pricingText}</p>
    </${tag}>
    <${tag} class="pt pt-d">
      <div class="pt-d-t">
        <span class="ico-f">${isGhost ? "" : ICONS.tileModels}</span>
        <h3>${dict.modelsTitle}</h3>
        <p>${dict.modelsText}</p>
      </div>
      ${codeMarkup}
    </${tag}>
    ${isGhost ? '<i class="pn h1"></i><i class="pn h2"></i><i class="pn v1"></i><i class="pn v2"></i><i class="pn v3"></i>' : ""}`;
}

function renderEngineGrid(lang) {
  if (engineGooLayer) {
    engineGooLayer.innerHTML = buildEngineTilesMarkup(lang, true);
  }
  if (engineContentLayer) {
    engineContentLayer.innerHTML = buildEngineTilesMarkup(lang, false);
  }
}

// --------------------------------------------------------------------------
// 5. Language Switcher (EN / RU) & Download Bar Sync
// --------------------------------------------------------------------------
const langToggle = document.getElementById("langToggle");
const langCodeEl = document.getElementById("langCode");
const dlSwitch = document.getElementById("dlSwitch");
const dlActionBtn = document.getElementById("dlActionBtn");
const dlActionLabel = document.getElementById("dlActionLabel");
const dlButtons = Array.from(document.querySelectorAll("[data-dl-opt]"));
const copyShaBtn = document.getElementById("copyShaBtn");
let copyShaTimer = null;

function syncDownloadBar() {
  const dict = COPY[currentLang];
  if (dlSwitch) {
    dlSwitch.style.setProperty("--i", String(currentDlOpt));
  }
  dlButtons.forEach((btn, idx) => {
    const active = idx === currentDlOpt;
    btn.classList.toggle("on", active);
    btn.setAttribute("aria-selected", String(active));
  });
  if (dlActionBtn) {
    dlActionBtn.setAttribute("href", currentDlOpt === 0 ? APK_URL : PRO_BOT_URL);
    if (currentDlOpt === 1) {
      dlActionBtn.setAttribute("target", "_blank");
      dlActionBtn.setAttribute("rel", "noopener noreferrer");
    } else {
      dlActionBtn.removeAttribute("target");
      dlActionBtn.removeAttribute("rel");
    }
  }
  if (dlActionLabel) {
    dlActionLabel.textContent = currentDlOpt === 0 ? dict.dlCta0 : dict.dlCta1;
  }
}

// --------------------------------------------------------------------------
// 5b. Pricing & Payment (plan cards + card/crypto method routing to @viralclibot)
// --------------------------------------------------------------------------
const payGrid = document.getElementById("payGrid");
const paySwitch = document.getElementById("paySwitch");
const payNote = document.getElementById("payNote");
const payButtons = Array.from(document.querySelectorAll("[data-pay-opt]"));
let currentPayOpt = "CARD";

const PAY_ICONS = {
  CARD:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10.5h19"/></svg>',
  CRYPTO:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5 5.5 13.5H11l-1 8 7.5-11H12z"/></svg>',
};

function payDeepLink(planId) {
  const method = currentPayOpt === "CARD" ? "card" : "crypto";
  return `${PRO_BOT_URL}?start=pay_${planId}_${method}`;
}

function renderPayGrid(lang) {
  if (!payGrid) return;
  const dict = COPY[lang] || COPY[currentLang];
  const cta = (plan) =>
    currentPayOpt === "CARD"
      ? `${dict.payPay} $${plan.price} ${dict.payByCard}`
      : `${dict.payPay} $${plan.price} ${dict.payInCrypto}`;
  payGrid.innerHTML = dict.plans
    .map(
      (plan) => `
      <article class="plan${plan.pop ? " pop" : ""}">
        <header class="plan-h">
          <h3>${plan.name}</h3>
          <span class="plan-badge">${plan.badge}</span>
        </header>
        <div class="plan-price"><span class="plan-cur">$</span>${plan.price}<span class="plan-per">${plan.per}</span></div>
        <p class="plan-perks">${plan.perks}</p>
        <a class="moka-btn" href="${payDeepLink(plan.id)}" target="_blank" rel="noopener noreferrer">${PAY_ICONS[currentPayOpt]}<span>${cta(plan)}</span></a>
      </article>`
    )
    .join("");
}

function syncPayMethod(lang) {
  const dict = COPY[lang] || COPY[currentLang];
  if (paySwitch) paySwitch.style.setProperty("--i", currentPayOpt === "CARD" ? "0" : "1");
  payButtons.forEach((btn) => {
    const active = btn.getAttribute("data-pay-opt") === currentPayOpt;
    btn.classList.toggle("on", active);
    btn.setAttribute("aria-selected", String(active));
  });
  if (payNote) {
    payNote.textContent = currentPayOpt === "CARD" ? dict.payNoteCard : dict.payNoteCrypto;
  }
  renderPayGrid(lang);
}

payButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const opt = btn.getAttribute("data-pay-opt");
    if (opt !== "CARD" && opt !== "CRYPTO") return;
    if (opt === currentPayOpt) return;
    currentPayOpt = opt;
    syncPayMethod(currentLang);
  });
});

function syncBentoMoreLabel() {
  if (!bentoMoreBtn) return;
  const dict = COPY[currentLang];
  bentoMoreBtn.textContent = bentoOpen ? dict.collapse : dict.showAll;
  bentoMoreBtn.setAttribute("aria-expanded", String(bentoOpen));
}

function applyLanguage(lang, persist = true) {
  currentLang = lang === "ru" ? "ru" : "en";
  docEl.setAttribute("lang", currentLang);
  const dict = COPY[currentLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  if (langCodeEl) {
    langCodeEl.textContent = currentLang.toUpperCase();
  }
  if (langToggle) {
    langToggle.setAttribute("aria-label", dict.langLabel);
  }
  const themeToggleEl = document.getElementById("themeToggle");
  if (themeToggleEl) {
    themeToggleEl.setAttribute("aria-label", dict.themeLabel);
  }

  renderBentoContent(currentLang);
  renderEngineGrid(currentLang);
  syncBentoMoreLabel();
  syncDownloadBar();
  syncPayMethod(currentLang);

  if (persist) {
    try {
      localStorage.setItem("clicked-lang", currentLang);
    } catch (_err) {}
  }
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ru" : "en", true);
  });
}

dlButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.getAttribute("data-dl-opt"));
    if (!Number.isNaN(idx)) {
      currentDlOpt = idx;
      syncDownloadBar();
    }
  });
});

if (bentoMoreBtn && bentoGrid) {
  bentoMoreBtn.addEventListener("click", () => {
    bentoOpen = !bentoOpen;
    bentoGrid.classList.toggle("open", bentoOpen);
    syncBentoMoreLabel();
  });
}

if (copyShaBtn) {
  copyShaBtn.addEventListener("click", async () => {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(APK_SHA256);
        copied = true;
      }
    } catch (_err) {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = APK_SHA256;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        copied = true;
      } catch (_err) {}
    }

    copyShaBtn.textContent = COPY[currentLang].copiedSha;
    copyShaBtn.classList.add("copied");
    if (copyShaTimer) window.clearTimeout(copyShaTimer);
    copyShaTimer = window.setTimeout(() => {
      copyShaBtn.textContent = COPY[currentLang].copySha;
      copyShaBtn.classList.remove("copied");
    }, 2000);
  });
}

applyLanguage(currentLang, false);

// --------------------------------------------------------------------------
// 6. Theme Switcher (sets BOTH data-theme and data-mode per STYLEGUIDE.md)
// --------------------------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");
const themeColorMeta = document.getElementById("themeColorMeta");

function applyTheme(theme, persist = true) {
  currentTheme = theme === "dark" ? "dark" : "light";
  const isDark = currentTheme === "dark";

  docEl.setAttribute("data-theme", currentTheme);
  docEl.setAttribute("data-mode", currentTheme);

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", isDark ? "#0b1220" : "#f8fafc");
  }

  if (themeToggle) {
    const sun = themeToggle.querySelector(".icon-sun");
    const moon = themeToggle.querySelector(".icon-moon");
    if (sun) sun.toggleAttribute("hidden", !isDark);
    if (moon) moon.toggleAttribute("hidden", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  if (icon3dController && typeof icon3dController.setTheme === "function") {
    icon3dController.setTheme(currentTheme);
  }
  if (raysController && typeof raysController.setTheme === "function") {
    raysController.setTheme(currentTheme);
  }

  if (persist) {
    try {
      localStorage.setItem("clicked-theme", currentTheme);
    } catch (_err) {}
  }
}

applyTheme(currentTheme, false);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
  });
}

// --------------------------------------------------------------------------
// 7. Scroll Blades (.blur[data-stuck]) & Nav Halo (.nav.stuck)
// --------------------------------------------------------------------------
const mainNav = document.getElementById("mainNav");
const blurTop = document.getElementById("blurTop");
const blurBottom = document.getElementById("blurBottom");

function updateScrollChrome() {
  const stuck = (window.scrollY || window.pageYOffset || 0) > 12;
  if (mainNav) mainNav.classList.toggle("stuck", stuck);
  if (blurTop) {
    if (stuck) blurTop.setAttribute("data-stuck", "");
    else blurTop.removeAttribute("data-stuck");
  }
  if (blurBottom) {
    if (stuck) blurBottom.setAttribute("data-stuck", "");
    else blurBottom.removeAttribute("data-stuck");
  }
}

window.addEventListener("scroll", updateScrollChrome, { passive: true });
updateScrollChrome();

// --------------------------------------------------------------------------
// 8. Scroll Reveal (.rv -> .rv.in via IntersectionObserver + fast-scroll sweep)
// --------------------------------------------------------------------------
const rvNodes = Array.from(document.querySelectorAll(".rv"));
let rvObserver = null;

function sweepReveals() {
  const cutoff = window.innerHeight * 0.94;
  rvNodes.forEach((node) => {
    if (node.classList.contains("in")) return;
    if (node.getBoundingClientRect().top < cutoff) {
      node.classList.add("in");
      if (rvObserver) rvObserver.unobserve(node);
    }
  });
}

if (!prefersReducedMotion && "IntersectionObserver" in window && rvNodes.length > 0) {
  rvObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          rvObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  rvNodes.forEach((node) => rvObserver.observe(node));
  window.addEventListener("scroll", sweepReveals, { passive: true });
  sweepReveals();
} else {
  rvNodes.forEach((node) => node.classList.add("in"));
}

// --------------------------------------------------------------------------
// 9. Staged Goo Nav Entrance (Seal -> Pills grow outward -> Labels unblur)
// --------------------------------------------------------------------------
let navEntrancePlayed = false;

function playNavEntrance() {
  if (navEntrancePlayed || prefersReducedMotion || !mainNav) return;
  navEntrancePlayed = true;

  const seals = Array.from(mainNav.querySelectorAll(".n-seal"));
  const pills = Array.from(mainNav.querySelectorAll(".n-links, .n-dl"));
  const fgIns = Array.from(mainNav.querySelectorAll(".nav-fg .n-in"));

  // Measure target pill widths before collapsing for outward growth
  const measured = pills.map((el) => ({
    el,
    width: el.getBoundingClientRect().width,
  }));

  seals.forEach((el) => {
    el.animate(
      [
        { opacity: 0, transform: "scale(0.2)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      {
        duration: 700,
        easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        fill: "backwards",
      }
    );
  });

  measured.forEach(({ el, width }) => {
    if (width <= 0) return;
    el.style.overflow = "hidden";
    const anim = el.animate(
      [
        { width: "0px", paddingLeft: "0px", paddingRight: "0px", opacity: 0 },
        { width: `${width}px`, paddingLeft: "6px", paddingRight: "6px", opacity: 1 },
      ],
      {
        duration: 1050,
        delay: 320,
        easing: "cubic-bezier(0.34, 1.25, 0.64, 1)",
        fill: "backwards",
      }
    );
    anim.onfinish = () => {
      el.style.overflow = "";
    };
  });

  fgIns.forEach((el) => {
    el.animate(
      [
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0px)" },
      ],
      {
        duration: 600,
        delay: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }
    );
  });
}

// --------------------------------------------------------------------------
// 10. Font + Logo Loading Guard (html.fw -> release when fonts & 3D icon ready)
// --------------------------------------------------------------------------
const fwState = { fonts: false, logo: false };
let fwReleased = !docEl.classList.contains("fw");

function releaseFw() {
  if (fwReleased) return;
  fwReleased = true;
  if (window.__clickedFwTimer) {
    window.clearTimeout(window.__clickedFwTimer);
    window.__clickedFwTimer = null;
  }
  docEl.classList.remove("fw");
  playNavEntrance();
  if (icon3dController && typeof icon3dController.playEntrance === "function") {
    icon3dController.playEntrance();
  }
}

function checkFw() {
  if (fwState.fonts && fwState.logo) {
    releaseFw();
  }
}

(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
  fwState.fonts = true;
  checkFw();
});

// Fallback if inline 4000ms timer removed html.fw while resources were slow
if (!fwReleased && "MutationObserver" in window) {
  const mo = new MutationObserver(() => {
    if (!docEl.classList.contains("fw")) {
      mo.disconnect();
      if (!fwReleased) {
        fwReleased = true;
        playNavEntrance();
      }
    }
  });
  mo.observe(docEl, { attributes: true, attributeFilter: ["class"] });
}

// --------------------------------------------------------------------------
// 11. Mount WebGL Corner Light Rays & Three.js r186 3D tape-mark icon
// --------------------------------------------------------------------------
const heroSection = document.getElementById("top");
const raysLeftCanvas = document.getElementById("raysLeft");
const raysRightCanvas = document.getElementById("raysRight");
raysController = initHeroRays(heroSection, raysLeftCanvas, raysRightCanvas);
if (raysController) {
  raysController.setTheme(currentTheme);
}

const icon3dStage = document.getElementById("icon3dStage");

async function mountIcon3D() {
  if (!icon3dStage) {
    fwState.logo = true;
    checkFw();
    return;
  }

  // Yield one paint frame before heavy Three.js setup so background & fonts never stall
  await new Promise((resolve) => window.requestAnimationFrame(resolve));

  try {
    const mod = await import("./icon3d.js");
    icon3dController = mod.initClickedIcon3D(icon3dStage, {
      deferEntrance: false,
      onReady: () => {
        fwState.logo = true;
        checkFw();
      },
    });
    if (icon3dController) {
      icon3dController.setTheme(currentTheme);
    } else {
      const fb = icon3dStage.querySelector("[data-icon3d-fallback]");
      if (fb) fb.hidden = false;
      fwState.logo = true;
      checkFw();
    }
  } catch (_err) {
    const fb = icon3dStage.querySelector("[data-icon3d-fallback]");
    if (fb) fb.hidden = false;
    fwState.logo = true;
    checkFw();
  }
}

mountIcon3D();
