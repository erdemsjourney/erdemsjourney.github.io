/*! © 2026 Erdem Güller – Alle Rechte vorbehalten. Kopieren oder Weiterverwenden nur mit schriftlicher Erlaubnis. */
const ICONS = {
  youtube:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.7 1.5V6.7a4.7 4.7 0 0 1-4.7-4.7Z"/></svg>',
  twitch:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.3 2 3 5.4v14h4.7V22h2.7l2.6-2.6h3.8l5.2-5.2V2H4.3Zm15.9 11.3-3 3h-4.7l-2.6 2.6v-2.6H6V3.8h14.2v9.5ZM17.3 7v5.3h-1.8V7h1.8Zm-4.8 0v5.3h-1.8V7h1.8Z"/></svg>',
  discord:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18.2 18.2 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.7.1 18.2a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.9-9.8-3.6-13.8ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
};

const DOTS =
  '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const bgOf = (l) => (l.image ? `url('${esc(l.image)}') center/cover` : esc(l.gradient || "linear-gradient(135deg,#6a7bff,#c55cff)"));

// ---------- Profil ----------
document.getElementById("name").textContent = SITE.name;
document.getElementById("tagline").textContent = SITE.tagline;
document.getElementById("footerName").textContent = SITE.name;
document.getElementById("year").textContent = new Date().getFullYear();

const avatar = document.getElementById("avatar");
// Initiale als Ersatz, falls kein Bild da ist oder es nicht geladen werden kann
avatar.textContent = SITE.name.charAt(0).toUpperCase();
if (SITE.avatar) {
  const img = new Image();
  img.alt = SITE.name;
  img.onload = () => {
    const f = SITE.avatarFocus;
    if (f) {
      // Bild so vergrößern/verschieben, dass der gewünschte Ausschnitt im Kreis landet
      const ratio = img.naturalHeight / img.naturalWidth; // Höhe relativ zur Breite
      const z = Math.max(f.zoom || 1, ratio < 1 ? 1 / ratio : 1);
      const w = z * 100; // Bildbreite in % des Kreises
      const h = w * ratio;
      let left = 50 - (f.x / 100) * w;
      let top = 50 - (f.y / 100) * h;
      left = Math.min(0, Math.max(100 - w, left)); // nicht über den Rand hinaus
      top = Math.min(0, Math.max(100 - h, top));
      img.className = "focus";
      Object.assign(img.style, { width: w + "%", height: h + "%", left: left + "%", top: top + "%" });
    }
    avatar.replaceChildren(img);
  };
  img.src = SITE.avatar;
}

// ---------- Social-Icon-Leiste ----------
document.getElementById("socials").innerHTML = (SITE.socials || [])
  .map(
    (s) =>
      `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}">${ICONS[s.icon] || ICONS.link}</a>`
  )
  .join("");

// ---------- Akzentfarbe ----------
if (SITE.accent) document.documentElement.style.setProperty("--accent", SITE.accent);

// ---------- Über mich ----------
const aboutEl = document.getElementById("about");
if (SITE.about) aboutEl.querySelector("p").textContent = SITE.about;
else aboutEl.remove();

// Leuchtfarbe beim Hover je Plattform
const GLOW = {
  tiktok: "#fe2c55",
  instagram: "#e1306c",
  twitch: "#9146ff",
  youtube: "#ff0033",
  discord: "#5865f2",
  mail: "#9aa3b5",
  link: "#9146ff",
};
// Farbverlauf-Leuchten der Kacheln: [oben links, Mitte, unten rechts], passend zum Symbol
const GLOW_DUO = {
  tiktok: ["#25f4ee", "#92907b", "#fe2c55"],
  instagram: ["#feb84a", "#d62976", "#4f5bd5"],
  twitch: ["#c39bff", "#9146ff", "#6441a5"],
  youtube: ["#ff7a5c", "#ff2a3c", "#c3142d"],
  discord: ["#9aa5ff", "#6f7bf4", "#4752e0"],
};
const glowOf = (l) => esc(l.glow || GLOW[l.icon] || GLOW.link);
const badgeHtml = (b) => (b ? `<span class="badge">${esc(b)}</span>` : "");
const shareBtn = (l) =>
  `<button class="more" data-url="${esc(l.url)}" data-title="${esc(l.title)}" data-icon="${esc(l.icon)}" data-bg="${bgOf(l)}" aria-label="${esc(l.title)} teilen">${DOTS}</button>`;

// ---------- Abschnitte & Links ----------
function renderButton(l) {
  return `
  <div class="link-wrap reveal" style="--glow:${glowOf(l)}">
    <a class="link-btn glass" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <span class="thumb" style="background:${bgOf(l)}">${l.image ? "" : ICONS[l.icon] || ICONS.link}</span>
      <span class="link-title">${esc(l.title)}${badgeHtml(l.badge)}</span>
    </a>
    ${shareBtn(l)}
  </div>`;
}

// Kachel fürs Raster (layout: "grid")
function renderTile(l) {
  const duo = !l.glow && GLOW_DUO[l.icon];
  return `
  <div class="link-wrap tile-wrap${l.wide ? " wide" : ""}${duo ? " duo" : ""} reveal" style="--glow:${glowOf(l)}${duo ? `;--glow-a:${duo[0]};--glow-m:${duo[1]};--glow-b:${duo[2]}` : ""}">
    <a class="tile glass" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <span class="tile-icon" style="background:${bgOf(l)}">${l.image ? "" : ICONS[l.icon] || ICONS.link}</span>
      <span class="tile-text">
        <span class="link-title">${esc(l.title)}${badgeHtml(l.badge)}</span>
        ${l.subtitle ? `<span class="tile-sub">${esc(l.subtitle)}</span>` : ""}
      </span>
    </a>
    ${shareBtn(l)}
  </div>`;
}

function renderFeatured(l) {
  return `
  <div class="link-wrap featured-wrap reveal" style="--glow:${glowOf(l)}">
    <a class="featured glass" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <span class="featured-media">
        <span class="featured-bg" style="background:${bgOf(l)}"></span>
        ${l.image ? "" : `<span class="featured-icon">${ICONS[l.icon] || ICONS.link}</span>`}
        ${l.badge ? `<span class="badge badge-float">${esc(l.badge)}</span>` : ""}
      </span>
      <span class="featured-text">
        <span class="link-title">${esc(l.title)}</span>
        ${l.subtitle ? `<span class="featured-sub">${esc(l.subtitle)}</span>` : ""}
      </span>
    </a>
    ${shareBtn(l)}
  </div>`;
}

// ---------- Neuestes Video ----------
const PLAY =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
const VIDEO_GRADIENT = {
  tiktok: "linear-gradient(135deg, #25f4ee 0%, #1a1a2e 50%, #fe2c55 100%)",
  youtube: "linear-gradient(135deg, #ff4e50 0%, #c3142d 100%)",
};
function renderLatestVideo() {
  const v = SITE.latestVideo;
  if (!v || v.show === false || !v.url) return "";
  const p = v.platform === "youtube" ? "youtube" : "tiktok";
  const item = { ...v, icon: p, gradient: VIDEO_GRADIENT[p] };
  const pName = p === "youtube" ? "YouTube" : "TikTok";
  return `
  <section class="section">
    <h2 class="section-title reveal">Neuestes Video</h2>
    <div class="link-wrap video-wrap reveal" style="--glow:${glowOf(item)}">
      <a class="video-card glass" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
        <span class="video-thumb" style="background:${bgOf(item)}">
          <span class="video-play">${PLAY}</span>
        </span>
        <span class="video-text">
          ${badgeHtml(v.badge)}
          <span class="link-title">${esc(v.title)}</span>
          <span class="video-platform"><span class="video-pi">${ICONS[p]}</span>auf ${pName} ansehen</span>
        </span>
      </a>
      ${shareBtn(item)}
    </div>
  </section>`;
}

document.getElementById("sections").innerHTML = (SITE.sections || [])
  .map(
    (sec) => `
    <section class="section">
      ${sec.heading ? `<h2 class="section-title reveal">${esc(sec.heading)}</h2>` : ""}
      ${sec.layout === "grid"
        ? `<div class="grid">${sec.links.map(renderTile).join("")}</div>`
        : sec.links.map((l) => (l.style === "featured" ? renderFeatured(l) : renderButton(l))).join("")}
    </section>${sec.showLatestVideoAfter ? renderLatestVideo() : ""}`
  )
  .join("");

// ---------- Streamplan ----------
function renderSchedule() {
  const s = SITE.schedule;
  if (!s || s.show === false || !s.plan?.length) return "";
  const today = new Date().getDay(); // 0 = Sonntag … 6 = Samstag
  if (s.compact) {
    // Kurzform: Wochentag (+ Schild), darunter Start- und Endzeit
    const chips = s.plan
      .map((d) => {
        const time = (d.times?.[0] || "").replace(/\s*Uhr\s*$/, "");
        if (!time) return "";
        const isToday = (d.days || []).includes(today);
        return `<span class="live-chip${isToday ? " today" : ""}"><span class="live-day">${isToday ? "Heute" : esc(d.name.slice(0, 2))}${d.label ? `<span class="live-tag">${esc(d.label)}</span>` : ""}</span><span class="live-time">${esc(time)}</span></span>`;
      })
      .join("");
    return `
    <a class="live-bar glass reveal" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
      <span class="live-label"><span class="live-dot"></span>Live</span>
      <span class="live-chips">${chips}</span>
    </a>`;
  }
  const rows = s.plan
    .map((d) => {
      const isToday = (d.days || []).includes(today);
      const times = (d.times || []).length
        ? d.times.map((t) => `<span class="time">${esc(t)}</span>`).join("")
        : `<span class="time time-none">${d.off ? "Pause" : "Flexibel"}</span>`;
      return `
      <li class="day${isToday ? " today" : ""}${d.off ? " off" : ""}">
        <div class="day-head">
          <span class="day-name">${esc(d.name)}</span>
          ${isToday ? `<span class="badge badge-today">Heute</span>` : ""}
          ${d.label ? `<span class="day-label">${esc(d.label)}</span>` : ""}
        </div>
        <div class="day-times">${times}</div>
        ${d.note ? `<p class="day-note">${esc(d.note)}</p>` : ""}
      </li>`;
    })
    .join("");
  return `
  <section class="section">
    <h2 class="section-title reveal">${esc(s.heading || "Streamplan")}</h2>
    <div class="schedule glass reveal">
      ${s.intro ? `<p class="schedule-intro">${esc(s.intro)}</p>` : ""}
      <ul class="days">${rows}</ul>
      ${s.url ? `<a class="schedule-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span>${ICONS.twitch}</span>Zum Twitch-Kanal</a>` : ""}
    </div>
  </section>`;
}
document.getElementById("schedule").innerHTML = renderSchedule();

// ---------- Teilen (wie das ⋮-Menü bei Linktree) ----------
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Symbole für das Teilen-Fenster
const SHARE_ICONS = {
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.4-.1-.6-.6-.2l-11 6.9L1.8 11.8c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z"/></svg>',
  mail: ICONS.mail,
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
};

// Reihenfolge & Ziele der Teilen-Optionen (u = Link, t = Titel, beide bereits URL-kodiert)
const SHARE_TARGETS = [
  { id: "copy", label: "Link kopieren", color: "linear-gradient(135deg,#8a94ff,#5b65e8)" },
  { id: "whatsapp", label: "WhatsApp", color: "#25d366", href: (u, t) => `https://wa.me/?text=${t}%20${u}` },
  { id: "telegram", label: "Telegram", color: "#29a9eb", href: (u, t) => `https://t.me/share/url?url=${u}&text=${t}` },
  { id: "x", label: "X", color: "#000", href: (u, t) => `https://x.com/intent/post?url=${u}&text=${t}` },
  { id: "facebook", label: "Facebook", color: "#1877f2", href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { id: "mail", label: "E-Mail", color: "linear-gradient(135deg,#9aa3b5,#5f6779)", href: (u, t) => `mailto:?subject=${t}&body=${u}` },
  { id: "more", label: "Mehr", color: "linear-gradient(135deg,#9aa3b5,#5f6779)", native: true },
];

const backdrop = document.getElementById("shareBackdrop");
let shareItem = null; // aktuell geteilter Link
let lastFocus = null;

function openShare({ url, title, icon, bg }) {
  shareItem = { url, title };
  lastFocus = document.activeElement;

  document.getElementById("shareTitle").textContent = title;
  document.getElementById("shareUrl").textContent = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const thumb = document.getElementById("shareThumb");
  if (icon === "avatar") {
    thumb.style.background = "";
    thumb.innerHTML = avatar.innerHTML;
    thumb.classList.add("is-avatar");
  } else {
    thumb.classList.remove("is-avatar");
    thumb.style.background = bg || "";
    thumb.innerHTML = ICONS[icon] || ICONS.link;
  }

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  document.getElementById("shareOptions").innerHTML = SHARE_TARGETS.filter((s) => !s.native || navigator.share)
    .map((s) => {
      const inner = `<span class="share-icon" style="background:${s.color}">${SHARE_ICONS[s.id]}</span><span class="share-label">${s.label}</span>`;
      return s.href
        ? `<a class="share-opt" href="${s.href(u, t)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<button class="share-opt" data-action="${s.id}">${inner}</button>`;
    })
    .join("");

  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("open"));
  document.body.style.overflow = "hidden";
  document.getElementById("shareClose").focus();
}

function closeShare() {
  backdrop.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => (backdrop.hidden = true), 250);
  if (lastFocus) lastFocus.focus();
}

async function copyLink(url) {
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link kopiert ✓");
  } catch {
    // Fallback für ältere Browser
    const ta = document.createElement("textarea");
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    showToast(ok ? "Link kopiert ✓" : url);
  }
}

document.getElementById("shareOptions").addEventListener("click", async (e) => {
  const opt = e.target.closest(".share-opt");
  if (!opt || !shareItem) return;
  if (opt.dataset.action === "copy") {
    await copyLink(shareItem.url);
    closeShare();
  } else if (opt.dataset.action === "more") {
    try { await navigator.share({ title: shareItem.title, url: shareItem.url }); } catch {}
  } else {
    setTimeout(closeShare, 150); // Link öffnet sich in neuem Tab / App
  }
});

document.getElementById("shareClose").addEventListener("click", closeShare);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeShare(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !backdrop.hidden) closeShare(); });

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".more");
  if (btn) openShare(btn.dataset);
});
document.getElementById("shareProfile").addEventListener("click", () =>
  openShare({ url: location.href, title: `${SITE.name} – Links`, icon: "avatar" })
);

// ---------- Einblend-Animation (gestaffelt) ----------
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.setProperty("--d", `${i * 70}ms`);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
});

// ---------- Dark/Light ----------
const root = document.documentElement;
const mq = window.matchMedia("(prefers-color-scheme: dark)");
const current = () => root.dataset.theme || (mq.matches ? "dark" : "light");

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = current() === "dark" ? "light" : "dark";
  // Entspricht die Wahl dem Systemmodus, folgen wir wieder dem System
  if (next === (mq.matches ? "dark" : "light")) {
    delete root.dataset.theme;
    localStorage.removeItem("theme");
  } else {
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  }
});
