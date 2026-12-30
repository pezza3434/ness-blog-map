// The key is public by design: it is restricted to this site's addresses in Google Cloud.
export const GMAPS_KEY = "AIzaSyB2TdOn2wNIxaCpBpVZPo0hPHhXuAxFwXs";
// The Map ID sets the map's style.
export const MAP_ID = "d2c86edbb3485ea6dc93d15b";

// A post's `theme` is travel or water. Posts marked `itinerary` also appear under Itineraries.
export const THEMES = {
  travel: { name: "Trips & Adventures", color: "var(--trip)", hex: "#ef4b3a" },
  water: { name: "On the water", color: "var(--water)", hex: "#1662d6" },
  itinerary: { name: "Itineraries", color: "var(--itinerary)", hex: "#d23f8c" },
};

// Shown on the card when a pin isn't an exact spot.
export const PRECISION_NOTES = {
  approx: "Approximate location: the post doesn't name an exact spot.",
  home: "Written at home; pinned to where she lived at the time.",
  area: "Pinned to the heart of a route or region.",
};
