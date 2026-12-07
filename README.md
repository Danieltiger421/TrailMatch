# TrailMatch

**Daniel Lin**

I wanted a simple way to find hikes near a spot on the map. With TrailMatch, you can drop a pin, choose how far from it you want to search, and compare the hikes that come up. The site includes 421 day hikes and summit routes across Connecticut, Maine, Massachusetts, New Hampshire, Rhode Island, and Vermont.

You can also browse the full catalogue and narrow it down by difficulty, mileage, elevation gain, or state. Each hike has route information and links you can check before heading out.

## Demo video

[Watch the TrailMatch demo](https://www.youtube.com/watch?v=IMk8Kdktd1Y)

## Requirements and configuration

You’ll need a current browser with JavaScript enabled, such as Chrome, Firefox, Safari, or Edge. An internet connection is needed for the USGS terrain tiles, remotely hosted photos, and external links.

Leaflet and polygon-clipping are already included in `vendor/`. You can open the site directly in your browser. There’s nothing to install or compile, and no database, API key, or environment variable to set up.

## Setup and running

### Option 1: Use the website (easiest)

1. Go to **https://danieltiger421.github.io/TrailMatch/** in your browser.
2. You should see the New England map and the radius search form. Scroll down to see the filters and hike cards.

There's nothing to download or install. The site works on computers and phones.

### Option 2: Run it on your own computer

1. Download the project from [GitHub](https://github.com/Danieltiger421/TrailMatch) by clicking **Code**, then **Download ZIP**, or unzip `project.zip` if you were given it.
2. Open the folder that contains `index.html`. If you see a second `TrailMatch` folder inside the first one, open the inner folder. Keep `index.html` with the other project files, including `assets/` and `vendor/`.
3. Double-click `index.html` to open it in your browser. This method uses no terminal commands.
4. You should see the New England map and the radius search form. Scroll down to see the filters and hike cards.

## Using TrailMatch

1. **Try a radius search.** Pick **Mount Washington** from **Jump to**, leave the radius at **15 miles**, and click **Find trails**. You can also click inside New England to drop your own pin or use **Pin map centre**.
2. **Check what the distances mean.** You can search from 1 to 100 miles around the pin. The distance to a trailhead is measured in a straight line. Each card shows that distance separately from the hike’s round-trip mileage and elevation gain.
3. **Narrow down the hikes.** Search by peak, route, or trailhead name. You can also filter by state, difficulty, maximum round-trip mileage, or maximum elevation gain. Leave either maximum blank if you don’t want to set a limit.
4. **Try a scenery preference.** Select something you’d like to see, such as **Forest** or **Waterfall**. The sort switches to **Recommended** and puts hikes with more matching tags higher up. You can change the order with **Sort by**, including **Nearest to pin** during a radius search.
5. **Open a hike.** Click **Details** on a card or click its marker to see route stats, source links, and photo information where available. During a radius search, click **Map** on a card to centre the map on that hike’s trailhead.
6. **Try a different area.** Drag the pin or change the radius, then click **Find trails** again. **Reset** clears the catalogue filters, **Clear pin** returns to the full catalogue, and **Region view** zooms the map back out.

If there are no trailheads in the circle, move the pin or try a wider radius. If there are hikes in the circle but none match your filters, change or reset the filters. If the terrain tiles don’t load, you can still browse the catalogue and use **Jump to** to run a radius search.

## Data, files, and credits

- `index.html` and `style.css` define the page and how it looks.
- `app.js` handles filtering, sorting, hike cards, and the details dialog.
- `map.js` handles the pin, radius search, and trailhead markers.
- `trails.js` stores the hike records, including their coordinates, route stats, source links, and photo credits. Sources include [HikeNE](https://hikene.com/peaks) and [NH Family Hikes](https://www.nhfamilyhikes.com/).
- `card-photos.js` adds photo information, and `assets/` holds local images and fonts.
- `boundaries.js` contains simplified state outlines from the [U.S. Census Bureau](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.2025.html). The terrain background comes from [USGS topographic maps](https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer).

Mileage and elevation gain are estimates for the route shown on the card. They can vary depending on the source and how the route was measured. Photos show a summit, trail, or park associated with the hike.
