# Ness' bit of everything, mapped

An interactive map of the travel and water posts on [vanessadyson.com](https://vanessadyson.com/). Each post is a pin; click it for a photo, a short summary and a link to the full post.

Live at https://pezza3434.github.io/ness-blog-map/

## Running it

```bash
npm start
```

Then open http://localhost:8766. There is nothing to install and no build step: it is plain HTML, CSS and JavaScript modules. Keep port 8766, because the Google Maps key only accepts that one locally.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Page markup and link preview tags |
| `css/style.css` | All styling (always light) |
| `data/posts.json` | Every post: location, summary, theme |
| `js/config.js` | Google Maps key, Map ID, themes |
| `js/activities.js` | Activity buttons: names, icons and search words |
| `js/posts.js` | Loads the posts; search and filter state |
| `js/map.js` | Google map, pins, clusters |
| `js/card.js` | The card that opens on a pin |
| `js/app.js` | Side list, filters, and start-up |
| `scripts/check-posts.mjs` | Checks the post data |

## Adding a post

Add an object to `data/posts.json`:

| Field | Value |
|---|---|
| `title`, `url`, `summary`, `place` | Text |
| `date` | `YYYY-MM-DD` |
| `image` | Featured image URL, or empty for a coloured panel |
| `lat`, `lng` | Coordinates |
| `precision` | `exact`, `area`, `approx` or `home` |
| `theme` | `travel` or `water` |
| `itinerary` | `true` if the post gives a day-by-day plan or route a reader could follow; otherwise leave it out. The post then also appears under Itineraries |
| `activities` | List of keys from `js/activities.js`, such as `["hiking", "kayaking"]`. Leave it out if none fit |

Update the post count in the `og:description` tag in `index.html`, then run `npm run check`. The same check runs on GitHub for every pull request and every push to `main`.

## Deploying

GitHub Pages serves the `main` branch as it is, about a minute after each push.

The Maps key is public by design and restricted in Google Cloud to `https://pezza3434.github.io/*` and `http://localhost:8766/*`. Add any new domain there before using it.
