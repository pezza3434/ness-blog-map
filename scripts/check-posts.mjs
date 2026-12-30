// Checks data/posts.json for mistakes before they reach the live map.
import { readFile } from "node:fs/promises";
import { ACTIVITIES } from "../js/activities.js";
import { PRECISION_NOTES, THEMES } from "../js/config.js";

const posts = JSON.parse(await readFile(new URL("../data/posts.json", import.meta.url), "utf8"));
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const precisions = ["exact", ...Object.keys(PRECISION_NOTES)];
const errors = [];
const seen = new Set();

for (const [i, post] of posts.entries()) {
  const check = (ok, message) => ok || errors.push(`#${i} "${post.title}": ${message}`);
  for (const key of ["title", "url", "date", "place", "summary"])
    check(typeof post[key] === "string" && post[key].trim(), `missing ${key}`);
  check(/^\d{4}-\d{2}-\d{2}$/.test(post.date) && !isNaN(Date.parse(post.date)), "date must be YYYY-MM-DD");
  check(/^https?:\/\//.test(post.url), "url must start with http");
  check(!post.image || /^https:\/\//.test(post.image), "image must start with https");
  check(typeof post.lat === "number" && Math.abs(post.lat) <= 90, "lat must be between -90 and 90");
  check(typeof post.lng === "number" && Math.abs(post.lng) <= 180, "lng must be between -180 and 180");
  check(Object.hasOwn(THEMES, post.theme) && post.theme !== "itinerary", `unknown theme "${post.theme}"`);
  check([undefined, true].includes(post.itinerary), "itinerary must be true or left out");
  check(precisions.includes(post.precision), `unknown precision "${post.precision}"`);
  for (const key of post.activities ?? [])
    check(Object.hasOwn(ACTIVITIES, key), `unknown activity "${key}"`);
  check(!seen.has(post.url), "duplicate url");
  seen.add(post.url);
}

if (!html.includes(`content="${posts.length} blog posts`))
  errors.push(`index.html: og:description should say "${posts.length} blog posts"`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${posts.length} posts OK`);
