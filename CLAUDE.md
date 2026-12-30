# Ness blog map

Interactive map of the travel and water posts on vanessadyson.com. Home and personal posts are left out on purpose. Plain HTML, CSS and JavaScript modules: no build step, no dependencies to install. Keep it that way unless asked.

See [README.md](README.md) for the file layout and the fields in `data/posts.json`.

## Commands

- `npm start`: serve at http://localhost:8766. The Google Maps key rejects any other local port.
- `npm run check`: validate the post data. Run it after every change to `data/posts.json`.

## Deploying

Pushing to `main` deploys: GitHub Pages serves the branch as it is, about a minute later, at https://pezza3434.github.io/ness-blog-map/. There is no staging site, so test locally first, then check the live page after pushing.

The post data check also runs on GitHub, but a failure does not stop the deploy.

## Adding posts

- New posts can be read from the WordPress.com public API: `https://public-api.wordpress.com/wp/v2/sites/vanessadyson.com/posts`
- Write a one or two sentence summary in our own words, and set `precision` honestly: only use `exact` when the post names the spot.
- List every activity the writer actually did in `activities`, using the keys in `js/activities.js`.
- Update the post count in the `og:description` tag in `index.html`. The check fails if it is wrong.

## Things to know

- The Maps key in `js/config.js` is meant to be public. It is restricted by website address in Google Cloud, so a new domain must be added there first.
- Photos load straight from the blog, resized with `?w=…&h=…&crop=1`. Fetching many at once gets rate limited (429).
- The page is designed to work in an iframe on the blog. `js/card.js` opens posts in the same tab when embedded.
- At 760px wide and below, the layout stacks and the card shrinks. This width is set in both `css/style.css` and `js/app.js`. Check phone size after changing the card or layout.
- `og-image.jpg` (1200×630) is the link preview image. Its address in `index.html` must be absolute.
