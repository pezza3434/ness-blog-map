import { PRECISION_NOTES, THEMES } from "./config.js";
import { escapeHtml, formatDate } from "./utils.js";

// When shown in an iframe on the blog, open posts in the same tab rather than a new one.
const LINK_TARGET = window.self === window.top ? "_blank" : "_top";

export function createCard(post, onClose) {
  const theme = THEMES[post.mainTheme];
  const note = PRECISION_NOTES[post.precision];
  const photo = post.image
    ? `<img src="${escapeHtml(post.image)}?w=600&h=340&crop=1" alt="" loading="lazy">`
    : `<div class="ph">${escapeHtml(post.place.split(/[,·→]/)[0])}</div>`;

  const card = document.createElement("div");
  card.className = "card";
  card.style.setProperty("--c", theme.color);
  card.innerHTML = `
    <button type="button" class="x" aria-label="Close">×</button>
    ${photo}
    <div class="cb">
      <div class="meta"><span class="tag">${theme.name}</span><span>${formatDate(post.date)}</span></div>
      <h2>${escapeHtml(post.title)}</h2>
      <div class="meta"><span>📍 ${escapeHtml(post.place)}</span></div>
      <p>${escapeHtml(post.summary)}</p>
      ${note ? `<div class="note">${note}</div>` : ""}
      <div class="row"><a class="read" href="${escapeHtml(post.url)}" target="${LINK_TARGET}" rel="noopener">Read the full post →</a></div>
    </div>`;
  card.querySelector(".x").onclick = onClose;
  return card;
}
