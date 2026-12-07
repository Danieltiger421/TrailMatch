// I used OpenAI Codex through ChatGPT to generate and revise the map code.
(() => {
  const basemap = "https://basemap.nationalmap.gov/arcgis/rest/services/";
  const boundarySource = '<a href="https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.2025.html" target="_blank" rel="noopener noreferrer">U.S. Census Bureau</a>';
  const metresPerMile = 1609.344;
  const radians = Math.PI / 180;

  // I used ChatGPT to set up Leaflet because I wasn't sure how to set the map bounds or add the scale and credits.
  const earthRadius = L.CRS.Earth.R;
  const map = L.map("trail-map", {
    maxBounds: [[39.6, -76.5], [48.7, -64.2]],
    maxBoundsViscosity: 1,
    maxZoom: 17,
    zoomSnap: 0.25,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    preferCanvas: true,
    attributionControl: false
  });
  L.control.attribution({prefix: false}).addAttribution(boundarySource).addTo(map);
  L.control.scale({metric: false, maxWidth: 120}).addTo(map);

  // Load the map background from the USGS tile server.
  function basemapLayer(service, credit) {
    const endpoint = `${basemap}${service}/MapServer`;
    return L.tileLayer(`${endpoint}/tile/{z}/{y}/{x}`, {
      attribution: `<a href="${endpoint}" target="_blank" rel="noopener noreferx  rer">${credit}</a>`,
      detectRetina: true,
      maxNativeZoom: L.Browser.retina ? 15 : 16,
      maxZoom: 18,
      noWrap: true
    });
  }

  const terrainLayer = basemapLayer("USGSTopo", "USGS The National Map");
  const mapElement = byId("trail-map");

  // I used ChatGPT to figure out how to shade everything outside New England using the state outlines.
  const regionPolygons = newEngland.region.coordinates;
  const maskPane = map.createPane("region-mask");
  maskPane.style.zIndex = "350";
  maskPane.style.pointerEvents = "none";
  const borderPane = map.createPane("state-borders");
  borderPane.style.zIndex = "370";
  borderPane.style.pointerEvents = "none";
  const outerRing = [[-105, 20], [-38, 20], [-38, 68], [-105, 68], [-105, 20]];
  const mask = L.geoJSON({
    type: "MultiPolygon",
    coordinates: polygonClipping.difference([[outerRing]], regionPolygons)
  }, {pane: "region-mask", interactive: false, stroke: false}).addTo(map);
  const borders = L.geoJSON(newEngland.states, {
    pane: "state-borders", interactive: false, fill: false, smoothFactor: 0.7, weight: 1.25
  }).addTo(map);

  const form = byId("map-search");
  const radius = byId("radius");
  const jump = byId("jump");
  const status = byId("map-status");
  const searchButton = byId("search-trails");
  const clearButton = byId("clear-map");
  const label = byId("pin-status");
  const legend = document.querySelector(".map-legend");

  // Add one option per hike to the Jump to menu.
  for (const hike of trails) {
    const option = document.createElement("option");
    option.value = hike.id;
    option.textContent = `${hike.name}, ${hike.stateCode}`;
    jump.append(option);
  }

  const displayed = new Map();

  // Keep the hike markers in one layer and give the search pin its own icon.
  const trailLayer = L.layerGroup().addTo(map);
  const hikeIcon = L.divIcon({className: "hike-marker", iconSize: [24, 24], iconAnchor: [12, 12], html: icon("mountain")});
  const markerIcon = L.divIcon({
    className: "map-pin", iconSize: [31, 39], iconAnchor: [15.5, 37],
    html: '<svg aria-hidden="true" viewBox="0 0 31 39"><path d="M15.5 37C13 33 2 22 2 15a13.5 13.5 0 0 1 27 0c0 7-11 18-13.5 22Z" fill="#e0ed97" stroke="#203c2e" stroke-width="2.5"/><circle cx="15.5" cy="15" r="5" fill="#203c2e"/></svg>'
  });

  let pin = null;
  let marker = null;
  let circle = null;
  let coverage = null;
  let shownResults = false;
  let highlighted = null;

  // Zoom out to show all six states.
  function overview() {
    map.invalidateSize();
    map.setMinZoom(2);
    map.fitBounds(borders.getBounds(), {paddingTopLeft: [32, 55], paddingBottomRight: [32, 24], animate: false});
    map.setMinZoom(map.getZoom());
  }

  // Choose the outline and fill used to draw the search area.
  function circleStyle() {
    return {
      color: "#2d6746",
      fill: false, weight: 2.5, dashArray: "5 3", interactive: false
    };
  }

  // I needed ChatGPT's help with the boundary math. Each edge crossing flips whether the point is inside.
  function insideRing(lon, lat, ring) {
    let inside = false;
    for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
      const [x, y] = ring[index];
      const [previousX, previousY] = ring[previous];
      if ((y > lat) !== (previousY > lat) && lon < (previousX - x) * (lat - y) / (previousY - y) + x) {
        inside = !inside;
      }
    }
    return inside;
  }

  // Check the outer boundary and skip points that fall in holes.
  function inNewEngland({lng, lat}) {
    return regionPolygons.some(([exterior, ...holes]) =>
      insideRing(lng, lat, exterior) && !holes.some(hole => insideRing(lng, lat, hole)));
  }

  // I used ChatGPT to work out the math for drawing a circle in latitude and longitude.
  function radiusRing(origin, miles) {
    const angle = miles * metresPerMile / earthRadius;
    const latitude = origin.lat * radians;
    const longitude = origin.lng * radians;
    const ring = [];
    for (let step = 0; step < 180; step++) {
      const bearing = step * 2 * radians;
      const destinationLat = Math.asin(Math.sin(latitude) * Math.cos(angle) +
        Math.cos(latitude) * Math.sin(angle) * Math.cos(bearing));
      const destinationLon = longitude + Math.atan2(Math.sin(bearing) * Math.sin(angle) * Math.cos(latitude),
        Math.cos(angle) - Math.sin(latitude) * Math.sin(destinationLat));
      ring.push([Number((destinationLon / radians).toFixed(6)), Number((destinationLat / radians).toFixed(6))]);
    }
    ring.push(ring[0]);
    return ring;
  }

  // Update the status message under the radius controls.
  function report(message, state = "") {
    status.textContent = message;
    status.dataset.state = state;
  }

  // Enable Find trails after placing a pin. Submitting checks the radius.
  function updateSearchButton() {
    searchButton.disabled = !pin;
  }

  // Redraw the circle and keep the shading inside the region.
  function refreshCircle() {
    if (!pin || !radius.validity.valid) {
      circle?.remove();
      coverage?.remove();
      return;
    }
    const miles = radius.valueAsNumber;
    const ring = radiusRing(pin, miles);
    const searchArea = polygonClipping.intersection([ring], regionPolygons);
    if (!coverage) coverage = L.geoJSON(null, {stroke: false, fillColor: "#a8ca69", fillOpacity: 0.20, interactive: false});
    coverage.clearLayers().addData({type: "MultiPolygon", coordinates: searchArea}).addTo(map);
    const positions = ring.map(([lon, lat]) => [lat, lon]);
    if (!circle) circle = L.polygon(positions, circleStyle());
    circle.setLatLngs(positions).addTo(map).bringToBack();
    coverage.eachLayer(layer => layer.bringToBack());

    // Show the coordinates and radius next to the pin.
    const latitude = `${Math.abs(pin.lat).toFixed(3)}° ${pin.lat < 0 ? "S" : "N"}`;
    const longitude = `${Math.abs(pin.lng).toFixed(3)}° ${pin.lng < 0 ? "W" : "E"}`;
    label.textContent = `${latitude}, ${longitude} · ${miles} mi radius`;
  }

  // Clear the active search when the user changes the pin or radius.
  function resetResults() {
    if (shownResults) {
      shownResults = false;
      setNearbyTrails(null);
    }
  }

  // Create the search pin on the first click and move it on later clicks.
  function placePin(latLng, zoom = false) {
    const position = L.latLng(latLng);
    if (!inNewEngland(position)) {
      if (marker && pin) {
        marker.setLatLng(pin);
      }
      report("Choose a point inside one of the six New England states.", "error");
      return;
    }
    resetResults();
    pin = position;

    // I used ChatGPT to figure out how to create a draggable Leaflet pin and read its new spot when the drag ends.
    if (!marker) {
      marker = L.marker(pin, {icon: markerIcon, draggable: true, title: "Search pin", alt: "Search pin"});
      marker.addTo(map);
      marker.on("dragend", function () {
        placePin(marker.getLatLng());
      });
    }
    marker.setLatLng(pin);
    label.hidden = !radius.validity.valid;
    clearButton.hidden = false;
    if (radius.validity.valid) {
      report("Pin placed. Select Find trails to search this circle.");
    } else {
      report("Enter a radius from 1 to 100 miles.");
    }
    refreshCircle();
    updateSearchButton();

    // Zoom in on the circle when the caller asks for it.
    if (zoom && radius.validity.valid && circle) {
      map.fitBounds(circle.getBounds(), {padding: [22, 22], maxZoom: 13, animate: false});
    }
  }

  // Changing the radius clears the search results and keeps the existing pin.
  function setRadius() {
    resetResults();
    const radiusIsValid = radius.validity.valid;
    label.hidden = !pin || !radiusIsValid;
    refreshCircle();
    updateSearchButton();

    // The radius only needs a status message after the user places a pin.
    if (!pin) {
      return;
    }
    if (radiusIsValid) {
      report("Radius updated. Select Find trails to search.");
    } else {
      report("Enter a radius from 1 to 100 miles.");
    }
  }

  // Remove the search layers and reset the map controls.
  function clearPin() {
    resetResults();
    // Some layers may be missing if the user clears an incomplete search.
    for (const layer of [marker, circle, coverage]) {
      if (layer) {
        layer.remove();
      }
    }
    marker = null;
    circle = null;
    coverage = null;
    pin = null;
    label.hidden = true;
    clearButton.hidden = true;
    jump.value = "";
    report("Click inside New England or choose a trailhead.");
    updateSearchButton();
    byId("centre-pin").focus({preventScroll: true});
  }

  // Keep hikes whose trailheads are within the chosen radius.
  function findNearbyTrails(searchPin, radiusMiles, hikes) {
    const records = [];
    for (const trail of hikes) {
      // Leaflet gives the distance in metres. Convert it to miles before comparing it with the radius.
      const distanceMetres = searchPin.distanceTo(trail.trailhead);
      const distanceMiles = distanceMetres / metresPerMile;
      if (distanceMiles <= radiusMiles) {
        // Keep the measured distance on a copy for sorting and display.
        records.push({...trail, pinDistance: distanceMiles});
      }
    }
    return records;
  }

  // Read the form, run the search and display its results.
  function findTrails(event) {
    event.preventDefault();
    if (!pin) {
      return;
    }
    if (!form.reportValidity()) {
      return;
    }

    const miles = radius.valueAsNumber;
    const records = findNearbyTrails(pin, miles, trails);
    shownResults = true;
    setNearbyTrails(records, miles);

    // Zoom to the circle once the search is done.
    if (circle) map.fitBounds(circle.getBounds(), {padding: [22, 22], maxZoom: 14, animate: false});
  }

  // Match the visible map markers to the filtered hike cards.
  function showResults(records, circleCount) {
    // Trailhead markers appear only for a radius search.
    if (!shownResults) {
      records = [];
    }
    legend.style.display = records.length ? "" : "none";
    if (shownResults) {
      if (records.length) {
        report(`Found ${records.length} ${records.length === 1 ? "hike" : "hikes"}. Use the markers or results below.`);
      } else if (circleCount) {
        report("No hikes in this circle match your filters. Try changing or resetting them.");
      } else {
        report("No catalogue hikes in this circle. Try a wider radius or move the pin.");
      }
    }

    // Track which hike IDs are still in the results.
    const wanted = new Set();
    for (const trail of records) {
      wanted.add(trail.id);
    }

    // I used ChatGPT to work out which markers to remove or add when the filters change.
    for (const [id, marker] of displayed) {
      if (wanted.has(id)) {
        continue;
      }
      trailLayer.removeLayer(marker);
      displayed.delete(id);
      if (highlighted === marker) {
        highlighted = null;
      }
    }
    for (const trail of records) {
      if (displayed.has(trail.id)) {
        continue;
      }
      const marker = L.marker(trail.trailhead, {icon: hikeIcon, title: trail.name, alt: trail.name, bubblingMouseEvents: false});
      const title = document.createElement("span");
      title.textContent = trail.name;
      marker.bindTooltip(title, {direction: "top", offset: [0, -12]});
      marker.on("click", () => openDetails(trail));
      marker.addTo(trailLayer);
      displayed.set(trail.id, marker);
    }
  }

  // Highlight the hike and zoom to its trailhead.
  function locate(id) {
    const marker = displayed.get(id);
    if (!marker) return;
    highlighted?.getElement()?.classList.remove("is-highlighted");
    highlighted = marker;
    marker.getElement()?.classList.add("is-highlighted");
    byId("map-section").scrollIntoView();
    mapElement.focus({preventScroll: true});
    map.setView(marker.getLatLng(), Math.max(map.getZoom(), 12), {animate: false});
    marker.openTooltip();
  }

  // Expose the map actions that app.js needs.
  window.trailMap = {showResults, locate, resize: () => requestAnimationFrame(() => map.invalidateSize())};

  // Press Enter on the map to place a pin at its centre.
  mapElement.addEventListener("keydown", event => {
    if (event.target === mapElement && event.key === "Enter") {
      event.preventDefault();
      placePin(map.getCenter());
    }
  });

  // Use the coordinates from the map click as the new pin.
  map.on("click", function (event) {
    jump.value = "";
    placePin(event.latlng);
  });

  // Connect the buttons, radius input, and trailhead menu to their handlers.
  byId("centre-pin").addEventListener("click", () => {
    jump.value = "";
    placePin(map.getCenter());
  });
  byId("reset-map").addEventListener("click", overview);
  radius.addEventListener("input", setRadius);
  jump.addEventListener("change", () => {
    const hike = trailById.get(jump.value);
    if (hike) placePin(hike.trailhead, true);
  });
  clearButton.addEventListener("click", clearPin);
  form.addEventListener("submit", findTrails);

  // Show an error if the terrain tiles fail to load.
  let receivedTile = false;
  terrainLayer.once("tileload", () => {
    receivedTile = true;
    if (!pin && status.dataset.state === "error" && status.textContent.startsWith("Map imagery")) {
      report("Click inside New England or choose a trailhead.");
    }
  });
  terrainLayer.on("tileerror", () => {
    if (!receivedTile && !pin) {
      report("Map imagery could not load. Check your connection.", "error");
    }
  });

  terrainLayer.addTo(map);
  overview();
  showResults([]);
  updateSearchButton();
})();