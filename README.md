# Ness' bit of everything, mapped

An interactive map of every post on [vanessadyson.com](https://vanessadyson.com/). Each post is a pin; click it for a photo, a short summary and a link to the full post.

Single static `index.html`: Leaflet + marker clustering, with an [OpenFreeMap](https://openfreemap.org) basemap (no API key). Post data is the `POSTS` array in the script.

To use Mapbox instead, paste a public token into `MAPBOX_TOKEN` in `index.html`.

## Adding a post
Add an object to `POSTS`: `t` title, `u` URL, `d` date (YYYY-MM-DD), `img` featured image URL, `place`, `lat`, `lng`, `prec` (exact/area/approx/home), `theme` (travel/water/life), `s` summary.
