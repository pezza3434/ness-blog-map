import { THEMES } from "./config.js";

const response = await fetch("data/posts.json");
if (!response.ok) throw new Error(`Could not load posts (${response.status})`);

export const POSTS = (await response.json()).map((post, id) => ({
  ...post,
  id,
  year: Number(post.date.slice(0, 4)),
}));

const first = Math.min(...POSTS.map((p) => p.year));
const last = Math.max(...POSTS.map((p) => p.year));
export const YEARS = Array.from({ length: last - first + 1 }, (_, i) => first + i);

export const filters = {
  query: "",
  themes: new Set(Object.keys(THEMES)),
  years: new Set(YEARS),
};

export function isVisible(post) {
  if (!filters.themes.has(post.theme) || !filters.years.has(post.year)) return false;
  return `${post.title} ${post.place} ${post.summary}`.toLowerCase().includes(filters.query);
}
