/* global google, markerClusterer */
import { createCard } from "./card.js";
import { GMAPS_KEY, MAP_ID, THEMES } from "./config.js";
import { isVisible, POSTS } from "./posts.js";
import { elementFrom } from "./utils.js";

let map = null;
let clusterer = null;
let popup = null;
let markers = [];
let onSelect = () => {};

// Calls `selectHandler` with a post id when its card opens, or -1 when the card closes.
export function loadMap(selectHandler) {
  onSelect = selectHandler;
  window.initMap = initMap;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://maps.googleapis.com/maps/api/js?key=${GMAPS_KEY}&v=weekly&libraries=marker&loading=async&callback=initMap`;
  document.head.append(script);
}

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    mapId: MAP_ID,
    center: { lat: 30, lng: 20 },
    zoom: 2,
    isFractionalZoomEnabled: true,
    colorScheme: "LIGHT",
    // The sea colour, so no grey shows where the world ends on tall phone screens.
    backgroundColor: "#58cee4",
    disableDefaultUI: true,
    zoomControl: true,
    clickableIcons: false,
  });
  popup = new google.maps.InfoWindow({ headerDisabled: true, maxWidth: 320 });
  markers = POSTS.map(createMarker);
  clusterer = new markerClusterer.MarkerClusterer({
    map,
    markers: [],
    algorithm: new markerClusterer.SuperClusterAlgorithm({ radius: 48, maxZoom: 15 }),
    renderer: { render: renderCluster },
  });
  map.addListener("click", () => popup.close());
  popup.addListener("closeclick", () => onSelect(-1));
  updateMarkers();
  fitVisible();
}

function createMarker(post) {
  const marker = new google.maps.marker.AdvancedMarkerElement({
    position: { lat: post.lat, lng: post.lng },
    content: elementFrom(
      `<svg class="pin" viewBox="0 0 26 34"><path d="M13 33s11-11.2 11-19.5C24 6.6 19.1 2 13 2S2 6.6 2 13.5C2 21.8 13 33 13 33z" fill="${THEMES[post.mainTheme].hex}" stroke="#fff" stroke-width="2.2"/><circle cx="13" cy="13" r="4.2" fill="#fff"/></svg>`,
    ),
    title: post.title,
    gmpClickable: true,
  });
  marker.post = post;
  marker.addEventListener("gmp-click", () => showCard(post, marker));
  return marker;
}

// A cluster is a small pie chart of the themes inside it.
function renderCluster({ count, position, markers: members }) {
  let angle = 0;
  const slices = Object.entries(THEMES).map(([key, theme]) => {
    const start = angle;
    angle += (members.filter((m) => m.post.mainTheme === key).length / count) * 360;
    return `${theme.hex} ${start}deg ${angle}deg`;
  });
  const size = count > 20 ? 50 : count > 8 ? 44 : 38;
  return new google.maps.marker.AdvancedMarkerElement({
    position,
    content: elementFrom(
      `<div class="clu" style="width:${size}px;height:${size}px;background:conic-gradient(${slices.join(",")});transform:translateY(50%)">${count}</div>`,
    ),
    zIndex: 1000 + count,
    title: `${count} posts`,
  });
}

export function updateMarkers() {
  if (!clusterer) return;
  clusterer.clearMarkers(true);
  clusterer.addMarkers(markers.filter((m) => isVisible(m.post)));
}

function showCard(post, anchor) {
  popup.setContent(
    createCard(post, () => {
      popup.close();
      onSelect(-1);
    }),
  );
  if (anchor) {
    popup.setOptions({ pixelOffset: null });
    popup.open({ map, anchor });
  } else {
    // The pin is inside a cluster, so place the card at the post's position instead.
    popup.setOptions({
      position: { lat: post.lat, lng: post.lng },
      pixelOffset: new google.maps.Size(0, -36),
    });
    popup.open({ map });
  }
  onSelect(post.id);
}

export function openPost(id) {
  if (!map) return;
  const post = POSTS[id];
  popup.close();
  if (map.getZoom() < 11) map.setZoom(11);
  map.panTo({ lat: post.lat, lng: post.lng });
  google.maps.event.addListenerOnce(map, "idle", () =>
    setTimeout(() => showCard(post, markers[id].map ? markers[id] : null), 60),
  );
}

export function fitVisible() {
  if (!map) return;
  const visible = POSTS.filter(isVisible);
  if (!visible.length) return;
  if (visible.length === 1) {
    map.setCenter({ lat: visible[0].lat, lng: visible[0].lng });
    map.setZoom(8);
    return;
  }
  const lats = visible.map((p) => p.lat);
  const lngs = visible.map((p) => p.lng);
  // Explicit edges, so the view never wraps the wrong way round the globe.
  map.fitBounds(
    { south: Math.min(...lats), north: Math.max(...lats), west: Math.min(...lngs), east: Math.max(...lngs) },
    { top: 48, left: 24, right: 24, bottom: 16 },
  );
  google.maps.event.addListenerOnce(map, "idle", () => {
    if (map.getZoom() > 8) map.setZoom(8);
  });
}
