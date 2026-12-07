const ICONS = {
  youtube:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.7 1.5V6.7a4.7 4.7 0 0 1-4.7-4.7Z"/></svg>',
  twitch:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.3 2 3 5.4v14h4.7V22h2.7l2.6-2.6h3.8l5.2-5.2V2H4.3Zm15.9 11.3-3 3h-4.7l-2.6 2.6v-2.6H6V3.8h14.2v9.5ZM17.3 7v5.3h-1.8V7h1.8Zm-4.8 0v5.3h-1.8V7h1.8Z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
};

const ARROW =
  '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- Profil ----------
document.getElementById("name").textContent = SITE.name;
document.getElementById("handle").textContent = SITE.handle;
document.getElementById("tagline").textContent = SITE.tagline;
document.getElementById("footerName").textContent = SITE.name;
document.getElementById("year").textContent = new Date().getFullYear();

const avatar = document.getElementById("avatar");
if (SITE.avatar) {
  avatar.innerHTML = `<img src="${esc(SITE.avatar)}" alt="${esc(SITE.name)}" />`;
} else {
  avatar.textContent = SITE.name.charAt(0).toUpperCase();
}

// ---------- Kacheln ----------
const tiles = document.getElementById("tiles");
tiles.innerHTML = SITE.links
  .map((l) => {
    const bg = l.image ? `url('${esc(l.image)}') center/cover` : esc(l.gradient);
    return `
    <a class="tile reveal ${l.size === "small" ? "small" : "large"}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <span class="tile-bg" style="background:${bg}"></span>
      <span class="tile-shine"></span>
      <span class="tile-content glass">
        <span class="tile-icon">${ICONS[l.icon] || ICONS.link}</span>
        <span class="tile-text">
          <span class="tile-title">${esc(l.title)}</span>
          ${l.subtitle ? `<span class="tile-sub">${esc(l.subtitle)}</span>` : ""}
        </span>
        ${ARROW}
      </span>
    </a>`;
  })
  .join("");

// ---------- Einblend-Animation (gestaffelt) ----------
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.setProperty("--d", `${i * 90}ms`);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
});

// ---------- Dark/Light ----------
const root = document.documentElement;
const mq = window.matchMedia("(prefers-color-scheme: dark)");
const current = () => root.dataset.theme || (mq.matches ? "dark" : "light");

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = current() === "dark" ? "light" : "dark";
  // Wenn die Wahl dem Systemmodus entspricht, folgen wir wieder dem System
  if (next === (mq.matches ? "dark" : "light")) {
    delete root.dataset.theme;
    localStorage.removeItem("theme");
  } else {
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  }
});
