import { findActivities } from "./activities.js";
import { THEMES } from "./config.js";

const response = await fetch("data/posts.json");
if (!response.ok) throw new Error(`Could not load posts (${response.status})`);

export const POSTS = (await response.json()).map((post, id) => ({
  ...post,
  id,
  year: Number(post.date.slice(0, 4)),
  // Every filter the post appears under, and the one that sets its colour and label.
  themes: post.itinerary ? [post.theme, "itinerary"] : [post.theme],
  activities: post.activities ?? [],
  mainTheme: post.itinerary ? "itinerary" : post.theme,
}));

const years = POSTS.map((p) => p.year);
export const FIRST_YEAR = Math.min(...years);
export const LAST_YEAR = Math.max(...years);

export const filters = {
  query: "",
  themes: new Set(Object.keys(THEMES)),
  activity: null,
};

export const inActiveTheme = (post) => post.themes.some((key) => filters.themes.has(key));

export function isVisible(post) {
  if (!inActiveTheme(post)) return false;
  if (filters.activity && !post.activities.includes(filters.activity)) return false;
  return (
    `${post.title} ${post.place} ${post.summary}`.toLowerCase().includes(filters.query) ||
    findActivities(filters.query).some((key) => post.activities.includes(key))
  );
}
