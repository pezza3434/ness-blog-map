# Ness' bit of everything, mapped

An interactive map of every post on [vanessadyson.com](https://vanessadyson.com/). Each post is a pin; click it for a photo, a short summary and a link to the full post.

Single static `index.html` on Google Maps (vector map, Advanced Markers, `@googlemaps/markerclusterer`). Post data is the `POSTS` array in the script.

`GMAPS_KEY` and `MAP_ID` live near the top of the script. The key is public by design and restricted in Google Cloud to `https://pezza3434.github.io/*` and `http://localhost:8766/*`; add any new domain there before using it.

## Adding a post
Add an object to `POSTS`: `t` title, `u` URL, `d` date (YYYY-MM-DD), `img` featured image URL, `place`, `lat`, `lng`, `prec` (exact/area/approx/home), `theme` (travel/water/life), `s` summary.
