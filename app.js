const icons = {
  layers: '<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  mountain: '<path d="m2.5 17 6-10 3.7 6 2.8-4L21.5 17"/><path d="M3 19h18m-14-8 1.5 1.5L10 11"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M13 5h6v6m0-6-8 8m6 0v6H5V7h6"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  filter: '<path d="M3 6h5m4 0h9M3 12h9m4 0h5M3 18h3m4 0h11"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  distance: '<circle cx="5" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 7h8.5a2.5 2.5 0 1 1 0 5h-7a2.5 2.5 0 0 0 0 5H17"/>',
  gain: '<path d="m2 19 6-9 3 4 4.5-7 6.5 12z"/><path d="m13 11 2.5 2 2-2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  cloud: '<path d="M7 18a4 4 0 1 1 .6-8 5.5 5.5 0 0 1 10.7 1.5 3.3 3.3 0 0 1-.3 6.5z"/>'
};

// Wrap the named SVG path in an SVG element so the browser can draw it.
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

document.querySelectorAll("[data-icon]").forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});

// Connect JavaScript to the controls and result container in index.html.
function byId(id) {
  return document.getElementById(id);
}

// Build a lookup so a card button can find its hike by ID.
const trailById = new Map();
for (const trail of trails) {
  trailById.set(trail.id, trail);
}
const filterForm = byId("filters");
const distance = byId("distance");
const gain = byId("gain");
const region = byId("region");
const sort = byId("sort");
const grid = byId("trail-grid");
const modal = byId("modal");
const modalContent = byId("modal-content");
const number = new Intl.NumberFormat("en-US");
const imageSources = {};

let nearbyTrails = null;

// Encode special characters before putting text from a record into HTML.
function escapeText(value) {
  const substitutions = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
  return String(value).replace(/[&<>"']/g, char => substitutions[char]);
}

// The map sends back the hikes in the circle. Use those to update the cards.
// null brings back all the hikes. [] means the search found zero hikes.
function setNearbyTrails(records, radius) {
  const nearestOption = sort.querySelector('option[value="near"]');
  if (records === null) {
    nearbyTrails = null;
    sort.value = "recommended";
    nearestOption.hidden = true;
    byId("collection-title").textContent = "Explore New England hikes";
    byId("collection-description").textContent = `${trails.length} day hikes and summit routes across New England.`;
    byId("units-note").textContent = "Round-trip mileage · Sourced elevation gain";
  } else {
    nearbyTrails = {radius, trails: records};
    sort.value = "near";
    nearestOption.hidden = false;
    byId("collection-title").textContent = "Hikes in your circle";
    byId("collection-description").textContent = `Catalogue hikes with trailheads within ${radius} mi of your pin.`;
    byId("units-note").textContent = "Straight-line distance from pin to trailhead";
  }
  updateGrid();
}

// Display the photo associated with a trail record.
function photo(trail, className = "") {
  if (!trail.photoSource) return "";
  if (trail.photoExternal) {
    const label = trail.highPointLabel ? "View overlook photo" : "View summit photo";
    return externalLink(trail.photoSource, `${label} ${icon("external")}`, `photo-external ${className}`);
  }
  const src = imageSources[trail.id] || trail.photoUrl || `assets/${trail.id}.jpg`;
  const fallback = trail.photoUrl ? ` data-fallback="${trail.id}"` : "";
  const position = trail.photoPosition ? ` style="object-position:${trail.photoPosition}"` : "";
  return `<img class="${className}" src="${src}" alt="${escapeText(trail.photoAlt)}" loading="lazy"${fallback}${position}>`;
}

// Remote photos link to the original source if the image fails to load.
document.addEventListener("error", event => {
  const image = event.target;
  const trail = image instanceof HTMLImageElement && trailById.get(image.dataset.fallback);
  if (!trail) return;
  const classes = [...image.classList].join(" ");
  image.outerHTML = externalLink(trail.photoSource, `View photo ${icon("external")}`, `photo-external ${classes}`);
}, true);

// Make the difficulty badge. The data-level attribute lets CSS colour each level.
function difficulty(trail) {
  return `<span class="difficulty" data-level="${trail.difficulty.toLowerCase().replaceAll(" ", "-")}">${trail.difficulty}</span>`;
}

// Turn each scenery tag into its own label on the card.
function tags(trail) {
  let items = "";
  for (const tag of trail.scenery) {
    items += `<li class="tag">${tag}</li>`;
  }
  return `<ul class="tags" aria-label="Scenery">${items}</ul>`;
}

// Build a reusable link for photo credits, route sources and forecasts.
function externalLink(url, label, className = "inline-link") {
  return `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

// Add the credit link only when the record has a photo source.
function photoCredit(trail) {
  if (!trail.photoSource) return "";
  const licence = trail.license ? ` · ${externalLink(trail.license[1], trail.license[0])} · Resized and displayed with a crop` : "";
  return `<small class="modal-photo-credit">${escapeText(trail.photoAlt)}<br>Photo credit ${externalLink(trail.photoSource, escapeText(trail.photoCredit))}${licence}</small>`;
}

// Use the forecast coordinates to link to the National Weather Service.
function forecastLink(trail) {
  if (!trail.point) return "";
  const [lat, lon] = trail.point;
  return externalLink(`https://forecast.weather.gov/MapClick.php?lat=${lat}&lon=${lon}`,
    `${icon("cloud")} Forecast near ${escapeText(trail.pointName || "trail")} ${icon("external")}`, "button");
}

// Format the straight-line distance to a trailhead for display.
function milesText(value) {
  if (value < 0.1) return "Under 0.1 mi";
  return `${Math.round(value * 10) / 10} mi`;
}

// Make the HTML for one hike. updateGrid() adds it to the page.
function card(trail, matches, matching) {
  const name = escapeText(trail.name);
  // Prepare optional sections before building the card template.
  let pinDistance = "";
  if (Number.isFinite(trail.pinDistance)) {
    pinDistance = `<p class="pin-distance">${icon("pin")} ${escapeText(milesText(trail.pinDistance))} to trailhead</p>`;
  }

  let description = "";
  if (trail.description) {
    description = `<p class="card-desc">${escapeText(trail.description)}</p>`;
  }

  let sceneryNote = "";
  if (matching && matches.length > 0) {
    sceneryNote = `<p class="match-note">Matches ${matches.join(", ").toLowerCase()}</p>`;
  }

  let mapButton = "";
  if (nearbyTrails !== null) {
    mapButton = `<button type="button" data-action="locate" data-trail="${trail.id}" aria-label="Show ${name} trailhead on map">${icon("pin")} Map</button>`;
  }
  return `<article class="trail-card" data-card="${trail.id}">
    <div class="card-photo${trail.photoSource ? "" : " no-photo"}">
      ${photo(trail)}
      ${difficulty(trail)}
    </div>
    <div class="card-body">
      <p class="card-place">${icon("pin")} ${trail.place}</p>
      <h3>${name}</h3>
      <p class="trail-route">${escapeText(trail.routeName)}</p>
      <p class="stats">
        <span>${icon("distance")} ${trail.distance} mi round trip</span>
        <span>${icon("gain")} ${number.format(trail.gain)} ft gain</span>
      </p>
      ${pinDistance}
      ${description}
      ${tags(trail)}
      ${sceneryNote}
      <div class="card-actions">
        <button class="details-button" type="button" data-action="details" data-trail="${trail.id}"
          aria-label="Details for ${name}">Details ${icon("right")}</button>
        ${mapButton}
      </div>
    </div>
  </article>`;
}

function matchesDifficulty(trail, selectedDifficulty) {
  // A blank value means the user picked All difficulties.
  if (selectedDifficulty === "") {
    return true;
  }
  return trail.difficulty === selectedDifficulty;
}

// Keep the scenery tags the user picked that this hike actually has.
// Each matching tag is worth one point.
function getSceneryMatches(trail, selectedScenery) {
  const matches = [];
  for (const tag of trail.scenery) {
    if (selectedScenery.includes(tag)) {
      // Save the tag itself so the card can name what matched.
      matches.push(tag);
    }
  }
  return matches;
}

// I asked ChatGPT why subtracting the scores in this order puts the higher score first.
function compareRecommendations(first, second) {
  const firstScore = first.matches.length;
  const secondScore = second.matches.length;
  // A higher first score gives a negative result, so sort puts it first.
  return secondScore - firstScore;
}

// ChatGPT helped me work out why a blank grid needs two different messages.
// An empty circle takes a new search. Hikes hidden by filters take a filter change.
function showEmptyResults(isNearby, candidateCount) {
  let title = "No hikes match your filters";
  let message = "Try changing or resetting your filters.";
  let action = '<button class="button accent" type="button" data-action="reset">Reset filters</button>';

  if (isNearby && candidateCount === 0) {
    title = "No catalogue hikes in this circle";
    message = "Try moving the pin or increasing the search radius.";
    // Resetting filters cannot add hikes to an empty circle.
    action = "";
  } else if (isNearby) {
    title = "No hikes in this circle match your filters";
  }

  grid.innerHTML = `<div class="empty-state"><h3>${title}</h3><p>${message}</p>${action}</div>`;
}

// ChatGPT helped me revise this check so I could show which input was invalid
// and keep the last results on screen while the user fixes it.
function filtersAreValid() {
  let hasInvalidField = false;
  const fields = [distance, gain];

  // Check both fields so each one shows its own validation state.
  for (const field of fields) {
    if (field.validity.valid) {
      field.setAttribute("aria-invalid", "false");
    } else {
      field.setAttribute("aria-invalid", "true");
      hasInvalidField = true;
    }
  }

  byId("filter-error").hidden = !hasInvalidField;
  return !hasInvalidField;
}

// If the user leaves this blank, let any mileage or gain through.
function readMaximum(field) {
  if (field.value === "") {
    return Infinity;
  }
  return field.valueAsNumber;
}

// Read the filters, sort the hikes that pass, and show the cards.
function updateGrid() {
  // Leave the last results on screen while the user fixes an invalid field.
  if (!filtersAreValid()) {
    return;
  }
  const isNearby = nearbyTrails !== null;
  const scenery = new FormData(filterForm).getAll("scenery");
  const query = byId("hike-search").value.trim().toLowerCase();
  const selectedDifficulty = byId("difficulty-filter").value;
  const distanceLimit = readMaximum(distance);
  const gainLimit = readMaximum(gain);
  // ChatGPT helped me understand why an empty radius search should stay empty.
  // Fall back to all trails only when there is no active search.
  const candidates = nearbyTrails?.trails ?? trails;
  const list = [];
  const selectedRegion = region.value;

  // I asked ChatGPT how to make this loop easier to follow. It showed me how
  // to check one rule at a time and skip to the next hike as soon as one fails.
  for (const trail of candidates) {
    if (selectedRegion !== "" && trail.region !== selectedRegion) {
      continue;
    }
    if (!matchesDifficulty(trail, selectedDifficulty)) {
      continue;
    }

    const withinLimits = trail.distance <= distanceLimit && trail.gain <= gainLimit;
    if (!withinLimits) {
      continue;
    }

    // A search can match the hike name, route name, or trailhead name.
    const matchesSearch = trail.name.toLowerCase().includes(query)
      || trail.routeName.toLowerCase().includes(query)
      || trail.trailheadName.toLowerCase().includes(query);
    if (!matchesSearch) {
      continue;
    }

    // Check scenery after filtering because it only changes the order.
    const matches = getSceneryMatches(trail, scenery);
    list.push({trail, matches});
  }

  // Recommended gives one point per matching scenery tag.
  const order = {
    recommended: compareRecommendations,
    near: (a, b) => (a.trail.pinDistance ?? Infinity) - (b.trail.pinDistance ?? Infinity),
    distance: (a, b) => a.trail.distance - b.trail.distance,
    gain: (a, b) => a.trail.gain - b.trail.gain,
    name: (a, b) => a.trail.name.localeCompare(b.trail.name)
  };
  // The dropdown value chooses a comparison function from order. A 2-point hike sorts above a 1-point hike.
  list.sort(order[sort.value]);
  // Use the filtered list for the count, the empty message and the cards.
  byId("results-count").textContent = `${number.format(list.length)} ${list.length === 1 ? "hike" : "hikes"}`;
  if (list.length === 0) {
    showEmptyResults(isNearby, candidates.length);
  } else {
    // Build the HTML for one card per result, then update the page once.
    let cardsHTML = "";
    for (const result of list) {
      cardsHTML += card(result.trail, result.matches, scenery.length > 0);
    }
    grid.innerHTML = cardsHTML;
  }
  // Give the map the same hikes so the markers match the cards.
  const visibleTrails = [];
  for (const result of list) {
    visibleTrails.push(result.trail);
  }
  window.trailMap?.showResults(visibleTrails, candidates.length);
}

// Restore the filter form defaults, choose a sort order and render again.
function resetFilters() {
  filterForm.reset();
  sort.value = nearbyTrails ? "near" : "recommended";
  updateGrid();
}

// Show one hike’s route, source links and stats in a details panel.
function openDetails(trail) {
  byId("modal-title").textContent = trail.name;
  const [headLat, headLon] = trail.trailhead;
  const mapUrl = `https://www.openstreetmap.org/?mlat=${headLat}&mlon=${headLon}#map=16/${headLat}/${headLon}`;
  const metrics = [
    ["Round trip", `${trail.distance} mi`],
    ["Elevation gain", `${number.format(trail.gain)} ft`]
  ];
  if (Number.isFinite(trail.summitElevation)) {
    const elevationLabel = trail.highPointLabel || "Summit elevation";
    metrics.push([elevationLabel, `${number.format(trail.summitElevation)} ft`]);
  }
  metrics.push(["Route type", trail.type]);

  let metricsHTML = "";
  for (const [label, value] of metrics) {
    metricsHTML += `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  }
  modalContent.innerHTML = `
    ${photo(trail, "details-photo")}
    ${photoCredit(trail)}
    <div class="details-intro"><p>${icon("pin")} ${trail.place}</p>${difficulty(trail)}</div>
    <dl class="detail-stats">${metricsHTML}</dl>
    <p class="detail-copy"><strong>${escapeText(trail.routeName)}</strong> · ${escapeText(trail.trailheadName)}</p>
    ${trail.description ? `<p class="detail-copy">${escapeText(trail.description)}</p>` : ""}
    ${trail.terrain ? `<p class="detail-copy"><strong>Terrain.</strong> ${escapeText(trail.terrain)}</p>` : ""}
    ${tags(trail)}
    <div class="route-links">
      ${externalLink(trail.source, `Route guide ${icon("external")}`, "button")}
      ${externalLink(mapUrl, `Trailhead map ${icon("external")}`, "button")}
      ${forecastLink(trail)}
      ${trail.gainSource ? externalLink(trail.gainSource, "Elevation gain source", "inline-link metric-link") : ""}
      ${trail.summitSource ? externalLink(trail.summitSource, "Summit elevation source", "inline-link metric-link") : ""}
      ${trail.locationSource ? externalLink(trail.locationSource, "Trailhead source", "inline-link metric-link") : ""}
    </div>
    ${trail.point ? '<p class="modal-note">The National Weather Service link opens a point forecast for the named location.</p>' : ""}`;
  modal.showModal();
}

// Listen for changes to the controls and redraw the results.
filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  updateGrid();
});
filterForm.addEventListener("input", function (event) {
  if (event.target.name === "scenery") {
    sort.value = "recommended";
  }
  updateGrid();
});
sort.addEventListener("change", updateGrid);
byId("reset").addEventListener("click", resetFilters);

// ChatGPT helped me figure out how one listener on the grid can handle
// clicks on Details and Map even after updateGrid() replaces the cards.
function handleGridClick(event) {
  // If the user clicks the icon, look up the button it belongs to.
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const action = button.dataset.action;
  if (action === "reset") {
    resetFilters();
    byId("distance").focus();
    return;
  }

  // Details and Map buttons both carry the hike ID in their data-trail attribute.
  const trail = trailById.get(button.dataset.trail);
  if (!trail) {
    return;
  }

  if (action === "details") {
    openDetails(trail);
    return;
  }

  if (action === "locate" && window.trailMap) {
    window.trailMap.locate(trail.id);
  }
}

// The grid stays on the page when its cards are replaced.
grid.addEventListener("click", handleGridClick);

modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
    event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});

updateGrid();