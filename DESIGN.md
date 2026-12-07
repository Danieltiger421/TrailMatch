# TrailMatch Design

**Daniel Lin**

## Overview

I wanted TrailMatch to answer a simple question: what hikes can I find near a spot on the map? The site has 421 day hikes and summit routes across New England. `index.html` has the map controls, filters, results grid, and details dialog, and `style.css` handles how the page looks. `trails.js` stores the hike records. `card-photos.js` matches photo information to those records by trail ID, and `boundaries.js` supplies the outlines used by the map.

The two files that do most of the work are `map.js` and `app.js`. When someone clicks **Find trails**, `findTrails()` checks the form and calls `findNearbyTrails()`. That function goes through the hikes one at a time, measures how far each trailhead is from the pin, and makes a copy of each matching record with the distance saved as `pinDistance`.

`setNearbyTrails()` in `app.js` receives those records. Then `updateGrid()` applies the filters, sorts the hikes, and builds the cards. It sends the filtered list back to `showResults()` in `map.js` so the map markers and the cards show the same hikes.

## Key design decisions

1. **Keep the catalogue in the browser.** I wanted someone to be able to open `index.html` and use the site right away. A Flask app with SQLite could load records on demand and make it easier to update individual hikes. For a catalogue of 421 hikes, keeping the data in `trails.js` made setup simpler. The tradeoff is that the browser loads the entire catalogue, and updating a hike means editing the bundled file.

2. **Measure straight-line distance to the trailhead.** I used the trailhead because that’s where someone actually starts the hike. `findNearbyTrails()` calls Leaflet’s `distanceTo()`, converts metres to miles, and keeps hikes within the radius. Driving time would also be useful, especially when two places look close on the map but the roads take you around a mountain. Straight-line distance fits the circle the user sees and works with the coordinates already in the catalogue. That also means a hike can be five miles from the pin and still take much longer to drive to than another hike the same distance away.

3. **Use scenery to sort the results.** If someone selects Forest and Waterfall, I still want them to see a good forest hike. `getSceneryMatches()` collects the selected tags a hike has, and `compareRecommendations()` puts hikes with more matches first. Requiring every tag would make sense if the user needed all of them. I used ranking because I saw scenery as a preference. That means a hike with zero matching tags can still show up lower in the list.

## A challenge I worked through with Codex

One issue in the prototype showed up after a radius search. If you applied a filter, some cards and markers disappeared, but the message under the map still showed the same number of hikes.

The count came from two different points in the search. The status used the number of hikes in the circle before filtering, and the markers used the list after filtering. Codex moved the status update into `showResults()`. Now `updateGrid()` passes both the filtered list and the original count. `showResults()` uses the filtered list for the number it displays. It still needs the original count to tell whether the circle had no hikes to begin with or the filters removed them all. In the first case, the user can widen the radius. In the second, they can change the filters.

## Looking back

If I started over, I’d get the whole search working with three hikes before adding the full catalogue. With three records, I could predict exactly what should happen when one trailhead is on the edge of the circle, when the circle is empty, or when a filter removes the last result. I’d also check that the cards, markers, and count agree each time.

With more time, I’d add an optional driving-time estimate. The circle helps narrow down where to look, but when I’m deciding where to hike, I’d also want to know how long it takes to get to the trailhead.

## AI disclosure

TrailMatch started with my idea for a site that finds hikes near a point on a map. I used OpenAI Codex through ChatGPT to build the initial prototype. As I worked through the code, I tried to connect the search and filtering to what I knew from CS50. When I got stuck on how to implement or simplify something, I asked ChatGPT for an explanation or an example. I also used Codex to help check the code in Node, research trail and photo sources, and draft the documentation.

Codex generated parts and aided some of the initial HTML and CSS, the interface and filtering in `app.js`, and the Leaflet integration and radius search in `map.js' for areas that I did not know how to go forward with or understand how to implement the idea. It also helped compile the trail catalogue and photo information.

1. **Filter logic.** I thought about the filter as checking one hike at a time and adding it to a list if it passes. I asked ChatGPT how to write the logic with loops and `if` statements I could follow. Codex gave me revised code for the filter loop, input validation, empty-results messages, and card buttons. I kept those revisions and asked for comments on the parts I wanted to understand better. I left the difficulty check and scenery matcher as they were because I could already follow what they did.

2. **Map and radius search.** I understood the basic steps of the search: measure the distance, convert it to miles, and keep the hikes inside the radius. I needed help with Leaflet, especially making the pin draggable, using `distanceTo()`, and drawing the search area. I kept the Leaflet and geometry code Codex supplied. It also helped simplify how the site resets the search when someone changes the radius or clears the pin.

3. **Trail photos.** I asked Codex to help find photos associated with the hikes and organize the links and credits. I kept the lookup by trail ID so a card can find its photo information and the user can follow the link back to the source.
