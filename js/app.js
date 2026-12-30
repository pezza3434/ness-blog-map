import { ACTIVITIES, findActivities } from "./activities.js";
import { THEMES } from "./config.js";
import { fitVisible, loadMap, openPost, updateMarkers } from "./map.js";
import { filters, FIRST_YEAR, inActiveTheme, isVisible, LAST_YEAR, POSTS } from "./posts.js";
import { escapeHtml } from "./utils.js";

const $ = (id) => document.getElementById(id);
const isPhone = () => window.innerWidth <= 760;
let activeId = -1;

function render() {
  const visible = POSTS.filter(isVisible);
  updateMarkers();
  $("count").textContent =
    visible.length === POSTS.length ? POSTS.length : `${visible.length} of ${POSTS.length}`;
  renderThemes();
  renderActivities();
  renderList(visible);
}

function renderThemes() {
  $("chips").innerHTML = Object.entries(THEMES)
    .map(([key, theme]) => {
      const count = POSTS.filter((p) => p.themes.includes(key)).length;
      return `<button type="button" class="chip" style="--c:${theme.color}" data-theme-key="${key}" aria-pressed="${filters.themes.has(key)}"><i></i>${theme.name}<b>${count}</b></button>`;
    })
    .join("");
}

function renderActivities() {
  const matches = findActivities(filters.query);
  $("acts").innerHTML = Object.entries(ACTIVITIES)
    .map(([key, { name, icon }]) => {
      const count = POSTS.filter((p) => inActiveTheme(p) && p.activities.includes(key)).length;
      const state = `${matches.includes(key) ? " hit" : ""}${count ? "" : " none"}`;
      return `<button type="button" class="act${state}" data-activity="${key}" aria-pressed="${filters.activity === key}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg><span>${name}</span><b>${count}</b></button>`;
    })
    .join("");
  $("allacts").hidden = !filters.activity;
}

function renderList(visible) {
  $("list").innerHTML = visible.length
    ? [...visible].sort((a, b) => b.date.localeCompare(a.date)).map(listItem).join("")
    : `<div class="empty">No posts match. Try clearing the search or filters.</div>`;
}

function listItem(post) {
  const photo = post.image
    ? `background-image:url('${escapeHtml(post.image)}?w=160&h=120&crop=1')`
    : "";
  return `<button type="button" class="item${post.id === activeId ? " on" : ""}" data-id="${post.id}" style="--c:${THEMES[post.mainTheme].color}"><div class="th" style="${photo}"></div><div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.place)} · ${post.year}</p></div></button>`;
}

function setActive(id) {
  activeId = id;
  document
    .querySelectorAll(".item")
    .forEach((item) => item.classList.toggle("on", Number(item.dataset.id) === id));
  const item = document.querySelector(`.item[data-id="${id}"]`);
  if (item && !isPhone()) item.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

$("chips").onclick = (event) => {
  const key = event.target.closest(".chip")?.dataset.themeKey;
  if (!key) return;
  // Always keep at least one theme on.
  if (filters.themes.has(key) && filters.themes.size > 1) filters.themes.delete(key);
  else filters.themes.add(key);
  render();
};

function chooseActivity(key) {
  filters.activity = key;
  render();
  fitVisible();
}

$("acts").onclick = (event) => {
  const key = event.target.closest(".act")?.dataset.activity;
  if (!key) return;
  chooseActivity(filters.activity === key ? null : key);
  // Drawing the buttons again loses keyboard focus, so put it back.
  document.querySelector(`[data-activity="${key}"]`).focus({ preventScroll: true });
};

$("allacts").onclick = () => chooseActivity(null);

let searchTimer;
$("q").oninput = (event) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    filters.query = event.target.value.trim().toLowerCase();
    render();
    fitVisible();
  }, 150);
};

$("list").onclick = (event) => {
  const item = event.target.closest(".item");
  if (!item) return;
  openPost(Number(item.dataset.id));
  if (isPhone()) document.querySelector(".mapwrap").scrollIntoView({ behavior: "smooth" });
};

$("span").textContent = `${FIRST_YEAR} to ${LAST_YEAR}`;
render();
loadMap(setActive);
