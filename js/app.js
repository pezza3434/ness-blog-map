import { THEMES } from "./config.js";
import { fitVisible, loadMap, openPost, updateMarkers } from "./map.js";
import { filters, inActiveTheme, isVisible, POSTS, YEARS } from "./posts.js";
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
  renderYears();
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

function renderYears() {
  const counts = YEARS.map(
    (year) => POSTS.filter((p) => p.year === year && inActiveTheme(p)).length,
  );
  const highest = Math.max(...counts, 1);
  $("years").innerHTML = YEARS.map((year, i) => {
    const count = counts[i];
    const height = count ? Math.max(4, (count / highest) * 38) : 0;
    return `<button type="button" class="yr" data-year="${year}" aria-pressed="${filters.years.has(year)}" title="${year}: ${count} post${count === 1 ? "" : "s"}"><span style="height:${height}px"></span>'${String(year).slice(2)}</button>`;
  }).join("");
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

function showAllYears() {
  filters.years = new Set(YEARS);
}

$("chips").onclick = (event) => {
  const key = event.target.closest(".chip")?.dataset.themeKey;
  if (!key) return;
  // Always keep at least one theme on.
  if (filters.themes.has(key) && filters.themes.size > 1) filters.themes.delete(key);
  else filters.themes.add(key);
  render();
};

$("years").onclick = (event) => {
  const button = event.target.closest(".yr");
  if (!button) return;
  const year = Number(button.dataset.year);
  if (filters.years.size === YEARS.length) filters.years = new Set([year]);
  else if (!filters.years.has(year)) filters.years.add(year);
  else {
    filters.years.delete(year);
    if (!filters.years.size) showAllYears();
  }
  render();
  fitVisible();
};

$("allyrs").onclick = () => {
  showAllYears();
  render();
  fitVisible();
};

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

$("span").textContent = `${YEARS[0]} to ${YEARS.at(-1)}`;
$("years").style.setProperty("--years", YEARS.length);
render();
loadMap(setActive);
