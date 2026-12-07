// I used ChatGPT (OpenAI Codex) to help research and compile the TrailMatch catalogue.
// That work included route distances, elevation gains, trailhead coordinates,
// route sources, and attribution for existing photos.
const commons = "https://commons.wikimedia.org/wiki/File:";
const nps = "https://www.nps.gov/thingstodo/";
const cc = version => [`CC BY-SA ${version}`, `https://creativecommons.org/licenses/by-sa/${version}/`];
const photoFile = name => commons + encodeURIComponent(name.replaceAll(" ", "_"));

// Each object describes one route. id identifies it, while name is displayed on the card.
// trailhead is [latitude, longitude] for map search. distance is round-trip miles and gain is feet.
// difficulty drives filtering. scenery supplies the tags used by Recommended.
const trails = [
  {
    id: "washington", name: "Mount Washington", routeName: "Tuckerman Ravine Trail",
    place: "Pinkham Notch, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Pinkham Notch Visitor Center", trailhead: [44.25758, -71.25352],
    point: [44.27053, -71.30325], pointName: "Mount Washington", summitElevation: 6288,
    distance: 8.4, gain: 4250, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Waterfall", "Forest"],
    description: "Climb from Pinkham Notch through Tuckerman Ravine to New England's highest summit.",
    terrain: "The ravine headwall and summit cone are steep and exposed. Check ravine trail status and summit weather.",
    source: "https://mountwashington.org/top-trails-for-hiking-mount-washington-according-to-white-mountain-hiking-legends/",
    locationSource: "https://www.backpacker.com/trips/white-mountain-national-forest-mount-washington-via-tuckerman-boott-spur-loop/?scope=anon",
    summitSource: "https://www.mountwashington.org/uploads/pdf/21_STP_Map.pdf#page=1",
    photoAlt: "White Mountain ridges photographed from the summit of Mount Washington.",
    photoCredit: "David Zhang / Wikimedia Commons",
    photoSource: photoFile("Mount Washington (New Hampshire) (21724910864).jpg"), license: cc("2.0")
  },
  {
    id: "garfield", name: "Mount Garfield", routeName: "Garfield Trail and Garfield Ridge Trail",
    place: "White Mountain National Forest, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Garfield Trailhead, Gale River Loop Road", trailhead: [44.22893, -71.63318],
    point: [44.18701, -71.61092], pointName: "Mount Garfield", summitElevation: 4500,
    distance: 10, gain: 3000, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Follow Garfield Trail through the woods, then climb Garfield Ridge Trail to the open summit.",
    terrain: "The steepest section leads to the former fire tower foundation. Check the Gale River Loop Road gate, which can add walking distance.",
    source: "https://nhmountainhiking.com/hike/garfield/info.html",
    locationSource: "https://nhmountainhiking.com/hike/garfield/directions.html",
    summitSource: "https://nh48.info/peak/mount-garfield",
    photoAlt: "Autumn panorama from the summit of Mount Garfield.",
    photoCredit: "NH48 Info",
    photoSource: "https://photos.nh48.info/cdn-cgi/image/format=jpg,quality=88,width=1800/mount-garfield/mount-garfield__007.jpg",
    photoExternal: true
  },
  {
    id: "franconia", name: "Franconia Ridge Loop", routeName: "Falling Waters, Franconia Ridge, Greenleaf and Old Bridle Path",
    place: "Franconia Notch, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Lafayette Place east lot", trailhead: [44.14206, -71.68140],
    point: [44.16070, -71.64436], pointName: "Mount Lafayette", summitElevation: 5249,
    distance: 8.9, gain: 4000, difficulty: "Hard", type: "Loop",
    scenery: ["Summit", "Waterfall", "Forest"],
    description: "Climb past waterfalls, then cross Little Haystack, Lincoln and Lafayette on an open ridge.",
    terrain: "Sustained climbing, brook crossings and exposed alpine terrain. Check the state park's Falling Waters route updates.",
    source: "https://www.nhstateparks.org/NHStateParks/media/NHStateParks/PDFs/Parks/Franconia%20Notch/2025_FranconiaNotch_Brochure_Print.pdf#page=2",
    gainSource: "https://www.cannonmt.com/attractions/hiking-hiker-parking",
    locationSource: "https://raysnotebook.info/atp/mainview/ATP-NH-04.html",
    photoAlt: "Mount Lincoln seen from the summit of Little Haystack, one of the three summits on this loop.",
    photoCredit: "Paulba Legend / Wikimedia Commons", photoSource: photoFile("Mount Lincoln from Little Haystack.JPG"), license: cc("3.0")
  },
  {
    id: "north-ridge", name: "Cadillac Mountain", routeName: "Cadillac North Ridge Trail",
    place: "Acadia National Park, ME", region: "maine", stateCode: "ME",
    trailheadName: "North Ridge Trailhead, Park Loop Road", trailhead: [44.37829, -68.22950],
    point: [44.3515, -68.2250], pointName: "Cadillac Mountain", summitElevation: 1530,
    distance: 4.4, gain: 1130, difficulty: "Medium", type: "Out and back",
    scenery: ["Summit", "Coast"],
    description: "Climb open granite slabs to the Cadillac summit area above Frenchman Bay.",
    terrain: "Rock steps and exposed granite. The route starts at the North Ridge roadside pull-off.",
    source: nps + "hike-cadillac-north-ridge-trail.htm",
    gainSource: "https://www.acadianationalpark.com/trails/cadillac_mountain.php",
    summitSource: "https://www.nps.gov/acad/planyourvisit/cadillac-mountain.htm",
    locationSource: "https://npgallery.nps.gov/AssetDetail/a7ddfb24-fae4-480d-ac6e-92aff0a0a0ae",
    photoAlt: "Sunrise from the Cadillac Mountain summit area.",
    photoCredit: "Tony Webster / Wikimedia Commons", photoSource: photoFile("Cadillac Mountain Sunrise, Acadia National Park (30621606400).jpg"), license: cc("2.0")
  },
  {
    id: "mansfield", name: "Mount Mansfield", routeName: "Sunset Ridge Trail to the Chin",
    place: "Underhill State Park, VT", region: "vermont", stateCode: "VT",
    trailheadName: "Underhill State Park parking area", trailhead: [44.5291, -72.8431],
    point: [44.54395, -72.81431], pointName: "The Chin", summitElevation: 4395,
    distance: 6.2, gain: 2628, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Follow Sunset Ridge to the Long Trail and finish at Vermont's highest summit.",
    terrain: "The upper ridge has rocky ledges and sustained exposure. The starting point is the in-park lot.",
    source: "https://greenmountainclub.org/hikes/sunset-ridge-to-mansfield-summit-the-chin/",
    locationSource: "https://www.vtstateparks.com/parks/underhill",
    photoAlt: "The view west-northwest from the Chin, Mount Mansfield's highest summit.",
    photoCredit: "Famartin / Wikimedia Commons",
    photoSource: photoFile("2017-09-11 13 44 54 View west-northwest from the summit of Mount Mansfield (The Chin) within Mount Mansfield State Forest in Underhill, Chittenden County, Vermont.jpg"), license: cc("4.0")
  },
  {
    id: "katahdin", name: "Katahdin", routeName: "Hunt Trail to Baxter Peak",
    place: "Baxter State Park, ME", region: "maine", stateCode: "ME",
    trailheadName: "Katahdin Stream Campground", trailhead: [45.88731, -69.00007],
    point: [45.90435, -68.92127], pointName: "Baxter Peak", summitElevation: 5268,
    distance: 10.4, gain: 4188, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Waterfall", "Forest"],
    description: "Pass Katahdin Stream Falls and climb Hunt Spur to the Tableland and Baxter Peak.",
    terrain: "Steep boulder scrambling and long stretches above treeline. Check park access and trail status.",
    source: "https://baxterstatepark.org/general-info/#hiking",
    summitSource: "https://baxterstatepark.org/whats-new-this-year/",
    locationSource: "https://myhikes.org/trails/mt-katahdin-via-hunt-trail-at",
    photoAlt: "Hamlin Peak and the surrounding ridges, photographed from Baxter Peak.",
    photoCredit: "Famartin / Wikimedia Commons",
    photoSource: photoFile("2017-07-26 12 48 25 View north-northwest towards Mount Katahdin's Hamlin Peak from Baxter Peak in Baxter State Park, Piscataquis County, Maine.jpg"), license: cc("4.0")
  },
  {
    id: "willard", name: "Mount Willard", routeName: "Mount Willard Trail",
    place: "Crawford Notch, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Crawford Depot", trailhead: [44.21772, -71.41130],
    point: [44.20354, -71.41183], pointName: "Mount Willard summit ledges", summitElevation: 2864,
    distance: 3.2, gain: 937, difficulty: "Medium", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Follow the old carriage road from Crawford Depot to ledges overlooking Crawford Notch.",
    terrain: "The wooded ascent ends at open rock ledges above the notch.",
    source: "https://www.outdoors.org/destinations/new-hampshire/highland-center/",
    locationSource: "https://www.kentuckyhiker.org/elsewhere/mt-willard-and-centennial-pool-2022-0722",
    summitSource: "https://www.mountwashington.org/uploads/pdf/2022%20Seek%20the%20Peak%20Guidebook.pdf#page=11",
    photoAlt: "Crawford Notch seen from the summit ledges at the end of Mount Willard Trail.",
    photoCredit: "Fredlyfish4 / Wikimedia Commons",
    photoSource: photoFile("View from Mount Willard.jpg"), license: cc("4.0")
  },
  {
    id: "killington", name: "Killington Peak", routeName: "Bucklin Trail, Long Trail and summit spur",
    place: "Mendon, VT", region: "vermont", stateCode: "VT",
    trailheadName: "Bucklin Trailhead, Wheelerville Road", trailhead: [43.61962, -72.87667],
    point: [43.60451, -72.82010], pointName: "Killington Peak", summitElevation: 4235,
    distance: 7.2, gain: 2525, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Approach from the wooded west side and climb the rocky spur above Cooper Lodge to the summit.",
    terrain: "The lower valley walk leads into a steep climb, with a short scramble on the summit spur.",
    source: "https://greenmountainclub.org/hikes/killington-summit-via-bucklin-trail/",
    locationSource: "https://stavislost.com/hikes/trail/killington-peak-via-bucklin-trail/",
    photoAlt: "The view across the Green Mountains from Killington Peak.",
    photoCredit: "Briancua / Wikimedia Commons",
    photoSource: photoFile("View from the peak of Mount Killington 1.JPG"), license: cc("4.0")
  },
  {
    id: "liberty", name: "Mount Liberty", routeName: "Whitehouse, Liberty Spring and Franconia Ridge trails",
    place: "Franconia Notch, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Whitehouse Trail parking lot", trailhead: [44.10065, -71.68148],
    point: [44.11590, -71.64203], pointName: "Mount Liberty", summitElevation: 4459,
    distance: 8, gain: 3250, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Climb from Franconia Notch past Liberty Spring to the rocky summit on Franconia Ridge.",
    terrain: "A sustained rocky climb leads to exposed summit ledges.",
    source: "https://bmhatfield.github.io/white-mountains/liberty.html",
    locationSource: "https://fshirley.com/hike/liberty/directions.html",
    summitSource: "https://nh48.info/peak/mount-liberty",
    photoAlt: "The view north-northwest from the summit of Mount Liberty.",
    photoCredit: "BenTL2000 / Wikimedia Commons",
    photoSource: photoFile("Mt. Liberty View.jpg"), license: cc("4.0")
  },
  {
    id: "osceola", name: "Mount Osceola", routeName: "Mount Osceola Trail from Tripoli Road",
    place: "Livermore, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Mount Osceola Trailhead, Tripoli Road", trailhead: [43.98338, -71.55928],
    point: [44.00145, -71.53591], pointName: "Mount Osceola", summitElevation: 4340,
    distance: 6.4, gain: 2050, difficulty: "Medium", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Climb the rocky switchbacks from Tripoli Road to the main summit's broad ledges.",
    terrain: "Expect rocky footing and open ledges at the top. Check seasonal access to Tripoli Road.",
    source: "https://www.launchpointlodge.com/hikes/mount-osceola",
    locationSource: "https://virginiatrailguide.com/2015/12/13/mount-osceola/",
    summitSource: "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/872440",
    photoAlt: "The view over the White Mountains from the summit of Mount Osceola.",
    photoCredit: "Melikamp / Wikimedia Commons",
    photoSource: photoFile("View from The Summit of Mount Osceola.jpg"), license: cc("3.0")
  },
  {
    id: "monadnock", name: "Mount Monadnock", routeName: "White Dot Trail",
    place: "Monadnock State Park, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Monadnock State Park headquarters", trailhead: [42.84494, -72.08720],
    point: [42.86138, -72.10807], pointName: "Mount Monadnock", summitElevation: 3165,
    distance: 4.0, gain: 1800, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Take the direct White Dot route from park headquarters to the bare granite summit.",
    terrain: "Steep, uneven rock above the woods. Return via White Dot for the listed mileage.",
    source: "https://www.nhstateparks.org/find-parks-trails/moadnock-state-park",
    gainSource: "https://augustcamp.org/wp-content/uploads/2025/04/Hike-list-for-printing-v2.pdf#page=1",
    locationSource: "https://www.visorando.com/en/walk-classic-hike-up-mount-monadnock/",
    photoAlt: "Forest and distant hills seen from Mount Monadnock's granite summit.",
    photoCredit: "Sdkb / Wikimedia Commons", photoSource: photoFile("Mount Monadnock summit views.jpg"), license: cc("4.0")
  },
  {
    id: "greylock", name: "Mount Greylock", routeName: "Cheshire Harbor Trail",
    place: "Mount Greylock State Reservation, MA", region: "massachusetts", stateCode: "MA",
    trailheadName: "Cheshire Harbor Trailhead, West Mountain Road", trailhead: [42.61056, -73.15651],
    point: [42.63717, -73.16594], pointName: "Mount Greylock", summitElevation: 3491,
    distance: 6.6, gain: 2100, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Climb from Adams via Cheshire Harbor Trail and the Appalachian Trail to the summit.",
    terrain: "A steady wooded ascent leads to the open summit area and the Veterans War Memorial Tower.",
    source: "https://www.mass.gov/doc/mount-greylock-state-reservation-suggested-day-hikes/download#page=5",
    summitSource: "https://www.mass.gov/doc/mount-greylock-trail-map/download",
    photoAlt: "Bascom Lodge on the summit of Mount Greylock.",
    photoCredit: "Moose Boy / Wikimedia Commons", photoSource: photoFile("MtGreylockSummit.JPG"),
    license: ["Public domain", "https://creativecommons.org/publicdomain/mark/1.0/"]
  },
  {
    id: "beehive", name: "The Beehive", routeName: "Beehive and Bowl Trail Loop",
    place: "Acadia National Park, ME", region: "maine", stateCode: "ME",
    trailheadName: "Bowl Trail opposite Sand Beach", trailhead: [44.33157, -68.18532],
    point: [44.33380, -68.18801], pointName: "The Beehive", summitElevation: 520,
    distance: 1.4, gain: 547, difficulty: "Hard", type: "Loop",
    scenery: ["Summit", "Coast"],
    description: "Climb the cliff via narrow ledges and iron rungs, then return via the Bowl Trail.",
    terrain: "Exposed scrambling with steep drops. Follow the return via the Bowl to complete the listed loop.",
    source: nps + "hike-beehive-loop.htm",
    gainSource: "https://thenationalparknews.com/trails/beehive-loop/",
    locationSource: "https://www.parkwolf.app/parks/acadia-national-park/trails/beehive-loop-trail",
    photoAlt: "Sand Beach and the Atlantic surf photographed from atop the Beehive.",
    photoCredit: "Federal Highway Administration / U.S. National Archives", photoSource: photoFile("Acadia All American Road - Sand Beach - NARA - 7716812.jpg"),
    license: ["Public domain", "https://creativecommons.org/publicdomain/mark/1.0/"]
  },
  {
    id: "camels-hump", name: "Camel’s Hump", routeName: "Burrows Trail and Long Trail",
    place: "Camel’s Hump State Park, VT", region: "vermont", stateCode: "VT",
    trailheadName: "Burrows / upper Forest City lot, Huntington", trailhead: [44.30488, -72.90784],
    point: [44.31972, -72.88611], pointName: "Camel’s Hump", summitElevation: 4083,
    distance: 4.8, gain: 2400, difficulty: "Hard", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Ascend from Huntington through spruce and fir woods to the open summit.",
    terrain: "Steady climbing on the Burrows Trail, with exposed rock on the final Long Trail ascent.",
    source: "https://greenmountainclub.org/hikes/burrows-trail/",
    summitSource: "https://fpr.vermont.gov/sites/fpr/files/Recreation/Activities/Library/camels_hump_trails.pdf",
    locationSource: "https://www.backpacker.com/trips/burlington-vt-camels-hump-via-burrows-trail/?scope=anon",
    photoAlt: "An eastward view from the summit of Camel’s Hump.",
    photoCredit: "R Sharp / Wikimedia Commons", photoSource: photoFile("Camel's Hump, Vermont.jpg"), license: cc("4.0")
  },
  {
    id: "major", name: "Mount Major", routeName: "Mount Major Main Trail",
    place: "Alton, NH", region: "new-hampshire", stateCode: "NH",
    trailheadName: "Mount Major Trailhead, NH 11", trailhead: [43.51932, -71.27376],
    point: [43.51351, -71.28731], pointName: "Mount Major", summitElevation: 1786,
    distance: 3.0, gain: 1150, difficulty: "Medium", type: "Out and back",
    scenery: ["Summit", "Lake", "Forest"],
    description: "Follow the blue-blazed Main Trail to stone ruins and views across Lake Winnipesaukee.",
    terrain: "The upper ledges are steep and slippery when wet or icy. The listed route returns along the Main Trail.",
    source: "https://www.forestsociety.org/document/5hc-mt-major-finalpdf.pdf#page=1",
    gainSource: "https://www.forestsociety.org/blog-post/your-guide-recreating-responsibly-and-safely-mount-major",
    locationSource: "https://myhikes.org/trails/mount-major",
    photoAlt: "Lake Winnipesaukee photographed from the summit of Mount Major.",
    photoCredit: "IP Singh / Wikimedia Commons", photoSource: photoFile("2007 11 04 Lake Winnipesaukee From Mt Major Summit.jpg"), license: cc("3.0")
  },
  {
    id: "wachusett", name: "Mount Wachusett", routeName: "Balance Rock, Old Indian, Semuhenna and West Side",
    place: "Wachusett Mountain State Reservation, MA", region: "massachusetts", stateCode: "MA",
    trailheadName: "Balance Rock Trailhead, Wachusett Mountain Ski Area", trailhead: [42.50802, -71.88882],
    point: [42.48915, -71.88718], pointName: "Mount Wachusett", summitElevation: 2006,
    distance: 3.8, gain: 1000, difficulty: "Medium", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "Pass the Balance Rock glacial erratic, then climb through old-growth woods to the summit.",
    terrain: "Rocky sections and some scrambling. Retrace the approach for the shown out-and-back.",
    source: "https://www.midstatetrail.org/map-room-and-hike-resources/recommended-day-hikes/",
    summitSource: "https://www.mass.gov/doc/wachusett-mountain-state-reservation-trail-map/download",
    locationSource: "https://www.mass.gov/doc/wachusett-mountain-hikes/download#page=3",
    photoAlt: "View from the top of Mount Wachusett.",
    photoCredit: "Godsendlemiwinks / Wikimedia Commons", photoSource: photoFile("View from Mt Wachusett.jpg"), license: cc("4.0")
  },
  {
    id: "bear", name: "Bear Mountain", routeName: "Undermountain and Paradise Lane Loop",
    place: "Salisbury, CT", region: "connecticut", stateCode: "CT",
    trailheadName: "Undermountain Trailhead, CT 41", trailhead: [42.02891, -73.42898],
    point: [42.04486, -73.45448], pointName: "Bear Mountain", summitElevation: 2316,
    distance: 6.5, gain: 1690, difficulty: "Hard", type: "Loop with an approach",
    scenery: ["Summit", "Forest"],
    description: "Link Undermountain Trail and Paradise Lane with the Appalachian Trail over Bear Mountain.",
    terrain: "The north side of the summit has a steep rock scramble. Descend south to Undermountain Trail.",
    source: "https://pioneervalleyhikingclub.org/wp-content/uploads/2025/01/Pioneer-Valley-Hiking-Club-Leaders-Guide-Jan-2025-Revised.pdf#page=68",
    summitSource: "https://appalachiantrail.org/experience/hike-the-trail/explore-by-state/connecticut/",
    locationSource: "https://www.everand.com/book/927408965/101-Classic-Hikes-of-the-Northeast-The-Best-Hikes-in-Connecticut-Rhode-Island-Eastern-New-York-Massachusetts-Maine-New-Hampshire-and-Vermont",
    photoAlt: "The stone monument at the summit of Bear Mountain in Salisbury.",
    photoCredit: "Zeete / Wikimedia Commons", photoSource: photoFile("Stone Monument, Bear Mountain, CT - 2024.jpg"), license: cc("4.0")
  },
  {
    id: "jerimoth", name: "Jerimoth Hill", routeName: "Jerimoth Hill Trail",
    place: "Foster, RI", region: "rhode-island", stateCode: "RI",
    trailheadName: "Jerimoth Hill gate, Hartford Pike", trailhead: [41.85113, -71.77921],
    point: [41.84997, -71.77908], pointName: "Jerimoth Hill", summitElevation: 812,
    distance: 0.3, gain: 27, difficulty: "Easy", type: "Out and back",
    scenery: ["Summit", "Forest"],
    description: "A short woodland walk from Hartford Pike to Rhode Island’s high point.",
    terrain: "Nearly level woodland path. The forested summit has survey markers and a rocky outcrop.",
    source: "https://myhikes.org/trails/jerimoth-hill-trail",
    summitSource: "https://apps.ri.gov/press/view/23207",
    photoAlt: "The wooded summit and rocky ground on Jerimoth Hill.",
    photoCredit: "Fredlyfish4 / Wikimedia Commons", photoSource: photoFile("Jerimoth Hill Summit.JPG"), license: cc("3.0")
  },
  {
    "id": "kearsarge-north",
    "name": "Kearsarge North",
    "routeName": "Kearsarge North Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Hurricane Mountain Road trailhead",
    "trailhead": [
      44.0753753,
      -71.1094887
    ],
    "summitElevation": 3269,
    "distance": 6.2,
    "gain": 2600,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "The summit fire tower overlooks the eastern White Mountains.",
    "terrain": "Rocky upper ledges lead to the fire tower.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Kearsarge+North",
    "photoAlt": "The beautiful view from the tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Kearsarge+North&pic=5",
    "photoExternal": true
  },
  {
    "id": "south-moat",
    "name": "South Moat Mountain",
    "routeName": "Moat Mountain Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Passaconaway Road trailhead",
    "trailhead": [
      43.9938391,
      -71.1836101
    ],
    "summitElevation": 2771,
    "distance": 5.4,
    "gain": 2200,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb to the open southern summit of the Moat Range.",
    "terrain": "Rock ledges and steep sections approach the summit.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=South+Moat+Mountain",
    "photoAlt": "The view from South Moat",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=South+Moat+Mountain&pic=7",
    "photoExternal": true
  },
  {
    "id": "welch-dickey",
    "name": "Welch and Dickey Mountains",
    "routeName": "Welch-Dickey Loop Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Orris Road parking area",
    "trailhead": [
      43.9046708,
      -71.5884378
    ],
    "summitElevation": 2722,
    "distance": 4.4,
    "gain": 1800,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross two open summits in a single loop.",
    "terrain": "Long stretches of open rock connect the two mountains.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Welch+and+Dickey+Mountains",
    "photoAlt": "The view to the north, from Dickey",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Welch+and+Dickey+Mountains&pic=15",
    "photoExternal": true
  },
  {
    "id": "crawford",
    "name": "Mount Crawford",
    "routeName": "Davis Path and Mount Crawford Spur",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Davis Path parking area",
    "trailhead": [
      44.1186599,
      -71.3537367
    ],
    "summitElevation": 3128,
    "distance": 5.0,
    "gain": 2100,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross the Saco River and climb to an open summit overlooking Crawford Notch.",
    "terrain": "A sustained rocky climb leads to exposed ledges.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Crawford",
    "photoAlt": "The open, rocky top of Mt. Crawford",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Crawford&pic=5",
    "photoExternal": true
  },
  {
    "id": "cardigan",
    "name": "Mount Cardigan",
    "routeName": "Manning, Mowglis, Clark, Holt–Clark Cutoff and Holt trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "AMC Cardigan Lodge",
    "trailhead": [
      43.6497852,
      -71.8778923
    ],
    "summitElevation": 3149,
    "distance": 5.7,
    "gain": 1900,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb over Firescrew and continue to Cardigan’s open summit dome.",
    "terrain": "Expect exposed granite and steep sections near both summits.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Cardigan",
    "photoAlt": "Views toward Newfound Lake from Mt. Cardigan",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Cardigan&pic=10",
    "photoExternal": true
  },
  {
    "id": "tecumseh",
    "name": "Mount Tecumseh",
    "routeName": "Mount Tecumseh Trail and summit loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Waterville Valley ski area trailhead",
    "trailhead": [
      43.966536,
      -71.526749
    ],
    "summitElevation": 3995,
    "distance": 6.0,
    "gain": 2330,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from the ski area to the wooded summit and its eastern view.",
    "terrain": "Sustained stone steps climb the upper slope.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Tecumseh",
    "photoAlt": "Looking east from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Tecumseh&pic=7",
    "photoExternal": true
  },
  {
    "id": "carrigain",
    "name": "Mount Carrigain",
    "routeName": "Signal Ridge Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Sawyer River Road trailhead",
    "trailhead": [
      44.0697479,
      -71.3841201
    ],
    "summitElevation": 4680,
    "distance": 10.6,
    "gain": 3400,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross Signal Ridge and climb to the summit observation tower.",
    "terrain": "The long wooded climb opens onto an exposed ridge near the summit.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Carrigain",
    "photoAlt": "Looking northwest from the tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Carrigain&pic=8",
    "photoExternal": true
  },
  {
    "id": "galehead",
    "name": "Galehead Mountain",
    "routeName": "Gale River, Garfield Ridge and Frost trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Gale River Loop Road trailhead",
    "trailhead": [
      44.2324258,
      -71.6102424
    ],
    "summitElevation": 4029,
    "distance": 10.4,
    "gain": 2500,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Pass Galehead Hut on the way to the wooded summit.",
    "terrain": "A steep approach to the ridge leads to a short summit spur.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Galehead+Mountain",
    "photoAlt": "The view from near the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Galehead+Mountain&pic=15",
    "photoExternal": true
  },
  {
    "id": "isolation",
    "name": "Mount Isolation",
    "routeName": "Rocky Branch, Isolation, Davis Path and summit spur",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Rocky Branch north trailhead",
    "trailhead": [
      44.2044448,
      -71.240542
    ],
    "summitElevation": 4004,
    "distance": 14.4,
    "gain": 3600,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross a remote stretch of the Dry River Wilderness to reach Mount Isolation.",
    "terrain": "A long approach includes multiple brook crossings.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Isolation",
    "photoAlt": "Looking through the trees near the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Isolation&pic=14",
    "photoExternal": true
  },
  {
    "id": "jefferson",
    "name": "Mount Jefferson",
    "routeName": "Caps Ridge, Jefferson Loop, Gulfside and Cornice trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Jefferson Notch Road trailhead",
    "trailhead": [
      44.2965321,
      -71.3534623
    ],
    "summitElevation": 5714,
    "distance": 5.6,
    "gain": 2700,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb the rocky Caps to the exposed summit of Mount Jefferson.",
    "terrain": "Steep scrambling and extensive terrain above treeline.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Jefferson",
    "photoAlt": "The summit of Mt. Jefferson",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Jefferson&pic=13",
    "photoExternal": true
  },
  {
    "id": "moosilauke",
    "name": "Mount Moosilauke",
    "routeName": "Gorge Brook, Carriage Road and Snapper trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Ravine Lodge Road trailhead",
    "trailhead": [
      43.993347,
      -71.816039
    ],
    "summitElevation": 4800,
    "distance": 7.9,
    "gain": 2450,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from Ravine Lodge to the broad alpine summit and return by the Carriage Road.",
    "terrain": "The upper route crosses open alpine terrain.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Moosilauke",
    "photoAlt": "Looking to the south from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Moosilauke&pic=8",
    "photoExternal": true
  },
  {
    "id": "pierce",
    "name": "Mount Pierce",
    "routeName": "Crawford Connector, Crawford Path and Webster Cliff Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Mount Clinton Road parking area",
    "trailhead": [
      44.223574,
      -71.411512
    ],
    "summitElevation": 4315,
    "distance": 6.4,
    "gain": 2400,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follow historic Crawford Path to the southern Presidential ridge.",
    "terrain": "The summit area is exposed.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Pierce",
    "photoAlt": "Looking at the Dartmouth Range",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Pierce&pic=7",
    "photoExternal": true
  },
  {
    "id": "passaconaway",
    "name": "Mount Passaconaway",
    "routeName": "Dicey’s Mill, East Loop and Walden trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Ferncroft parking area",
    "trailhead": [
      43.913967,
      -71.3575621
    ],
    "summitElevation": 4079,
    "distance": 9.9,
    "gain": 3220,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from Ferncroft to the wooded summit and its eastern viewpoint.",
    "terrain": "Walden Trail has steep rocky pitches near the summit.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Passaconaway",
    "photoAlt": "The view of Paugus and Chocorua from the eastern viewpoint",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Passaconaway&pic=8",
    "photoExternal": true
  },
  {
    "id": "eisenhower",
    "name": "Mount Eisenhower",
    "routeName": "Edmands Path and Mount Eisenhower Loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Edmands Path trailhead",
    "trailhead": [
      44.248957,
      -71.391676
    ],
    "summitElevation": 4763,
    "distance": 6.6,
    "gain": 2750,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from Mount Clinton Road to a bare alpine dome.",
    "terrain": "Exposed rock above treeline.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Eisenhower",
    "photoAlt": "Looking north up the Presidentials",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Eisenhower&pic=9",
    "photoExternal": true
  },
  {
    "id": "moriah",
    "name": "Mount Moriah",
    "routeName": "Carter-Moriah Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Bangor Street trailhead",
    "trailhead": [
      44.383313,
      -71.168635
    ],
    "summitElevation": 4047,
    "distance": 9.0,
    "gain": 3400,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb the northwest ridge from Gorham to the open summit.",
    "terrain": "Steep ledges interrupt the wooded approach.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Moriah",
    "photoAlt": "Looking southeast to the Baldface Range",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Moriah&pic=9",
    "photoExternal": true
  },
  {
    "id": "whiteface",
    "name": "Mount Whiteface",
    "routeName": "Blueberry Ledge and Rollins trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Ferncroft parking area",
    "trailhead": [
      43.913967,
      -71.3575621
    ],
    "summitElevation": 4018,
    "distance": 8.4,
    "gain": 2850,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Scramble past the south summit and continue to the wooded high point.",
    "terrain": "Blueberry Ledge Trail has exposed scrambles.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Whiteface",
    "photoAlt": "The view from the south summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Whiteface&pic=9",
    "photoExternal": true
  },
  {
    "id": "waumbek",
    "name": "Mount Waumbek",
    "routeName": "Starr King Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Starr King Road trailhead",
    "trailhead": [
      44.4184253,
      -71.4671563
    ],
    "summitElevation": 4011,
    "distance": 7.3,
    "gain": 2800,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross Mount Starr King before reaching Waumbek’s summit.",
    "terrain": "A long wooded climb and a rolling ridge.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Waumbek",
    "photoAlt": "Th summit of Mt. Waumbek",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Waumbek&pic=9",
    "photoExternal": true
  },
  {
    "id": "cannon",
    "name": "Cannon Mountain",
    "routeName": "Kinsman Ridge Trail and Rim Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Cannon Mountain tramway hiker parking",
    "trailhead": [
      44.169244,
      -71.6867995
    ],
    "summitElevation": 4083,
    "distance": 4.6,
    "gain": 2300,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb to the observation tower above Franconia Notch.",
    "terrain": "Steep rock and a short talus crossing.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Cannon+Mountain",
    "photoAlt": "Looking over the Cannonballs to the Kinsmans from the observation tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Cannon+Mountain&pic=8",
    "photoExternal": true
  },
  {
    "id": "chocorua",
    "name": "Mount Chocorua",
    "routeName": "Champney Falls and Piper trails with the Middle Sister loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Champney Falls trailhead",
    "trailhead": [
      43.989911,
      -71.29912
    ],
    "summitElevation": 3490,
    "distance": 8.3,
    "gain": 2600,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from the Kancamagus Highway to the rocky summit.",
    "terrain": "Steep exposed ledges near the top.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Chocorua",
    "photoAlt": "The view to the north, with The Three Sisters in front",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Chocorua&pic=10",
    "photoExternal": true
  },
  {
    "id": "pemigewasset",
    "name": "Mount Pemigewasset",
    "routeName": "Franconia Notch Recreation Path and Mount Pemigewasset Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Flume Gorge parking area",
    "trailhead": [
      44.0970914,
      -71.6812769
    ],
    "summitElevation": 2552,
    "distance": 3.6,
    "gain": 1250,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from Flume Gorge to the Indian Head ledges.",
    "terrain": "The wooded trail ends beside a steep drop.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Pemigewasset",
    "photoAlt": "Looking at Mts. Liberty and Flume from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Pemigewasset&pic=9",
    "photoExternal": true
  },
  {
    "id": "roberts",
    "name": "Mount Roberts",
    "routeName": "Mount Roberts Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Ossipee Park Road parking area",
    "trailhead": [
      43.7319412,
      -71.3246316
    ],
    "summitElevation": 2583,
    "distance": 5.5,
    "gain": 1350,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb through the Ossipees to a summit with views of the Sandwich Range.",
    "terrain": "Open ledges break up the wooded climb.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Roberts",
    "photoAlt": "The view of the Sandwich Range from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Roberts&pic=9",
    "photoExternal": true
  },
  {
    "id": "parker",
    "name": "Mount Parker",
    "routeName": "Mount Langdon and Mount Parker trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Cobb Farm Road trailhead",
    "trailhead": [
      44.0841436,
      -71.2862765
    ],
    "summitElevation": 3013,
    "distance": 7.8,
    "gain": 2830,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follow the ridge to the summit above the Saco River valley.",
    "terrain": "A long wooded climb ends at open ledges.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Parker",
    "photoAlt": "Looking over the Saco River to Kearsarge North from the east side of the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Parker&pic=11",
    "photoExternal": true
  },
  {
    "id": "sandwich-dome",
    "name": "Sandwich Dome",
    "routeName": "Sandwich Mountain and Drakes Brook trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Route 49 trailhead",
    "trailhead": [
      43.938322,
      -71.511518
    ],
    "summitElevation": 3992,
    "distance": 8.7,
    "gain": 2850,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross Noon Peak and Jennings Peak on the approach to Sandwich Dome.",
    "terrain": "Steep climbs and brook crossings.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Sandwich+Dome",
    "photoAlt": "The view from Sandwich Dome",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Sandwich+Dome&pic=12",
    "photoExternal": true
  },
  {
    "id": "cube",
    "name": "Mount Cube",
    "routeName": "Cross-Rivendell Trail and North Cube Side Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Baker Road trailhead",
    "trailhead": [
      43.886937,
      -72.0482112
    ],
    "summitElevation": 2915,
    "distance": 5.2,
    "gain": 1730,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb to the quartzite ledges and continue to the north viewpoint.",
    "terrain": "Rocky footing on the upper slopes.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Cube",
    "photoAlt": "The view of the Green Mountains from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Cube&pic=7",
    "photoExternal": true
  },
  {
    "id": "smarts",
    "name": "Smarts Mountain",
    "routeName": "Lambert Ridge and Ranger trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Dorchester Road trailhead",
    "trailhead": [
      43.79711,
      -72.07206
    ],
    "summitElevation": 3238,
    "distance": 7.5,
    "gain": 2440,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb via Lambert Ridge to the summit fire tower.",
    "terrain": "Steep slabs and a short ladder on the ascent.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Smarts+Mountain",
    "photoAlt": "Looking to the south from the tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Smarts+Mountain&pic=15",
    "photoExternal": true
  },
  {
    "id": "hight",
    "name": "Mount Hight",
    "routeName": "Nineteen-Mile Brook, Carter Dome and Carter-Moriah trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Nineteen-Mile Brook trailhead",
    "trailhead": [
      44.302201,
      -71.220726
    ],
    "summitElevation": 4689,
    "distance": 8.8,
    "gain": 3200,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb through Zeta Pass to the open summit above the Wild River Wilderness.",
    "terrain": "A steep final pitch leads to the exposed summit.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Hight",
    "photoAlt": "Looking at the Baldface Range and Wild River Wilderness",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Hight&pic=15",
    "photoExternal": true
  },
  {
    "id": "stratton-mountain",
    "name": "Stratton Mountain",
    "routeName": "Appalachian Trail and Long Trail",
    "place": "Green Mountain and Finger Lakes National Forests, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Kelley Stand Road trailhead",
    "trailhead": [
      43.06112,
      -72.96767
    ],
    "summitElevation": 3940,
    "distance": 7.8,
    "gain": 1700,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follow the Appalachian Trail through forest to Stratton’s summit fire tower.",
    "terrain": "Long, steady climb with switchbacks.",
    "source": "https://stavislost.com/hikes/trail/stratton-mountain/",
    "photoAlt": "Fire tower views.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2021/611987c314ac4.jpg",
    "photoExternal": true
  },
  {
    "id": "dorset-mountain",
    "name": "Dorset Mountain",
    "routeName": "Dorset Peak Trail via Tower Road",
    "place": "Green Mountain National Forest, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Tower Road parking area",
    "trailhead": [
      43.28493,
      -73.04763
    ],
    "summitElevation": 3760,
    "distance": 6.8,
    "gain": 2400,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Visit both summits, including the former fire tower site on the west summit.",
    "terrain": "An old road steepens after the creek crossing.",
    "source": "https://stavislost.com/hikes/trail/dorset-mountain/",
    "photoAlt": "Dorset Mountain fire tower view.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2021/611987b3855bd.jpg",
    "photoExternal": true
  },
  {
    "id": "mount-everett-and-mount-race-via-race-brook-falls",
    "name": "Mount Everett and Mount Race",
    "routeName": "Race Brook Falls Trail and Appalachian Trail",
    "place": "Mount Everett Reservation, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Race Brook Falls trailhead",
    "trailhead": [
      42.08962,
      -73.41119
    ],
    "summitElevation": 2608,
    "distance": 8.1,
    "gain": 2300,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb past Race Brook Falls and visit both summits along the Appalachian Trail.",
    "terrain": "Rocky sections and exposed ledges on Mount Race.",
    "source": "https://stavislost.com/hikes/trail/mount-everett-and-mount-race-via-race-brook-falls/",
    "photoAlt": "Mount Race summit, view toward Mount Everett.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2021/6100466c85a91.jpg",
    "photoExternal": true
  },
  {
    "id": "champlain-mountain-via-precipice-trail",
    "name": "Champlain Mountain",
    "routeName": "Precipice, Champlain North Ridge and Orange and Black trails",
    "place": "Acadia National Park, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Precipice trailhead",
    "trailhead": [
      44.349482,
      -68.188277
    ],
    "summitElevation": 1058,
    "distance": 2.3,
    "gain": 1200,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Coast"
    ],
    "description": "Ascend the cliffs above Frenchman Bay and return via the north ridge.",
    "terrain": "Exposed iron rungs and ladders. Check the National Park Service for seasonal closures.",
    "source": "https://stavislost.com/hikes/trail/champlain-mountain-via-precipice-trail/",
    "photoAlt": "Overlooking the ocean from the Champlain Mountain summit.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2016/568eeb3034e93.jpg",
    "photoExternal": true,
    "summitSource": "https://www.nps.gov/acad/learn/style_guide.htm"
  },
  {
    "id": "equinox-mountain",
    "name": "Mount Equinox",
    "routeName": "Blue Summit Trail",
    "place": "Green Mountain and Finger Lakes National Forests, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Red Gate trailhead",
    "trailhead": [
      43.16257,
      -73.08244
    ],
    "summitElevation": 3840,
    "distance": 5.9,
    "gain": 2700,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from Manchester to the highest summit in the Taconic Range.",
    "terrain": "A steep roadbed leads to a narrower upper trail.",
    "source": "https://stavislost.com/hikes/trail/equinox-mountain/",
    "photoAlt": "Cloudy views from the summit of Equinox Mountain.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2021/610046e907b20.jpg",
    "photoExternal": true
  },
  {
    "id": "mount-ascutney-via-windsor-and-brownsville-trails",
    "name": "Mount Ascutney",
    "routeName": "Windsor, Brownsville and Norcross trails",
    "place": "Mount Ascutney State Park, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Windsor Trail parking area",
    "trailhead": [
      43.4569,
      -72.42204
    ],
    "summitElevation": 3130,
    "distance": 9.2,
    "gain": 2800,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Ascend via Windsor Trail and return through the old quarry area.",
    "terrain": "A long forested climb with rocky stretches.",
    "source": "https://stavislost.com/hikes/trail/mount-ascutney-via-windsor-and-brownsville-trails/",
    "photoAlt": "Mount Ascutney summit.",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2022/62cce95b7492e.jpg",
    "photoExternal": true
  },
  {
    "id": "south-turner-mountain",
    "name": "South Turner Mountain",
    "routeName": "Sandy Stream Pond and South Turner Mountain trails",
    "place": "Baxter State Park, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Roaring Brook trailhead",
    "trailhead": [
      45.919633,
      -68.857418
    ],
    "summitElevation": 3123,
    "distance": 3.8,
    "gain": 1700,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Pass Sandy Stream Pond before climbing to the open summit facing Katahdin.",
    "terrain": "Rocky footing on the steep upper climb.",
    "source": "https://stavislost.com/hikes/trail/south-turner-mountain/",
    "photoAlt": "Looking down from South Turner Mountain, my warmup the day before Katahdin",
    "photoCredit": "Stav is Lost",
    "photoSource": "https://stavislost.com/images/photos/2016/5834a2aa78bca.jpg",
    "photoExternal": true
  },
  {
    "id": "vt-mount-pisgah",
    "name": "Mount Pisgah",
    "routeName": "South Trail",
    "place": "Westmore, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Mount Pisgah Trailhead parking lot, VT 5A at CCC Road",
    "trailhead": [
      44.71079,
      -72.02382
    ],
    "point": [
      44.72996,
      -72.03084
    ],
    "pointName": "Mount Pisgah",
    "summitElevation": 2751,
    "distance": 3.5,
    "gain": 1483,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "Climbs the south side of Mount Pisgah past Pulpit Rock to clifftop ledges high above Lake Willoughby.",
    "terrain": "Packed earth and ledge with some steps; the lookouts sit on top of unfenced cliffs. A very busy trail with a car park that fills on weekends.",
    "source": "https://hikene.com/peaks/vt/mount-pisgah-westmore#routes",
    "locationSource": "https://www.trailfinder.info/trails/trail/willoughby-state-forest-mount-pisgah",
    "photoAlt": "Aerial view of Lake Willoughby in autumn with Mount Hor on the left and the cliffs of Mount Pisgah on the right.",
    "photoCredit": "King of Hearts / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lake_Willoughby_October_2021_003.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-tumbledown-mountain",
    "name": "Tumbledown Mountain",
    "routeName": "Brook Trail to Tumbledown Pond and the west peak",
    "place": "Weld, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Brook Trailhead parking lot, Byron Road",
    "trailhead": [
      44.72888,
      -70.53229
    ],
    "point": [
      44.74743,
      -70.55434
    ],
    "pointName": "Tumbledown Mountain west peak",
    "summitElevation": 3069,
    "distance": 5.5,
    "gain": 2023,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "Follows Tumbledown Brook up to a pond cupped in the rocks, then crosses open ledges to the west peak.",
    "terrain": "Starts gently on an old woods road, then turns steep and rocky for the last pull to the pond; the ridge beyond is open ledge. Very busy on summer weekends, and Byron Road is closed in winter.",
    "source": "https://www.hikingproject.com/trail/7088532/tumbledown-mountain-out-and-back",
    "locationSource": "https://www.openstreetmap.org/way/1203239556",
    "photoAlt": "View from Tumbledown Mountain over Tumbledown Pond, with Webb Lake in the distance.",
    "photoCredit": "Tim Pierce / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Tumbledown_Mountain_Maine_Summit.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Tumbledown_Mountain_Maine_Summit.jpg"
    ]
  },
  {
    "id": "ma-monument-mountain",
    "name": "Monument Mountain",
    "routeName": "Hickey, Peeskawso Peak and Mohican Monument trails",
    "place": "Great Barrington, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Monument Mountain parking lot, Route 7",
    "trailhead": [
      42.24333,
      -73.33519
    ],
    "point": [
      42.24731,
      -73.33983
    ],
    "pointName": "Peeskawso Peak",
    "summitElevation": 1642,
    "distance": 2.4,
    "gain": 748,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb the Hickey Trail to the quartzite ridge of Peeskawso Peak and Devil's Pulpit, then descend the gentler Mohican Monument Trail.",
    "terrain": "Steep in places with a short rock scramble onto a narrow, exposed ridge that is slick when wet or icy. Parking fee for non-members; the lot is not maintained in winter.",
    "source": "https://www.onxmaps.com/hiking/yo65r47ynz0v/peeskawso-peak-loop",
    "locationSource": "https://thetrustees.org/place/monument-mountain/",
    "photoAlt": "The Devil's Pulpit rock pillar on the quartzite cliffs of Monument Mountain, with the Berkshire hills beyond.",
    "photoCredit": "Mwanner / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Devil%27s_Pulpit%2C_Monument_Mountain%2C_Berkshires.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-kent-falls",
    "name": "Kent Falls",
    "routeName": "Red and Yellow trails loop",
    "place": "Kent, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Kent Falls State Park car park, 462 Kent Cornwall Road (Route 7)",
    "trailhead": [
      41.77667,
      -73.41722
    ],
    "point": [
      41.77374,
      -73.41283
    ],
    "pointName": "Kent Falls",
    "distance": 0.84,
    "gain": 250,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "Climb the stone steps and viewing platforms beside the 250 ft cascades, then return down the wooded yellow trail.",
    "terrain": "Steep stone stairs on the way up and an unpaved woodland path down; the steps can be icy in winter. Out-of-state vehicles pay a parking fee.",
    "source": "https://earlybirdonthetrail.com/hiking-kent-falls-state-park/",
    "photoAlt": "Kent Falls tumbling over rock ledges into a stony pool, surrounded by green woodland.",
    "photoCredit": "Doug McGrady from Warwick, RI, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Kent_Falls%2C_Kent%2C_CT_%2831355926723%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ri-newport-cliff-walk",
    "name": "Newport Cliff Walk",
    "routeName": "Cliff Walk, Memorial Boulevard to Bailey's Beach and back",
    "place": "Newport, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Cliff Walk north entrance, Memorial Boulevard",
    "trailhead": [
      41.48519,
      -71.29758
    ],
    "point": [
      41.45121,
      -71.31155
    ],
    "pointName": "Cliff Walk south end near Bailey's Beach",
    "distance": 7.2,
    "gain": 304,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "A shoreline path between Gilded Age mansions and the Atlantic: 3.6 mi each way, or walk one way and return by road.",
    "terrain": "About two-thirds is easy going and the rest is rougher. A collapsed stretch between Narragansett Avenue and Webster Street is closed, with a signed detour through the Salve Regina campus until repairs finish (expected 2029).",
    "source": "https://www.hikingproject.com/trail/7081615/cliff-walk",
    "locationSource": "https://www.newportri.gov/en-us/city-hall/departments/public-services/tree-parks-open-space/cliff-walk",
    "photoAlt": "Rocky Atlantic shoreline seen from the Newport Cliff Walk.",
    "photoCredit": "Sixlocal / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Cliff_walk_newport.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-west-rattlesnake",
    "name": "West Rattlesnake Mountain",
    "routeName": "Old Bridle Path",
    "place": "Holderness, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Old Bridle Path parking area, NH 113",
    "trailhead": [
      43.78894,
      -71.54861
    ],
    "point": [
      43.78013,
      -71.54084
    ],
    "pointName": "West Rattlesnake",
    "distance": 1.7,
    "gain": 360,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake"
    ],
    "description": "A short, steady climb on the Old Bridle Path to open ledges looking out over Squam Lake and its islands.",
    "terrain": "Wide, gently graded path with few rocks or roots; the steepest part comes first. Free parking fills quickly, and trails here close during spring mud season.",
    "source": "https://www.trailspotting.com/2022/08/rattlesnake-mountain-squam-lakes-nh.html",
    "locationSource": "https://www.openstreetmap.org/#map=17/43.78894/-71.54861",
    "photoAlt": "Wide panorama of Squam Lake and its wooded islands seen from the summit ledges of West Rattlesnake Mountain.",
    "photoCredit": "Chris Rycroft / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Panorama_of_Squam_Lake.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "vt-mount-hunger",
    "name": "Mount Hunger",
    "routeName": "Waterbury Trail",
    "place": "Waterbury, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Waterbury Trail parking, Sweet Farm Road",
    "trailhead": [
      44.40256,
      -72.67522
    ],
    "point": [
      44.39566,
      -72.64507
    ],
    "pointName": "Mount Hunger",
    "summitElevation": 3539,
    "distance": 3.7,
    "gain": 2281,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A steady, steep climb through C.C. Putnam State Forest to a bald summit with views along the Green Mountains.",
    "terrain": "Relentlessly uphill on dirt and rock, finishing with a scramble over open ledge. Popular; high trails in Vermont are usually closed in the spring mud season.",
    "source": "https://hikene.com/peaks/vt/mount-hunger#routes",
    "locationSource": "https://www.trailfinder.info/trails/trail/mount-hunger-waterbury-trail",
    "photoAlt": "Wide panorama of Hunger Mountain in Vermont.",
    "photoCredit": "walknboston / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Hunger_Mountain%2C_Vermont.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "me-bigelow-avery-and-west-peaks",
    "name": "Bigelow Mountain: Avery Peak and West Peak",
    "routeName": "Fire Warden's Trail, Appalachian Trail and Horns Pond Trail loop",
    "place": "Bigelow Preserve, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Fire Warden's Trail trailhead, end of Stratton Brook Pond Road",
    "trailhead": [
      45.11317,
      -70.3245
    ],
    "point": [
      45.14681,
      -70.28814
    ],
    "pointName": "West Peak",
    "summitElevation": 4145,
    "distance": 12.5,
    "gain": 3900,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "Climbs the Fire Warden's Trail to Avery and West peaks, then follows the ridge over the Horns and down past Horns Pond.",
    "terrain": "A long day: easy for the first two miles, then a very steep rock staircase to the col and rough, exposed footing on the summits. The gravel access road may not be passable in winter and the car park fills early at weekends.",
    "source": "https://mainebyfoot.com/avery-peak-west-peak-and-the-horns-bigelow-preserve-near-carrabassett-valley",
    "locationSource": "https://www.openstreetmap.org/way/231963925",
    "photoAlt": "The rocky cone of Bigelow's West Peak rising above fir and spruce forest in autumn.",
    "photoCredit": "petersent / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mt_Bigelow_West_Peak_Maine.JPG",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Mt_Bigelow_West_Peak_Maine.JPG"
    ]
  },
  {
    "id": "ma-bash-bish-falls",
    "name": "Bash Bish Falls",
    "routeName": "Blue Trail from the Massachusetts upper lot",
    "place": "Mount Washington, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Bash Bish Falls upper lot, Falls Road",
    "trailhead": [
      42.11506,
      -73.49157
    ],
    "point": [
      42.11529,
      -73.49342
    ],
    "pointName": "Bash Bish Falls",
    "distance": 1.0,
    "gain": 346,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A short, steep drop through the gorge woods to the foot of Bash Bish Falls, with all of the climbing saved for the way back.",
    "terrain": "Steep, rocky blue-blazed path ending in a staircase to the falls; rocks near the water are slippery. Swimming is not allowed and the stairs are sometimes barricaded.",
    "source": "https://hikethehudsonvalley.com/hikes/bash-bish-falls",
    "photoAlt": "Bash Bish Falls dropping through its rocky gorge in Mount Washington, Massachusetts.",
    "photoCredit": "Pablo Sanchez from Sunnyvale, CA, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Bash_Bish_Falls%2C_Mount_Washington_State_Forest.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ct-chauncey-peak",
    "name": "Chauncey Peak",
    "routeName": "Mattabesett Trail over Chauncey Peak, returning along Crescent Lake",
    "place": "Giuffrida Park, Meriden, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Giuffrida Park parking area, 800 Westfield Road",
    "trailhead": [
      41.55654,
      -72.76405
    ],
    "point": [
      41.55843,
      -72.75954
    ],
    "pointName": "Chauncey Peak",
    "summitElevation": 688,
    "distance": 3.0,
    "gain": 410,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Lake"
    ],
    "description": "A steep climb to traprock ledges above Crescent Lake, a cliff-top ridge walk, then a level return along the shore.",
    "terrain": "Most of the climbing comes in the first 0.7 miles; the ridge path runs close to unfenced cliff edges with loose rock. The brook crossing at the start can be awkward in high water.",
    "source": "https://scenesfromthetrail.com/2019/04/29/chauncey-peak-loop-giuffrida-park/",
    "locationSource": "https://www.openstreetmap.org/#map=17/41.55654/-72.76405",
    "photoAlt": "The traprock ridge of Chauncey Peak above a frozen Bradley Hubbard Reservoir (Crescent Lake) in Meriden.",
    "photoCredit": "MConradWard / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Chauncey_Peak_overlooking_Bradley_Hubbard_Reservoir.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-long-pond-ell-pond",
    "name": "Long Pond and Ell Pond",
    "routeName": "Long and Ell Pond Trail (old Narragansett Trail) from Canonchet Road",
    "place": "Hopkinton, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Long and Ell Pond Trail parking, Canonchet Road",
    "trailhead": [
      41.50611,
      -71.7647
    ],
    "point": [
      41.50642,
      -71.77389
    ],
    "pointName": "Long Pond",
    "distance": 2.1,
    "gain": 180,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A short but rugged walk over rocky ridges of hemlock and laurel to a rock knob looking down on Long Pond.",
    "terrain": "Repeated steep, rocky ups and downs that need good balance, with wet patches that turn slick and boggy after rain. No facilities at the trailhead.",
    "source": "https://www.hikingproject.com/trail/7090593/long-pond-aka-moonrise-kingdom",
    "locationSource": "https://www.openstreetmap.org/relation/11558207",
    "photoAlt": "Ell Pond, a small kettle-hole pond ringed by forest in Hopkinton, Rhode Island.",
    "photoCredit": "Kevin Saff / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ell_Pond-Rhode_Island_kettle_hole.jpeg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Ell_Pond-Rhode_Island_kettle_hole.jpeg"
    ]
  },
  {
    "id": "nh-arethusa-falls-frankenstein-cliff",
    "name": "Arethusa Falls and Frankenstein Cliff",
    "routeName": "Frankenstein Cliff, Arethusa–Ripley Falls and Arethusa Falls trails",
    "place": "Crawford Notch State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Arethusa Falls trailhead lower lot, off US 302",
    "trailhead": [
      44.14852,
      -71.36654
    ],
    "point": [
      44.14665,
      -71.39271
    ],
    "pointName": "Arethusa Falls",
    "distance": 4.9,
    "gain": 1521,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A loop over the Frankenstein Cliff overlook of Crawford Notch, then down a short spur to the base of Arethusa Falls.",
    "terrain": "The Frankenstein Cliff side is a sustained steep climb; going clockwise gives a gentler ascent by the falls trail. Fallen leaves can hide the path in autumn, so follow the blazes.",
    "source": "https://www.hikingproject.com/trail/7097978/arethusa-falls-frankenstein-cliff-loop",
    "locationSource": "https://www.trailfinder.info/trails/trail/crawford-notch-state-park-frankenstein-cliff-loop",
    "photoAlt": "Arethusa Falls seen from the Arethusa Falls Trail in Crawford Notch.",
    "photoCredit": "Robert Linsdell from St. Andrews, Canada / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Arethusa_Falls%2C_Arethusa_Falls_Trail%2C_Hart%27s_Location_%28494273%29_%2811924638373%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "vt-stowe-pinnacle",
    "name": "Stowe Pinnacle",
    "routeName": "Stowe Pinnacle Trail",
    "place": "Stowe, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Pinnacle Parking, Upper Hollow Road",
    "trailhead": [
      44.43878,
      -72.66742
    ],
    "point": [
      44.42977,
      -72.65011
    ],
    "pointName": "Stowe Pinnacle",
    "summitElevation": 2636,
    "distance": 3.1,
    "gain": 1571,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steep hardwood-forest climb to a bare rock knob facing Mount Mansfield across the Stowe valley.",
    "terrain": "Gentle for the first half mile, then a stair-like ascent with a few rocky scrambles. Busy on weekends; expect a spring mud-season closure.",
    "source": "https://hikene.com/peaks/vt/stowe-pinnacle#routes",
    "locationSource": "https://www.trailfinder.info/trails/trail/stowe-pinnacle",
    "photoAlt": "Autumn panorama from the rocky summit of Stowe Pinnacle.",
    "photoCredit": "David Zhang from Canada / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Stowe_Pinnacle_%2821979856242%29.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-mount-battie",
    "name": "Mount Battie",
    "routeName": "Mount Battie Trail",
    "place": "Camden Hills State Park, Camden, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Mount Battie Trail parking, end of Megunticook Street",
    "trailhead": [
      44.21653,
      -69.07005
    ],
    "point": [
      44.22286,
      -69.06865
    ],
    "pointName": "Mount Battie",
    "summitElevation": 780,
    "distance": 1.1,
    "gain": 512,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Coast"
    ],
    "description": "A short, steep climb up the south face to a stone tower overlooking Camden Harbor and Penobscot Bay.",
    "terrain": "Brief but steep, with some scrambling over rock and ledge. The trailhead car park is very small, and the summit is shared with visitors arriving by the auto road.",
    "source": "https://www.theoutbound.com/maine/photography/explore-mount-battie",
    "locationSource": "https://www.openstreetmap.org/way/310169519",
    "photoAlt": "Camden Harbor and Penobscot Bay seen from the top of Mount Battie.",
    "photoCredit": "Idawriter / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Camden_Harbor_from_Mount_Battie_-_panoramio.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ma-mount-tom",
    "name": "Mount Tom",
    "routeName": "New England Trail (Metacomet-Monadnock Trail) from Reservation Road",
    "place": "Mount Tom State Reservation, Holyoke, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "New England Trail parking, Reservation Road",
    "trailhead": [
      42.26465,
      -72.63856
    ],
    "point": [
      42.24176,
      -72.64815
    ],
    "pointName": "Mount Tom",
    "summitElevation": 1202,
    "distance": 4.0,
    "gain": 600,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follow the white-blazed New England Trail south along the basalt cliff edge of the Mount Tom Range to the summit and back.",
    "terrain": "A steep first climb, then rocky footing along unfenced cliff edges. The ridge can be very icy in winter, so carry traction.",
    "source": "https://www.gaiagps.com/hike/262121/netmm-trail",
    "locationSource": "https://myhikes.org/trails/whiting-peak-via-metacoment-monadnock-trail",
    "photoAlt": "The wooded summit of Mount Tom seen from a lookout in Mount Tom State Reservation.",
    "photoCredit": "Doug Kerr from Albany, NY, United States / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mount_Tom_State_Reservation_-_Holyoke%2C_Massachusetts_%2816818395170%29.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "ct-devils-hopyard-vista-trail",
    "name": "Devil's Hopyard",
    "routeName": "Orange Vista Trail loop past Chapman Falls",
    "place": "East Haddam, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Devil's Hopyard State Park picnic area parking, Hopyard Road",
    "trailhead": [
      41.48221,
      -72.3415
    ],
    "point": [
      41.48386,
      -72.34184
    ],
    "pointName": "Chapman Falls",
    "distance": 1.5,
    "gain": 368,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "Forest",
      "River"
    ],
    "description": "Cross the covered bridge, climb through pines to a valley lookout, and return along the Eightmile River to Chapman Falls.",
    "terrain": "A steady woodland climb with boulders, laurel thickets and a stream crossing; the side path to Devil's Oven is steep. Park entry is free.",
    "source": "https://www.onxmaps.com/hiking/98yzywv55q14/orange-vista-trail",
    "locationSource": "https://ctparks.com/node/40",
    "photoAlt": "Chapman Falls dropping over stepped rock ledges in Devil's Hopyard State Park.",
    "photoCredit": "Jeff Bellinger / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Devils_Hopyard_Falls_-_panoramio.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ri-beavertail-state-park",
    "name": "Beavertail Point",
    "routeName": "Beavertail Lighthouse Loop",
    "place": "Beavertail State Park, Jamestown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Beavertail State Park parking area by the lighthouse",
    "trailhead": [
      41.45157,
      -71.39951
    ],
    "point": [
      41.44936,
      -71.39943
    ],
    "pointName": "Beavertail Light",
    "distance": 2.35,
    "gain": 95,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "A loop of dirt paths around the tip of Conanicut Island, past rocky coves and cliffs to Beavertail Light.",
    "terrain": "Mostly level dirt paths that can be slippery even when dry; the rocks below are jagged and waves come in fast. Parking is free.",
    "source": "https://www.theoutbound.com/rhode-island/chillin/explore-beavertail-state-park",
    "locationSource": "https://www.openstreetmap.org/relation/12935746",
    "photoAlt": "Beavertail Lighthouse above the rocky shore at the mouth of Narragansett Bay.",
    "photoCredit": "Juliancolton / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Beavertail_Lighthouse_from_southeast.JPG",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Beavertail_Lighthouse_from_southeast.JPG"
    ]
  },
  {
    "id": "nh-lonesome-lake",
    "name": "Lonesome Lake",
    "routeName": "Lonesome Lake Trail with the Around-Lonesome-Lake loop",
    "place": "Franconia Notch State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Lafayette Place Campground, Franconia Notch Parkway",
    "trailhead": [
      44.14194,
      -71.68401
    ],
    "point": [
      44.13982,
      -71.701
    ],
    "pointName": "Lonesome Lake",
    "distance": 3.2,
    "gain": 1000,
    "difficulty": "Medium",
    "type": "Out and back with loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Climb long switchbacks from Lafayette Place to a high mountain lake, then circle its shore for views of Franconia Ridge.",
    "terrain": "Steady climb that turns rocky on the upper switchback; the lakeside loop is boggy and crosses boardwalks. If you park on the east side of the parkway, walk through the underpass.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Lonesome+Lake",
    "locationSource": "https://www.openstreetmap.org/#map=17/44.14194/-71.68401",
    "photoAlt": "Still water of Lonesome Lake reflecting the forested shore and mountains in Franconia Notch State Park.",
    "photoCredit": "Christian Collins / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lonesome_Lake.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "vt-mount-philo",
    "name": "Mount Philo",
    "routeName": "Summit Trail from the base parking lot",
    "place": "Charlotte, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Mount Philo State Park base parking lot",
    "trailhead": [
      44.27858,
      -73.22233
    ],
    "point": [
      44.27839,
      -73.21624
    ],
    "pointName": "Mount Philo",
    "summitElevation": 968,
    "distance": 1.8,
    "gain": 584,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake"
    ],
    "description": "A brief, steep walk up a small state park hill to wide views over Lake Champlain and the Adirondacks.",
    "terrain": "Short but steep on packed dirt, with picnic tables and toilets at the top. The park charges a fee, the lot fills at peak times and dogs must be leashed.",
    "source": "https://hikene.com/peaks/vt/mount-philo#routes",
    "locationSource": "https://www.trailfinder.info/trails/trail/mount-philo-state-park",
    "photoAlt": "View west over the Champlain Valley from Mount Philo State Park.",
    "photoCredit": "Niranjan Arminius / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:MtPhilo_ChampValley_West_20070804.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-borestone-mountain",
    "name": "Borestone Mountain",
    "routeName": "Base Trail and Summit Trail",
    "place": "Elliotsville Township, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Borestone Mountain Audubon Sanctuary parking, Mountain Road",
    "trailhead": [
      45.37788,
      -69.43049
    ],
    "point": [
      45.37721,
      -69.40368
    ],
    "pointName": "Borestone Mountain East Peak",
    "summitElevation": 1981,
    "distance": 3.6,
    "gain": 1250,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "Climbs through old forest to Sunrise Pond and its nature centre, then up stone steps and ledges to two open peaks.",
    "terrain": "Steep in places, with stone stairways and iron rungs near the top. Maine Audubon asks for a small donation, pets are not allowed, and trail access is closed in winter.",
    "source": "https://mainebyfoot.com/borestone-mountain-audubon-sanctuary-elliotsville-township/",
    "locationSource": "https://www.openstreetmap.org/way/964606647",
    "photoAlt": "Sunrise, Midday and Sunset ponds seen from the ledges of Borestone Mountain.",
    "photoCredit": "Fredlyfish4 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ponds_below_Borestone_Mountain.JPG",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ma-purgatory-chasm",
    "name": "Purgatory Chasm",
    "routeName": "Chasm Loop Trail",
    "place": "Purgatory Chasm State Reservation, Sutton, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Purgatory Chasm visitor centre parking, Purgatory Road",
    "trailhead": [
      42.12909,
      -71.71492
    ],
    "point": [
      42.12764,
      -71.71556
    ],
    "pointName": "Purgatory Chasm",
    "distance": 0.7,
    "gain": 64,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "Scramble boulder to boulder along the floor of a quarter-mile granite chasm, then return along the rim past its overlooks.",
    "terrain": "Very short but hands-on: constant rock hopping with deep cracks in the chasm, and unfenced overlooks on the rim. The chasm floor closes in winter because of ice; seasonal parking fee.",
    "source": "https://myhikes.org/trails/chasm-loop-trail",
    "locationSource": "https://en.wikipedia.org/wiki/Purgatory_Chasm_State_Reservation",
    "photoAlt": "Granite walls and boulders inside Purgatory Chasm in Sutton, Massachusetts.",
    "photoCredit": "Dale E. Martin (Martinde) / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Purgatory_chasm_view_1.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ct-bluff-point",
    "name": "Bluff Point",
    "routeName": "Bluff Point loop past Bluff Point Beach and Sunset Rock",
    "place": "Bluff Point State Park, Groton, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Bluff Point State Park car park, 55 Depot Road",
    "trailhead": [
      41.33628,
      -72.03403
    ],
    "point": [
      41.31332,
      -72.03473
    ],
    "pointName": "Bluff Point",
    "distance": 3.3,
    "gain": 137,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A wide track follows the Poquonnock River to a bluff over Long Island Sound, then loops back through woods past Sunset Rock.",
    "terrain": "Nearly flat gravel fire road shared with cyclists and riders, unblazed. Dogs are not allowed on the beach from April to September; out-of-state vehicles pay to park.",
    "source": "https://www.gaiagps.com/hike/14890/bluff-point-beach-loop/",
    "locationSource": "https://ctparks.com/node/25",
    "photoAlt": "View from Bluff Point across Long Island Sound, with Fishers Island and New London Ledge Lighthouse on the horizon.",
    "photoCredit": "Morrowlong / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:BluffPointSP_IMG_1527.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-napatree-point",
    "name": "Napatree Point",
    "routeName": "Napatree Point Trail",
    "place": "Watch Hill, Westerly, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Napatree Point Conservation Area entrance, Fort Road, Watch Hill",
    "trailhead": [
      41.31041,
      -71.85812
    ],
    "point": [
      41.30689,
      -71.8861
    ],
    "pointName": "Napatree Point",
    "distance": 3.7,
    "gain": 25,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "A beach walk along a narrow sand spit to its tip, rounding the rocky point before returning along the sand.",
    "terrain": "Mostly soft or wet sand, with a short boulder scramble around the point. No dedicated lot, so park in Watch Hill village and walk past the yacht club; dogs are allowed only 6 pm to 8 am from 2 May to Labor Day.",
    "source": "https://www.hikingproject.com/trail/7020342/napatree-point-trail",
    "locationSource": "https://www.openstreetmap.org/node/7516188701",
    "photoAlt": "Dunes and beach at Napatree Point Conservation Area, Watch Hill.",
    "photoCredit": "Rhododendrites / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Napatree_Point_%2852416%29.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "nh-pack-monadnock",
    "name": "Pack Monadnock",
    "routeName": "Wapack Trail and Marion Davis Trail loop",
    "place": "Miller State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Miller State Park parking area, NH 101",
    "trailhead": [
      42.84995,
      -71.88712
    ],
    "point": [
      42.86198,
      -71.87858
    ],
    "pointName": "Pack Monadnock",
    "summitElevation": 2290,
    "distance": 2.7,
    "gain": 810,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A compact loop through Miller State Park to the fire tower on Pack Monadnock, with wide views from the top.",
    "terrain": "Rocky and rooty, most of all on the Wapack Trail, which begins with a steep scramble past ledges; Marion Davis is the gentler way down. A small park fee is charged in season.",
    "source": "https://www.trailspotting.com/2023/05/pack-north-pack-monadnock-nh.html",
    "locationSource": "https://www.trailfinder.info/trails/trail/pack-monadnocks",
    "photoAlt": "View over forested hills from the fire tower on the summit of Pack Monadnock.",
    "photoCredit": "Ocean Star / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_fire_watchtower_at_pack_monadnock_-_panoramio.jpg",
    "license": [
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/"
    ]
  },
  {
    "id": "vt-jay-peak",
    "name": "Jay Peak",
    "routeName": "Long Trail north from VT 242",
    "place": "Jay, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Long Trail parking pull-off on VT 242 (Jay Pass)",
    "trailhead": [
      44.91287,
      -72.50384
    ],
    "point": [
      44.92423,
      -72.52569
    ],
    "pointName": "Jay Peak",
    "summitElevation": 3858,
    "distance": 3.2,
    "gain": 1668,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follows the Long Trail steeply from the VT 242 pass to an open, rocky summit looking over northern Vermont and Quebec.",
    "terrain": "Steep and rocky higher up, crossing a ski run before the bare, exposed top, which it shares with the resort's tram station. The trail starts across the road from the parking.",
    "source": "https://www.franklinsites.com/hikephotos/Vermont/jaypeak-2007-1103.php",
    "locationSource": "https://www.trailfinder.info/trails/trail/jay-peak-hiking-trail",
    "photoAlt": "View west from Jay Peak towards the neighbouring summit of Big Jay.",
    "photoCredit": "Chris M Morris / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Jay_Peak_%286306197984%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "me-gorham-mountain",
    "name": "Gorham Mountain",
    "routeName": "Gorham Mountain Trail",
    "place": "Acadia National Park, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Gorham Mountain parking lot, Park Loop Road",
    "trailhead": [
      44.31659,
      -68.19167
    ],
    "point": [
      44.32691,
      -68.19322
    ],
    "pointName": "Gorham Mountain",
    "summitElevation": 525,
    "distance": 2.0,
    "gain": 500,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Coast"
    ],
    "description": "A gradual climb over pink granite ledges to a low summit with views of Sand Beach, the Beehive and Otter Point.",
    "terrain": "Rocky, uneven footing on open granite; the optional Cadillac Cliffs side trail adds scrambling. Park entrance fee applies, and the Park Loop Road is closed from 1 December to 15 April.",
    "source": "https://www.citrusmilo.com/acadiaguide/gorhammountain.php",
    "locationSource": "https://www.openstreetmap.org/node/3511529676",
    "photoAlt": "Looking down from Gorham Mountain over forest to Sand Beach and the ocean.",
    "photoCredit": "Victoria Stauffenberg / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Gorham_Mountain_view_of_Sand_Beach_%28c73575cd-cb1e-4f59-a496-757b4f2a791e%29.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Gorham_Mountain_view_of_Sand_Beach_%28c73575cd-cb1e-4f59-a496-757b4f2a791e%29.jpg"
    ]
  },
  {
    "id": "ma-great-island-trail",
    "name": "Great Island",
    "routeName": "Great Island Trail loop via The Gut",
    "place": "Cape Cod National Seashore, Wellfleet, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Great Island Trail parking area, Chequessett Neck Road",
    "trailhead": [
      41.93283,
      -70.06901
    ],
    "point": [
      41.91924,
      -70.06567
    ],
    "pointName": "Great Island",
    "distance": 6.1,
    "gain": 174,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A sandy loop from Chequessett Neck across The Gut and around Great Island's pitch-pine heights, salt marsh and bay beach.",
    "terrain": "Mostly soft sand with some log steps, so it is slower than the modest climb suggests. Parts flood at high tide: check the tide table first, and carry water and sun protection.",
    "source": "https://www.komoot.com/smarttour/e1314997494/great-island-trail-loop-via-gut-beach-cape-cod-national-seashore",
    "locationSource": "https://www.nps.gov/caco/planyourvisit/greatislandtrail.htm",
    "photoAlt": "Scene along the walk out to Great Island in Wellfleet, Massachusetts.",
    "photoCredit": "takomabibelot / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:On_the_walk_to_Great_Island_%28Wellfleet%2C_MA%29_%285649962072%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ct-cobble-mountain",
    "name": "Cobble Mountain",
    "routeName": "Macedonia Ridge Trail loop",
    "place": "Macedonia Brook State Park, Kent, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Macedonia Ridge Trail parking, Macedonia Brook Road",
    "trailhead": [
      41.76094,
      -73.49412
    ],
    "point": [
      41.77696,
      -73.50061
    ],
    "pointName": "Cobble Mountain",
    "summitElevation": 1385,
    "distance": 6.4,
    "gain": 1592,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "The blue-blazed ridge circuit of the park, climbing over Cobble Mountain for views west to the Catskills.",
    "terrain": "Repeated short, steep and rocky climbs, with a hands-on scramble on the Cobble Mountain ledges that is slippery when wet or icy. Roadside parking is very limited and phone signal is poor.",
    "source": "https://www.hikingproject.com/trail/7044816/macedonia-ridge-trail",
    "photoAlt": "View from the summit ledges of Cobble Mountain towards the Catskill Mountains.",
    "photoCredit": "Morrowlong / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Macedonia_State_Park%27s_Cobble_Mountain_summit_with_Catskill_Mountains_in_background.JPG",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ri-trustom-pond",
    "name": "Trustom Pond National Wildlife Refuge",
    "routeName": "Farm Field Loop and Osprey Point Trail",
    "place": "South Kingstown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Trustom Pond NWR parking and visitor contact station, Matunuck Schoolhouse Road",
    "trailhead": [
      41.38338,
      -71.58532
    ],
    "point": [
      41.3722,
      -71.58687
    ],
    "pointName": "Osprey Point",
    "distance": 2.5,
    "gain": 59,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A gentle loop past Farm Pond and through fields and woods to the viewing platform at Osprey Point on Trustom Pond.",
    "terrain": "Level, easy paths open sunrise to sunset; no dogs, bikes or jogging. The Otter Point platform is a separate half-mile side trail not counted in this distance.",
    "source": "https://www.gaiagps.com/hike/351785/trustom-pond-loop-via-osprey-point-trail",
    "locationSource": "https://www.fws.gov/sites/default/files/documents/Trustom%20Pond%20NWR%20Trail%20Map_0.pdf",
    "photoAlt": "Open water of Trustom Pond in South Kingstown, Rhode Island.",
    "photoCredit": "Juliancolton / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Trustom_Pond.JPG",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Trustom_Pond.JPG"
    ]
  },
  {
    "id": "nh-mount-kearsarge",
    "name": "Mount Kearsarge",
    "routeName": "Winslow and Barlow trails loop",
    "place": "Winslow State Park, Wilmot, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Winslow State Park picnic area parking, Kearsarge Mountain Road",
    "trailhead": [
      43.39005,
      -71.86814
    ],
    "point": [
      43.38345,
      -71.85709
    ],
    "pointName": "Mount Kearsarge",
    "summitElevation": 2934,
    "distance": 2.9,
    "gain": 1100,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb the steep Winslow Trail to a bare granite summit and fire tower, then descend the gentler Barlow Trail over open ledges.",
    "terrain": "Winslow Trail is steep and rough with roots, rocks and smooth slabs; the summit dome is open rock marked by blazes and cairns. Parking fee in season; the park road is gated in winter.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Kearsarge",
    "locationSource": "https://www.openstreetmap.org/#map=17/43.39005/-71.86814",
    "photoAlt": "The summit of Mount Kearsarge in Merrimack County, New Hampshire.",
    "photoCredit": "Ken Gallager at en.wikipedia / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:KearsargeSummit.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:KearsargeSummit.jpg"
    ]
  },
  {
    "id": "ma-mount-auburn-cemetery",
    "name": "Mount Auburn Cemetery",
    "routeName": "Washington Tower loop",
    "place": "Cambridge, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Main entrance, Mount Auburn Street",
    "trailhead": [
      42.37458,
      -71.14672
    ],
    "point": [
      42.36966,
      -71.14407
    ],
    "pointName": "Washington Tower",
    "summitElevation": 125,
    "distance": 1.5,
    "gain": 200,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A wander along the cemetery's roads and paths, among labelled trees and monuments, up to Washington Tower on its highest hill.",
    "terrain": "Paved roads and footpaths over rolling ground. This is an active cemetery: no pets, and be respectful of funerals and gravestones.",
    "source": "https://www.nhmountainhiking.com/hike/auburn/info.html",
    "photoAlt": "View over treetops to the Boston skyline from Washington Tower in Mount Auburn Cemetery.",
    "photoCredit": "Thisyearsgirl88 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_of_Boston_from_Washington_Tower_-_Mount_Auburn_Cemetery.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "vt-rock-point",
    "name": "Rock Point",
    "routeName": "Holy Trinity Trail from Leddy Park",
    "place": "Burlington, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Leddy Park",
    "trailhead": [
      44.50324,
      -73.25178
    ],
    "point": [
      44.49356,
      -73.2479
    ],
    "pointName": "Rock Point",
    "distance": 2.15,
    "gain": 212,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A walk from Leddy Park through the woods of Rock Point to its headland above Lake Champlain.",
    "terrain": "Rolling woodland paths, open dawn to dusk. Free, though a voluntary trail pass is requested; dogs must stay on a leash.",
    "source": "https://hikene.com/peaks/vt/rock-point",
    "photoAlt": "Rock outcrop of the Champlain Thrust Fault on the Lake Champlain shore near Lone Rock Point.",
    "photoCredit": "James St. John / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Champlain_Thrust_Fault_%28near_Lone_Rock_Point%2C_Lake_Champlain%2C_Vermont%2C_USA%29_14.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "me-marginal-way",
    "name": "Marginal Way",
    "routeName": "Perkins Cove to Ogunquit village and back",
    "place": "Ogunquit, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Perkins Cove, Perkins Cove Road",
    "trailhead": [
      43.23723,
      -70.59027
    ],
    "distance": 2.2,
    "gain": 98,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "Ogunquit's well-known shoreline footpath, walked from Perkins Cove along the rocky coast and back.",
    "terrain": "The path never rises above about 33 feet, so climbing is negligible. Figures are the 1.1-mile path walked both ways.",
    "source": "https://www.hikingproject.com/trail/7120253/marginal-way",
    "photoAlt": "Rocky shoreline and surf along the Marginal Way in Ogunquit.",
    "photoCredit": "EgorovaSvetlana / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Rugged_Maine_Coastline_Marginal_Way_Ogunquit_Maine.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-rocky-neck-state-park",
    "name": "Rocky Neck State Park",
    "routeName": "Rocky Neck Loop",
    "place": "East Lyme, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "West Beach parking area",
    "trailhead": [
      41.30227,
      -72.24296
    ],
    "distance": 2.8,
    "gain": 219,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A loop through the woods and salt-marsh edge of a shoreline state park, with Long Island Sound never far away.",
    "terrain": "Shared-use park trails rated easy to moderate; poison ivy near Shipyard Field. Leashed dogs on trails north of the railway; no dogs on the beach May to October.",
    "source": "https://hikene.com/peaks/ct/rocky-neck-state-park",
    "photoAlt": "View over Long Island Sound from an overlook at Rocky Neck State Park.",
    "photoCredit": "Bjturon / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Rocky_Neck_State_Park_Overlook_Long_Island_Sound_IMG_6103.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-lincoln-woods",
    "name": "Lincoln Woods State Park",
    "routeName": "Les Pawson Trail loop",
    "place": "Lincoln, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Lincoln Woods entrance area off Eddie Dowling Highway",
    "trailhead": [
      41.88719,
      -71.4373
    ],
    "distance": 3.5,
    "gain": 122,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A gentle circuit of Olney Pond through shady woods, with the water in view for most of the way.",
    "terrain": "Easy going with only slight rises; about an hour and a half at a relaxed pace.",
    "source": "https://www.komoot.com/smarttour/e1225173463/les-pawson-trail-loop",
    "photoAlt": "View of Lincoln Woods State Park in Rhode Island.",
    "photoCredit": "Swampyank / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lincoln_Woods_State_Park_in_Rhode_Island_USA.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-odiorne-point",
    "name": "Odiorne Point State Park",
    "routeName": "Frost Point Loop",
    "place": "Rye, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Odiorne Point State Park parking area",
    "trailhead": [
      43.04152,
      -70.7156
    ],
    "distance": 2.4,
    "gain": 46,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A level coastal loop through seaside woods and along the shore out to Frost Point.",
    "terrain": "Very little climbing. Check the state park page for current fees and pet rules before you go.",
    "source": "https://www.gaiagps.com/hike/318030/",
    "photoAlt": "A view from the shore at Odiorne Point State Park.",
    "photoCredit": "gailf548 from New York State, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Odiorne_Point_State_Park_-_Birds_%28246732153%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ma-tyringham-cobble",
    "name": "Tyringham Cobble",
    "routeName": "Cobble Loop",
    "place": "Tyringham, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Jerusalem Road trailhead",
    "trailhead": [
      42.24323,
      -73.2056
    ],
    "point": [
      42.2437,
      -73.21066
    ],
    "pointName": "Cobble Hill summit",
    "summitElevation": 1358,
    "distance": 2.0,
    "gain": 447,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short loop over the rocky top of Cobble Hill above the Tyringham valley.",
    "terrain": "Steady climb of about 450 ft to the ledges. Small car park for around 16 cars; dogs on a lead; microspikes useful in winter.",
    "source": "https://hikene.com/peaks/ma/cobble-hill",
    "photoAlt": "View over the valley from the top of Tyringham Cobble.",
    "photoCredit": "Doug McGrady from Warwick, RI, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_Tyringham_Cobble_%2832169070235%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "me-table-rock-grafton-notch",
    "name": "Table Rock",
    "routeName": "Table Rock Loop Trail",
    "place": "Grafton Notch State Park, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Route 26 Appalachian Trail parking, Grafton Notch State Park",
    "trailhead": [
      44.58985,
      -70.94757
    ],
    "point": [
      44.58826,
      -70.93573
    ],
    "pointName": "Table Rock",
    "summitElevation": 2425,
    "distance": 2.4,
    "gain": 1004,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steep loop from the Route 26 car park to an open ledge looking across Grafton Notch to Old Speck and the Eyebrow.",
    "terrain": "The orange-blazed leg is steep and boulder-strewn and unsuitable for pets or small children; the ledge is unfenced with a sheer drop. Pets must be leashed in the park.",
    "source": "https://hikene.com/peaks/me/table-rock-grafton-notch"
  },
  {
    "id": "ma-walden-pond",
    "name": "Walden Pond",
    "routeName": "Pond Path loop",
    "place": "Concord, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Walden Pond State Reservation parking, Route 126",
    "trailhead": [
      42.43826,
      -71.33404
    ],
    "distance": 1.8,
    "gain": 44,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Circles Walden Pond through the woods, passing coves, swimming beaches and the site of Thoreau's cabin.",
    "terrain": "Gentle, well-trodden path with a short section on the Esker Trail. No dogs, and running is not allowed on the trails.",
    "source": "https://www.hikingproject.com/trail/7022634/walden-pond",
    "photoAlt": "Walden Pond in October, ringed by autumn woods.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Walden_Pond_in_October%2C_Concord_MA.jpg",
    "license": [
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/"
    ]
  },
  {
    "id": "vt-shelburne-farms",
    "name": "Shelburne Farms",
    "routeName": "Farm Trail loop via Lone Tree Hill",
    "place": "Shelburne, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Welcome Center",
    "trailhead": [
      44.395775,
      -73.24746
    ],
    "distance": 5.9,
    "gain": 435,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A long loop over farm tracks and meadows, past the Farm Barn and up Lone Tree Hill for views over Lake Champlain.",
    "terrain": "Easy farm paths; the climb to Lone Tree Hill is the only steep part. Admission applies, trails are not maintained in winter, and dogs are allowed only on a leash from November to March.",
    "source": "https://www.hikingproject.com/trail/7087408/shelburne-farms-loop",
    "photoAlt": "View at Shelburne Farms, Vermont.",
    "photoCredit": "Marcbela (Marc N. Belanger) / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Shelburne_Farm_VT.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Shelburne_Farm_VT.jpg"
    ]
  },
  {
    "id": "me-back-cove-trail",
    "name": "Back Cove",
    "routeName": "Back Cove Trail loop",
    "place": "Portland, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Back Cove Park parking",
    "trailhead": [
      43.66551,
      -70.26869
    ],
    "distance": 3.7,
    "gain": 48,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "A full circuit of Portland's tidal Back Cove with open water views and plenty of ducks and gulls.",
    "terrain": "Wide crushed-gravel path, essentially flat, which can be walked in either direction.",
    "source": "https://www.hikingproject.com/trail/7113118/back-cove-trail",
    "photoAlt": "The Back Cove Trail in Portland, Maine.",
    "photoCredit": "Seasider53 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Back_Cove_Trail_2019.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-haley-farm-state-park",
    "name": "Haley Farm State Park",
    "routeName": "Groton X-Town Trail from Gibson Pond",
    "place": "Groton, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Parking Area at Gibson Pond (Brook St)",
    "trailhead": [
      41.33733,
      -72.00605
    ],
    "distance": 2.39,
    "gain": 127,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Coast"
    ],
    "description": "An easy out-and-back across old shoreline farmland from Gibson Pond, on paths shared with cyclists.",
    "terrain": "Gentle multi-use paths shared with bikes. Dogs on leash. Park on Brook Street.",
    "source": "https://hikene.com/peaks/ct/haley-farm-state-park",
    "photoAlt": "Canopy Rock, a large boulder outcrop in the woods of Haley Farm State Park.",
    "photoCredit": "Morrowlong / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Canopy_Rock_in_southern_Haley_Farm_State_Park.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-goddard-park",
    "name": "Goddard Memorial State Park",
    "routeName": "Goddard Park loop",
    "place": "Warwick, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Ives Road, Goddard Park",
    "trailhead": [
      41.66661,
      -71.43259
    ],
    "distance": 1.45,
    "gain": 72,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A short, easy loop through Goddard Park at Potowomut, suited to walkers of any ability.",
    "terrain": "Gentle walking with very little climbing. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/goddard-park",
    "photoAlt": "Goddard Park in Warwick in winter.",
    "photoCredit": "Rhododendrites / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Goddard_Park_WarwickRI_200601.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-mine-falls-park",
    "name": "Mine Falls Park",
    "routeName": "Red Trail",
    "place": "Nashua, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Stellos Stadium",
    "trailhead": [
      42.74757,
      -71.50365
    ],
    "distance": 2.97,
    "gain": 70,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A flat walk through wooded city parkland beside the Nashua River.",
    "terrain": "Level, well-used paths in an urban park. Dogs must be kept on a leash.",
    "source": "https://hikene.com/peaks/nh/mine-falls-park",
    "photoAlt": "The Nashua River at the Mine Falls Park gatehouse, looking west.",
    "photoCredit": "Coppensp / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Nashua_NH%2C_Nashua_River_at_Mine_Falls_Park.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ma-field-farm",
    "name": "Field Farm",
    "routeName": "Caves Trail loop",
    "place": "Williamstown, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Field Farm parking, Sloan Road",
    "trailhead": [
      42.66563,
      -73.26028
    ],
    "distance": 2.48,
    "gain": 244,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A gentle circuit through the woods and field edges of a Trustees reservation in Williamstown.",
    "terrain": "Easy footing with modest ups and downs. Dogs must stay on a lead.",
    "source": "https://hikene.com/peaks/ma/field-farm-reservation",
    "photoAlt": "A stone wall and open field at Field Farm in Williamstown.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Field_Farm_Williamstown_P1110166.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-four-ponds-moxie-pond",
    "name": "Four Ponds Public Land",
    "routeName": "Appalachian Trail to Moxie Pond",
    "place": "Four Ponds Public Land, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Height of Land overlook, Route 17",
    "trailhead": [
      44.83692,
      -70.70997
    ],
    "distance": 3.2,
    "gain": 696,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Follows the Appalachian Trail from the Height of Land over Spruce Mountain and Bates Ledge to quiet Moxie Pond.",
    "terrain": "Rocky ledges, including the steep up-and-over of Bates Ledge, with wet and muddy stretches near the pond, especially in spring.",
    "source": "https://hikene.com/peaks/me/four-ponds-public-reserved-land",
    "photoAlt": "View from the Height of Land overlook near Rangeley, where this walk begins.",
    "photoCredit": "Doug Kerr / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Height_of_Land%2C_Rangeley%2C_Maine.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "ma-worlds-end",
    "name": "World's End",
    "routeName": "World's End Loop",
    "place": "Hingham, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "World's End entrance parking",
    "trailhead": [
      42.25892,
      -70.87277
    ],
    "distance": 3.1,
    "gain": 181,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "Gravel carriage paths over rolling hills between Hingham Harbor and the Weir River, with Boston skyline views.",
    "terrain": "Wide gravel paths with easy grades. Trustees property with an entrance fee for non-members; dogs on lead.",
    "source": "https://www.hikingproject.com/trail/7032219/worlds-end-loop",
    "photoAlt": "Landscape at World's End in Hingham.",
    "photoCredit": "Daderot / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:World%27s_End%2C_Hingham%2C_MA_-_IMG_6230.JPG",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:World%27s_End%2C_Hingham%2C_MA_-_IMG_6230.JPG"
    ]
  },
  {
    "id": "vt-pease-mountain",
    "name": "Pease Mountain Natural Area",
    "routeName": "Pease Mountain Trail",
    "place": "Charlotte, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Charlotte Central School parking (west end)",
    "trailhead": [
      44.31472,
      -73.22846
    ],
    "point": [
      44.30759,
      -73.23821
    ],
    "pointName": "Pease Mountain",
    "summitElevation": 807,
    "distance": 3.05,
    "gain": 663,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A loop over a small wooded hill in the Champlain Valley, starting across the school playing fields.",
    "terrain": "Park between the maintenance shed and the school and cross the athletic fields to the trailhead sign. Woodland footpath with a steady climb; part of the route crosses private land.",
    "source": "https://hikene.com/peaks/vt/pease-mountain-natural-area",
    "photoAlt": "Pease Mountain seen across fields in Charlotte, Vermont.",
    "photoCredit": "Niranjan Arminius / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Pease_Mountain_20161013.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-wolfes-neck-woods",
    "name": "Wolfe's Neck Woods State Park",
    "routeName": "Harraseeket Trail and Casco Bay Trail loop",
    "place": "Freeport, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Wolfe's Neck Woods State Park parking area",
    "trailhead": [
      43.82212,
      -70.08427
    ],
    "distance": 3.0,
    "gain": 233,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "Crosses a wooded peninsula from the Harraseeket River shore to Casco Bay, then follows the rocky shoreline.",
    "terrain": "Mostly gentle, with a few short steep and uneven stretches on the Harraseeket side; steps lead down to the tidal shore. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7088588/wolf-necks-woods-loop",
    "photoAlt": "Rock ledges on the shore at Wolfe's Neck Woods State Park, Freeport.",
    "photoCredit": "daveynin from United States / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Rock_formations_and_coast_%2820418314182%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ct-chatfield-hollow-state-park",
    "name": "Chatfield Hollow State Park",
    "routeName": "Ridge Trail",
    "place": "Killingworth, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Swimming area parking",
    "trailhead": [
      41.36947,
      -72.58883
    ],
    "distance": 2.52,
    "gain": 630,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A short but hilly out-and-back along the wooded ridge above Chatfield Hollow from the swimming area.",
    "terrain": "Rolling woodland path with a fair amount of up and down. Out-of-state vehicles pay a parking fee; dogs on leash on trails, not at the beach or pond.",
    "source": "https://hikene.com/peaks/ct/chatfield-hollow-state-park",
    "photoAlt": "The Paul F. Wildermann Boardwalk crossing wetland in Chatfield Hollow State Park.",
    "photoCredit": "Morrow Long / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Chatfield_Hollow_State_Park_-_%22Paul_F._Wildermann_Boardwalk%22..jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ri-colt-state-park",
    "name": "Colt State Park",
    "routeName": "Colt State Park Loop",
    "place": "Bristol, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Walter Burke Drive, Colt State Park",
    "trailhead": [
      41.68721,
      -71.29205
    ],
    "distance": 3.74,
    "gain": 171,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A loop of open fields, woods and shoreline with broad views across Narragansett Bay.",
    "terrain": "Well-marked and mostly gentle, with accessible stretches. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/colt-state-park-loop",
    "photoAlt": "Open parkland scene at Colt State Park in Bristol.",
    "photoCredit": "Kenneth C. Zirkel / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Colt_State_Park_Bristol_Rhode_Island_scene.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "nh-marjory-swope-park",
    "name": "Marjory Swope Park",
    "routeName": "Blue loop trail",
    "place": "Concord, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Swope Park trailhead parking",
    "trailhead": [
      43.20819,
      -71.59368
    ],
    "distance": 1.37,
    "gain": 253,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A short hillside loop on Jerry Hill with ledge views over Penacook Lake.",
    "terrain": "Rooty woodland path with a steady but brief climb. City conservation land; no motor vehicles.",
    "source": "https://hikene.com/peaks/nh/marjorie-swope-park",
    "photoAlt": "Looking north over Penacook Lake from Jerry Hill in Concord.",
    "photoCredit": "Ken Gallager / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Penacook_Lake_2015.jpg",
    "license": [
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/"
    ]
  },
  {
    "id": "ma-lenox-mountain",
    "name": "Lenox Mountain",
    "routeName": "Trail of the Ledges and Overbrook loop",
    "place": "Pleasant Valley Wildlife Sanctuary, Lenox, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Pleasant Valley Wildlife Sanctuary entrance, West Mountain Road",
    "trailhead": [
      42.38252,
      -73.29905
    ],
    "point": [
      42.39313,
      -73.31089
    ],
    "pointName": "Lenox Mountain summit",
    "summitElevation": 2126,
    "distance": 3.0,
    "gain": 927,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A steep loop from the Mass Audubon sanctuary up the ledges to the top of Lenox Mountain and back.",
    "terrain": "Short but steep, with over 900 ft of climbing on rocky ledges. No dogs allowed in the sanctuary.",
    "source": "https://hikene.com/peaks/ma/lenox-mountain",
    "photoAlt": "The summit of Lenox Mountain.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lenox_Mountain_IMG_0434.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-moxie-falls",
    "name": "Moxie Falls",
    "routeName": "Moxie Falls Trail",
    "place": "Moxie Gore, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Moxie Falls Parking",
    "trailhead": [
      45.35408,
      -69.94037
    ],
    "point": [
      45.36254,
      -69.93701
    ],
    "pointName": "Moxie Falls",
    "distance": 1.9,
    "gain": 318,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest",
      "River"
    ],
    "description": "An easy woodland walk to viewing platforms above one of Maine's tallest waterfalls, a single drop of nearly 90 ft.",
    "terrain": "Wide gravel and packed-earth path for the first half, then wooden stairs and boardwalks down to the platforms. No fee; pets permitted; very busy on summer weekends.",
    "source": "https://www.theoutbound.com/maine/hiking/hike-to-moxie-falls",
    "photoAlt": "View from the top of Moxie Falls.",
    "photoCredit": "Andy Thrasher / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Moxie_Falls_Maine%2C_View_From_the_Top.jpg",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "ma-halibut-point",
    "name": "Halibut Point State Park",
    "routeName": "Halibut Point Loop",
    "place": "Rockport, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Halibut Point parking, Gott Avenue",
    "trailhead": [
      42.68675,
      -70.6312
    ],
    "distance": 1.1,
    "gain": 50,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Coast"
    ],
    "description": "A short lollipop around the flooded Babson Farm Quarry and out to a rocky ocean viewpoint on Cape Ann.",
    "terrain": "Short and nearly flat; take care on shifting rocks near the shore. Seasonal parking fee; dogs on lead.",
    "source": "https://www.hikingproject.com/trail/7087455/halibut-point-loop",
    "photoAlt": "Panorama of the water-filled granite quarry at Halibut Point State Park.",
    "photoCredit": "Ymblanter / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Halibut_Point_Quarry.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "vt-snake-mountain",
    "name": "Snake Mountain",
    "routeName": "West Trail and Summit Trail",
    "place": "Addison, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Mountain Road trailhead",
    "trailhead": [
      44.047494,
      -73.292026
    ],
    "point": [
      44.06145,
      -73.2804
    ],
    "pointName": "Snake Mountain",
    "distance": 4.1,
    "gain": 975,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A steady climb on an old carriage road to a ledge looking over farmland, Lake Champlain and the Adirondacks.",
    "terrain": "Wide former stagecoach road, straight and steady at first, then steeper and winding near the top. Dogs on leash.",
    "source": "https://www.hikingproject.com/trail/7003985/snake-mountain",
    "photoAlt": "Snake Mountain rising beyond farmland along Route 17 in Addison, with Mount Abraham in the distance.",
    "photoCredit": "Niranjan Arminius / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:SnakeMT_20151011_%2823945838081%29.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-mount-megunticook",
    "name": "Mount Megunticook",
    "routeName": "Megunticook Trail to Ocean Lookout and the summit",
    "place": "Camden Hills State Park, Camden, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Megunticook Trail parking, Camden Hills State Park (Belfast Road)",
    "trailhead": [
      44.22892,
      -69.05401
    ],
    "distance": 3.6,
    "gain": 1094,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Coast",
      "Forest"
    ],
    "description": "A steady climb to Ocean Lookout for views over Camden and Penobscot Bay, then on along the ridge to the summit.",
    "terrain": "Gets steeper as it climbs but never extreme; the return can vary by Adam's Lookout Trail. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7087956/mount-megunticook-out-and-back",
    "photoAlt": "Camden and its harbour seen from Ocean Lookout on the Megunticook Trail.",
    "photoCredit": "Torsten Henning / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:CamdenFromOceanOutlook2ty13588.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:CamdenFromOceanOutlook2ty13588.jpg"
    ]
  },
  {
    "id": "ct-bluff-head",
    "name": "Bluff Head",
    "routeName": "Mattabesett Trail to Bluff Head and Totoket Mountain from Route 77",
    "place": "Guilford, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Northwoods / Bluff Head Preserve parking lot, Route 77 (Durham Rd), Guilford CT",
    "trailhead": [
      41.40795,
      -72.69649
    ],
    "point": [
      41.42712,
      -72.72105
    ],
    "pointName": "Bluff Head",
    "summitElevation": 720,
    "distance": 5.8,
    "gain": 1018,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A ledge walk on the Mattabesett Trail to the cliff-top lookout at Bluff Head, the high point of Totoket Mountain.",
    "terrain": "Rocky ledges with exposed drop-offs; the direct trail from the lot is very steep at first, with a gentler old road alternative. No fee, no facilities.",
    "source": "https://hikene.com/peaks/ct/bluff-head-totoket-mountain",
    "photoAlt": "View north-east over wooded hills from the top of Bluff Head.",
    "photoCredit": "Fergo22 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_the_top_of_Bluff_Head_in_Guilford_Connecticut.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-black-point",
    "name": "Black Point",
    "routeName": "Black Point Trail",
    "place": "Narragansett, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Black Point lot, Ocean Road",
    "trailhead": [
      41.39988,
      -71.46469
    ],
    "distance": 2.16,
    "gain": 115,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "An out-and-back from Ocean Road to the Narragansett shore, with sea views, a beach and a chance of wildlife.",
    "terrain": "Short and gentle with little climbing. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/black-point-trail",
    "photoAlt": "The shore at Black Point in Narragansett.",
    "photoCredit": "Amanda Arnold - User: (WT-shared) Anarnold at wts wikivoyage / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Black_Point.JPG",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-gap-mountain",
    "name": "Gap Mountain",
    "routeName": "North trailhead to the north peak",
    "place": "Troy, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "North trailhead parking",
    "trailhead": [
      42.82943,
      -72.13045
    ],
    "point": [
      42.82172,
      -72.13973
    ],
    "pointName": "Gap Mountain north peak",
    "summitElevation": 1841,
    "distance": 2.4,
    "gain": 745,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A steady forest climb to the open north summit of a three-topped hill near Mount Monadnock.",
    "terrain": "Steep, rocky tread on the upper part. Forest Society reservation; dogs allowed.",
    "source": "https://hikene.com/peaks/nh/gap-mountain-north-peak",
    "photoAlt": "A well-kept hiking trail through the woods on Gap Mountain.",
    "photoCredit": "Ericshawwhite / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:M%26M_trail_on_Gap_Mountain.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ma-sanderson-brook-falls",
    "name": "Sanderson Brook Falls",
    "routeName": "Sanderson Brook Falls trail",
    "place": "Chester-Blandford State Forest, Chester, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Sanderson Brook Falls parking, US Route 20",
    "trailhead": [
      42.25584,
      -72.94701
    ],
    "point": [
      42.24509,
      -72.95603
    ],
    "pointName": "Sanderson Brook Falls",
    "distance": 2.0,
    "gain": 317,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A walk up the Sanderson Brook valley to a waterfall in Chester-Blandford State Forest.",
    "terrain": "A steady rise of about 300 ft. Dogs on a lead of 10 ft or less.",
    "source": "https://hikene.com/peaks/ma/sanderson-brook-falls"
  },
  {
    "id": "me-gulf-hagas-screw-auger-falls",
    "name": "Gulf Hagas",
    "routeName": "Gulf Hagas Brook and Screw Auger Falls",
    "place": "Gulf Hagas, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Hay Brook parking area",
    "trailhead": [
      45.48332,
      -69.2752
    ],
    "point": [
      45.48289,
      -69.30455
    ],
    "pointName": "Screw Auger Falls",
    "distance": 3.8,
    "gain": 420,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "River",
      "Forest"
    ],
    "description": "The shorter Gulf Hagas outing: a forest walk from Hay Brook to Gulf Hagas Brook and Screw Auger Falls.",
    "terrain": "Woods trail from the small Hay Brook lot at the end of Hermitage Road. Keep dogs leashed; mud season lasts into mid-May and crossings run high with snowmelt.",
    "source": "https://hikene.com/peaks/me/gulf-hagas-whitecap",
    "photoAlt": "Screw Auger Falls dropping into a dark pool in Gulf Hagas, seen from water level.",
    "photoCredit": "Andythrasher / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Screw_Auger_Falls_Gulf_Hagas_Maine.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ma-arnold-arboretum",
    "name": "Arnold Arboretum",
    "routeName": "Arnold Arboretum Tour",
    "place": "Boston, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Hunnewell Building, Arborway",
    "trailhead": [
      42.30692,
      -71.1206
    ],
    "distance": 3.6,
    "gain": 282,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A full tour of Harvard's tree collection on paved, mulched and dirt paths, taking in Bussey Hill and Peters Hill.",
    "terrain": "Mostly smooth paths with gentle hills, easy to shorten. Open sunrise to sunset all year; dogs on lead.",
    "source": "https://www.hikingproject.com/trail/7087292/arnold-arboretum-tour",
    "photoAlt": "The Arnold Arboretum and the Boston skyline seen from the top of Peters Hill.",
    "photoCredit": "Percival Kestreltail / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Boston_Skyline_from_Peters_Hill_Arnold_Arboretum_1.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "vt-otter-creek-gorge-preserve",
    "name": "Otter Creek Gorge Preserve",
    "routeName": "Otter Creek Gorge Trail (Trail Around Middlebury)",
    "place": "Weybridge, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Horse Farm Road parking area",
    "trailhead": [
      44.05305,
      -73.18896
    ],
    "distance": 2.6,
    "gain": 264,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A loop from a meadow edge down through woods to Otter Creek and its gorge, on a section of the Trail Around Middlebury.",
    "terrain": "Field-edge and woodland footpath with a modest descent to the creek and climb back. Open all year; dogs should be kept on a leash and bikes are not allowed here.",
    "source": "https://hikene.com/peaks/vt/otter-creek-gorge-preserve",
    "photoAlt": "Belden Falls and the Otter Creek gorge near Middlebury.",
    "photoCredit": "Chumash11 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Belden_Falls_05.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "me-ocean-path",
    "name": "Ocean Path",
    "routeName": "Ocean Path to Otter Point and back",
    "place": "Acadia National Park, Bar Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Parking area by the Beehive trailhead, Park Loop Road",
    "trailhead": [
      44.32967,
      -68.18385
    ],
    "distance": 4.2,
    "gain": 330,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "A leisurely shoreline path with open sea views, passing Otter Cliff on the way to the tide pools at Otter Point.",
    "terrain": "Gentle going throughout; rock climbers are often on Otter Cliff. Dogs on a lead. Figures are the 2.1-mile path both ways.",
    "source": "https://www.hikingproject.com/trail/7007514/ocean-path",
    "photoAlt": "Otter Cliffs seen from the Ocean Path in Acadia National Park.",
    "photoCredit": "John Manard / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Otter_Cliffs%2C_Ocean_Path%2C_Acadia_National_Park.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "ct-wadsworth-falls-state-park",
    "name": "Wadsworth Falls State Park",
    "routeName": "Bridge Trail",
    "place": "Middletown, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Park Entrance parking area",
    "trailhead": [
      41.53647,
      -72.68631
    ],
    "distance": 0.96,
    "gain": 149,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A short woodland stroll on the purple-blazed Bridge Trail from the main entrance of a park known for its falls.",
    "terrain": "Easy wooded path. Dogs on leash on trails, not on the beach. The Big Falls area is for viewing only: no swimming or picnicking there.",
    "source": "https://hikene.com/peaks/ct/wadsworth-falls-state-park",
    "photoAlt": "Wadsworth Falls on the Coginchaug River in Wadsworth Falls State Park.",
    "photoCredit": "Jllm06 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Wadsworth_Falls_State_Park_-_falls.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-fort-wetherill",
    "name": "Fort Wetherill State Park",
    "routeName": "Fort Wetherill State Park Trail",
    "place": "Jamestown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Fort Wetherill Road parking",
    "trailhead": [
      41.48064,
      -71.3653
    ],
    "distance": 1.22,
    "gain": 121,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "A short scenic loop around Fort Wetherill State Park in Jamestown, on Conanicut Island.",
    "terrain": "Brief but with some ups and downs. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/fort-wetherill-state-park-trail",
    "photoAlt": "Fort Wetherill State Park, with the old fort hidden behind the trees.",
    "photoCredit": "JMPelletier / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Fort_wetherill4.JPG",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-madame-sherri-forest",
    "name": "Madame Sherri Forest",
    "routeName": "Anne Stokes Loop",
    "place": "Chesterfield, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Madame Sherri Forest parking, Gulf Road",
    "trailhead": [
      42.86476,
      -72.51781
    ],
    "distance": 2.0,
    "gain": 538,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A woodland loop that starts by the stone staircase ruins and passes Indian Pond.",
    "terrain": "Moderate forest trail with one hill and a small bridge. The upper part of the stone staircase is roped off; dogs allowed.",
    "source": "https://hikene.com/peaks/nh/mme-sherri-forest",
    "photoAlt": "Stone staircase ruins among the trees in Madame Sherri Forest.",
    "photoCredit": "Nicolas Raymond from Bethesda, Maryland, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Forest_Castle_Ruins_%2853021572460%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ma-ice-glen-lauras-tower",
    "name": "Ice Glen and Laura's Tower",
    "routeName": "Laura's Tower and Ice Glen trails",
    "place": "Stockbridge, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "End of Park Street, Stockbridge",
    "trailhead": [
      42.27844,
      -73.30734
    ],
    "point": [
      42.27527,
      -73.30599
    ],
    "pointName": "Ice Glen",
    "distance": 2.4,
    "gain": 676,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross the Housatonic footbridge, climb to a viewing tower, then pick through a boulder-filled ravine.",
    "terrain": "Steep climb to the 30 ft tower; the glen is a rough, boulder-strewn passage about a quarter of a mile long.",
    "source": "https://www.theoutbound.com/massachusetts/hiking/hike-to-laura-s-tower-and-ice-glen",
    "photoAlt": "Ice Glen in Stockbridge.",
    "photoCredit": "Dtobias / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ice-glen-1.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-deboullie-mountain",
    "name": "Deboullie Mountain",
    "routeName": "Tower Trail",
    "place": "Deboullie Public Land, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Deboullie Pond Trailhead",
    "trailhead": [
      46.96415,
      -68.83812
    ],
    "point": [
      46.96869,
      -68.87279
    ],
    "pointName": "Deboullie Mountain fire tower",
    "summitElevation": 1968,
    "distance": 4.3,
    "gain": 933,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "A walk along the shore of Deboullie Pond and across a big rockslide, then a steep climb to a summit fire tower.",
    "terrain": "Easy shore path followed by a steep 0.6-mile side trail with switchbacks and rock staircases. Very remote public land in far northern Maine.",
    "source": "https://hikene.com/peaks/me/deboullie-public-reserved-land",
    "photoAlt": "Landscape in Deboullie Public Lands, northern Maine.",
    "photoCredit": "Mattoxr / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Deboullie_Public_Lands.jpg",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "ma-borderland",
    "name": "Borderland State Park",
    "routeName": "Pond Walk",
    "place": "Easton, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Pond Walk trailhead, Borderland State Park",
    "trailhead": [
      42.06254,
      -71.16441
    ],
    "distance": 2.7,
    "gain": 63,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A nearly level loop around the ponds at the heart of Borderland State Park.",
    "terrain": "Almost no climbing: about 60 ft of ascent over the whole loop.",
    "source": "https://www.hikingproject.com/trail/7023392/pond-walk",
    "photoAlt": "A pond in Borderland State Park.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Borderland_P1120149.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-moss-glen-falls-stowe",
    "name": "Moss Glen Falls",
    "routeName": "Moss Glen Falls Trail and Falls Overlook",
    "place": "Stowe, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Moss Glen Falls parking area",
    "trailhead": [
      44.485081,
      -72.627084
    ],
    "point": [
      44.48238,
      -72.6245
    ],
    "pointName": "Moss Glen Falls",
    "distance": 1.4,
    "gain": 298,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A short walk over boardwalks to the foot of a tall, tiered waterfall, then up to an overlook of the upper falls and gorge.",
    "terrain": "Flat with boardwalks at first, then a steep and often slippery climb beside the falls. Dogs on leash.",
    "source": "https://www.hikingproject.com/trail/7088195/moss-glen-falls-out-and-back",
    "photoAlt": "Moss Glen Falls in Stowe, Vermont.",
    "photoCredit": "Dougtone / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Moss_Glen_Falls_-_Stowe%2C_Vermont_-_17891501871.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-jordan-pond-path",
    "name": "Jordan Pond",
    "routeName": "Jordan Pond Path",
    "place": "Acadia National Park, Mount Desert, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Jordan Pond House",
    "trailhead": [
      44.32226,
      -68.25303
    ],
    "distance": 3.4,
    "gain": 29,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A full circuit of Jordan Pond's clear water with the twin Bubbles rising over the northern end.",
    "terrain": "Level; smooth on the east shore, rougher on the west with rocky stretches and long raised boardwalks. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007410/jordan-pond-path",
    "photoAlt": "Jordan Pond in Acadia National Park.",
    "photoCredit": "Thomsonmg2000 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Jordan_Pond_Maine.JPG",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "ct-steep-rock-preserve",
    "name": "Steep Rock Preserve",
    "routeName": "Steep Rock Centennial Loop",
    "place": "Washington Depot, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Main parking lot (next to the horse riding ring)",
    "trailhead": [
      41.62172,
      -73.32489
    ],
    "distance": 4.0,
    "gain": 442,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest",
      "Summit"
    ],
    "description": "The classic circuit of the Shepaug River valley preserve, combining riverside paths with the wooded heights above.",
    "terrain": "Mix of flat old railway bed and a sustained climb. Start from the main lot by the riding ring on Tunnel Road; the southern lot is closed in winter.",
    "source": "https://hikene.com/peaks/ct/steep-rock-preserve",
    "photoAlt": "The deck of the Hauser suspension footbridge over the Shepaug River in Steep Rock Preserve.",
    "photoCredit": "Pedro Xing / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Hauser_footbridge_035.JPG",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "ri-norman-bird-sanctuary",
    "name": "Norman Bird Sanctuary",
    "routeName": "Sanctuary trails out and back",
    "place": "Middletown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Sanctuary entrance, Third Beach Road",
    "trailhead": [
      41.49964,
      -71.25087
    ],
    "distance": 1.8,
    "gain": 167,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "An out-and-back through sanctuary woods and past a pond, among rocky ridges such as 70-foot Hanging Rock.",
    "terrain": "Footpaths with short rocky rises. Trails open daily 9 am to 5 pm; the sanctuary sells trail passes.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/norman-bird-sanctuary"
  },
  {
    "id": "nh-wantastiquet-mountain",
    "name": "Wantastiquet Mountain",
    "routeName": "Wantastiquet Mountain Trail",
    "place": "Hinsdale, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Mountain Road trailhead",
    "trailhead": [
      42.85292,
      -72.54851
    ],
    "point": [
      42.85724,
      -72.5402
    ],
    "pointName": "Wantastiquet Mountain",
    "summitElevation": 1370,
    "distance": 4.0,
    "gain": 1050,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest",
      "River"
    ],
    "description": "An old carriage road switchbacks up to a summit monument above the Connecticut River and Brattleboro.",
    "terrain": "Wide cart-road grade the whole way, steady rather than steep. The car park is small and fills early; dogs allowed.",
    "source": "https://hikene.com/peaks/nh/wantastiquet-mountain",
    "photoAlt": "View from Wantastiquet Mountain towards the Harris Hill ski jump and Retreat Tower.",
    "photoCredit": "daxtell / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Harris_Hill_Ski_Jump_and_Retreat_Tower_From_Wantastiquet.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ma-chapel-brook-pony-mountain",
    "name": "Chapel Brook (Pony Mountain)",
    "routeName": "Summit Trail to Chapel Ledge",
    "place": "Ashfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Chapel Brook parking, Pony Mountain side",
    "trailhead": [
      42.48264,
      -72.76017
    ],
    "point": [
      42.48402,
      -72.76217
    ],
    "pointName": "Chapel Ledge",
    "summitElevation": 1426,
    "distance": 0.76,
    "gain": 275,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A very short, steep climb to the open rock of Chapel Ledge on Pony Mountain, close to Chapel Falls.",
    "terrain": "Under a mile in total but it gains 275 ft quickly. Dogs must be on a lead.",
    "source": "https://hikene.com/peaks/ma/chapel-ledge",
    "photoAlt": "One of the falls on Chapel Brook in Ashfield.",
    "photoCredit": "ChristinaR / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:ChapelBrookFalls_AshfieldMA.jpg",
    "license": [
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/"
    ]
  },
  {
    "id": "me-step-falls-preserve",
    "name": "Step Falls Preserve",
    "routeName": "Step Falls Trail",
    "place": "Newry, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Step Falls Preserve parking",
    "trailhead": [
      44.5714,
      -70.87069
    ],
    "distance": 1.0,
    "gain": 202,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest",
      "River"
    ],
    "description": "A brief woodland walk beside the brook to a long series of cascades dropping some 250 ft, at its best in spring high water.",
    "terrain": "Gentle, steady climb on a forest path alongside the brook; rock can be slick near the water. The source lists the trail as closed to dogs.",
    "source": "https://www.hikingproject.com/trail/7088491/step-falls-trail"
  },
  {
    "id": "ma-nickerson-cliff-pond",
    "name": "Nickerson State Park",
    "routeName": "Cliff Pond Path",
    "place": "Brewster, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Cliff Pond, Nickerson State Park",
    "trailhead": [
      41.75597,
      -70.03081
    ],
    "distance": 2.9,
    "gain": 80,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Follows the shoreline right round Cliff Pond in Cape Cod's Nickerson State Park.",
    "terrain": "A nearly level path that stays close to the water throughout.",
    "source": "https://www.hikingproject.com/trail/7056634/cliff-pond-path",
    "photoAlt": "Cliff Pond in Nickerson State Park on Cape Cod.",
    "photoCredit": "Maylingoed / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Cliff_Pond_in_Massachusetts.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "vt-brighton-state-park",
    "name": "Brighton State Park",
    "routeName": "Brighton State Park Loop",
    "place": "Island Pond (Brighton), VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Brighton State Park trail parking",
    "trailhead": [
      44.79435,
      -71.85174
    ],
    "distance": 1.34,
    "gain": 62,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "An easy loop through the woods and along the lakeshore of a Northeast Kingdom state park.",
    "terrain": "Nearly level woodland paths. The park is staffed from late May to mid-October, when day-use fees apply; pets are not permitted in day-use areas or on beaches.",
    "source": "https://hikene.com/peaks/vt/brighton-state-park",
    "photoAlt": "Island Pond and its village seen across the water from the Brighton State Park beach.",
    "photoCredit": "AntiCompositeNumber / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Island_Pond%2C_Vermont_from_Brighton_State_Park_beach.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-south-bubble",
    "name": "South Bubble",
    "routeName": "Bubble Rock trail",
    "place": "Acadia National Park, Mount Desert, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bubbles Divide parking, Park Loop Road",
    "trailhead": [
      44.34106,
      -68.25048
    ],
    "distance": 1.2,
    "gain": 288,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake"
    ],
    "description": "A short climb to the bare top of South Bubble and Bubble Rock, a huge glacial boulder perched on the edge.",
    "terrain": "Short climb and the easiest way up the Bubbles; a favourite with families. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007397/bubble-rock",
    "photoAlt": "Bubble Rock, the large glacial boulder perched on South Bubble in Acadia National Park.",
    "photoCredit": "DrStew82 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Bubble_Rock_image_one.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-lovers-leap-state-park",
    "name": "Lovers Leap State Park",
    "routeName": "Lovers Leap Trail",
    "place": "New Milford, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Lovers Leap State Park Parking Area",
    "trailhead": [
      41.5431,
      -73.40856
    ],
    "point": [
      41.54163,
      -73.40484
    ],
    "pointName": "Lovers Leap overlook",
    "distance": 0.71,
    "gain": 100,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A very short walk to the rock promontory above the Housatonic River gorge.",
    "terrain": "Brief and gentle, but the overlook is an unfenced ledge. Dogs on leash.",
    "source": "https://hikene.com/peaks/ct/lovers-leap-state-park",
    "photoAlt": "View south along the Housatonic River from the Lovers Leap rock promontory.",
    "photoCredit": "Jllm06 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lovers_Leap_State_Park_9_-_south_view_from_Lover%27s_Leap.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-parker-woodland",
    "name": "George B. Parker Woodland Wildlife Refuge",
    "routeName": "Paul Cook Memorial Trail",
    "place": "Coventry, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Refuge parking, Maple Valley Road",
    "trailhead": [
      41.71899,
      -71.69088
    ],
    "distance": 2.8,
    "gain": 397,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A hilly lollipop past brooks, old carriage roads and mysterious rock cairns in an Audubon forest refuge.",
    "terrain": "Rocky, rolling ground with close to 400 ft of climbing. No dogs (service dogs excepted).",
    "source": "https://hikene.com/peaks/ri/george-b-parker-woodland-wildlife-refuge",
    "photoAlt": "Woodland at Parker Woodland in Coventry.",
    "photoCredit": "Maeghan Gough / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Parker_Woodlands%2C_Coventry.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "nh-flume-gorge",
    "name": "Flume Gorge",
    "routeName": "The Flume Trail",
    "place": "Franconia Notch State Park, Lincoln, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Flume Visitor Center parking area",
    "trailhead": [
      44.09673,
      -71.68121
    ],
    "distance": 2.0,
    "gain": 545,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "River",
      "Forest"
    ],
    "description": "A self-guided loop through a natural gorge with waterfalls, viewpoints and covered bridges.",
    "terrain": "More climbing than the distance suggests. Check the state park page for season and admission; no pets in the gorge.",
    "source": "https://hikene.com/peaks/nh/franconia-notch-state-park"
  },
  {
    "id": "ma-chesterfield-gorge",
    "name": "Chesterfield Gorge",
    "routeName": "Chesterfield Gorge Trail",
    "place": "Chesterfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Chesterfield Gorge Reservation parking area",
    "trailhead": [
      42.39324,
      -72.88026
    ],
    "point": [
      42.393,
      -72.87966
    ],
    "pointName": "Chesterfield Gorge",
    "distance": 4.06,
    "gain": 236,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "An out-and-back walk beside the river from Chesterfield Gorge, near West Chesterfield.",
    "terrain": "Gentle riverside going with little climbing; listed as family and dog friendly.",
    "source": "https://www.theoutbound.com/massachusetts/hiking/chesterfield-gorge-trail",
    "photoAlt": "Chesterfield Gorge in Chesterfield.",
    "photoCredit": "Tom Walsh / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Chesterfield_Gorge.jpg",
    "license": [
      "CC BY-SA 2.5",
      "https://creativecommons.org/licenses/by-sa/2.5/"
    ]
  },
  {
    "id": "me-bethel-community-forest",
    "name": "Bethel Community Forest",
    "routeName": "Summit Ridge Trail",
    "place": "Bethel, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Locke Mountain Road parking area",
    "trailhead": [
      44.43602,
      -70.83932
    ],
    "distance": 3.3,
    "gain": 838,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A steady woodland climb through Bethel's community forest to the high ground of its summit ridge at about 1,735 ft.",
    "terrain": "Forest footpath with a sustained climb. Park only in the marked bays and keep the gate clear; dogs on a lead or under voice command.",
    "source": "https://hikene.com/peaks/me/bethel-community-forest"
  },
  {
    "id": "ma-fort-hill",
    "name": "Fort Hill",
    "routeName": "Fort Hill Trail",
    "place": "Eastham, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Fort Hill Trail parking",
    "trailhead": [
      41.81816,
      -69.96198
    ],
    "distance": 1.0,
    "gain": 78,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "A short loop over an open hill in Cape Cod National Seashore, with wide views across the salt marsh.",
    "terrain": "Easy paths with one gentle hill; the high point is only about 40 ft above sea level.",
    "source": "https://www.hikingproject.com/trail/7104368/fort-hill-trail",
    "photoAlt": "View from Fort Hill in Eastham.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_Fort_Hill%2C_Eastham_MA.jpg",
    "license": [
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/"
    ]
  },
  {
    "id": "vt-sunset-ledge",
    "name": "Sunset Ledge",
    "routeName": "Long Trail south from Lincoln Gap",
    "place": "Lincoln Gap, Lincoln, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Lincoln Gap trailhead parking",
    "trailhead": [
      44.094778,
      -72.928029
    ],
    "point": [
      44.08792,
      -72.92754
    ],
    "pointName": "Sunset Ledge",
    "distance": 1.5,
    "gain": 368,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short stretch of the Long Trail from Lincoln Gap to an open west-facing ledge, best at sunset.",
    "terrain": "Steep switchbacks at the start, then roots, loose rock and two short rock scrambles along the ridge. Lincoln Gap Road is closed in winter; dogs on leash.",
    "source": "https://www.hikingproject.com/trail/7094545/sunset-ledge",
    "photoAlt": "Autumn colour across the countryside seen from Sunset Ledge.",
    "photoCredit": "usfs_Eastern_Region / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:20221006-FS-GreenMountain-BAG-001_USDA_Forest_Service_photo_by_Briana_Graham.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:20221006-FS-GreenMountain-BAG-001_USDA_Forest_Service_photo_by_Briana_Graham.jpg"
    ]
  },
  {
    "id": "me-bar-island",
    "name": "Bar Island",
    "routeName": "Bar Island Trail",
    "place": "Bar Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "End of Bridge Street, Bar Harbor",
    "trailhead": [
      44.39208,
      -68.21009
    ],
    "distance": 1.5,
    "gain": 132,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "Cross a gravel bar exposed at low tide to a wooded island with a view back over Bar Harbor.",
    "terrain": "Passable only for about 90 minutes either side of low tide, so check a tide table or risk being stranded. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007380/bar-island-trail",
    "photoAlt": "The bar exposed at low tide between Bar Harbor and Bar Island.",
    "photoCredit": "EgorovaSvetlana / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Low_tide_Bar_Harbor_Maine.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-peoples-state-forest",
    "name": "Peoples State Forest",
    "routeName": "Jessie Gerard Trail",
    "place": "Barkhamsted, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "East River Road trailhead near the Barkhamsted Lighthouse site",
    "trailhead": [
      41.94262,
      -73.00732
    ],
    "distance": 2.94,
    "gain": 784,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "River",
      "Summit"
    ],
    "description": "A stiff climb from the Farmington River road to overlooks high above the valley, past huge glacial boulders.",
    "terrain": "Steep at the start: one fork climbs 299 stone steps straight to the overlooks. Dogs on leash; roadside trailhead on East River Road.",
    "source": "https://hikene.com/peaks/ct/peoples-state-forest",
    "photoAlt": "Three large glacial erratic boulders in the woods on the Jessie Gerard Trail.",
    "photoCredit": "Morrowlong / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Three_erratic_boulders_on_the_Jesse_Gerard_Trail_in_Peoples_State_Forest.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-roger-williams-park",
    "name": "Roger Williams Park",
    "routeName": "Roger Williams Pond Trail",
    "place": "Providence, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Park roads near the Temple to Music and Japanese Garden",
    "trailhead": [
      41.78306,
      -71.41527
    ],
    "distance": 3.64,
    "gain": 299,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A city-park loop around the chain of lakes in Roger Williams Park, past lawns, gardens and wooded banks.",
    "terrain": "Park paths and roadside walking with gentle ups and downs. Listed as dog friendly and suitable for families.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/roger-williams-pond-trail"
  },
  {
    "id": "nh-sabbaday-falls",
    "name": "Sabbaday Falls",
    "routeName": "Sabbaday Brook Trail",
    "place": "Kancamagus Highway, Waterville Valley, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Sabbaday Falls parking, Kancamagus Highway",
    "trailhead": [
      43.99742,
      -71.39311
    ],
    "distance": 0.7,
    "gain": 150,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A graded brookside path to a series of plunges, a mossy gorge and an emerald pool.",
    "terrain": "Smooth gravel path with stairs beside the falls. Swimming is not allowed.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Sabbaday%20Falls",
    "photoAlt": "Scene along the Sabbaday Falls Trail off the Kancamagus Highway.",
    "photoCredit": "Robert Linsdell from St. Andrews, Canada / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Sabbaday_Falls_Trail%2C_Kancamagus_Hwy%2C_Waterville_Valley_%28494216%29_%2811925007456%29.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ma-bare-mountain",
    "name": "Bare Mountain",
    "routeName": "New England Trail from the Notch",
    "place": "Mount Holyoke Range State Park, Amherst, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Notch Visitor Center, Route 116",
    "trailhead": [
      42.30511,
      -72.52812
    ],
    "point": [
      42.30346,
      -72.53139
    ],
    "pointName": "Bare Mountain summit",
    "summitElevation": 1014,
    "distance": 1.03,
    "gain": 492,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, sharp climb on the New England Trail from the Notch to open ledges on Bare Mountain.",
    "terrain": "Only half a mile each way but nearly 500 ft up, with rocky ledges near the top. Dogs on a lead; traction needed in winter.",
    "source": "https://hikene.com/peaks/ma/bare-mountain-ma",
    "photoAlt": "View from Bare Mountain over Hampshire College towards Amherst.",
    "photoCredit": "Ktr101 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Hampshire_College_from_Bare_Mountain.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "me-noyes-mountain",
    "name": "Noyes Mountain Preserve",
    "routeName": "Noyes Trail loop",
    "place": "Noyes Mountain Preserve, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Noyes Mountain Preserve trailhead parking",
    "trailhead": [
      44.28562,
      -70.62918
    ],
    "point": [
      44.29157,
      -70.63873
    ],
    "pointName": "Noyes Mountain",
    "summitElevation": 1497,
    "distance": 2.4,
    "gain": 792,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A compact loop that climbs briskly through woods to the 1,497 ft top of Noyes Mountain.",
    "terrain": "Short but consistently uphill on a woodland path. Western Foothills Land Trust land; dogs on a lead or under voice command.",
    "source": "https://hikene.com/peaks/me/noyes-mountain"
  },
  {
    "id": "ma-breakheart-reservation",
    "name": "Breakheart Reservation",
    "routeName": "Ridge Trail and lakes loop",
    "place": "Saugus, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Breakheart Visitor Center, 177 Forest Street",
    "trailhead": [
      42.48333,
      -71.02755
    ],
    "distance": 3.71,
    "gain": 525,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake",
      "Summit"
    ],
    "description": "Rocky ridge walking over Ash Hill and Castle Rock, then back along the shores of Pearce Lake and Silver Lake.",
    "terrain": "Exposed ledges with small scrambles on the ridge, softer pine-needle paths by the lakes. Free; keep dogs on lead.",
    "source": "https://earlybirdonthetrail.com/breakheart-reservation-trail-guide-massachusetts/",
    "photoAlt": "Pearce Lake in Breakheart Reservation.",
    "photoCredit": "GMushinsky / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Pearce_Lake%2C_Breakheart_Reservation.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-taconic-mountains-ramble",
    "name": "Taconic Mountains Ramble State Park",
    "routeName": "Meadow Path, Falls Trail and Woods Road loop",
    "place": "Hubbardton, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Taconic Mountains Ramble parking",
    "trailhead": [
      43.68549,
      -73.14262
    ],
    "distance": 2.43,
    "gain": 481,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A loop through hillside meadows and woods in an undeveloped state park in the Taconic foothills.",
    "terrain": "Meadow paths and woods roads with some steady climbing. Open all year with no visitor facilities; pets welcome.",
    "source": "https://hikene.com/peaks/vt/taconic-mountains-ramble",
    "photoAlt": "The Japanese garden at Taconic Mountains Ramble State Park in autumn.",
    "photoCredit": "Dopaminergia / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Japanese_Garden_at_Taconic_Mountains_Ramble_State_Park.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-beech-mountain",
    "name": "Beech Mountain",
    "routeName": "Beech Mountain Loop",
    "place": "Acadia National Park, Southwest Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Beech Mountain parking area, Beech Hill Road",
    "trailhead": [
      44.31534,
      -68.34383
    ],
    "summitElevation": 839,
    "distance": 1.2,
    "gain": 353,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "A quick loop to a summit fire tower with views over Long Pond and out to the Cranberry Isles.",
    "terrain": "Starts near the top of the mountain, so the climb is short. The tower itself is closed. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007422/beech-mountain-trail",
    "photoAlt": "The fire tower on top of Beech Mountain in Acadia National Park.",
    "photoCredit": "Victoria Stauffenberg / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Beech_Mountain_trails_%28841043ac-cf86-49e8-9180-626abf4a4709%29.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Beech_Mountain_trails_%28841043ac-cf86-49e8-9180-626abf4a4709%29.jpg"
    ]
  },
  {
    "id": "ct-dennis-hill",
    "name": "Dennis Hill",
    "routeName": "Summit Road",
    "place": "Norfolk, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Dennis Hill State Park entrance, Route 272",
    "trailhead": [
      41.95477,
      -73.20189
    ],
    "point": [
      41.9489,
      -73.19855
    ],
    "pointName": "Dennis Hill",
    "summitElevation": 1627,
    "distance": 1.3,
    "gain": 225,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "An easy walk up the park road to the summit pavilion and its wide views over the Litchfield Hills.",
    "terrain": "Paved road walking, gentle throughout; the road may be gated outside summer. The open summit is windy and the fields hold ticks.",
    "source": "https://hikene.com/peaks/ct/dennis-hill",
    "photoAlt": "Picnic pavilion overlook on the ridge at Dennis Hill State Park.",
    "photoCredit": "Morrowlong / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:DennisHillSP_IMG_0881.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-powder-mill-ledges",
    "name": "Powder Mill Ledges Wildlife Refuge",
    "routeName": "Orange Trail",
    "place": "Smithfield, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Audubon headquarters parking, Sanderson Road",
    "trailhead": [
      41.86817,
      -71.53074
    ],
    "distance": 0.63,
    "gain": 61,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A short nature loop from Audubon headquarters through woods and meadow, past a small pond and rock outcrops.",
    "terrain": "Easy marked path taking 15 to 20 minutes, with numbered interpretive stations. No dogs (service dogs excepted).",
    "source": "https://hikene.com/peaks/ri/powder-mill-ledges-wildlife-refuge"
  },
  {
    "id": "nh-lost-pond",
    "name": "Lost Pond",
    "routeName": "Lost Pond Trail",
    "place": "Pinkham Notch, Pinkham's Grant, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "AMC Pinkham Notch Visitor Center",
    "trailhead": [
      44.25737,
      -71.25269
    ],
    "distance": 1.0,
    "gain": 50,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "River",
      "Forest"
    ],
    "description": "A short walk along the Ellis River to a small pond with a view up to Mount Washington's ravines.",
    "terrain": "Boardwalk at the start, then a rocky, rooty path with a brief climb to the pond.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Lost%20Pond",
    "photoAlt": "Lost Pond in Pinkham Notch.",
    "photoCredit": "Ken Gallager / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:LostPond.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:LostPond.jpg"
    ]
  },
  {
    "id": "ma-peaked-mountain",
    "name": "Peaked Mountain",
    "routeName": "Summit Loop",
    "place": "Monson, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Peaked Mountain parking",
    "trailhead": [
      42.0495,
      -72.35163
    ],
    "point": [
      42.04748,
      -72.34025
    ],
    "pointName": "Peaked Mountain summit",
    "summitElevation": 1227,
    "distance": 1.97,
    "gain": 489,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A two-mile loop over a Trustees hilltop in Monson with partial views from the summit.",
    "terrain": "A steady climb of nearly 500 ft over old farm and woodland tracks.",
    "source": "https://hikene.com/peaks/ma/peaked-mountain-ma",
    "photoAlt": "Lunden Pond at the Peaked Mountain reservation in Monson.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Lunden_Pond%2C_Peaked_Mountain%2C_Monson_MA.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "me-roberts-farm-preserve",
    "name": "Roberts Farm Preserve",
    "routeName": "Walker Trail",
    "place": "Norway, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Roberts Farm Preserve parking",
    "trailhead": [
      44.21016,
      -70.56934
    ],
    "distance": 1.45,
    "gain": 233,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "An easy loop on the Walker Trail through a Western Foothills Land Trust preserve in Norway.",
    "terrain": "Gently rolling, well-used path. Dogs are allowed on the Walker Trail on a lead or under voice command.",
    "source": "https://hikene.com/peaks/me/roberts-farm-extension"
  },
  {
    "id": "ma-crane-beach",
    "name": "Crane Beach",
    "routeName": "Green Trail",
    "place": "Ipswich, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Crane Beach parking lot",
    "trailhead": [
      42.68396,
      -70.7667
    ],
    "distance": 1.53,
    "gain": 46,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Coast"
    ],
    "description": "A sandy trail from the beach car park through the dunes behind Crane Beach.",
    "terrain": "Soft sand and hilly dunes make it harder than the distance suggests. Parking fee and advance passes; dogs are never allowed on the dune trails.",
    "source": "https://hikene.com/peaks/ma/crane-beach-on-the-crane-estate",
    "photoAlt": "White sand dunes at Crane Beach in Ipswich.",
    "photoCredit": "EgorovaSvetlana / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:White_Sand_coastal_dunes_Crane_beach_Ipswich_Massachusetts.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-mount-tom-woodstock",
    "name": "Mount Tom",
    "routeName": "Faulkner Trail",
    "place": "Woodstock, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Faulkner Park, Mountain Avenue",
    "trailhead": [
      43.62474,
      -72.52638
    ],
    "point": [
      43.62714,
      -72.52902
    ],
    "pointName": "Mount Tom South Peak",
    "distance": 3.2,
    "gain": 523,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A climb from a village park to Mount Tom’s South Peak and its bird’s-eye view of Woodstock.",
    "terrain": "Packed-earth path climbing about 500 ft through forest. Free; leashed dogs are welcome until the winter snow arrives.",
    "source": "https://www.hikingproject.com/trail/7083730/faulkner-trail",
    "photoAlt": "The south peak of Mount Tom in winter, seen from Mount Peg in Woodstock.",
    "photoCredit": "Efitzpatrick1413 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mount_Tom_in_the_Winter.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-ship-harbor",
    "name": "Ship Harbor",
    "routeName": "Ship Harbor Trail",
    "place": "Acadia National Park, Southwest Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ship Harbor trailhead parking",
    "trailhead": [
      44.23173,
      -68.32556
    ],
    "distance": 1.4,
    "gain": 64,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A figure-of-eight through spruce woods along a quiet inlet to a rocky shore with tide pools.",
    "terrain": "Easy, well-kept path with almost no climbing; bring insect repellent. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007523/ship-harbor-trail",
    "photoAlt": "Ship Harbor in Acadia National Park.",
    "photoCredit": "Aaron Zhu / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ship_Harbor%2C_Acadia_National_Park%2C_ME_-_panoramio.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "ct-southford-falls-state-park",
    "name": "Southford Falls State Park",
    "routeName": "Red Trail",
    "place": "Southbury, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Park Entrance, Southford Falls State Park",
    "trailhead": [
      41.45905,
      -73.16481
    ],
    "distance": 1.55,
    "gain": 239,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "Forest",
      "River"
    ],
    "description": "A compact loop on the Red Trail in a small park built around the falls on Eight Mile Brook.",
    "terrain": "Short loop with one moderate rise on rooty woodland paths. Dogs on leash.",
    "source": "https://hikene.com/peaks/ct/southford-falls-state-park",
    "photoAlt": "Waterfall on Eight Mile Brook in Southford Falls State Park.",
    "photoCredit": "Jllm06 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Southford_Falls_State_Park_-_waterfall.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ri-wolf-hill-forest-preserve",
    "name": "Wolf Hill Forest Preserve",
    "routeName": "World War II Memorial Loop",
    "place": "Smithfield, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Mary Mowry Trail trailhead, Wolf Hill Forest Preserve",
    "trailhead": [
      41.89959,
      -71.54074
    ],
    "distance": 3.92,
    "gain": 463,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Waterfall"
    ],
    "description": "A hilly woodland loop through Wolf Hill Forest Preserve that passes a small waterfall on the way round.",
    "terrain": "Forest trails with steady ups and downs, nearly 500 ft of climbing in all. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/world-war-ii-memorial-loop"
  },
  {
    "id": "nh-cathedral-ledge",
    "name": "Cathedral Ledge",
    "routeName": "Bryce Path from Echo Lake",
    "place": "North Conway, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Echo Lake State Park parking",
    "trailhead": [
      44.05252,
      -71.15785
    ],
    "distance": 2.59,
    "gain": 644,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "From Echo Lake, the Bryce Path climbs through the woods to the top of Cathedral Ledge.",
    "terrain": "A sustained climb for a short walk. Pets allowed on the ledge trails but not at Echo Lake from May to October.",
    "source": "https://hikene.com/peaks/nh/cathedral-ledge-state-park",
    "photoAlt": "Echo Lake seen from the top of Cathedral Ledge, looking south-east.",
    "photoCredit": "Jllm06 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Echo_Lake_from_Cathedral_Ledge_2015.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ma-laughing-brook",
    "name": "Laughing Brook Wildlife Sanctuary",
    "routeName": "East Brook Trail and Burgess Trail",
    "place": "Hampden, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Laughing Brook parking",
    "trailhead": [
      42.06464,
      -72.40415
    ],
    "distance": 1.85,
    "gain": 125,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A gentle streamside loop at the former home of children's author Thornton Burgess.",
    "terrain": "Easy woodland paths with little climbing. No dogs allowed in the sanctuary.",
    "source": "https://hikene.com/peaks/ma/laughing-brook-wildlife-sanctuary",
    "photoAlt": "East Brook running through Laughing Brook Wildlife Sanctuary.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:East_Brook_in_Laughing_Brook_Wildlife_Sanctuary%2C_Hampden_MA.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "me-sabattus-mountain",
    "name": "Sabattus Mountain",
    "routeName": "Sabattus Mountain Loop Trail",
    "place": "Lovell, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Sabattus Mountain trailhead parking",
    "trailhead": [
      44.18815,
      -70.85309
    ],
    "point": [
      44.18237,
      -70.85124
    ],
    "pointName": "Sabattus Mountain",
    "summitElevation": 1253,
    "distance": 1.4,
    "gain": 477,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest",
      "Lake"
    ],
    "description": "A short loop to open summit ledges with a wide view over the Kezar Lake country to the White Mountains.",
    "terrain": "Moderate climbs over exposed roots and ledge, easing through hemlock and pine near the top. No fee; pets permitted.",
    "source": "https://www.hikingproject.com/trail/7111396/sabattus-mountain-loop-trail"
  },
  {
    "id": "ma-ipswich-river",
    "name": "Ipswich River Wildlife Sanctuary",
    "routeName": "Drumlin Trail",
    "place": "Topsfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Visitor Center parking",
    "trailhead": [
      42.63123,
      -70.92168
    ],
    "distance": 1.55,
    "gain": 49,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "An easy loop over a drumlin among the meadows and wetlands above the Ipswich River.",
    "terrain": "Gentle paths with little climbing. Mass Audubon sanctuary with an admission fee for non-members; no dogs.",
    "source": "https://hikene.com/peaks/ma/ipswich-river-wildlife-sanctuary",
    "photoAlt": "View across the Hassocky Meadow wetland to Averill's Island in Ipswich River Wildlife Sanctuary.",
    "photoCredit": "Botteville / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Averill%27s_Island%2C_Ipswich_River_Wildlife_Sanctuary%2C_August_2012.JPG",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "vt-hamilton-falls",
    "name": "Hamilton Falls",
    "routeName": "West River Trail and Hamilton Falls Trail",
    "place": "Jamaica State Park, Jamaica, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Jamaica State Park day parking",
    "trailhead": [
      43.109,
      -72.77501
    ],
    "point": [
      43.13581,
      -72.76408
    ],
    "pointName": "Hamilton Falls",
    "distance": 6.0,
    "gain": 691,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "River",
      "Forest"
    ],
    "description": "A level walk up the West River on an old railway bed, then a steeper climb to Hamilton Falls.",
    "terrain": "Easy rail bed for most of the way, then a steep, rocky trail to the falls. Day-use fee in season; dogs on leash and not allowed at the Salmon Hole swimming area.",
    "source": "https://hikene.com/peaks/vt/jamaica-state-park",
    "photoAlt": "Long-exposure view of Hamilton Falls.",
    "photoCredit": "James O'Keefe from Somerville, United States / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Both_Branches_Landscape_%2853176092935%29.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-great-wass-island",
    "name": "Great Wass Island Preserve",
    "routeName": "Little Cape Point, Shoreline and Mud Hole loop",
    "place": "Beals, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Great Wass Island Preserve parking area, Black Duck Cove Road",
    "trailhead": [
      44.48103,
      -67.59474
    ],
    "distance": 4.5,
    "gain": 215,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "Mossy spruce forest, jack pine ledges and a bog boardwalk lead out to a wild granite shore on the Gulf of Maine.",
    "terrain": "Little climbing but slow, uneven going over bedrock, roots and shoreline; hazardous in bad weather and often foggy. No pets.",
    "source": "https://www.hikene.com/peaks/me/great-wass-island-preserve",
    "photoAlt": "A trail through the woods at Great Wass Island Preserve.",
    "photoCredit": "Halpaugh / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Great_Wass_Island_Trail_Preserve_trail.JPG",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-bigelow-hollow-state-park",
    "name": "Bigelow Hollow State Park",
    "routeName": "Bigelow Pond Loop",
    "place": "Union, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Bigelow Hollow State Park parking at Bigelow Pond",
    "trailhead": [
      41.99189,
      -72.1306
    ],
    "distance": 1.41,
    "gain": 41,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A nearly flat circuit of Bigelow Pond beneath tall evergreens in the far north-east of the state.",
    "terrain": "Level shoreline path with roots and rocks. Dogs on a leash no longer than 7 feet.",
    "source": "https://hikene.com/peaks/ct/bigelow-hollow-state-park",
    "photoAlt": "Bigelow Pond in Union on a calm September morning.",
    "photoCredit": "Jesse Goodier / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Bigelow_pond_9.6.2005.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Bigelow_pond_9.6.2005.jpg"
    ]
  },
  {
    "id": "ri-mercy-woods-preserve",
    "name": "Mercy Woods Preserve",
    "routeName": "Perimeter Walk",
    "place": "Cumberland, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Mercy Woods lot, Sumner Brown Road",
    "trailhead": [
      42.0147,
      -71.41345
    ],
    "distance": 3.3,
    "gain": 399,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A circuit of a wooded ridge in north-east Cumberland on old cart paths, beside the Diamond Hill Reservoir lands.",
    "terrain": "Wide rolling paths on the Mercy Loop; the Ridge Trail adds several steep pitches. Trail starts across the road from the lot.",
    "source": "https://hikene.com/peaks/ri/mercy-woods-preserve"
  },
  {
    "id": "nh-oyster-river-forest",
    "name": "Oyster River Forest",
    "routeName": "Oyster River Trail",
    "place": "Durham, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Oyster River Forest trailhead, Packers Falls Road",
    "trailhead": [
      43.12218,
      -70.96511
    ],
    "distance": 3.5,
    "gain": 194,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A riverside walk through a town forest, starting on an old road bed and continuing on a woodland path.",
    "terrain": "Crushed rock and packed dirt at first, then ordinary forest footpath. Dogs allowed on leash; hunting is permitted in season.",
    "source": "https://hikene.com/peaks/nh/oyster-river-forest"
  },
  {
    "id": "ma-stanley-park",
    "name": "Stanley Park",
    "routeName": "River Trail",
    "place": "Westfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Wildlife Sanctuary parking, Stanley Park",
    "trailhead": [
      42.1248,
      -72.78934
    ],
    "distance": 2.42,
    "gain": 52,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A flat loop through the wooded wildlife sanctuary section of Westfield's Stanley Park.",
    "terrain": "Almost level throughout. Dogs allowed on a lead, though not in the flower gardens.",
    "source": "https://hikene.com/peaks/ma/stanley-park",
    "photoAlt": "Goodrich Bridge across the pond in Stanley Park, Westfield.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Goodrich_Bridge_across_the_pond_in_Stanley_Park%2C_Westfield_MA.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "me-bald-ledge",
    "name": "Bald Ledge",
    "routeName": "Bald Ledge Preserve Trail",
    "place": "Porter, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Varney Road parking area",
    "trailhead": [
      43.86655,
      -70.97052
    ],
    "point": [
      43.86167,
      -70.96866
    ],
    "pointName": "Bald Ledge",
    "summitElevation": 1182,
    "distance": 1.1,
    "gain": 269,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "A quick climb to an open ledge overlooking Colcord and Bickford Ponds and the surrounding hills.",
    "terrain": "Short woodland path with a modest climb to bare ledge. Varney Road and the parking area are closed in winter.",
    "source": "https://hikene.com/peaks/me/bald-ledge-summit"
  },
  {
    "id": "ma-wellfleet-bay",
    "name": "Wellfleet Bay Wildlife Sanctuary",
    "routeName": "Try Island Trail",
    "place": "Wellfleet, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Nature Center parking",
    "trailhead": [
      41.88241,
      -69.99501
    ],
    "distance": 1.6,
    "gain": 45,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Coast"
    ],
    "description": "An easy walk from the nature centre past salt marsh to Try Island on the edge of Wellfleet Bay.",
    "terrain": "Flat, sandy footing. The stretch beyond Try Island is tidal, so check tide times with sanctuary staff. Mass Audubon sanctuary: no dogs.",
    "source": "https://hikene.com/peaks/ma/wellfleet-bay-wildlife-sanctuary",
    "photoAlt": "View from a birdwatching blind at Wellfleet Bay Wildlife Sanctuary.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Wellfleet_Bay_IMG_0982.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-woodford-state-park",
    "name": "Woodford State Park",
    "routeName": "Woodford Trail",
    "place": "Woodford, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Day use area parking lot",
    "trailhead": [
      42.88983,
      -73.03863
    ],
    "distance": 2.7,
    "gain": 232,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A circuit of Adams Reservoir on a high plateau, through spruce woods and past bogs and marshes.",
    "terrain": "Wet, hummocky forest tread in places. Open late May to mid-October with a day-use fee; dogs on leash and not allowed on the sandy beach.",
    "source": "https://hikene.com/peaks/vt/woodford-state-park",
    "photoAlt": "Adams Reservoir at Woodford State Park in summer.",
    "photoCredit": "mararie from Boston, United States / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Woodford_State_Park.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-quoddy-head",
    "name": "Quoddy Head State Park",
    "routeName": "Lighthouse, Coastal Trail and Bog Trail loop",
    "place": "Lubec, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Quoddy Head State Park main parking area",
    "trailhead": [
      44.8141,
      -66.95196
    ],
    "distance": 3.3,
    "gain": 236,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "From West Quoddy Head Light along sea cliffs to Gulliver's Hole, High Ledge and Green Point, plus the Bog Trail.",
    "terrain": "Undulating path in and out of the woods above a rocky shore. Fee at a self-service station; park season is mid-May to mid-October, with off-season visits allowed. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7088357/quoddy-head-tour",
    "photoAlt": "West Quoddy Head Light near Lubec, Maine.",
    "photoCredit": "DrStew82 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:West_Quoddy_Head_Light_image_1.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "ct-quaddick-state-park",
    "name": "Quaddick State Park",
    "routeName": "Quaddick Red Trail Loop",
    "place": "Thompson, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Quaddick State Park Main Parking",
    "trailhead": [
      41.95361,
      -71.81396
    ],
    "distance": 1.54,
    "gain": 109,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A short woodland loop beside Quaddick Reservoir in the far north-east corner of Connecticut.",
    "terrain": "Easy foot-only path. Gates are closed from mid-October until the start of fishing season: use the winter parking by the entrance.",
    "source": "https://hikene.com/peaks/ct/quaddick-state-park",
    "photoAlt": "Sunset over Quaddick Reservoir at Quaddick State Park.",
    "photoCredit": "ducksoup from Newport, RI, USA / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Quaddick_Reservoir%2C_October_2012.jpg",
    "license": [
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/"
    ]
  },
  {
    "id": "ri-moshassuck-river-preserve",
    "name": "Moshassuck River Preserve",
    "routeName": "Blue Trail",
    "place": "Lincoln, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Shared lot on Sherman Avenue near Great Road",
    "trailhead": [
      41.91451,
      -71.44268
    ],
    "distance": 1.78,
    "gain": 109,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A lollipop through a former Scout camp: hardwood forest, glacial boulders and small streams by the Moshassuck.",
    "terrain": "Often muddy, with rock-hop stream crossings and a few short steep climbs. Parking is shared with the golf course.",
    "source": "https://hikene.com/peaks/ri/moshassuck-river-preserve"
  },
  {
    "id": "nh-blue-job-mountain",
    "name": "Blue Job Mountain",
    "routeName": "Fire Tower Trail loop",
    "place": "Strafford, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "First Crown Point Road parking lot",
    "trailhead": [
      43.32875,
      -71.12282
    ],
    "point": [
      43.33149,
      -71.11599
    ],
    "pointName": "Blue Job fire tower",
    "summitElevation": 1357,
    "distance": 1.0,
    "gain": 350,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steep climb through blueberry barrens to a fire tower with views in every direction.",
    "terrain": "Eroded and rocky on the steeper parts; the summit is open and exposed. No water on the route.",
    "source": "https://hikene.com/peaks/nh/blue-job-mountain"
  },
  {
    "id": "ma-tully-lake-doanes-falls",
    "name": "Tully Lake and Doane's Falls",
    "routeName": "Tully Lake Loop",
    "place": "Royalston, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Tully Lake boat ramp and recreation area",
    "trailhead": [
      42.64452,
      -72.22265
    ],
    "distance": 4.7,
    "gain": 335,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Waterfall",
      "Forest"
    ],
    "description": "A circuit of Tully Lake through forest and over the dam, climbing beside Doane's Falls on the way.",
    "terrain": "Mixed single and double track with small brook crossings and a short roadside stretch; the main climb is by the falls. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7032155/tully-lake-loop",
    "photoAlt": "Doane's Falls in Royalston.",
    "photoCredit": "Eric Hill / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Doane%27s_Falls.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "me-bald-mountain-oquossoc",
    "name": "Bald Mountain (Oquossoc)",
    "routeName": "Bald Mountain Trail",
    "place": "Bald Mountain Public Land, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bald Mountain Trail Head",
    "trailhead": [
      44.95186,
      -70.79152
    ],
    "point": [
      44.94355,
      -70.77544
    ],
    "pointName": "Bald Mountain",
    "summitElevation": 2433,
    "distance": 2.3,
    "gain": 895,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steady climb through state public forest to the 2,433 ft summit of Bald Mountain near Oquossoc.",
    "terrain": "Steady forest climb of nearly 900 ft in just over a mile. State public land: keep pets under control, and expect deer and grouse hunters in autumn.",
    "source": "https://hikene.com/peaks/me/bald-mountain-public-reserved-land"
  },
  {
    "id": "ma-myles-standish",
    "name": "Myles Standish State Forest",
    "routeName": "East Head Reservoir Trail",
    "place": "Carver, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Headquarters parking lot, 194 Cranberry Road",
    "trailhead": [
      41.83944,
      -70.69076
    ],
    "distance": 2.45,
    "gain": 47,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Circles East Head Reservoir through pitch pine and scrub oak, with boardwalks along the shore.",
    "terrain": "Mostly flat with a few small rises and boardwalk sections; thorny briars beside the path. Dogs on lead.",
    "source": "https://hikene.com/peaks/ma/myles-standish-state-forest",
    "photoAlt": "The East Head Reservoir Trail in Myles Standish State Forest.",
    "photoCredit": "DavidAlanC / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Trail_5491.JPG",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "vt-niquette-bay-state-park",
    "name": "Niquette Bay State Park",
    "routeName": "Burns Trail",
    "place": "Colchester, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Park office lot",
    "trailhead": [
      44.58971,
      -73.18953
    ],
    "distance": 1.66,
    "gain": 130,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A gentle woodland walk from the park office towards the Lake Champlain shore.",
    "terrain": "Easy forest footpath with little climbing. Day-use fee in season (mid-May to mid-October); dogs on leash and not allowed on the sand beach.",
    "source": "https://hikene.com/peaks/vt/niquette-bay-state-park"
  },
  {
    "id": "me-cobscook-bay-state-park",
    "name": "Cobscook Bay State Park",
    "routeName": "Nature Trail",
    "place": "Edmunds Township, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ranger station parking, park entrance off South Edmunds Road",
    "trailhead": [
      44.84975,
      -67.15874
    ],
    "distance": 2.0,
    "gain": 230,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A forest path beside a brook rising to two outlooks over Whiting Bay and Burnt Cove and their huge tides.",
    "terrain": "Easy except for one short, steep and rocky pitch below the outlook, slippery when wet. Dogs on a short lead.",
    "source": "https://www.hikene.com/peaks/me/cobscook-bay-state-park",
    "photoAlt": "Broad Cove in Cobscook Bay State Park at low tide.",
    "photoCredit": "Roban Kramer / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Broadcove_low.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "ct-mansfield-hollow-state-park",
    "name": "Mansfield Hollow State Park",
    "routeName": "Red Trail",
    "place": "Mansfield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Mansfield Hollow State Park parking area",
    "trailhead": [
      41.7621,
      -72.17839
    ],
    "distance": 1.18,
    "gain": 70,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A short, nearly level loop through the pines beside Mansfield Hollow Lake.",
    "terrain": "Easy sandy and wooded paths, soft in mud season. Dogs on leash on trails and in picnic areas.",
    "source": "https://hikene.com/peaks/ct/mansfield-hollow-state-park",
    "photoAlt": "Mansfield Hollow Lake seen from the shore in Mansfield.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mansfield_Hollow_Lake%2C_Mansfield_CT.jpg",
    "license": [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
  },
  {
    "id": "ri-lime-rock-preserve",
    "name": "Lime Rock Preserve",
    "routeName": "Lime Rock Preserve Trail",
    "place": "Lincoln, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Wilbur Road trailhead",
    "trailhead": [
      41.92189,
      -71.46759
    ],
    "distance": 1.78,
    "gain": 157,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A quiet woodland loop in Lincoln, good for spotting wildlife along the way.",
    "terrain": "Short forest loop with modest ups and downs. Listed as family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/lime-rock-preserve-trail"
  },
  {
    "id": "nh-pawtuckaway-south-mountain",
    "name": "Pawtuckaway South Mountain",
    "routeName": "Mountain Trail",
    "place": "Pawtuckaway State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Mountain Trail trailhead past Mountain Pond",
    "trailhead": [
      43.08411,
      -71.17416
    ],
    "point": [
      43.10198,
      -71.18167
    ],
    "pointName": "South Mountain fire tower",
    "summitElevation": 908,
    "distance": 4.81,
    "gain": 812,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A woodland walk in Pawtuckaway State Park that climbs South Mountain for all-round summit views.",
    "terrain": "Forest trail for most of the way with a steeper finish. Check park fees and dog rules with the state park first.",
    "source": "https://hikene.com/peaks/nh/pawtuckaway-south-mountain"
  },
  {
    "id": "ma-tully-mountain",
    "name": "Tully Mountain",
    "routeName": "Tully Trail loop",
    "place": "Orange, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Gravel parking area at the end of Mountain Road",
    "trailhead": [
      42.6453,
      -72.24541
    ],
    "point": [
      42.64765,
      -72.24975
    ],
    "pointName": "Tully Mountain summit",
    "summitElevation": 1163,
    "distance": 1.55,
    "gain": 451,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steep loop to the ledges of Tully Mountain in a state wildlife management area.",
    "terrain": "Climbs 450 ft in well under a mile. The gravel car park holds about 10 vehicles.",
    "source": "https://hikene.com/peaks/ma/tully-mountain",
    "photoAlt": "View of Tully and Packard Ponds from the Tully Mountain outlook.",
    "photoCredit": "Coolkayaker1 / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Tully_Mountain_Outlook%2C_Orange%2C_MA.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "me-hunter-cove-uplands",
    "name": "Hunter Cove Uplands",
    "routeName": "Lower Loop",
    "place": "Rangeley, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Hunter Cove Uplands parking lot",
    "trailhead": [
      44.97704,
      -70.72221
    ],
    "distance": 1.5,
    "gain": 165,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A gentle woodland loop on Rangeley Lakes Heritage Trust land above Hunter Cove, with longer loops if you want more.",
    "terrain": "Wide, mostly level multi-use path with one or two small hills. Part of a state game preserve, so there is no hunting.",
    "source": "https://hikene.com/peaks/me/hunter-cove-west"
  },
  {
    "id": "ma-ward-reservation",
    "name": "Ward Reservation",
    "routeName": "Red Loop",
    "place": "Andover, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Ward Reservation parking lot, 65 Prospect Road",
    "trailhead": [
      42.64059,
      -71.11243
    ],
    "distance": 3.0,
    "gain": 253,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "Links fields, woods and low hills around Holt Hill, where the Boston skyline shows on a clear day.",
    "terrain": "Easy to moderate with a few short, steeper climbs; boardwalk and paths can be icy in winter. Dogs on lead.",
    "source": "https://hikene.com/peaks/ma/ward-reservation",
    "photoAlt": "Solstice stones and a distant view of Boston from the top of Holt Hill in Ward Reservation.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ward_Reservation_P1130898.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-shelburne-bay-park",
    "name": "Shelburne Bay Park",
    "routeName": "Shelburne Recreation Path",
    "place": "Shelburne, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Shelburne Bay Park lot, Bay Road",
    "trailhead": [
      44.39839,
      -73.2374
    ],
    "distance": 2.79,
    "gain": 200,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "An out-and-back along the wooded shore of Shelburne Bay on the town recreation path.",
    "terrain": "Wide, well-used path shared with bicycles, with gentle ups and downs. Dogs are welcome but must be leashed at all times.",
    "source": "https://hikene.com/peaks/vt/shelburne-bay-park"
  },
  {
    "id": "me-ferry-beach-state-park",
    "name": "Ferry Beach State Park",
    "routeName": "Tupelo, Red Oak and White Oak trails",
    "place": "Saco, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ferry Beach State Park parking lot, off Bayview Road",
    "trailhead": [
      43.47565,
      -70.38804
    ],
    "distance": 1.0,
    "gain": 0,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "Flat woodland loop on boardwalks through a rare tupelo swamp, past Long Pond and under hemlocks.",
    "terrain": "Level paths and boardwalk. Leashed dogs are fine on the trails but barred from the ocean beach from April to September; trail signs come down in winter.",
    "source": "https://www.hikene.com/peaks/me/ferry-beach-state-park"
  },
  {
    "id": "ct-lake-mohegan",
    "name": "Lake Mohegan",
    "routeName": "Yellow Trail",
    "place": "Fairfield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Beach Parking Lot",
    "trailhead": [
      41.20207,
      -73.25313
    ],
    "distance": 2.72,
    "gain": 352,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "River",
      "Forest"
    ],
    "description": "A loop from the beach car park around Lake Mohegan and up the Mill River valley.",
    "terrain": "Rooty woodland path with some short climbs. Dogs must be leashed near the main parking area; voice control beyond the posted sign.",
    "source": "https://hikene.com/peaks/ct/lake-mohegan-recreation-area",
    "photoAlt": "The Mill River flowing through woods at Lake Mohegan Recreation Area.",
    "photoCredit": "Ethan Long / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mill_River_at_Lake_Mohegan_Recreation_Area_%2853917812744%29.jpg",
    "license": [
      "CC BY-SA 2.0",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ]
  },
  {
    "id": "ri-rome-point",
    "name": "Rome Point",
    "routeName": "Rome Point Trail",
    "place": "North Kingstown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Boston Neck Road trailhead",
    "trailhead": [
      41.53707,
      -71.43713
    ],
    "distance": 2.45,
    "gain": 118,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A loop through woods to the beach at Rome Point, with wildflowers in season.",
    "terrain": "Easy woodland paths and a stretch of beach walking. Listed as dog and family friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/rome-point-trail"
  },
  {
    "id": "nh-northwood-meadows",
    "name": "Northwood Meadows State Park",
    "routeName": "Lake Trail",
    "place": "Northwood, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Northwood Meadows State Park parking",
    "trailhead": [
      43.21313,
      -71.19848
    ],
    "distance": 2.29,
    "gain": 140,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "An easy circuit of the park lake on quiet woodland paths.",
    "terrain": "Little climbing; the park also has a shorter universal access trail. Dogs allowed on leash.",
    "source": "https://hikene.com/peaks/nh/northwood-meadows-state-park"
  },
  {
    "id": "ma-brooks-woodland-preserve",
    "name": "Brooks Woodland Preserve",
    "routeName": "Red Loop, Roaring Brook Tract",
    "place": "Petersham, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "East Street entrance (Roaring Brook Tract)",
    "trailhead": [
      42.49114,
      -72.17056
    ],
    "distance": 1.52,
    "gain": 150,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A quiet loop on old woods roads past stone walls and the cellar holes of vanished farmsteads.",
    "terrain": "Easy forest footing with gentle grades. Dogs welcome on a lead.",
    "source": "https://hikene.com/peaks/ma/brooks-woodland-preserve",
    "photoAlt": "Brooks Woodland Preserve in Petersham.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Brooks_Woodland_Preserve%2C_Petersham_MA.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "me-androscoggin-riverlands",
    "name": "Androscoggin Riverlands State Park",
    "routeName": "Homestead Trail loop",
    "place": "Turner, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "North entrance parking, Center Bridge Road",
    "trailhead": [
      44.26174,
      -70.18859
    ],
    "distance": 4.5,
    "gain": 290,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A rolling woodland circuit in a 2,675-acre park strung along twelve miles of Androscoggin River frontage.",
    "terrain": "Gently undulating woods trails. Pets on a short lead; hunting is popular here, so wear blaze orange in spring and autumn.",
    "source": "https://hikene.com/peaks/me/androscoggin-riverlands-state-park"
  },
  {
    "id": "ma-parker-river-stage-island",
    "name": "Parker River National Wildlife Refuge",
    "routeName": "Stage Island Trail",
    "place": "Plum Island, Ipswich, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Lot 6, refuge road",
    "trailhead": [
      42.71369,
      -70.77776
    ],
    "distance": 1.75,
    "gain": 24,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "A flat, open walk from the Plum Island refuge road out to Stage Island, among salt marsh and pools.",
    "terrain": "Level and exposed, with no shade; starts across the road from Lot 6. Open sunrise to sunset; dogs are never allowed.",
    "source": "https://hikene.com/peaks/ma/parker-river-national-wildlife-refuge",
    "photoAlt": "Dunes at Parker River National Wildlife Refuge.",
    "photoCredit": "Poole Matt, U.S. Fish and Wildlife Service / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Dunes_at_Parker_river_national_wildlife_refuge.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Dunes_at_Parker_river_national_wildlife_refuge.jpg"
    ]
  },
  {
    "id": "vt-mills-riverside-park",
    "name": "Mills Riverside Park",
    "routeName": "Fieldstone Loop",
    "place": "Jericho, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Mills Riverside Park parking",
    "trailhead": [
      44.51653,
      -72.94739
    ],
    "distance": 2.44,
    "gain": 357,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A loop from the riverside meadows of a community park up into the wooded hillside behind it.",
    "terrain": "Meadow paths then a moderate woodland climb. Free, open dawn to dusk; dogs must be leashed outside the designated off-leash area.",
    "source": "https://hikene.com/peaks/vt/mills-riverside-park"
  },
  {
    "id": "me-saco-heath-preserve",
    "name": "Saco Heath Preserve",
    "routeName": "Boardwalk and trail",
    "place": "Saco, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Saco Heath Preserve parking lot",
    "trailhead": [
      43.54133,
      -70.48147
    ],
    "distance": 2.1,
    "gain": 0,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A trail and boardwalk out across the fragile heath of a Nature Conservancy preserve.",
    "terrain": "Flat throughout; stay on the trail and boardwalk to protect the bog. Foot traffic only and no pets.",
    "source": "https://www.hikene.com/peaks/me/saco-heath-preserve"
  },
  {
    "id": "ct-seth-low-pierrepont-state-park",
    "name": "Seth Low Pierrepont State Park Reserve",
    "routeName": "White Trail",
    "place": "Ridgefield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Park Entrance, Seth Low Pierrepont State Park Reserve",
    "trailhead": [
      41.32035,
      -73.50942
    ],
    "distance": 4.08,
    "gain": 770,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "An out-and-back on the White Trail through the hilly woods of a quiet Ridgefield reserve.",
    "terrain": "Undulating woodland trail with several climbs. Leashed dogs under the statewide park policy.",
    "source": "https://hikene.com/peaks/ct/seth-low-pierrepont-state-park-scenic-reserve",
    "photoAlt": "Woods along the White Trail in Seth Low Pierrepont State Park Reserve near sunset.",
    "photoCredit": "Pepperpiggle / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Pierrepont_State_Park_whitewoods.jpg",
    "license": [
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:Pierrepont_State_Park_whitewoods.jpg"
    ]
  },
  {
    "id": "ri-crawley-preserve",
    "name": "Crawley Preserve",
    "routeName": "Blue-Red Loop",
    "place": "Richmond, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Crawley Preserve parking, Glen Rock Road",
    "trailhead": [
      41.50921,
      -71.60853
    ],
    "distance": 1.55,
    "gain": 208,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A rolling loop through beech and oak forest, over small bridges and past rock outcrops and streams.",
    "terrain": "Uneven woodland path with light climbs. Dogs allowed; good for children.",
    "source": "https://hikene.com/peaks/ri/crawley-preserve"
  },
  {
    "id": "nh-pulpit-rock",
    "name": "Pulpit Rock Conservation Area",
    "routeName": "Kennard Trail",
    "place": "Bedford, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Pulpit Rock parking",
    "trailhead": [
      42.95587,
      -71.61298
    ],
    "distance": 1.2,
    "gain": 71,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "An easy woodland trail to Pulpit Rock and the ravine of Pulpit Brook.",
    "terrain": "The main trail is easy, but the ground around the ravine is rugged and can be slippery. Dogs allowed.",
    "source": "https://hikene.com/peaks/nh/pulpit-rock-conservation-area"
  },
  {
    "id": "ma-brimfield-dean-pond",
    "name": "Dean Pond",
    "routeName": "Dean Pond Loop",
    "place": "Brimfield State Forest, Monson, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Dean Pond day-use area, Dean Pond Road",
    "trailhead": [
      42.10004,
      -72.27088
    ],
    "distance": 1.0,
    "gain": 63,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A level one-mile stroll around Dean Pond in Brimfield State Forest.",
    "terrain": "Nearly flat. Dogs allowed on a lead of 10 ft or less.",
    "source": "https://hikene.com/peaks/ma/brimfield-state-forest",
    "photoAlt": "Dean Pond recreation area in Brimfield State Forest.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Dean_Pond_Recreation_Area%2C_Brimfield_State_Forest%2C_Brimfield_MA.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "me-mount-pisgah-winthrop",
    "name": "Mount Pisgah",
    "routeName": "Blueberry and Tower Trail loop",
    "place": "Winthrop, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Mount Pisgah Conservation Area trailhead parking",
    "trailhead": [
      44.30135,
      -70.03716
    ],
    "point": [
      44.30609,
      -70.02392
    ],
    "pointName": "Mount Pisgah fire tower",
    "summitElevation": 807,
    "distance": 2.3,
    "gain": 427,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A woodland loop past old sugar maples to a 60 ft former fire tower with an all-round view on a clear day.",
    "terrain": "Moderate forest paths with a steady climb. No fee and pets are permitted; a busy spot at weekends.",
    "source": "https://www.komoot.com/smarttour/e1382992764/mount-pisgah-loop-via-blueberry-and-tower-trail"
  },
  {
    "id": "ma-cape-cod-canal-bournedale",
    "name": "Cape Cod Canal",
    "routeName": "Bournedale Hills Trail",
    "place": "Bourne, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Herring Run Recreation Area",
    "trailhead": [
      41.77189,
      -70.56414
    ],
    "distance": 2.51,
    "gain": 159,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A wooded footpath along the hills beside the Cape Cod Canal, starting from the Herring Run.",
    "terrain": "Rolling path with short ups and downs. No bikes on this trail; dogs on a lead of 6 ft or less.",
    "source": "https://hikene.com/peaks/ma/cape-cod-canal-access",
    "photoAlt": "The Cape Cod Canal seen between trees in Bourne.",
    "photoCredit": "Z3lvs / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Cape_Cod_Canal_framed_by_trees%2C_Cape_Cod_Canal%2C_Bourne%2C_Massachusetts.jpg",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "vt-preston-pond",
    "name": "Preston Pond Conservation Area",
    "routeName": "Preston Pond Loop",
    "place": "Bolton, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "3643 Notch Road",
    "trailhead": [
      44.42958,
      -72.8968
    ],
    "distance": 2.73,
    "gain": 440,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A quiet woodland loop to a secluded upland pond in the hills above Bolton.",
    "terrain": "Foot traffic only, on rough forest footpath with moderate ups and downs. Dogs must be under voice control and leashed at lookouts and in the parking area.",
    "source": "https://hikene.com/peaks/vt/preston-pond-conservation-area"
  },
  {
    "id": "me-bauneg-beg-mountain",
    "name": "Bauneg Beg Mountain",
    "routeName": "Bauneg Beg Mountain Loop",
    "place": "North Berwick, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bauneg Beg Mountain Conservation Area lot, 281 Fox Farm Hill Road",
    "trailhead": [
      43.39433,
      -70.78189
    ],
    "distance": 1.4,
    "gain": 336,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "Short wooded loop over the ledges of a small York County hill, with partial views and the Devil's Den rocks.",
    "terrain": "Rocky in places with a little scrambling; the loop stops short of the true high point. Hunting is allowed in season, so wear orange in autumn.",
    "source": "https://www.hikene.com/peaks/me/bauneg-beg-mountain"
  },
  {
    "id": "ct-squantz-pond-state-park",
    "name": "Squantz Pond State Park",
    "routeName": "Squantz Pond Trail",
    "place": "New Fairfield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Squantz Pond State Park parking",
    "trailhead": [
      41.50991,
      -73.47296
    ],
    "distance": 2.2,
    "gain": 403,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "Along the western shore of Squantz Pond on the White Trail, then up past Council Rock and back on the Purple Trail.",
    "terrain": "Rocky, rooty shoreline and a steep climb with rock scrambles on the Red Trail. Out-of-state parking fee; out of season park at the boat launch and walk in.",
    "source": "https://hikene.com/peaks/ct/squantz-pond-state-park",
    "photoAlt": "Squantz Pond on an autumn morning, with mist and wooded hills.",
    "photoCredit": "Juliancolton / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Squantz_Pond_early_morning_autumn.JPG",
    "license": [
      "CC0",
      "http://creativecommons.org/publicdomain/zero/1.0/deed.en/"
    ]
  },
  {
    "id": "ri-carter-preserve",
    "name": "Francis C. Carter Memorial Preserve",
    "routeName": "Grassland Loop",
    "place": "Charlestown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Main parking, 400 Old Mill Road",
    "trailhead": [
      41.43218,
      -71.66883
    ],
    "distance": 1.5,
    "gain": 70,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A wide path down through moraine woods and around one of the largest open grasslands in the state.",
    "terrain": "Broad and mostly flat, with a short climb back to the car. Dogs on lead; wear orange 15 Sept to 31 Jan (bowhunting).",
    "source": "https://hikene.com/peaks/ri/francis-c-carter-memorial-preserve"
  },
  {
    "id": "nh-catamount-hill",
    "name": "Catamount Hill",
    "routeName": "Catamount Trail",
    "place": "Bear Brook State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Catamount Pond parking",
    "trailhead": [
      43.16278,
      -71.38843
    ],
    "point": [
      43.15355,
      -71.39329
    ],
    "pointName": "Catamount Hill",
    "summitElevation": 721,
    "distance": 1.69,
    "gain": 370,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A short loop from Catamount Pond up to wooded ledges on a low hill in Bear Brook State Park.",
    "terrain": "Steady climb on a rocky multi-use trail. State park day-use fee applies; dogs must be leashed.",
    "source": "https://hikene.com/peaks/nh/catamount-hill-bear-brook"
  },
  {
    "id": "ma-crow-hills",
    "name": "Crow Hills",
    "routeName": "Crow Hill Trail",
    "place": "Leominster State Forest, Princeton, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Crow Hill Pond beach car park, Route 31",
    "trailhead": [
      42.51865,
      -71.85677
    ],
    "point": [
      42.52627,
      -71.86072
    ],
    "pointName": "Crow Hills ledges",
    "summitElevation": 1234,
    "distance": 1.36,
    "gain": 368,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short climb from Crow Hill Pond to the clifftop ledges of the Crow Hills.",
    "terrain": "Steep and rocky in places, with drops at the ledges. Dogs on a lead; a parking fee may apply; microspikes in winter.",
    "source": "https://hikene.com/peaks/ma/crow-hills",
    "photoAlt": "Crow Hill Pond in Leominster State Forest.",
    "photoCredit": "John Phelan / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Crow_Hill_Pond%2C_Leominster_State_Forest%2C_Westminster_MA.jpg",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  {
    "id": "me-howard-hill",
    "name": "Howard Hill Conservation Area",
    "routeName": "Sewall Street Trail to the overlook",
    "place": "Augusta, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Sewall Street trailhead opposite Brooklawn Avenue",
    "trailhead": [
      44.30525,
      -69.7853
    ],
    "distance": 1.5,
    "gain": 327,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A wooded hill in Augusta, close to the State House, climbed by a short trail from Sewall Street to an overlook.",
    "terrain": "Uneven footing in places with a steady climb. Park at the State House lots or on side streets; dogs must be leashed.",
    "source": "https://hikene.com/peaks/me/howard-hill-conservation-area"
  },
  {
    "id": "ma-rocky-narrows",
    "name": "Rocky Narrows",
    "routeName": "Red Trail Loop",
    "place": "Sherborn, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Rocky Narrows parking, Forest Street",
    "trailhead": [
      42.22599,
      -71.35385
    ],
    "distance": 2.0,
    "gain": 139,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "Pine woods and old cart paths lead to a ledge overlooking a narrow, cliff-lined bend of the Charles River.",
    "terrain": "Cart paths with roots, rocks and a few muddy spots; the overlook is an open ledge. Dogs may be off lead under control.",
    "source": "https://hikene.com/peaks/ma/rocky-narrows-reservation",
    "photoAlt": "View of the Charles River from Rocky Narrows Reservation in Sherborn.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Rocky_Narrows_P1100583.jpg",
    "license": [
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    ]
  },
  {
    "id": "vt-sterling-pond",
    "name": "Sterling Pond",
    "routeName": "Sterling Pond Trail",
    "place": "Smugglers’ Notch, Cambridge, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Sterling Pond Trail trailhead, Smugglers’ Notch",
    "trailhead": [
      44.556278,
      -72.794081
    ],
    "point": [
      44.55587,
      -72.77441
    ],
    "pointName": "Sterling Pond",
    "distance": 2.0,
    "gain": 910,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A short, steep climb through forest from Smugglers’ Notch to a high mountain pond.",
    "terrain": "Moderately steep and wooded the whole way, about 900 ft up in a mile. Parking is along the road and can be busy.",
    "source": "https://www.hikingproject.com/trail/7085447/sterling-pond-trail"
  },
  {
    "id": "me-basin-preserve",
    "name": "Basin Preserve",
    "routeName": "Sprague Pond Trail loop",
    "place": "Phippsburg, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Green Piece parking area, Basin Road",
    "trailhead": [
      43.80738,
      -69.83124
    ],
    "distance": 5.4,
    "gain": 510,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A longer woodland loop over low granite ridges and pitch pine, with bogs and wetlands in the hollows.",
    "terrain": "Repeated short climbs and descents on natural footing. Pets are not allowed on the hiking trails.",
    "source": "https://www.hikene.com/peaks/me/kep-the-basin-preserve"
  },
  {
    "id": "ct-west-rock-ridge",
    "name": "West Rock Ridge",
    "routeName": "Lake Wintergreen to Regicides Trail loop",
    "place": "Hamden, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Lake Wintergreen parking area, Main Street, Hamden",
    "trailhead": [
      41.35997,
      -72.96557
    ],
    "distance": 5.0,
    "gain": 585,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest",
      "Summit"
    ],
    "description": "From Lake Wintergreen up onto the traprock ridge, following the Regicides Trail past cliff-top viewpoints and back.",
    "terrain": "Rocky ridge tread with unfenced cliff edges and many side-trail junctions, so carry the park map. Seasonal road gates; icy in winter.",
    "source": "https://hikene.com/peaks/ct/west-rock-ridge"
  },
  {
    "id": "ri-duval-trail",
    "name": "DuVal Trail System",
    "routeName": "DuVal (Blue) Trail, Post Road to Red House Road",
    "place": "South Kingstown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Post Road lot below the Quaker Burial Ground",
    "trailhead": [
      41.40032,
      -71.58514
    ],
    "distance": 4.8,
    "gain": 560,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "Up and down over wooded glacial hills thick with mountain laurel, with an overlook south towards Block Island.",
    "terrain": "Hilly forest path with rocks, roots and a few steep pitches. Crosses Gravelly Hill Road; dogs allowed.",
    "source": "https://hikene.com/peaks/ri/duval-trail-system"
  },
  {
    "id": "nh-purgatory-falls",
    "name": "Purgatory Falls",
    "routeName": "Purgatory Brook Trail to Lower Falls",
    "place": "Lyndeborough, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Lower Purgatory Falls parking, Purgatory Road",
    "trailhead": [
      42.85886,
      -71.69451
    ],
    "distance": 0.6,
    "gain": 50,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A very short woodland stroll to a wide, low waterfall on Purgatory Brook.",
    "terrain": "Mostly flat path that drops gently to the falls.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Purgatory%20Falls"
  },
  {
    "id": "ma-olivias-overlook",
    "name": "Olivia's Overlook (Yokun Ridge South)",
    "routeName": "Charcoal Trail loop",
    "place": "Stockbridge, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Olivia's Overlook car park, Richmond Mountain Road",
    "trailhead": [
      42.35189,
      -73.33779
    ],
    "distance": 1.6,
    "gain": 531,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A short wooded loop on Yokun Ridge that starts and ends at the Olivia's Overlook viewpoint.",
    "terrain": "Brief but hilly, with about 530 ft of climbing. Dogs welcome under close control.",
    "source": "https://hikene.com/peaks/ma/yokun-ridge-reserve"
  },
  {
    "id": "me-vaughan-woods",
    "name": "Vaughan Woods",
    "routeName": "Homestead Trail loop",
    "place": "Hallowell, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Vaughan Woods Parking",
    "trailhead": [
      44.27822,
      -69.79653
    ],
    "distance": 2.0,
    "gain": 230,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A loop through a field and woods, crossing the stream on stone bridges and climbing large stone steps.",
    "terrain": "Mostly a well-kept dirt path with some rocky sections, stone steps and gentle ups and downs. Free access and parking.",
    "source": "https://www.hikingproject.com/trail/7103382/homestead-trail"
  },
  {
    "id": "ma-fresh-pond",
    "name": "Fresh Pond Reservation",
    "routeName": "Fresh Pond Loop",
    "place": "Cambridge, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Huron Avenue, pondside",
    "trailhead": [
      42.38361,
      -71.14375
    ],
    "distance": 2.6,
    "gain": 30,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "A level circuit of Fresh Pond on a wide path, with small side meadows to explore.",
    "terrain": "Flat and wide all the way round. Dogs on lead; the lot by the Water Department is for resident permit holders, so use street parking on Huron Avenue.",
    "source": "https://www.hikingproject.com/trail/7086828/fresh-pond-loop"
  },
  {
    "id": "vt-cady-hill-forest",
    "name": "Cady Hill Forest",
    "routeName": "Macutchan Loop",
    "place": "Stowe, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Cady Hill Forest parking lot",
    "trailhead": [
      44.4732,
      -72.69486
    ],
    "distance": 2.96,
    "gain": 384,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A rolling loop through Stowe’s town forest.",
    "terrain": "Woodland trails shared with mountain bikers, so stay alert. Dogs must be under control at all times.",
    "source": "https://hikene.com/peaks/vt/cady-hill-forest"
  },
  {
    "id": "me-ovens-mouth-west",
    "name": "Ovens Mouth West",
    "routeName": "Western Shore Loop",
    "place": "Boothbay, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ovens Mouth West parking, Dover Cross Road",
    "trailhead": [
      43.92312,
      -69.64255
    ],
    "distance": 2.3,
    "gain": 313,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A wooded loop following the western shore of the Ovens Mouth preserve near Boothbay.",
    "terrain": "Rolling woodland path with short ups and downs; popular and often busy. Dogs must be kept on a lead and waste carried out.",
    "source": "https://www.hikene.com/peaks/me/ovens-mouth-west-preserve"
  },
  {
    "id": "ct-nehantic-state-forest",
    "name": "Nehantic State Forest",
    "routeName": "Nayantaquit Trail",
    "place": "Lyme, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Keeny Road Parking Area",
    "trailhead": [
      41.39605,
      -72.30716
    ],
    "distance": 3.45,
    "gain": 702,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A hilly woodland circuit on the blue-blazed Nayantaquit Trail through quiet state forest near the lower Connecticut River.",
    "terrain": "Foot-travel-only forest path with repeated short climbs. Dogs on leash. Start from the Keeny Road parking area.",
    "source": "https://hikene.com/peaks/ct/nehantic-state-forest"
  },
  {
    "id": "ri-browning-woods",
    "name": "Browning Woods",
    "routeName": "Browning Woods Trail",
    "place": "South Kingstown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Recessed lot on Shannock Road",
    "trailhead": [
      41.41303,
      -71.60608
    ],
    "distance": 3.0,
    "gain": 110,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A quiet farm-woods loop lined with stone walls, passing the foundation of the old Browning homestead.",
    "terrain": "Mostly level with a few small hills; pine needles hide roots and rocks. Dogs allowed.",
    "source": "https://hikene.com/peaks/ri/browning-woods"
  },
  {
    "id": "nh-skatutakee-mountain",
    "name": "Skatutakee Mountain",
    "routeName": "Harriskat Trail",
    "place": "Hancock, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Harris Center for Conservation Education",
    "trailhead": [
      42.97777,
      -72.02085
    ],
    "point": [
      42.96867,
      -72.03598
    ],
    "pointName": "Skatutakee Mountain",
    "summitElevation": 1998,
    "distance": 2.9,
    "gain": 694,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A woodland climb from the Harris Center to a south-facing summit ledge.",
    "terrain": "Moderate grades on a forest footpath; views from the top are partial. Dogs allowed.",
    "source": "https://hikene.com/peaks/nh/skatutakee-mountain"
  },
  {
    "id": "ma-benedict-pond",
    "name": "Benedict Pond",
    "routeName": "Pond Loop Trail and The Ledges",
    "place": "Beartown State Forest, Great Barrington, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Boat launch parking, Benedict Pond Road",
    "trailhead": [
      42.20278,
      -73.28878
    ],
    "distance": 3.14,
    "gain": 448,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A circuit of Benedict Pond in Beartown State Forest with a side climb on the Appalachian Trail to The Ledges.",
    "terrain": "Mostly level by the water with one climb to the ledges. Dogs on a lead, not on the beach; traction advised in winter.",
    "source": "https://hikene.com/peaks/ma/beartown-state-forest"
  },
  {
    "id": "me-kennebec-highlands-sanders-hill",
    "name": "Kennebec Highlands",
    "routeName": "Sanders Hill Trail",
    "place": "Kennebec Highlands Public Land, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Sanders Hill Trail parking, Watson Pond Road",
    "trailhead": [
      44.56632,
      -69.92177
    ],
    "point": [
      44.56937,
      -69.93339
    ],
    "pointName": "Sanders Hill",
    "distance": 2.9,
    "gain": 479,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A loop over Sanders Hill through the wooded public land that holds the highest ground in Kennebec County.",
    "terrain": "Rocky tread with granite slabs and steady grades. Dogs must be under control; wear blaze orange in hunting season.",
    "source": "https://hikene.com/peaks/me/kennebec-highlands"
  },
  {
    "id": "ma-maudslay",
    "name": "Maudslay State Park",
    "routeName": "Maudslay State Park Loop",
    "place": "Newburyport, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Maudslay State Park main lot, Curzon Mill Road",
    "trailhead": [
      42.82191,
      -70.92621
    ],
    "distance": 3.7,
    "gain": 146,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "Loops through a former estate's formal gardens and on along the wooded bank of the Merrimack River.",
    "terrain": "Wide paths, mostly gentle, with one or two short steep pitches. Parking fee all year; dogs on lead.",
    "source": "https://www.hikingproject.com/trail/7087490/maudslay-state-park-loop"
  },
  {
    "id": "vt-elmore-mountain",
    "name": "Elmore Mountain",
    "routeName": "Fire Tower Trail",
    "place": "Elmore, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Elmore State Park trailhead parking lot",
    "trailhead": [
      44.53981,
      -72.53608
    ],
    "point": [
      44.5264,
      -72.54586
    ],
    "pointName": "Elmore Mountain",
    "summitElevation": 2608,
    "distance": 3.12,
    "gain": 1237,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A stiff climb from Elmore State Park up the Fire Tower Trail to the summit of Elmore Mountain.",
    "terrain": "A sustained ascent of more than 1,200 ft in about a mile and a half. Pets are allowed on the trails; clean up after them.",
    "source": "https://hikene.com/peaks/vt/elmore-mountain"
  },
  {
    "id": "me-maiden-cliff",
    "name": "Maiden Cliff",
    "routeName": "Maiden Cliff Trail",
    "place": "Camden Hills State Park, Camden, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Maiden Cliff Trail trailhead",
    "trailhead": [
      44.24733,
      -69.08767
    ],
    "distance": 1.6,
    "gain": 529,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Follows a small stream uphill, then climbs to open clifftops high above the valley, marked by a memorial cross.",
    "terrain": "Easy start, then a steeper climb before levelling along the cliff edge; take care near the drop. Dogs on a lead. Figures are the 0.8-mile trail both ways.",
    "source": "https://www.hikingproject.com/trail/7007074/maiden-cliff-trail"
  },
  {
    "id": "ct-ragged-mountain",
    "name": "Ragged Mountain",
    "routeName": "Metacomet Trail and Ragged Mountain loop from West Lane",
    "place": "Berlin, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Ragged Mtn Memorial Preserve / West Lane lot, Berlin CT",
    "trailhead": [
      41.6282,
      -72.80387
    ],
    "point": [
      41.61679,
      -72.82281
    ],
    "pointName": "Ragged Mountain",
    "summitElevation": 761,
    "distance": 6.0,
    "gain": 1171,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest",
      "Lake"
    ],
    "description": "A full circuit of the Ragged Mountain preserve, following the traprock cliff tops on the Metacomet Trail.",
    "terrain": "Rocky and rolling with long stretches beside unfenced cliffs used by climbers; keep children and dogs well back. Slippery when wet or icy.",
    "source": "https://hikene.com/peaks/ct/ragged-mountain-ct"
  },
  {
    "id": "ri-canonchet-brook-preserve",
    "name": "Canonchet Brook Preserve",
    "routeName": "Narragansett and Table Rock Trails",
    "place": "Hopkinton, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Lawton Foster Road North trailhead",
    "trailhead": [
      41.4901,
      -71.75513
    ],
    "distance": 3.0,
    "gain": 280,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A rugged woodland circuit near the Connecticut line over boulders, rock outcrops and swampy hollows.",
    "terrain": "Rocky footing with a gradual climb and boulder fields. Dogs on lead; orange required 15 Sept to 31 Jan.",
    "source": "https://hikene.com/peaks/ri/canonchet-brook-preserve"
  },
  {
    "id": "nh-pitcher-mountain",
    "name": "Pitcher Mountain",
    "routeName": "Monadnock-Sunapee Greenway from Route 123",
    "place": "Stoddard, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Pitcher Mountain trailhead, NH-123",
    "trailhead": [
      43.09082,
      -72.14118
    ],
    "point": [
      43.09407,
      -72.13498
    ],
    "pointName": "Pitcher Mountain fire tower",
    "summitElevation": 2163,
    "distance": 0.8,
    "gain": 270,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "A quick walk up to a fire tower on an open, blueberry-covered summit with all-round views.",
    "terrain": "Short and easy, but the bald top is fully exposed to wind and sun. No facilities at the trailhead.",
    "source": "https://hikene.com/peaks/nh/pitcher-mountain"
  },
  {
    "id": "ma-hoosac-range-sunset-rock",
    "name": "Hoosac Range",
    "routeName": "Sunset Rock inner loop",
    "place": "North Adams, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Hoosac Range Trailhead, Route 2",
    "trailhead": [
      42.69643,
      -73.06488
    ],
    "distance": 1.32,
    "gain": 299,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A short loop from Route 2 along the Hoosac Range to Sunset Rock.",
    "terrain": "About 300 ft of climbing on a woodland path. Dogs welcome under close control.",
    "source": "https://hikene.com/peaks/ma/berkshire-natural-resource-council-i-cr"
  },
  {
    "id": "me-french-mountain",
    "name": "French Mountain",
    "routeName": "French Mountain Trail",
    "place": "Rome, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "French Mountain trailhead",
    "trailhead": [
      44.5747,
      -69.92013
    ],
    "point": [
      44.57143,
      -69.91797
    ],
    "pointName": "French Mountain",
    "distance": 0.9,
    "gain": 209,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Lake"
    ],
    "description": "A very short loop that rises gently to a halfway viewpoint with a sweeping outlook over the area's ponds and lakes.",
    "terrain": "Gradual climb in either direction with some uneven footing; fine for younger children. 7 Lakes Alliance land.",
    "source": "https://www.hikingproject.com/trail/7108901/french-mountain-trail"
  },
  {
    "id": "ma-lynn-woods",
    "name": "Lynn Woods Reservation",
    "routeName": "Lynn Woods Loop",
    "place": "Lynn, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Great Woods Road entrance",
    "trailhead": [
      42.49311,
      -70.97802
    ],
    "distance": 7.0,
    "gain": 543,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A long circuit on fire roads past Walden Pond and Birch Pond, finishing at the Stone Tower on Burrill Hill.",
    "terrain": "Mostly wide fire roads with good footing, plus a few rocky, rooty stretches. Open sunrise to sunset; dogs on lead. Bring insect repellent in summer.",
    "source": "https://www.hikingproject.com/trail/7087298/lynn-woods-loop"
  },
  {
    "id": "vt-wheeler-mountain",
    "name": "Wheeler Mountain",
    "routeName": "Wheeler Mountain Trail",
    "place": "Sutton, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Wheeler Mountain Trail parking area",
    "trailhead": [
      44.72053,
      -72.09993
    ],
    "point": [
      44.7345,
      -72.09106
    ],
    "pointName": "Wheeler Mountain",
    "distance": 4.23,
    "gain": 1327,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A climb through woods and over open ledges to wide views across the Lake Willoughby country.",
    "terrain": "Blue-blazed trail with plenty of up and down, minor scrambles and bare rock near the top that is slippery when wet. Dogs on leash.",
    "source": "https://hikene.com/peaks/vt/willoughby-state-forest"
  },
  {
    "id": "me-bald-rock-mountain",
    "name": "Bald Rock Mountain",
    "routeName": "Ski Shelter, Bald Rock and Frohock Mountain trails loop",
    "place": "Camden Hills State Park, Lincolnville, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Camden Hills State Park multi-use trail parking, Lincolnville",
    "trailhead": [
      44.27982,
      -69.04482
    ],
    "distance": 3.4,
    "gain": 832,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Coast",
      "Forest"
    ],
    "description": "Up a wide gravel track then a rooty path to open ledges looking across the islands of Penobscot Bay.",
    "terrain": "Gentle gravel road for the first mile, then roots and a stone staircase; the descent on the far side is steeper. State park fee applies; dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7085212/bald-rock-mountain-loop"
  },
  {
    "id": "ct-gay-city-state-park",
    "name": "Gay City State Park",
    "routeName": "Outer Loop",
    "place": "Hebron, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Park Entrance Winter Parking",
    "trailhead": [
      41.72066,
      -72.43685
    ],
    "distance": 5.01,
    "gain": 391,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A long, gentle circuit around the edge of a wooded state park on the Hebron and Bolton line.",
    "terrain": "Mostly easy forest paths with modest ups and downs; muddy in spring. Starts from the winter parking by the park entrance.",
    "source": "https://hikene.com/peaks/ct/gay-city-state-park"
  },
  {
    "id": "ri-sakonnet-greenway",
    "name": "Sakonnet Greenway Trail",
    "routeName": "Middletown Southern Loop",
    "place": "Middletown, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Newport Vineyards, East Main Road",
    "trailhead": [
      41.52942,
      -71.27199
    ],
    "distance": 2.6,
    "gain": 57,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A loop on Aquidneck Island past farm fields and grazing cattle, over wetland boardwalks and through a golf course.",
    "terrain": "Nearly flat field-edge paths and boardwalk. Dogs allowed; suitable for all ages.",
    "source": "https://hikene.com/peaks/ri/newport-vineyards-and-winery"
  },
  {
    "id": "nh-rhododendron-state-park",
    "name": "Rhododendron State Park",
    "routeName": "Little Monadnock Mountain Trail",
    "place": "Rhododendron State Park, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Rhododendron State Park parking area",
    "trailhead": [
      42.78161,
      -72.18991
    ],
    "distance": 2.27,
    "gain": 639,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "From the park's rhododendron grove, a forest trail climbs Little Monadnock Mountain.",
    "terrain": "Steady climb on a forest footpath. Park fee in season; leashed dogs on the mountain trail only, not in the grove.",
    "source": "https://hikene.com/peaks/nh/rhododendron-state-park"
  },
  {
    "id": "ma-spruce-hill",
    "name": "Spruce Hill",
    "routeName": "Busby Trail",
    "place": "Savoy Mountain State Forest, Florida, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Busby Trail pull-off, Central Shaft Road at Old Florida Road",
    "trailhead": [
      42.65798,
      -73.05572
    ],
    "point": [
      42.67009,
      -73.06901
    ],
    "pointName": "Spruce Hill summit",
    "summitElevation": 2575,
    "distance": 3.0,
    "gain": 693,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "An old farm track past cellar holes and stone walls to an open summit with views all round.",
    "terrain": "Nearly 700 ft of climbing to the top. Dirt pull-off parking; dogs on a lead; a parking fee may apply where posted.",
    "source": "https://hikene.com/peaks/ma/spruce-hill"
  },
  {
    "id": "me-woodbury-sanctuary",
    "name": "Woodbury Sanctuary",
    "routeName": "White Trail",
    "place": "Monmouth, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Sanctuary gate, Pease Hill Road",
    "trailhead": [
      44.20146,
      -69.95958
    ],
    "distance": 2.1,
    "gain": 337,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A lollipop walk through a 401-acre bird sanctuary, rising from Mud Pond to a low twin-topped ridge.",
    "terrain": "Woodland path with a bit of climbing, from about 170 ft by the pond to about 410 ft. Open sunrise to sunset; no dogs or other pets.",
    "source": "https://hikene.com/peaks/me/woodbury-bird-sanctury"
  },
  {
    "id": "ma-ravenswood-park",
    "name": "Ravenswood Park",
    "routeName": "Magnolia Swamp Trail",
    "place": "Gloucester, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Entrance parking, Route 127",
    "trailhead": [
      42.59174,
      -70.69846
    ],
    "distance": 1.82,
    "gain": 124,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "Carriage paths and a boardwalk trail through the woods and the Great Magnolia Swamp.",
    "terrain": "Broad carriage paths and a narrower swamp trail with boardwalk. Trustees property; dogs must be on lead in the parking area.",
    "source": "https://hikene.com/peaks/ma/ravenswood-park"
  },
  {
    "id": "vt-victory-basin",
    "name": "Victory Basin Wildlife Management Area",
    "routeName": "Victory Basin Multi-use Trail",
    "place": "Victory, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Multi-use Trail parking, River Road",
    "trailhead": [
      44.51395,
      -71.83106
    ],
    "distance": 2.35,
    "gain": 124,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A gentle out-and-back from River Road into the forest of Victory Basin.",
    "terrain": "Wide, gentle trail with very little climbing. No fee; the area is open to hunting and trapping, so wear bright colours in season.",
    "source": "https://hikene.com/peaks/vt/victory-basin-wma"
  },
  {
    "id": "me-sears-island",
    "name": "Sears Island",
    "routeName": "Homestead Trail",
    "place": "Searsport, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Causeway parking, Sears Island Road",
    "trailhead": [
      44.45642,
      -68.88201
    ],
    "distance": 1.5,
    "gain": 110,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Coast"
    ],
    "description": "A short woodland loop on Sears Island, starting on foot from the causeway where you park.",
    "terrain": "Little climbing; park along the causeway. Keep pets under control, and wear orange from October to December when hunting is allowed.",
    "source": "https://www.hikene.com/peaks/me/sears-island"
  },
  {
    "id": "ct-machimoodus-state-park",
    "name": "Machimoodus State Park",
    "routeName": "Upper Vista Trail",
    "place": "East Haddam, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Machimoodus State Park entrance parking",
    "trailhead": [
      41.50247,
      -72.47724
    ],
    "distance": 1.55,
    "gain": 226,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A short walk through fields and woods to the upper vista in a quiet park in the lower Connecticut River valley.",
    "terrain": "Easy old-road walking with one steady rise. Dogs on leash.",
    "source": "https://hikene.com/peaks/ct/machimoodus-state-park"
  },
  {
    "id": "ri-weetamoo-woods",
    "name": "Weetamoo Woods",
    "routeName": "WW Yellow Trail",
    "place": "Tiverton, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "East Road trailhead near Tiverton Four Corners",
    "trailhead": [
      41.57211,
      -71.17707
    ],
    "distance": 4.03,
    "gain": 105,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A long woodland walk on an old cobbled roadbed, crossing a slab-stone bridge over Borden Brook early on.",
    "terrain": "Gentle paths with bog bridges over muddy spots. Dogs on a lead; no hunting here. Ticks and poison ivy are common.",
    "source": "https://hikene.com/peaks/ri/weetamoo-woods"
  },
  {
    "id": "nh-belknap-mountain",
    "name": "Belknap Mountain",
    "routeName": "Red Trail",
    "place": "Gilford, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Belknap Carriage Road upper lot",
    "trailhead": [
      43.51639,
      -71.37862
    ],
    "point": [
      43.51785,
      -71.36924
    ],
    "pointName": "Belknap Mountain fire tower",
    "summitElevation": 2382,
    "distance": 1.68,
    "gain": 669,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, direct climb to the tower on the summit of Belknap Mountain.",
    "terrain": "Steady climbing all the way. The carriage road to the upper lot is not maintained in winter and closes when snow-covered.",
    "source": "https://hikene.com/peaks/nh/belknap-mountain"
  },
  {
    "id": "ma-mahanna-cobble",
    "name": "Mahanna Cobble",
    "routeName": "Mahanna Cobble Trail",
    "place": "Pittsfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Trailhead parking at Bousquet Mountain",
    "trailhead": [
      42.41911,
      -73.27632
    ],
    "point": [
      42.40925,
      -73.28872
    ],
    "pointName": "Mahanna Cobble",
    "summitElevation": 1889,
    "distance": 3.2,
    "gain": 758,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A climb from the foot of Bousquet Mountain to the ledge at Mahanna Cobble.",
    "terrain": "A steady 750 ft ascent through the woods. Dogs allowed under close control.",
    "source": "https://hikene.com/peaks/ma/mahanna-cobble"
  },
  {
    "id": "me-debsconeag-ice-caves",
    "name": "Debsconeag Lakes Wilderness Area",
    "routeName": "Ice Caves Trail",
    "place": "Debsconeag Lakes Wilderness Area, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ice Caves parking, Hurd Pond Road",
    "trailhead": [
      45.79172,
      -68.97829
    ],
    "distance": 2.0,
    "gain": 445,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A short woodland hike in a Nature Conservancy preserve south of Katahdin to a boulder cave that can hold ice into August.",
    "terrain": "Forest trail with a fair climb for its length; entering the cave means climbing down iron rungs in tight, slippery spaces. Reached by the Golden Road and a dirt spur past Abol Bridge.",
    "source": "https://hikene.com/peaks/me/debsconeags-matrix-kf-project-fee"
  },
  {
    "id": "ma-middlesex-fells",
    "name": "Middlesex Fells Reservation",
    "routeName": "Rock Circuit Trail",
    "place": "Medford, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Flynn Rink",
    "trailhead": [
      42.44443,
      -71.09488
    ],
    "distance": 4.15,
    "gain": 690,
    "difficulty": "Medium",
    "type": "Out and back with loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A rugged circuit over the rocky hills of the eastern Fells, with open ledges along the way.",
    "terrain": "Constant short, steep ups and downs on rock; start by crossing Woodland Road from Flynn Rink. Dogs on lead.",
    "source": "https://hikene.com/peaks/ma/middlesex-fells-reservation"
  },
  {
    "id": "vt-texas-falls",
    "name": "Texas Falls",
    "routeName": "Texas Falls Nature Trail",
    "place": "Hancock, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Texas Falls Recreation Area trailhead",
    "trailhead": [
      43.93511,
      -72.90151
    ],
    "point": [
      43.93546,
      -72.9016
    ],
    "pointName": "Texas Falls",
    "distance": 0.9,
    "gain": 192,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "River",
      "Forest"
    ],
    "description": "A short loop past viewing points and a bridge over a chain of cascades and glacial potholes on Hancock Brook.",
    "terrain": "Packed-earth forest path with a short climb on the upper half of the loop. No fee; dogs on leash and no swimming in the falls.",
    "source": "https://www.hikingproject.com/trail/7061724/texas-falls-nature-trail"
  },
  {
    "id": "me-blue-hill-mountain",
    "name": "Blue Hill Mountain",
    "routeName": "Osgood Trail",
    "place": "Blue Hill, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Osgood Trail trailhead, Mountain Road",
    "trailhead": [
      44.42822,
      -68.59023
    ],
    "distance": 2.0,
    "gain": 585,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short, steep climb through mature spruce woods to bare rock and a south-west view on top of Blue Hill.",
    "terrain": "Steep in places with plenty of roots and rock; well maintained and well used. Figures are the 1.0-mile trail walked up and back.",
    "source": "https://www.hikingproject.com/trail/7006707/osgood-trail"
  },
  {
    "id": "ct-valley-falls-park",
    "name": "Valley Falls Park",
    "routeName": "Valley Falls Loop Trail",
    "place": "Vernon, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Valley Falls parking lot",
    "trailhead": [
      41.82333,
      -72.44326
    ],
    "distance": 3.8,
    "gain": 556,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Waterfall",
      "Lake",
      "Forest"
    ],
    "description": "Past the pond and waterfall, up to an old rail bed, across a brook valley and back over a hill and through a field.",
    "terrain": "Stairs near the start and a hill climb late in the loop. No bicycles; no drinking water on the trails. The pond is not a swimming area.",
    "source": "https://hikene.com/peaks/ct/valley-falls-park"
  },
  {
    "id": "ri-pocasset-ridge",
    "name": "Pocasset Ridge Conservation Area",
    "routeName": "Cliff Trail and Loop Trail",
    "place": "Tiverton, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Main Road lot near Nanaquaket Road",
    "trailhead": [
      41.60108,
      -71.19413
    ],
    "distance": 3.1,
    "gain": 235,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest"
    ],
    "description": "A climb through coastal forest above the Sakonnet shore to a granite outcrop on top of a 90-foot cliff.",
    "terrain": "Wide path past a wetland, then a steady climb up the ridge. No dogs or bikes; mind children at the cliff edge.",
    "source": "https://hikene.com/peaks/ri/pocasset-ridge-conservation-area"
  },
  {
    "id": "nh-lockes-hill",
    "name": "Lockes Hill",
    "routeName": "Lakeview Trail loop",
    "place": "Gilford, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Lockes Hill trailhead, Route 11",
    "trailhead": [
      43.57801,
      -71.37069
    ],
    "summitElevation": 1056,
    "distance": 1.9,
    "gain": 490,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest",
      "Summit"
    ],
    "description": "A brisk loop over a small hill with several viewpoints across Lake Winnipesaukee.",
    "terrain": "Rocky and fairly steep going up, with a longer, gentler descent.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Lockes%20Hill"
  },
  {
    "id": "ma-bear-swamp",
    "name": "Bear Swamp",
    "routeName": "Red Route",
    "place": "Ashfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Bear Swamp entrance parking, Hawley Road",
    "trailhead": [
      42.54921,
      -72.82537
    ],
    "distance": 2.19,
    "gain": 402,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A quiet woodland walk through a Trustees reservation in the Ashfield hills.",
    "terrain": "Rolling forest paths with about 400 ft of climbing. Dogs on a lead; hunting is permitted in season, so wear bright colours.",
    "source": "https://hikene.com/peaks/ma/bear-swamp-reservation"
  },
  {
    "id": "me-bangor-city-forest",
    "name": "Rolland F. Perry City Forest",
    "routeName": "East-West Loop Trail",
    "place": "Bangor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Tripp Drive parking",
    "trailhead": [
      44.85736,
      -68.73552
    ],
    "distance": 4.0,
    "gain": 21,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A flat four-mile circuit on wide gravel lanes through Bangor's large city forest, which also gives access to the Orono Bog Boardwalk.",
    "terrain": "Smooth, wide gravel roads with almost no climbing; some mud after rain. Open 6am to 10pm, shared with cyclists, and dog walking is allowed.",
    "source": "https://hikene.com/peaks/me/rolland-f-perry-city-forest"
  },
  {
    "id": "ma-broadmoor",
    "name": "Broadmoor Wildlife Sanctuary",
    "routeName": "Glacial Hill Trail",
    "place": "Natick, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Broadmoor Nature Center parking",
    "trailhead": [
      42.25626,
      -71.33946
    ],
    "distance": 2.42,
    "gain": 89,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest"
    ],
    "description": "Woodland and wetland-edge paths lead from the nature centre out to a loop over a low glacial hill.",
    "terrain": "Gentle woodland paths. Mass Audubon sanctuary: no dogs.",
    "source": "https://hikene.com/peaks/ma/broadmoor-wildlife-sanctuary"
  },
  {
    "id": "vt-deer-leap",
    "name": "Deer Leap",
    "routeName": "Sherburne Pass Trail and Deer Leap Overlook Trail",
    "place": "Sherburne Pass, Killington, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Inn at Long Trail parking, US Route 4",
    "trailhead": [
      43.664144,
      -72.832313
    ],
    "point": [
      43.66537,
      -72.83295
    ],
    "pointName": "Deer Leap Rock",
    "distance": 2.0,
    "gain": 452,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A popular short hike from Sherburne Pass to a big rock outcrop facing Pico Peak.",
    "terrain": "Rocky and often muddy at the start, then duckboards, roots and a final stretch through dense evergreens. Overflow parking is across Route 4; dogs on leash.",
    "source": "https://www.hikingproject.com/trail/7032203/deer-leap-overlook"
  },
  {
    "id": "me-barred-island-preserve",
    "name": "Barred Island Preserve",
    "routeName": "Trail to Barred Island",
    "place": "Deer Isle, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Barred Island Preserve parking area",
    "trailhead": [
      44.17886,
      -68.7126
    ],
    "distance": 2.1,
    "gain": 191,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Coast"
    ],
    "description": "A woodland trail to the shore, from where little Barred Island can be reached when the tide allows.",
    "terrain": "Forest path with modest ups and downs. Judge the crossing to the island carefully against the tide; no dogs.",
    "source": "https://www.hikene.com/peaks/me/barred-island-preserve"
  },
  {
    "id": "ct-northwest-park",
    "name": "Northwest Park",
    "routeName": "Brookside Trail",
    "place": "Windsor, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Northwest Park parking",
    "trailhead": [
      41.89745,
      -72.70163
    ],
    "distance": 1.64,
    "gain": 108,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "An easy loop on the Brookside Trail in a large town park with a web of short nature trails.",
    "terrain": "Gentle, well-marked paths. The town advises keeping dogs on a leash.",
    "source": "https://hikene.com/peaks/ct/northwest-park-open-space"
  },
  {
    "id": "ri-stepstone-falls",
    "name": "Stepstone Falls",
    "routeName": "Ben Utter Trail",
    "place": "West Greenwich, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Ben Utter Trail parking, Falls River Road",
    "trailhead": [
      41.61254,
      -71.76059
    ],
    "distance": 2.64,
    "gain": 125,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "River",
      "Forest"
    ],
    "description": "A riverside walk in the Arcadia woods past old mill foundations and footbridges to the cascades of Stepstone Falls.",
    "terrain": "Well-marked, easy footing. Leashed dogs welcome, no fee; wear fluorescent orange in hunting season. Best flow after rain.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/stepstone-falls-via-ben-utter-trail"
  },
  {
    "id": "nh-bald-knob",
    "name": "Bald Knob",
    "routeName": "Shannon Brook Trail and Bald Knob Cutoff",
    "place": "Moultonborough, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Shannon Brook Trail parking, Route 171",
    "trailhead": [
      43.71867,
      -71.31926
    ],
    "distance": 4.0,
    "gain": 1210,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Lake",
      "Forest"
    ],
    "description": "A brookside start, then a winding climb to an open ledge with a sweeping view over Lake Winnipesaukee.",
    "terrain": "Wide dirt trail along the brook, then a moderately steep, twisting path. Conservation land beside Castle in the Clouds.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Bald%20Knob"
  },
  {
    "id": "ma-mount-warner",
    "name": "Mount Warner",
    "routeName": "Salamander Loop Trail",
    "place": "Hadley, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Mount Warner entrance parking",
    "trailhead": [
      42.37929,
      -72.57762
    ],
    "point": [
      42.38197,
      -72.57128
    ],
    "pointName": "Mount Warner summit",
    "summitElevation": 517,
    "distance": 1.91,
    "gain": 289,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A wooded loop over a 500 ft hill that once stood as an island in glacial Lake Hitchcock.",
    "terrain": "Gentle woodland paths with under 300 ft of climbing. Dogs must be on a lead.",
    "source": "https://hikene.com/peaks/ma/mount-warner"
  },
  {
    "id": "me-bradley-sunkhaze-preserve",
    "name": "Bradley-Sunkhaze Preserve",
    "routeName": "Haynes Ridge Trail",
    "place": "Bradley-Sunkhaze Preserve, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "County Road north parking",
    "trailhead": [
      44.97618,
      -68.52853
    ],
    "distance": 3.8,
    "gain": 115,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A quiet, nearly level woodland loop on the Haynes Ridge Trail in a Nature Conservancy preserve.",
    "terrain": "Flat woodland walking, but the stream crossings have no bridges and are often impassable in high water. Dogs are not allowed.",
    "source": "https://hikene.com/peaks/me/bradley-sunkhaze-preserve"
  },
  {
    "id": "ma-whitney-thayer-woods",
    "name": "Whitney and Thayer Woods",
    "routeName": "Blue Loop",
    "place": "Cohasset, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Main parking area, Route 3A",
    "trailhead": [
      42.23415,
      -70.82389
    ],
    "distance": 2.0,
    "gain": 123,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "Old carriage roads through quiet woods dotted with huge glacial boulders.",
    "terrain": "Wide, mostly level carriage roads. Trustees property; dogs must be on lead east of intersections 7 and 20.",
    "source": "https://hikene.com/peaks/ma/whitney-and-thayer-woods"
  },
  {
    "id": "vt-shaw-outdoor-center",
    "name": "Shaw Outdoor Center",
    "routeName": "Red / Marching Trail",
    "place": "Northfield, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Shaw Outdoor Center",
    "trailhead": [
      44.13904,
      -72.65552
    ],
    "distance": 1.97,
    "gain": 876,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "A short but steep climb up the wooded hillside behind Norwich University’s Shaw Outdoor Center.",
    "terrain": "Steep for its length, close to 900 ft up in a mile. Open to the public; military training exercises take place in term time and dogs must be leashed or under close control.",
    "source": "https://hikene.com/peaks/vt/norwich-university-land"
  },
  {
    "id": "me-great-head",
    "name": "Great Head",
    "routeName": "Great Head Trail loop",
    "place": "Acadia National Park, Bar Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Great Head trailhead, east end of Sand Beach",
    "trailhead": [
      44.32967,
      -68.18051
    ],
    "distance": 1.5,
    "gain": 232,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "Loops round the rocky headland east of Sand Beach, with views back to the beach and along the coast.",
    "terrain": "Starts up a series of granite ledges, the hardest part, then eases off. Dogs on a lead.",
    "source": "https://www.hikingproject.com/trail/7007506/great-head-trail"
  },
  {
    "id": "ct-west-suffield-mountain",
    "name": "West Suffield Mountain",
    "routeName": "Metacomet Trail via Alcorn Preserve",
    "place": "Suffield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Howard H. Alcorn Wildlife Preserve parking, Mountain Road opposite Phelps Road",
    "trailhead": [
      42.00569,
      -72.72537
    ],
    "point": [
      41.99496,
      -72.73371
    ],
    "pointName": "West Suffield Mountain",
    "summitElevation": 710,
    "distance": 2.4,
    "gain": 438,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Through the Alcorn Wildlife Preserve and up the Metacomet Trail to open ledges near the Massachusetts line.",
    "terrain": "Short, steady climb to unfenced ledges; the trailhead lot on Mountain Road is small. Leash dogs near the cliff edges.",
    "source": "https://hikene.com/peaks/ct/west-suffield-mountain"
  },
  {
    "id": "ri-mount-tom-arcadia",
    "name": "Mount Tom",
    "routeName": "Mount Tom Trail",
    "place": "Exeter, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Ten Rod Road trailhead",
    "trailhead": [
      41.57303,
      -71.72169
    ],
    "distance": 6.51,
    "gain": 650,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "River"
    ],
    "description": "A longer forest loop on the Mount Tom Trail in the Exeter woods, with a stretch beside a river.",
    "terrain": "The longest and hilliest outing here, with about 650 ft of climbing. Listed as dog friendly.",
    "source": "https://www.theoutbound.com/rhode-island/hiking/mount-tom-trail"
  },
  {
    "id": "nh-bald-ledge",
    "name": "Bald Ledge",
    "routeName": "Sky Pond Road and Bald Ledge Trail",
    "place": "New Hampton, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Sky Pond boat launch, Sky Pond Road",
    "trailhead": [
      43.6695,
      -71.58211
    ],
    "distance": 1.6,
    "gain": 220,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A gentle walk along an old road to a pine-framed ledge high above Winona Lake.",
    "terrain": "Easy footing on an unmaintained road and woods path, with small ups and downs both ways. The approach road is dirt and steep.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Bald%20Ledge"
  },
  {
    "id": "ma-dar-state-forest-moore-hill",
    "name": "D.A.R. State Forest (Moore Hill)",
    "routeName": "Fire Tower Loop",
    "place": "Goshen, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Car park at the campground entrance near Upper Highland Lake",
    "trailhead": [
      42.4569,
      -72.79115
    ],
    "point": [
      42.46481,
      -72.7837
    ],
    "pointName": "Moore Hill fire tower",
    "summitElevation": 1697,
    "distance": 3.1,
    "gain": 337,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest",
      "Lake"
    ],
    "description": "A forest loop from Upper Highland Lake up to the fire tower on Moore Hill.",
    "terrain": "Easy grades on forest trails. Dogs on a lead; a day-use parking fee may apply.",
    "source": "https://hikene.com/peaks/ma/moore-hill"
  },
  {
    "id": "me-scopan-mountain",
    "name": "Scopan Mountain",
    "routeName": "Scopan Loop Trail",
    "place": "Scopan Public Land, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Scopan Loop Trailhead, West Chapman Extension",
    "trailhead": [
      46.58949,
      -68.17981
    ],
    "point": [
      46.60816,
      -68.19051
    ],
    "pointName": "Scopan Mountain",
    "summitElevation": 1453,
    "distance": 3.5,
    "gain": 833,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A northern Maine loop that ambles to a wetland, then climbs hard to Scopan's north ridge before a steep descent.",
    "terrain": "Roots and some rock, with stone staircases on the steep parts; the last mile drops sharply. Reached by a signed gravel road.",
    "source": "https://hikene.com/peaks/me/scopan-public-reserved-land"
  },
  {
    "id": "ma-rocky-woods",
    "name": "Rocky Woods Reservation",
    "routeName": "Yellow Trail",
    "place": "Medfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Rocky Woods entrance parking",
    "trailhead": [
      42.20637,
      -71.27673
    ],
    "distance": 1.67,
    "gain": 230,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A short, hilly loop through the rocky woodland of this Trustees reservation.",
    "terrain": "Woodland paths with some stony, steeper bits. Dogs may be off lead under control, except on the Red Trail around Chickering Pond.",
    "source": "https://hikene.com/peaks/ma/rocky-woods-reservation"
  },
  {
    "id": "vt-camp-plymouth-vista-trail",
    "name": "Camp Plymouth State Park",
    "routeName": "Vista Trail",
    "place": "Plymouth, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Off-season and trail parking, Scout Camp Road",
    "trailhead": [
      43.47661,
      -72.69579
    ],
    "point": [
      43.48059,
      -72.69623
    ],
    "pointName": "Echo Lake vista",
    "distance": 1.0,
    "gain": 324,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A brief climb through white pines to a viewpoint over Echo Lake.",
    "terrain": "Old logging road then forest footpath with a steep final pitch. Day-use fee in season; dogs on leash and not allowed on the beach.",
    "source": "https://hikene.com/peaks/vt/camp-plymouth-state-park"
  },
  {
    "id": "me-acadia-mountain",
    "name": "Acadia Mountain",
    "routeName": "Acadia Mountain Trail and Man O' War Brook fire road loop",
    "place": "Acadia National Park, Mount Desert, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Acadia Mountain trailhead, Route 102",
    "trailhead": [
      44.32288,
      -68.33233
    ],
    "distance": 2.5,
    "gain": 657,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Coast",
      "Forest"
    ],
    "description": "Scrambles to open ledges above Somes Sound, drops steeply off the far side and returns on a fire road.",
    "terrain": "Short but steep and rocky, with hands-on scrambling going up and a sharp descent of nearly 600 feet. Listed as no dogs by the source.",
    "source": "https://www.hikingproject.com/trail/7019230/acadia-mountain"
  },
  {
    "id": "ct-mount-tom-tower",
    "name": "Mount Tom",
    "routeName": "Tower Trail",
    "place": "Litchfield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Mt Tom SP main lot off Route 202 via Mount Tom Road, Litchfield",
    "trailhead": [
      41.69536,
      -73.28003
    ],
    "point": [
      41.69343,
      -73.27345
    ],
    "pointName": "Mount Tom tower",
    "summitElevation": 1325,
    "distance": 1.15,
    "gain": 333,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest",
      "Lake"
    ],
    "description": "A short climb from the pond-side state park to the stone lookout tower on top of Mount Tom.",
    "terrain": "Short and steady with rocky footing; the tower stairs get crowded. Non-resident parking fee in the summer season.",
    "source": "https://hikene.com/peaks/ct/mount-tom-ct"
  },
  {
    "id": "ri-tillinghast-pond",
    "name": "Tillinghast Pond Management Area",
    "routeName": "Pond Loop",
    "place": "West Greenwich, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Main parking, 100 Plain Road",
    "trailhead": [
      41.64502,
      -71.75695
    ],
    "distance": 2.18,
    "gain": 93,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A circuit of Tillinghast Pond through quiet woods, starting from either end of the Plain Road car park.",
    "terrain": "Gentle woodland loop with little climbing. Further loops (Coney Brook, Bates) branch off for a longer day.",
    "source": "https://hikene.com/peaks/ri/tillinghast-pond-management-area"
  },
  {
    "id": "nh-pine-park",
    "name": "Pine Park",
    "routeName": "River Trail",
    "place": "Hanover, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Hilton Field Lane parking",
    "trailhead": [
      43.71322,
      -72.28513
    ],
    "distance": 1.41,
    "gain": 123,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "A wooded walk along the bank of the Connecticut River just north of Ledyard Bridge.",
    "terrain": "Easy riverside footpath. Check the Pine Park Association rules before bringing a dog.",
    "source": "https://hikene.com/peaks/nh/pine-park"
  },
  {
    "id": "ma-bryant-homestead",
    "name": "William Cullen Bryant Homestead",
    "routeName": "Rivulet Trail",
    "place": "Cummington, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Bryant Homestead parking",
    "trailhead": [
      42.47163,
      -72.93483
    ],
    "distance": 1.33,
    "gain": 237,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A short woodland loop below the hilltop homestead of poet William Cullen Bryant.",
    "terrain": "The path drops from the homestead and climbs back, about 240 ft in all. Dogs must be on a lead.",
    "source": "https://hikene.com/peaks/ma/william-cullen-bryant-homestead"
  },
  {
    "id": "ma-old-town-hill",
    "name": "Old Town Hill",
    "routeName": "Red Loop",
    "place": "Newbury, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Old Town Hill parking",
    "trailhead": [
      42.76942,
      -70.85727
    ],
    "point": [
      42.76873,
      -70.84972
    ],
    "pointName": "Old Town Hill",
    "summitElevation": 166,
    "distance": 1.51,
    "gain": 176,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Summit",
      "Coast"
    ],
    "description": "A short loop over a 166 ft hill surrounded by salt marsh and grassland.",
    "terrain": "One short, steady climb. Dogs must be on lead from 1 April to 15 August.",
    "source": "https://hikene.com/peaks/ma/old-town-hill"
  },
  {
    "id": "vt-buckner-preserve",
    "name": "Helen W. Buckner Memorial Preserve at Bald Mountain",
    "routeName": "Susan Bacher Memorial Trail",
    "place": "West Haven, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Susan Bacher Memorial Trail parking area",
    "trailhead": [
      43.5824,
      -73.42004
    ],
    "distance": 2.37,
    "gain": 416,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A loop through the woods of a Nature Conservancy preserve on the slopes of Bald Mountain.",
    "terrain": "Woodland footpath with around 400 ft of climbing. Free, open dawn to dusk; pets are not allowed.",
    "source": "https://hikene.com/peaks/vt/helen-w-buckner-memorial-preserve-at-bald-mountain"
  },
  {
    "id": "me-wonderland",
    "name": "Wonderland",
    "routeName": "Wonderland Trail",
    "place": "Acadia National Park, Southwest Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Wonderland trailhead parking",
    "trailhead": [
      44.23383,
      -68.31994
    ],
    "distance": 1.3,
    "gain": 59,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "A smooth, flat walk through forest and an open stretch to a beach and seashore viewpoint with tide pools.",
    "terrain": "Short and nearly level; the small car park is often full and the open middle section has little shade.",
    "source": "https://www.hikingproject.com/trail/7005465/wonderland-trail"
  },
  {
    "id": "ct-topsmead-state-forest",
    "name": "Topsmead State Forest",
    "routeName": "Red Trail",
    "place": "Litchfield, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Topsmead State Forest lot on Chase Road",
    "trailhead": [
      41.7477,
      -73.15601
    ],
    "distance": 1.81,
    "gain": 90,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A nearly level loop through the meadows and woods of a hilltop former estate.",
    "terrain": "Easy mown and woodland paths with very little climbing. Leashed dogs allowed on the trails.",
    "source": "https://hikene.com/peaks/ct/topsmead-state-forest"
  },
  {
    "id": "ri-sprague-farm",
    "name": "Sprague Farm",
    "routeName": "Long Walk",
    "place": "Glocester, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Sprague Farm parking, Pine Orchard Road",
    "trailhead": [
      41.90874,
      -71.70251
    ],
    "distance": 2.5,
    "gain": 140,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A land-trust forest walk among glacial boulders, old pasture walls, mountain laurel and a cedar swamp.",
    "terrain": "Wooded trails over stony ground, mild to moderate. Dogs allowed.",
    "source": "https://hikene.com/peaks/ri/sprague-farm"
  },
  {
    "id": "nh-farnum-hill-reserve",
    "name": "Farnum Hill Reserve",
    "routeName": "Ron Bailey Loop",
    "place": "Lebanon, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Poverty Lane north parking area",
    "trailhead": [
      43.62626,
      -72.29379
    ],
    "distance": 2.18,
    "gain": 568,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A hilly forest loop in a quiet city reserve kept for walkers only.",
    "terrain": "Steady climbing on woodland footpaths. Hiking only: no bikes; hunting is permitted in season.",
    "source": "https://hikene.com/peaks/nh/farnum-hill-reserve"
  },
  {
    "id": "ma-mount-grace",
    "name": "Mount Grace",
    "routeName": "Up Mt Grace loop",
    "place": "Mount Grace State Forest, Warwick, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Olson Field parking, Winchester Road",
    "trailhead": [
      42.68928,
      -72.34076
    ],
    "point": [
      42.69175,
      -72.35509
    ],
    "pointName": "Mount Grace fire tower",
    "summitElevation": 1621,
    "distance": 3.98,
    "gain": 1112,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A four-mile loop to the fire tower on top of Mount Grace in Warwick.",
    "terrain": "A sustained climb of over 1,100 ft on forest trails; start behind the headquarters building. Dogs allowed.",
    "source": "https://hikene.com/peaks/ma/mount-grace"
  },
  {
    "id": "ma-tidmarsh",
    "name": "Tidmarsh Wildlife Sanctuary",
    "routeName": "Volunteer Trail",
    "place": "Plymouth, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Sanctuary entrance parking, Beaver Dam Road",
    "trailhead": [
      41.91659,
      -70.57298
    ],
    "distance": 3.28,
    "gain": 66,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "Follows Beaver Dam Brook through former cranberry bogs restored to wetland, grassland and pine woods.",
    "terrain": "Flat paths, mostly in the open. Mass Audubon sanctuary with free admission; no dogs.",
    "source": "https://hikene.com/peaks/ma/tidmarsh-wildlife-sanctuary"
  },
  {
    "id": "vt-wrights-mountain",
    "name": "Wright’s Mountain",
    "routeName": "Wright’s Mountain Trail",
    "place": "Bradford, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Wright’s Mountain Trailhead",
    "trailhead": [
      44.05405,
      -72.16679
    ],
    "point": [
      44.04409,
      -72.17043
    ],
    "pointName": "Wright’s Mountain",
    "summitElevation": 1812,
    "distance": 1.63,
    "gain": 426,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short woodland climb to the top of Wright’s Mountain in Bradford’s town forest.",
    "terrain": "Steady but never long climb on a forest trail. Pets must be on a leash.",
    "source": "https://hikene.com/peaks/vt/wright-s-mtn-devil-s-den-town-forest"
  },
  {
    "id": "me-schoodic-head",
    "name": "Schoodic Head",
    "routeName": "Anvil Trail and Schoodic Head loop",
    "place": "Acadia National Park, Winter Harbor, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Blueberry Hill parking area, Schoodic Loop Road",
    "trailhead": [
      44.33881,
      -68.04565
    ],
    "summitElevation": 440,
    "distance": 2.6,
    "gain": 399,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Coast",
      "Forest"
    ],
    "description": "Climbs the Anvil Trail over the Anvil to the overlook on Schoodic Head, then loops back to Blueberry Hill.",
    "terrain": "Steady and sometimes steep through rugged pine forest. An Acadia entrance pass is required for the Schoodic Loop Road.",
    "source": "https://www.hikingproject.com/trail/7093812/schoodic-head-loop"
  },
  {
    "id": "ct-mount-misery",
    "name": "Mount Misery",
    "routeName": "Nehantic Trail from the Rhododendron Sanctuary",
    "place": "Pachaug State Forest, Voluntown, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Rhododendron Sanctuary / Nehantic Trail trailhead, Cutoff Road",
    "trailhead": [
      41.59353,
      -71.86754
    ],
    "point": [
      41.58897,
      -71.87301
    ],
    "pointName": "Mount Misery",
    "summitElevation": 442,
    "distance": 1.6,
    "gain": 318,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short climb on the Nehantic Trail from the Rhododendron Sanctuary trailhead to the ledges of Mount Misery.",
    "terrain": "Easy forest trail with a brief rocky pull to the ledges. Ticks are common and the forest is hunted in season; dogs on leash.",
    "source": "https://hikene.com/peaks/ct/mount-misery-nehantic"
  },
  {
    "id": "nh-dianas-baths",
    "name": "Diana's Baths",
    "routeName": "Moat Mountain Trail to the baths",
    "place": "Bartlett, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Diana's Baths trailhead parking, West Side Road",
    "trailhead": [
      44.07462,
      -71.16373
    ],
    "distance": 1.3,
    "gain": 180,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A wide, easy path to a long run of cascades, slides and pools on Lucy Brook.",
    "terrain": "Graded path; ledges at the cascades are slippery. $5 national forest parking fee and the car park fills quickly.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Diana%27s%20Baths"
  },
  {
    "id": "ma-wachusett-meadow",
    "name": "Wachusett Meadow Wildlife Sanctuary",
    "routeName": "Brown Hill Loop",
    "place": "Princeton, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Wachusett Meadow car park",
    "trailhead": [
      42.4555,
      -71.9053
    ],
    "distance": 1.84,
    "gain": 317,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A loop along a former bridle path over Brown Hill at a Mass Audubon sanctuary in Princeton.",
    "terrain": "A moderate rise of about 300 ft to the hilltop. No dogs allowed in the sanctuary.",
    "source": "https://hikene.com/peaks/ma/wachusett-meadow-wildlife-sanctuary"
  },
  {
    "id": "ma-mount-pisgah",
    "name": "Mount Pisgah",
    "routeName": "Tyler Trail to the South View",
    "place": "Northborough, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Smith Road parking area",
    "trailhead": [
      42.35966,
      -71.6712
    ],
    "point": [
      42.36011,
      -71.66136
    ],
    "pointName": "Mount Pisgah",
    "summitElevation": 715,
    "distance": 2.89,
    "gain": 272,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest",
      "Summit"
    ],
    "description": "A woodland walk along a forested ridge to the South View ledge, with far views on a clear day.",
    "terrain": "Easy to moderate forest paths; stay on marked trails as some land is private. Keep dogs on lead.",
    "source": "https://hikene.com/peaks/ma/mount-pisgah-ma"
  },
  {
    "id": "vt-amity-pond",
    "name": "Amity Pond Natural Area",
    "routeName": "Amity Pond–East Barnard Loop",
    "place": "Pomfret, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Amity Pond Natural Area parking, Allen Hill Road",
    "trailhead": [
      43.74497,
      -72.52452
    ],
    "point": [
      43.74597,
      -72.52641
    ],
    "pointName": "Amity Pond",
    "distance": 3.26,
    "gain": 729,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A loop over open hilltop meadows and past small ponds, dropping to a brook before climbing back.",
    "terrain": "Old roads and field paths with a stretch of town road and a brook ford. Small pull-off parking, ploughed in winter; dogs on leash.",
    "source": "https://hikene.com/peaks/vt/amity-pond-natural-area-state-park"
  },
  {
    "id": "me-cutler-coast",
    "name": "Cutler Coast Public Land",
    "routeName": "Black Point Brook Loop",
    "place": "Cutler, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bold Coast Trailhead, Route 191",
    "trailhead": [
      44.6986,
      -67.15801
    ],
    "distance": 5.4,
    "gain": 571,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast",
      "Forest"
    ],
    "description": "Out through forest to the Bold Coast's high cliffs above the Bay of Fundy, then back by an inland trail.",
    "terrain": "Rocky, rooty tread along the cliffs and easier ground inland. Cliff edges are undercut, so keep back and watch children; pets under control.",
    "source": "https://www.hikene.com/peaks/me/cutler-coast-public-reserved-land"
  },
  {
    "id": "ct-old-furnace-ross-cliffs",
    "name": "Old Furnace State Park",
    "routeName": "Old Furnace Trail to Ross Cliffs",
    "place": "Killingly, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Squaw Rock Road roadside parking",
    "trailhead": [
      41.76993,
      -71.8713
    ],
    "point": [
      41.77802,
      -71.86673
    ],
    "pointName": "Half Hill / Ross Cliffs",
    "summitElevation": 549,
    "distance": 4.19,
    "gain": 659,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Forest",
      "Lake",
      "Summit"
    ],
    "description": "The blue-blazed Old Furnace Trail past the old furnace site and pond to the ledge view from Ross Cliffs.",
    "terrain": "Foot-only trail with boardwalks that are slick when wet and an unfenced cliff edge at the view. Roadside parking on Squaw Rock Road.",
    "source": "https://hikene.com/peaks/ct/half-hill-ross-cliffs"
  },
  {
    "id": "nh-ripley-falls",
    "name": "Ripley Falls",
    "routeName": "Ethan Pond and Ripley Falls Trails",
    "place": "Crawford Notch, Hart's Location, NH",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Ethan Pond trailhead, Willey House Station Road",
    "trailhead": [
      44.16713,
      -71.38602
    ],
    "distance": 1.0,
    "gain": 360,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Waterfall",
      "Forest"
    ],
    "description": "A short, steady climb to a 100-foot waterfall on Avalanche Brook, one of the tallest in the state.",
    "terrain": "Steady climb on a woodland path. The access road is not ploughed in winter, adding a 0.3-mile walk each way.",
    "source": "http://www.nhfamilyhikes.com/hikes.php?hike=Ripley%20Falls"
  },
  {
    "id": "ma-eagle-lake",
    "name": "Eagle Lake Wildlife Sanctuary",
    "routeName": "Asnebumskit Loop",
    "place": "Holden, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Eagle Lake parking, Causeway Street",
    "trailhead": [
      42.35774,
      -71.89627
    ],
    "distance": 3.08,
    "gain": 181,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A three-mile woodland loop from the shore of Eagle Lake, a millpond on Asnebumskit Brook.",
    "terrain": "Gentle terrain with under 200 ft of climbing. No dogs allowed in the sanctuary.",
    "source": "https://hikene.com/peaks/ma/eagle-lake-wildlife-sanctuary"
  },
  {
    "id": "ma-daniel-webster",
    "name": "Daniel Webster Wildlife Sanctuary",
    "routeName": "Fox Hill Trail",
    "place": "Marshfield, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Sanctuary parking, Winslow Cemetery Road",
    "trailhead": [
      42.08773,
      -70.67985
    ],
    "point": [
      42.0884,
      -70.66907
    ],
    "pointName": "Fox Hill",
    "distance": 1.15,
    "gain": 20,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River"
    ],
    "description": "Crosses open grassland and wet meadow near the Green Harbor River to the low rise of Fox Hill.",
    "terrain": "Level, grassy paths that can be wet. Mass Audubon sanctuary: no dogs.",
    "source": "https://hikene.com/peaks/ma/fox-hill"
  },
  {
    "id": "vt-paradise-park",
    "name": "Paradise Park",
    "routeName": "Ridge Loop",
    "place": "Windsor, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "County Road parking area",
    "trailhead": [
      43.4859,
      -72.40011
    ],
    "distance": 1.28,
    "gain": 215,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest",
      "Lake"
    ],
    "description": "A short loop along a wooded ridge in Windsor’s town park beside Lake Runnemede.",
    "terrain": "Woodland footpath with a brief climb to the ridge. One public parking area on County Road; dogs allowed under town rules.",
    "source": "https://hikene.com/peaks/vt/runnemede"
  },
  {
    "id": "ct-tarrywile-park",
    "name": "Tarrywile Park",
    "routeName": "Parks and Back Pond Hike",
    "place": "Danbury, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Tarrywile Park & Mansion entrance parking",
    "trailhead": [
      41.3807,
      -73.45371
    ],
    "distance": 2.82,
    "gain": 515,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake",
      "Forest"
    ],
    "description": "A loop from the Tarrywile mansion out past the ponds and wooded hillsides of Danbury's big town park.",
    "terrain": "Rolling woodland and field paths with a few steady climbs. Dogs allowed on leash.",
    "source": "https://hikene.com/peaks/ct/tarrywile-park"
  },
  {
    "id": "ma-blackstone-lookout-rock",
    "name": "Blackstone River and Canal Heritage State Park",
    "routeName": "King Philip Trail to Lookout Rock",
    "place": "Uxbridge, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Rice City Pond parking, Hartford Avenue East",
    "trailhead": [
      42.09951,
      -71.61922
    ],
    "point": [
      42.11413,
      -71.62133
    ],
    "pointName": "Lookout Rock",
    "distance": 2.8,
    "gain": 225,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "Winds through woods beside the Blackstone wetlands, then climbs to Lookout Rock above the river valley.",
    "terrain": "Undulating woodland path with a steeper finish to the rock. Dogs on a lead of 10 ft or less.",
    "source": "https://hikene.com/peaks/ma/blackstone-river-and-canal-heritage-state-park"
  },
  {
    "id": "vt-putney-mountain",
    "name": "Putney Mountain",
    "routeName": "Main Trail (Putney Town Forest)",
    "place": "Putney, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Putney Mountain Trailhead, Putney Mountain Road",
    "trailhead": [
      42.99651,
      -72.59873
    ],
    "point": [
      43.00387,
      -72.59562
    ],
    "pointName": "Putney Mountain",
    "distance": 1.11,
    "gain": 180,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A gentle ridge walk from the crest of Putney Mountain Road to the top of Putney Mountain.",
    "terrain": "Easy woodland path with little climbing. No fires, camping or drones; the trail is kept up by the Putney Mountain Association.",
    "source": "https://hikene.com/peaks/vt/putney-town-forest"
  },
  {
    "id": "ct-saugatuck-falls-natural-area",
    "name": "Saugatuck Falls Natural Area",
    "routeName": "Falls Trail",
    "place": "Redding, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "John Read Middle School parking lot",
    "trailhead": [
      41.30515,
      -73.40243
    ],
    "distance": 1.66,
    "gain": 170,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River",
      "Forest"
    ],
    "description": "An out-and-back on the Falls Trail through town open space along the Saugatuck River valley.",
    "terrain": "Easy woodland path from the middle school lot. Dogs on leash at all times; permit bow hunting runs mid-September to the end of January.",
    "source": "https://hikene.com/peaks/ct/saugatuck-falls-natural-area"
  },
  {
    "id": "vt-hogback-mountain",
    "name": "Hogback Mountain Conservation Area",
    "routeName": "Tower Trail",
    "place": "Marlboro, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Large parking lot on the north side of Route 9",
    "trailhead": [
      42.85385,
      -72.79621
    ],
    "point": [
      42.85078,
      -72.80318
    ],
    "pointName": "Top of the Tower Trail",
    "distance": 1.27,
    "gain": 240,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "A short climb on the Tower Trail to the high point of the Hogback Mountain Conservation Area.",
    "terrain": "Forest trail with a steady, modest climb. Free; dogs must be under control, with leashes strongly encouraged.",
    "source": "https://hikene.com/peaks/vt/marlboro-town-forest"
  },
  {
    "id": "vt-retreat-farm",
    "name": "Retreat Farm",
    "routeName": "Ice Pond and Morningside loop",
    "place": "Brattleboro, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Retreat Farm main entrance",
    "trailhead": [
      42.86415,
      -72.56784
    ],
    "distance": 1.68,
    "gain": 297,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "A loop on the Retreat Trails from the farm past the historic Ice Pond and through hillside woods.",
    "terrain": "Woodland paths with a couple of short climbs. Free, open dawn to dusk every day; dogs must be leashed and kept away from the farm animals.",
    "source": "https://hikene.com/peaks/vt/retreat-farm"
  },
  {
    "id": "regional-old-speck-mountain",
    "name": "Old Speck Mountain",
    "routeName": "Old Speck Trail",
    "place": "Mahoosuc Range, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Grafton Notch State Park Trailhead",
    "trailhead": [
      44.5898513793945,
      -70.947639465332
    ],
    "point": [
      44.5709,
      -70.9542
    ],
    "pointName": "Old Speck Mountain",
    "summitElevation": 4180,
    "distance": 7.6,
    "gain": 2912,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Old Speck Mountain via Old Speck Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/me/old-speck-mountain#routes",
    "locationSource": "https://www.mainetrailfinder.com/trails/trail/grafton-notch-state-park-old-speck-mountain-and-eyebrow-loop",
    "photoAlt": "Grafton Notch from Old Speck",
    "photoCredit": "Jessica Casey",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Grafton_Notch_from_Old_Speck.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-mount-agamenticus",
    "name": "Mount Agamenticus",
    "routeName": "The BIG A",
    "place": "York County coastal hills, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Mount A summit parking (west)",
    "trailhead": [
      43.22303,
      -70.69304
    ],
    "point": [
      43.223427,
      -70.6920097
    ],
    "pointName": "Mount Agamenticus",
    "summitElevation": 692,
    "distance": 0.8,
    "gain": 51,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Mount Agamenticus via The BIG A.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/me/mount-agamenticus#routes",
    "locationSource": "https://hikene.com/peaks/me/mount-agamenticus#trailheads",
    "photoAlt": "Mount Agamenticus summit gallery",
    "photoCredit": "Derek Howes / HikeNE",
    "photoSource": "https://hikene.com/peaks/me/mount-agamenticus#photos",
    "photoExternal": true
  },
  {
    "id": "regional-mount-katahdin-hamlin-peak",
    "name": "Hamlin Peak",
    "routeName": "Chimney Pond + Hamlin Ridge Trail",
    "place": "Longfellow Mountains, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Roaring Brook Campground Parking",
    "trailhead": [
      45.9191958614032,
      -68.8571067296556
    ],
    "point": [
      45.9241924,
      -68.9275774
    ],
    "pointName": "Hamlin Peak",
    "summitElevation": 4756,
    "distance": 8.3,
    "gain": 3318,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Hamlin Peak via Chimney Pond + Hamlin Ridge Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/me/mount-katahdin-hamlin-peak#routes",
    "locationSource": "https://www.mainetrailfinder.com/trails/trail/katahdin-east-side-trails",
    "photoAlt": "Knife Edge from Hamlin Summit",
    "photoCredit": "Famartin",
    "photoSource": "https://commons.wikimedia.org/wiki/File:2017-07-26_14_52_07_View_south_towards_Mount_Katahdin%27s_Baxter_Peak_and_South_Peak_along_the_Knife_Edge_from_the_summit_of_Hamlin_Peak_in_Baxter_State_Park,_Piscataquis_County,_Maine.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-lincoln-peak-vt",
    "name": "Lincoln Peak",
    "routeName": "Long Trail from Lincoln Gap",
    "place": "Green Mountains, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Lincoln Gap Long Trail Parking",
    "trailhead": [
      44.0948675,
      -72.928243
    ],
    "point": [
      44.1269743,
      -72.9279397
    ],
    "pointName": "Lincoln Peak",
    "summitElevation": 3975,
    "distance": 6.8,
    "gain": 2121,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Lincoln Peak via Long Trail from Lincoln Gap.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/vt/lincoln-peak-vt#routes",
    "locationSource": "https://www.openstreetmap.org/node/204187593",
    "photoAlt": "Killington and Pico from Lincoln Peak at Sugarbush",
    "photoCredit": "bill-now",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Killington_and_Pico_from_Lincoln_Peak_at_Sugarbush_-_panoramio.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-mount-abraham-vermont",
    "name": "Mount Abraham",
    "routeName": "Long Trail from Lincoln Gap",
    "place": "Green Mountains, VT",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Lincoln Gap Long Trail Parking",
    "trailhead": [
      44.0948675,
      -72.928243
    ],
    "point": [
      44.1203,
      -72.9361
    ],
    "pointName": "Mount Abraham",
    "summitElevation": 4006,
    "distance": 5.2,
    "gain": 1640,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Mount Abraham via Long Trail from Lincoln Gap.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/vt/mount-abraham-vermont#routes",
    "locationSource": "https://www.openstreetmap.org/node/204187593",
    "photoAlt": "Mount Ellen seen from Mount Abraham",
    "photoCredit": "Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mt_Ellen_Vermont_seen_from_Mt_Abraham.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-saddleback-the-horn",
    "name": "Saddleback: The Horn",
    "routeName": "Appalachian Trail (Rt 4)",
    "place": "Longfellow Mountains, ME",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Route 4 AT Trailhead (Piazza Rock)",
    "trailhead": [
      44.8867950439453,
      -70.5407562255859
    ],
    "point": [
      44.9510745,
      -70.4874886
    ],
    "pointName": "Saddleback: The Horn",
    "summitElevation": 4041,
    "distance": 13.1,
    "gain": 3990,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Saddleback: The Horn via Appalachian Trail (Rt 4).",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/me/saddleback-the-horn#routes",
    "locationSource": "https://www.mainetrailfinder.com/trails/trail/appalachian-trail-piazza-rock/1000",
    "photoAlt": "Saddleback Mountain from The Horn",
    "photoCredit": "Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Saddleback_Mountain_from_the_Horn.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-mount-holyoke",
    "name": "Mount Holyoke",
    "routeName": "Halfway House Trail",
    "place": "Metacomet Ridge (Holyoke Range), MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Hockanum Road parking",
    "trailhead": [
      42.30983,
      -72.58442
    ],
    "point": [
      42.300918,
      -72.586932
    ],
    "pointName": "Mount Holyoke",
    "summitElevation": 953,
    "distance": 1.87,
    "gain": 424,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Mount Holyoke via Halfway House Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-holyoke#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-holyoke#trailheads",
    "photoAlt": "The Summit House at Skinner State Park, Hadley MA",
    "photoCredit": "John Phelan",
    "photoSource": "https://commons.wikimedia.org/wiki/File:The_Summit_House_at_Skinner_State_Park,_Hadley_MA.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-mount-sugarloaf-ma",
    "name": "Mount Sugarloaf",
    "routeName": "The View of the Valley",
    "place": "Pocumtuck Range, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Sugarloaf Street parking area, South Deerfield",
    "trailhead": [
      42.46815,
      -72.5953
    ],
    "point": [
      42.470649,
      -72.5919236
    ],
    "pointName": "Mount Sugarloaf",
    "summitElevation": 651,
    "distance": 1.4,
    "gain": 474,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Mount Sugarloaf via The View of the Valley.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-sugarloaf-ma#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-sugarloaf-ma#trailheads",
    "photoAlt": "View from Mt Sugarloaf, Sunderland, MA",
    "photoCredit": "Snowfly",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_Mt_Sugarloaf,_Sunderland,_MA.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-mount-nonotuck",
    "name": "Mount Nonotuck",
    "routeName": "Eyrie House Ruins Tour",
    "place": "Metacomet Ridge (Mount Tom Range), MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Mount Tom Visitor Center (stone house)",
    "trailhead": [
      42.26746,
      -72.63641
    ],
    "point": [
      42.280253,
      -72.61993
    ],
    "pointName": "Mount Nonotuck",
    "summitElevation": 832,
    "distance": 3.03,
    "gain": 430,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Mount Nonotuck via Eyrie House Ruins Tour.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-nonotuck#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-nonotuck#trailheads",
    "photoAlt": "Eyrie House ruins",
    "photoCredit": "TK905",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Eyrie_house_ruins_-_panoramio.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-sleeping-giant",
    "name": "Sleeping Giant",
    "routeName": "Tower Trail",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Sleeping Giant State Park main lot",
    "trailhead": [
      41.42133,
      -72.89844
    ],
    "point": [
      41.43082,
      -72.89053
    ],
    "pointName": "Sleeping Giant",
    "summitElevation": 739,
    "distance": 3,
    "gain": 632,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Sleeping Giant via Tower Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/sleeping-giant#routes",
    "locationSource": "https://hikene.com/peaks/ct/sleeping-giant#trailheads",
    "photoAlt": "Mount Carmel summit tower",
    "photoCredit": "StAkAr Karnak",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Gianttower.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-talcott-mountain",
    "name": "Talcott Mountain",
    "routeName": "The Tower Trail",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Talcott Mountain State Park main lot (1 Summit Ridge Drive, off Rt 185)",
    "trailhead": [
      41.83928,
      -72.79203
    ],
    "point": [
      41.82588,
      -72.7985
    ],
    "pointName": "Talcott Mountain",
    "summitElevation": 950,
    "distance": 2.5,
    "gain": 463,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Talcott Mountain via The Tower Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/talcott-mountain#routes",
    "locationSource": "https://hikene.com/peaks/ct/talcott-mountain#trailheads",
    "photoAlt": "Hartford from Heublein Tower",
    "photoCredit": "Ragesoss",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Hartford_seen_from_Heublein_Tower.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-east-rock",
    "name": "East Rock",
    "routeName": "Giant Steps Trail to East Rock from Rice Field",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Rice Field parking, end of Orange Street, East Rock Park, New Haven CT",
    "trailhead": [
      41.3251,
      -72.90908
    ],
    "point": [
      41.3273109,
      -72.904545
    ],
    "pointName": "East Rock",
    "summitElevation": 362,
    "distance": 1.2,
    "gain": 396,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Metacomet Ridge, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/east-rock#routes",
    "locationSource": "https://hikene.com/peaks/ct/east-rock#trailheads",
    "photoAlt": "Soldiers and Sailors Monument, East Rock",
    "photoCredit": "PFDR Mike",
    "photoSource": "https://commons.wikimedia.org/wiki/File:New_Haven_Soldiers_and_Sailors_Monument.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-black-rock",
    "name": "Black Rock",
    "routeName": "Black Rock Loop",
    "place": "Naugatuck Valley, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Black Rock State Park main parking",
    "trailhead": [
      41.65386,
      -73.09784
    ],
    "point": [
      41.6516486,
      -73.1049165
    ],
    "pointName": "Black Rock",
    "summitElevation": 788,
    "distance": 1.6,
    "gain": 407,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Naugatuck Valley, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/black-rock#routes",
    "locationSource": "https://hikene.com/peaks/ct/black-rock#trailheads",
    "photoAlt": "Mattatuck Trail summit view",
    "photoCredit": "Morrowlong",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Black_Rock_State_Park_Black_Rock_Scenic_View_Looking_North_off_Mattatuck_Trail.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-haystack-mountain-ct",
    "name": "Haystack Mountain",
    "routeName": "Trail to the top",
    "place": "Litchfield Hills, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Upper lot at top of Stoeckel Drive (summer)",
    "trailhead": [
      42.00357,
      -73.20945
    ],
    "point": [
      42.0048158,
      -73.2084467
    ],
    "pointName": "Haystack Mountain",
    "summitElevation": 1680,
    "distance": 0.82,
    "gain": 229,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Haystack Mountain via Trail to the top.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/haystack-mountain-ct#routes",
    "locationSource": "https://hikene.com/peaks/ct/haystack-mountain-ct#trailheads",
    "photoAlt": "Haystack Mountain summit area",
    "photoCredit": "Chris Rycroft from Madison, Wisconsin, United States",
    "photoSource": "https://commons.wikimedia.org/wiki/File%3AHaystack%20Mountain%20Tower%20%2853531157507%29.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-lantern-hill",
    "name": "Lantern Hill",
    "routeName": "Narragansett Trail to Lantern Hill",
    "place": "Southeastern Connecticut Uplands, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Lantern Hill / Narragansett Trail trailhead, Wintechog Hill Road",
    "trailhead": [
      41.46687,
      -71.94547
    ],
    "point": [
      41.4606,
      -71.94424
    ],
    "pointName": "Lantern Hill",
    "summitElevation": 495,
    "distance": 0.9,
    "gain": 303,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Southeastern Connecticut Uplands, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/lantern-hill#routes",
    "locationSource": "https://hikene.com/peaks/ct/lantern-hill#trailheads",
    "photoAlt": "View east from Lantern Hill",
    "photoCredit": "Pi.1415926535",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_east_from_Lantern_Hill,_December_2023.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-lookout-mountain-manchester",
    "name": "Lookout Mountain",
    "routeName": "Carriage Path to Lookout Mountain from the Case Parklet",
    "place": "Central Connecticut Uplands, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Case Parklet, 670 Spring Street, Manchester CT",
    "trailhead": [
      41.76125,
      -72.49009
    ],
    "point": [
      41.7551999,
      -72.4856975
    ],
    "pointName": "Lookout Mountain",
    "summitElevation": 744,
    "distance": 1.1,
    "gain": 347,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Central Connecticut Uplands, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/lookout-mountain-manchester#routes",
    "locationSource": "https://hikene.com/peaks/ct/lookout-mountain-manchester#trailheads",
    "photoAlt": "Lookout Mountain summit, Case Mountain Recreational Area",
    "photoCredit": "Morrow Long",
    "photoSource": "https://www.flickr.com/photos/morrowlong/5281167764",
    "photoExternal": true
  },
  {
    "id": "regional-lions-head",
    "name": "Lion's Head",
    "routeName": "Lion's Head Trail to Appalachian Trail",
    "place": "Taconic Range, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Lion's Head Trail parking, Bunker Hill Road, Salisbury CT",
    "trailhead": [
      41.9987,
      -73.43787
    ],
    "point": [
      42.007135,
      -73.446357
    ],
    "pointName": "Lion's Head",
    "summitElevation": 1730,
    "distance": 2.1,
    "gain": 623,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Taconic Range, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/lions-head#routes",
    "locationSource": "https://hikene.com/peaks/ct/lions-head#trailheads",
    "photoAlt": "Foggy sunrise from Lion's Head",
    "photoCredit": "Juliancolton",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Foggy_view_east_from_Lion%27s_Head.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-pine-knob",
    "name": "Pine Knob",
    "routeName": "Pine Knob Loop Trail",
    "place": "Litchfield Hills, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Pine Knob Loop Trail lot on Route 7",
    "trailhead": [
      41.8332,
      -73.38365
    ],
    "point": [
      41.8426051,
      -73.3888046
    ],
    "pointName": "Pine Knob",
    "summitElevation": 1167,
    "distance": 2.5,
    "gain": 815,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Litchfield Hills, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/pine-knob#routes",
    "locationSource": "https://hikene.com/peaks/ct/pine-knob#trailheads",
    "photoAlt": "Housatonic River overlook (AT)",
    "photoCredit": "Morrowlong",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Appalachian_Trail_Pine_Knob_Loop_Trail_section_in_Housatonic_Meadows_State_Park_scenic_overlook_of_the_Housatonic_River.JPG",
    "photoExternal": true
  },
  {
    "id": "regional-pine-knob-new-milford",
    "name": "Pine Knob (New Milford)",
    "routeName": "Housatonic Range Trail to Pine Knob from Route 37",
    "place": "Housatonic Range, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Housatonic Range Trail parking, Candlewood Mountain Road and Route 37, New Milford CT",
    "trailhead": [
      41.59605,
      -73.45917
    ],
    "point": [
      41.587973,
      -73.456182
    ],
    "pointName": "Pine Knob (New Milford)",
    "summitElevation": 711,
    "distance": 1.4,
    "gain": 397,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Pine Knob (New Milford) via Housatonic Range Trail to Pine Knob from Route 37.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/pine-knob-new-milford#routes",
    "locationSource": "https://hikene.com/peaks/ct/pine-knob-new-milford#trailheads",
    "photoAlt": "River valley from Pine Knob summit",
    "photoCredit": "H. Morrow Long",
    "photoSource": "https://commons.wikimedia.org/wiki/File:CFPAHousatonicRangeTrailRiverValleyView1.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-pinnacle-rock",
    "name": "Pinnacle Rock",
    "routeName": "Metacomet Trail from Colt Highway to Pinnacle Rock",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Metacomet Trail / Rattlesnake Mountain parking lot on Colt Highway (Route 6), Farmington",
    "trailhead": [
      41.70866,
      -72.82933
    ],
    "point": [
      41.690397,
      -72.83279
    ],
    "pointName": "Pinnacle Rock",
    "summitElevation": 606,
    "distance": 4.3,
    "gain": 1006,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Metacomet Ridge, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/pinnacle-rock#routes",
    "locationSource": "https://hikene.com/peaks/ct/pinnacle-rock#trailheads",
    "photoAlt": "View from Pinnacle Rock",
    "photoCredit": "Paul Gagnon",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Ct_pinnacle.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-short-mountain",
    "name": "Short Mountain",
    "routeName": "Sam DiPietro Grove connector to Metacomet Trail",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Timberlin Park main paved lot (pavilion area), Berlin CT",
    "trailhead": [
      41.60522,
      -72.81455
    ],
    "point": [
      41.602657,
      -72.824724
    ],
    "pointName": "Short Mountain",
    "summitElevation": 525,
    "distance": 2.35,
    "gain": 419,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Short Mountain via Sam DiPietro Grove connector to Metacomet Trail.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/short-mountain#routes",
    "locationSource": "https://hikene.com/peaks/ct/short-mountain#trailheads",
    "photoAlt": "The Hanging Hills from Short Mountain",
    "photoCredit": "Paul Gagnon",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Short_mtn.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-soapstone-mountain",
    "name": "Soapstone Mountain",
    "routeName": "Shenipsit Trail to the Soapstone Mountain tower",
    "place": "Eastern Connecticut Highlands, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Soapstone Mountain base parking, Gulf Road (near 263 Gulf Rd)",
    "trailhead": [
      41.96158,
      -72.40858
    ],
    "point": [
      41.9589497,
      -72.4128692
    ],
    "pointName": "Soapstone Mountain",
    "summitElevation": 1075,
    "distance": 1,
    "gain": 346,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Summit hike in Eastern Connecticut Highlands, CT.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/soapstone-mountain#routes",
    "locationSource": "https://hikene.com/peaks/ct/soapstone-mountain#trailheads",
    "photoAlt": "View from the summit lookout tower",
    "photoCredit": "Morrowlong",
    "photoSource": "https://commons.wikimedia.org/wiki/File:View_from_Soapstone_Mountain_summit_lookout_tower_in_Connecticut%27s_Shenipsit_State_Forest..JPG",
    "photoExternal": true
  },
  {
    "id": "regional-west-peak-hanging-hills",
    "name": "West Peak (Hanging Hills)",
    "routeName": "West Peak",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Hubbard Park parking by the Spring House",
    "trailhead": [
      41.54954,
      -72.8318
    ],
    "point": [
      41.562293,
      -72.844036
    ],
    "pointName": "West Peak (Hanging Hills)",
    "summitElevation": 1024,
    "distance": 4.66,
    "gain": 845,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to West Peak (Hanging Hills) via West Peak.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/west-peak-hanging-hills#routes",
    "locationSource": "https://hikene.com/peaks/ct/west-peak-hanging-hills#trailheads",
    "photoAlt": "View east from West Peak",
    "photoCredit": "Mikebeckbeck",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Westpeak04.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-east-peak-hanging-hills",
    "name": "East Peak (Hanging Hills)",
    "routeName": "East Peak/Castle Craig",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Hubbard Park hiker's parking lot (Mirror Lake Drive)",
    "trailhead": [
      41.55044,
      -72.83538
    ],
    "point": [
      41.5570423,
      -72.8362111
    ],
    "pointName": "East Peak (Hanging Hills)",
    "summitElevation": 976,
    "distance": 3.81,
    "gain": 1166,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to East Peak (Hanging Hills) via East Peak/Castle Craig.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/east-peak-hanging-hills#routes",
    "locationSource": "https://hikene.com/peaks/ct/east-peak-hanging-hills#trailheads",
    "photoAlt": "Castle Craig",
    "photoCredit": "Hallettx",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Castle_Craig_Meriden_CT.jpg",
    "photoExternal": true
  },
  {
    "id": "regional-peak-mountain",
    "name": "Peak Mountain",
    "routeName": "Metacomet Trail via Old Newgate Prison",
    "place": "Metacomet Ridge, CT",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Metacomet Trail (NET) trailhead at Newgate Road, just off CT-20",
    "trailhead": [
      41.94729,
      -72.74001
    ],
    "point": [
      41.9589862,
      -72.7388287
    ],
    "pointName": "Peak Mountain",
    "summitElevation": 621,
    "distance": 3.7,
    "gain": 543,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Hike to Peak Mountain via Metacomet Trail via Old Newgate Prison.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ct/peak-mountain#routes",
    "locationSource": "https://hikene.com/peaks/ct/peak-mountain#trailheads",
    "photoAlt": "Old Newgate Prison as seen from Peak Mountain",
    "photoCredit": "Paul Gagnon",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Peakedmountain_newgateview.jpg",
    "photoExternal": true
  },
  {
    "id": "nh-mount-webster-and-mount-jackson",
    "name": "Mount Webster and Mount Jackson",
    "routeName": "Webster–Jackson and Webster Cliff trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Webster–Jackson trailhead, Route 302",
    "trailhead": [
      44.214436,
      -71.407739
    ],
    "summitElevation": 4052,
    "distance": 6.5,
    "gain": 2550,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Webster–Jackson and Webster Cliff trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mts.+Webster+and+Jackson",
    "photoAlt": "The view up the Presidential Range",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mts.+Webster+and+Jackson&pic=18",
    "photoExternal": true
  },
  {
    "id": "nh-shelburne-moriah-mountain",
    "name": "Shelburne Moriah Mountain",
    "routeName": "Rattle River and Kenduskeag trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Rattle River trailhead",
    "trailhead": [
      44.4008663,
      -71.1095173
    ],
    "summitElevation": 3743,
    "distance": 11.4,
    "gain": 3100,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Rattle River and Kenduskeag trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Shelburne+Moriah+Mountain",
    "photoAlt": "Looking northeast to the rugged Mahoosuc Range from the best view ledge",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Shelburne+Moriah+Mountain&pic=18",
    "photoExternal": true
  },
  {
    "id": "nh-sugarloaf-mountain-nash-stream",
    "name": "Sugarloaf Mountain (Nash Stream)",
    "routeName": "Sugarloaf Mountain Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Nash Stream Road trailhead",
    "trailhead": [
      44.70421,
      -71.436648
    ],
    "summitElevation": 3702,
    "distance": 4.2,
    "gain": 2200,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Sugarloaf Mountain Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Sugarloaf+Mountain",
    "photoAlt": "Looking south from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Sugarloaf+Mountain&pic=3",
    "photoExternal": true
  },
  {
    "id": "nh-north-and-south-baldface",
    "name": "North and South Baldface",
    "routeName": "Baldface Circle Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Baldface Circle trailhead, Route 113",
    "trailhead": [
      44.2381436,
      -71.0160656
    ],
    "summitElevation": 3597,
    "distance": 9.9,
    "gain": 3600,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Visit both summits along this route.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=The+Baldfaces",
    "photoAlt": "Looking over the Wild River Wilderness",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=The+Baldfaces&pic=15",
    "photoExternal": true
  },
  {
    "id": "nh-cherry-mountain",
    "name": "Cherry Mountain",
    "routeName": "Owl’s Head Trail and Cohos Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Owl’s Head trailhead, Route 115",
    "trailhead": [
      44.360459,
      -71.4878809
    ],
    "summitElevation": 3556,
    "distance": 6.4,
    "gain": 2650,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Owl’s Head Trail and Cohos Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Cherry+Mountain",
    "photoAlt": "The summit of Mt. Martha",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Cherry+Mountain&pic=9",
    "photoExternal": true
  },
  {
    "id": "nh-mount-avalon",
    "name": "Mount Avalon",
    "routeName": "Avalon Trail and summit spur",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Crawford Depot",
    "trailhead": [
      44.2178776,
      -71.4112937
    ],
    "summitElevation": 3459,
    "distance": 3.7,
    "gain": 1550,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Avalon Trail and summit spur to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Avalon",
    "photoAlt": "Mt. Washington, as seen from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Avalon&pic=4",
    "photoExternal": true
  },
  {
    "id": "nh-north-percy-peak",
    "name": "North Percy Peak",
    "routeName": "Percy Peaks Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Percy Peaks trailhead, Nash Stream Road",
    "trailhead": [
      44.70421,
      -71.436648
    ],
    "summitElevation": 3415,
    "distance": 4.4,
    "gain": 2200,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Percy Peaks Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=North+Percy+Peak",
    "photoAlt": "The view to the north looks out over Nash Stream Forest.",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=North+Percy+Peak&pic=6",
    "photoExternal": true
  },
  {
    "id": "nh-magalloway-mountain",
    "name": "Magalloway Mountain",
    "routeName": "Bobcat and Coot trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Magalloway Road trailhead",
    "trailhead": [
      45.0694101,
      -71.1720783
    ],
    "summitElevation": 3385,
    "distance": 1.9,
    "gain": 900,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Bobcat and Coot trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Magalloway+Mountain",
    "photoAlt": "The view of Diamond Ridge and Stub Hill from the fire tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Magalloway+Mountain&pic=5",
    "photoExternal": true
  },
  {
    "id": "nh-north-and-south-doublehead",
    "name": "North and South Doublehead",
    "routeName": "Doublehead Ski Trail and Old Path",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Doublehead Ski Trail parking area",
    "trailhead": [
      44.1615238,
      -71.1507882
    ],
    "summitElevation": 3051,
    "distance": 3.6,
    "gain": 1850,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Visit both summits along this route.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Doublehead+Mountain",
    "photoAlt": "Looking east toward Mountain Pond and Maine from North Doublehead",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Doublehead+Mountain&pic=4",
    "photoExternal": true
  },
  {
    "id": "nh-eastman-mountain",
    "name": "Eastman Mountain",
    "routeName": "Baldface Circle, Slippery Brook and Eastman Mountain trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Baldface Circle trailhead, Route 113",
    "trailhead": [
      44.2381436,
      -71.0160656
    ],
    "summitElevation": 2938,
    "distance": 8.4,
    "gain": 2660,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Baldface Circle, Slippery Brook and Eastman Mountain trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Eastman+Mountain",
    "photoAlt": "Looking over to South Baldface from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Eastman+Mountain&pic=12",
    "photoExternal": true
  },
  {
    "id": "nh-stinson-mountain",
    "name": "Stinson Mountain",
    "routeName": "Stinson Mountain Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Stinson Mountain trailhead",
    "trailhead": [
      43.8491696,
      -71.8012789
    ],
    "summitElevation": 2890,
    "distance": 3.6,
    "gain": 1400,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Stinson Mountain Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Stinson+Mountain",
    "photoAlt": "The view from the top",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Stinson+Mountain&pic=3",
    "photoExternal": true
  },
  {
    "id": "nh-mount-israel",
    "name": "Mount Israel",
    "routeName": "Wentworth Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Mead Base trailhead",
    "trailhead": [
      43.8289167,
      -71.4839902
    ],
    "summitElevation": 2636,
    "distance": 4.5,
    "gain": 1890,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Wentworth Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Israel",
    "photoAlt": "Looking west from the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Israel&pic=7",
    "photoExternal": true
  },
  {
    "id": "nh-middle-and-north-sugarloaf",
    "name": "Middle and North Sugarloaf",
    "routeName": "Sugarloaf Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Sugarloaf trailhead, Zealand Road",
    "trailhead": [
      44.254826,
      -71.503988
    ],
    "summitElevation": 2537,
    "distance": 3.4,
    "gain": 1170,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Sugarloaf Trail to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Middle+and+North+Sugarloaf+Mountains",
    "photoAlt": "Looking at Middle Sugarloaf from North Sugarloaf",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Middle+and+North+Sugarloaf+Mountains&pic=4",
    "photoExternal": true
  },
  {
    "id": "nh-mount-morgan-and-mount-percival",
    "name": "Mount Morgan and Mount Percival",
    "routeName": "Mount Morgan, Crawford–Ridgepole and Mount Percival trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Mount Percival trailhead, Route 113",
    "trailhead": [
      43.7923017,
      -71.5445795
    ],
    "summitElevation": 2212,
    "distance": 5.5,
    "gain": 1500,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Mount Morgan, Crawford–Ridgepole and Mount Percival trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mts.+Morgan+and+Percival",
    "photoAlt": "The view from Mt. Percival",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mts.+Morgan+and+Percival&pic=10",
    "photoExternal": true
  },
  {
    "id": "nh-mount-adams-and-mount-madison",
    "name": "Mount Adams and Mount Madison",
    "routeName": "King Ravine ascent and Watson Path descent",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Appalachia trailhead, Route 2",
    "trailhead": [
      44.3715828,
      -71.2887873
    ],
    "summitElevation": 5797,
    "distance": 10.3,
    "gain": 5100,
    "difficulty": "Hard",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow King Ravine ascent and Watson Path descent to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mts.+Adams+and+Madison",
    "photoAlt": "The view to the northeast from Mt. Madison",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mts.+Adams+and+Madison&pic=19",
    "photoExternal": true
  },
  {
    "id": "nh-north-twin-and-south-twin",
    "name": "North Twin and South Twin",
    "routeName": "North Twin Trail and North Twin Spur to Twinway",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "North Twin trailhead, Haystack Road",
    "trailhead": [
      44.2379716,
      -71.5473204
    ],
    "summitElevation": 4899,
    "distance": 11.5,
    "gain": 3660,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow North Twin Trail and North Twin Spur to Twinway to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Twin+Mountain",
    "photoAlt": "The view from North Twin's east viewpoint",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Twin+Mountain&pic=8",
    "photoExternal": true
  },
  {
    "id": "nh-mount-hancock-and-south-hancock",
    "name": "Mount Hancock and South Hancock",
    "routeName": "Hancock Notch, Cedar Brook and Hancock Loop trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Hancock Overlook trailhead",
    "trailhead": [
      44.0408638,
      -71.5235745
    ],
    "summitElevation": 4398,
    "distance": 9.8,
    "gain": 2700,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Hancock Notch, Cedar Brook and Hancock Loop trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Hancock",
    "photoAlt": "The view from South Hancock",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Hancock&pic=17",
    "photoExternal": true
  },
  {
    "id": "nh-north-and-south-kinsman",
    "name": "North and South Kinsman",
    "routeName": "Lonesome Lake, Fishin’ Jimmy and Kinsman Ridge trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Lafayette Place hiker parking",
    "trailhead": [
      44.143083,
      -71.682687
    ],
    "summitElevation": 4356,
    "distance": 10.2,
    "gain": 3600,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Visit both summits along this route.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=The+Kinsmans",
    "photoAlt": "The view to the southwest from South Kinsman",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=The+Kinsmans&pic=15",
    "photoExternal": true
  },
  {
    "id": "nh-mount-tom-and-mount-field",
    "name": "Mount Tom and Mount Field",
    "routeName": "Avalon, A–Z and Willey Range trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Crawford Depot",
    "trailhead": [
      44.2178776,
      -71.4112937
    ],
    "summitElevation": 4326,
    "distance": 7.4,
    "gain": 2950,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Avalon, A–Z and Willey Range trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mts.+Tom+and+Field",
    "photoAlt": "Looking over the trees at Mt. Field from Mt. Tom's southern viewpoint",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mts.+Tom+and+Field&pic=8",
    "photoExternal": true
  },
  {
    "id": "nh-bondcliff",
    "name": "Bondcliff",
    "routeName": "Lincoln Woods and Bondcliff trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Lincoln Woods trailhead",
    "trailhead": [
      44.0640049,
      -71.5875363
    ],
    "summitElevation": 4263,
    "distance": 18.6,
    "gain": 3320,
    "difficulty": "Hard",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Lincoln Woods and Bondcliff trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Bondcliff",
    "photoAlt": "Looking back at the cliffs from just past the summit",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Bondcliff&pic=17",
    "photoExternal": true
  },
  {
    "id": "nh-mount-tripyramid",
    "name": "Mount Tripyramid",
    "routeName": "Livermore and Mount Tripyramid trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Livermore trailhead",
    "trailhead": [
      43.9659042,
      -71.5137444
    ],
    "summitElevation": 4160,
    "distance": 11.2,
    "gain": 3000,
    "difficulty": "Hard",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Livermore and Mount Tripyramid trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Mt.+Tripyramid",
    "photoAlt": "The view from the summit of Middle Tripyramid",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Mt.+Tripyramid&pic=21",
    "photoExternal": true
  },
  {
    "id": "nh-artist-s-bluff-and-bald-mountain",
    "name": "Artist’s Bluff and Bald Mountain",
    "routeName": "Veterans Trail and Artist’s Bluff Loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Echo Lake parking, Route 18",
    "trailhead": [
      44.1778404,
      -71.6965158
    ],
    "summitElevation": 2347,
    "distance": 1.8,
    "gain": 580,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Veterans Trail and Artist’s Bluff Loop to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Artist%27s+Bluff+and+Bald+Mountain",
    "photoAlt": "Looking over Echo Lake from Artist's Bluff",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Artist%27s+Bluff+and+Bald+Mountain&pic=1",
    "photoExternal": true
  },
  {
    "id": "nh-red-hill",
    "name": "Red Hill",
    "routeName": "Red Hill and Cabin trails",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Red Hill trailhead",
    "trailhead": [
      43.7382981,
      -71.4601653
    ],
    "summitElevation": 2031,
    "distance": 3.8,
    "gain": 1350,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Red Hill and Cabin trails to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Red+Hill",
    "photoAlt": "Looking at the Sandwich Range from the tower",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Red+Hill&pic=9",
    "photoExternal": true
  },
  {
    "id": "nh-black-cap",
    "name": "Black Cap",
    "routeName": "Black Cap Trail and Black Cap Spur",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Hurricane Mountain Road trailhead",
    "trailhead": [
      44.068473,
      -71.071816
    ],
    "summitElevation": 2370,
    "distance": 2.5,
    "gain": 670,
    "difficulty": "Medium",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "Follow Black Cap Trail and Black Cap Spur to reach the summit area.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://www.nhfamilyhikes.com/hikes.php?hike=Black+Cap",
    "photoAlt": "The summit of Black Cap and the engraved boulder",
    "photoCredit": "NH Family Hikes",
    "photoSource": "https://www.nhfamilyhikes.com/picgen.php?hike=Black+Cap&pic=6",
    "photoExternal": true
  },
  {
    "id": "diamond-hill",
    "name": "Diamond Hill",
    "routeName": "Warner Trail",
    "place": "Cumberland, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Diamond Hill Park, 4097 Diamond Hill Road, Cumberland RI 02864",
    "trailhead": [
      42.00206,
      -71.41751
    ],
    "point": [
      42.000136,
      -71.413601
    ],
    "pointName": "Diamond Hill",
    "summitElevation": 481,
    "distance": 2.07,
    "gain": 421,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb the former ski hill to its rocky crest.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ri/diamond-hill#routes",
    "locationSource": "https://hikene.com/peaks/ri/diamond-hill#trailheads",
    "photoAlt": "The old ski-lift footing at the summit.",
    "photoCredit": "New England Lost Ski Areas Project",
    "photoSource": "https://www.nelsap.org/ri/diamonddoublecement.jpg",
    "photoExternal": true
  },
  {
    "id": "neutaconkanut-hill",
    "name": "Neutaconkanut Hill",
    "routeName": "Neutaconkanut Hill Park Loop",
    "place": "Providence, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Plainfield Street park entrance",
    "trailhead": [
      41.81362,
      -71.46292
    ],
    "point": [
      41.81358,
      -71.4658
    ],
    "pointName": "Neutaconkanut Hill hilltop meadow",
    "summitElevation": 296,
    "highPointLabel": "Hill elevation",
    "distance": 1.7,
    "gain": 381,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "Explore wooded slopes and the hilltop meadow overlooking Providence.",
    "terrain": "Rock steps and uneven paths lead to the upper meadow.",
    "source": "https://theoutdoorsapp.com/trails/neutaconkanut-hill-park-loop",
    "locationSource": "https://exploreri.org/gSiteReport2.php?siteID=80",
    "summitSource": "https://www.providenceri.gov/parks/neutaconkanut-hill-and-park/",
    "photoAlt": "View towards Providence from Neutaconkanut Hill.",
    "photoCredit": "Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Looking_toward_Providence_from_Neutaconkanut_Hill.jpg",
    "photoExternal": true
  },
  {
    "id": "clay-head-preserve",
    "name": "Clay Head Bluffs",
    "routeName": "Clay Head Trail",
    "place": "Block Island, RI",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Clay Head Preserve trailhead, Clayhead Trail, New Shoreham RI 02807",
    "trailhead": [
      41.2089,
      -71.56318
    ],
    "point": [
      41.216186,
      -71.557423
    ],
    "pointName": "Clay Head Bluffs",
    "summitElevation": 116,
    "distance": 4.31,
    "gain": 345,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "Follow the coastal path to the overlooks above the Atlantic.",
    "terrain": "Stay on the marked trail and back from the fragile cliff edge.",
    "source": "https://hikene.com/peaks/ri/clay-head-preserve#routes",
    "locationSource": "https://hikene.com/peaks/ri/clay-head-preserve#trailheads",
    "photoAlt": "View from the Clay Head Trail bluff.",
    "photoCredit": "New England Wanderlust",
    "photoSource": "https://i0.wp.com/newenglandwanderlust.com/wp-content/uploads_historical/2026/06/things-to-do-block-island-11.jpg?resize=1024%2C683&ssl=1",
    "photoExternal": true,
    "highPointLabel": "Bluff high point"
  },
  {
    "id": "great-blue-hill",
    "name": "Great Blue Hill",
    "routeName": "Red Dot Trail",
    "place": "Blue Hills Reservation, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Trailside Museum SOUTH Lot, 1904 Canton Ave",
    "trailhead": [
      42.218,
      -71.11901
    ],
    "point": [
      42.2118452,
      -71.1141554
    ],
    "pointName": "Great Blue Hill",
    "summitElevation": 635,
    "distance": 1.32,
    "gain": 371,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb from the Trailside Museum to the summit observatory.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/great-blue-hill#routes",
    "locationSource": "https://hikene.com/peaks/ma/great-blue-hill#trailheads",
    "photoAlt": "Aerial photograph of the Great Blue Hill summit and observatory.",
    "photoCredit": "Blue Hill Observatory",
    "photoSource": "https://bluehill.org/trails/great-blue-hill-red-dot/",
    "photoExternal": true
  },
  {
    "id": "mount-watatic",
    "name": "Mount Watatic",
    "routeName": "Wapack Trail and Nutting Hill loop",
    "place": "Ashburnham, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Rt 119 Watatic TH",
    "trailhead": [
      42.69676,
      -71.90446
    ],
    "point": [
      42.6967538,
      -71.8925766
    ],
    "pointName": "Mount Watatic",
    "summitElevation": 1838,
    "distance": 3,
    "gain": 717,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb to the open summit and return via Nutting Hill.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-watatic#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-watatic#trailheads",
    "photoAlt": "Hikers on the summit of Mount Watatic.",
    "photoCredit": "NewtonCourt / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mount_Watatic_135814.jpg",
    "photoExternal": true
  },
  {
    "id": "mount-toby",
    "name": "Mount Toby",
    "routeName": "Robert Frost Trail and Tower Road",
    "place": "Sunderland, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Reservation Rd / Tower Rd TH",
    "trailhead": [
      42.503789,
      -72.53033
    ],
    "point": [
      42.4881435,
      -72.5375878
    ],
    "pointName": "Mount Toby",
    "summitElevation": 1269,
    "distance": 4.3,
    "gain": 943,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb through forest to the summit fire tower and descend Tower Road.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-toby#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-toby#trailheads",
    "photoAlt": "The fire tower at the summit of Mount Toby.",
    "photoCredit": "Jrclark / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mttobyfiretower.jpg",
    "photoExternal": true
  },
  {
    "id": "alander-mountain",
    "name": "Alander Mountain",
    "routeName": "Alander Mountain Trail",
    "place": "Mount Washington State Forest, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Mount Washington State Forest Headquarters",
    "trailhead": [
      42.08561,
      -73.46135
    ],
    "point": [
      42.087812,
      -73.5044049
    ],
    "pointName": "Alander Mountain",
    "summitElevation": 2250,
    "distance": 6,
    "gain": 1148,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Ascend from the state forest headquarters to the open Taconic summit.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/alander-mountain#routes",
    "locationSource": "https://hikene.com/peaks/ma/alander-mountain#trailheads",
    "photoAlt": "The view from Alander Mountain.",
    "photoCredit": "AMC Western Massachusetts",
    "photoSource": "https://www.amc-wma.org/images/adventures-alander-M8Q-8UKB-21.jpg",
    "photoExternal": true
  },
  {
    "id": "mount-norwottuck",
    "name": "Mount Norwottuck",
    "routeName": "Mount Norwottuck and Horse Caves loop",
    "place": "Mount Holyoke Range State Park, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Notch Visitor Center on Rt 116",
    "trailhead": [
      42.30511,
      -72.52812
    ],
    "point": [
      42.3053208,
      -72.5102577
    ],
    "pointName": "Mount Norwottuck",
    "summitElevation": 1106,
    "distance": 3.2,
    "gain": 844,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Cross the ridge above the Connecticut River valley and pass the Horse Caves.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/mount-norwottuck#routes",
    "locationSource": "https://hikene.com/peaks/ma/mount-norwottuck#trailheads",
    "photoAlt": "The valley from the summit of Mount Norwottuck.",
    "photoCredit": "Ericshawwhite / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mount_Norwottuck.JPG",
    "photoExternal": true
  },
  {
    "id": "pine-cobble-preserve",
    "name": "Pine Cobble",
    "routeName": "Chestnut, Pine Cobble and Class of ’98 trails",
    "place": "Williamstown, MA",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Pine Cobble Trailhead",
    "trailhead": [
      42.71611,
      -73.18526
    ],
    "point": [
      42.721323,
      -73.166679
    ],
    "pointName": "Pine Cobble",
    "summitElevation": 1885,
    "distance": 3,
    "gain": 1179,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Summit",
      "Forest"
    ],
    "description": "Climb to open quartzite ledges overlooking Williamstown and North Adams.",
    "terrain": "See the route guide for footing and access details.",
    "source": "https://hikene.com/peaks/ma/pine-cobble-preserve#routes",
    "locationSource": "https://hikene.com/peaks/ma/pine-cobble-preserve#trailheads",
    "photoAlt": "View from the Pine Cobble overlook.",
    "photoCredit": "AMC Western Massachusetts",
    "photoSource": "https://www.amc-wma.org/images/adventures-pine-cobble-preserve-FJ2-JJEC-17.jpg",
    "photoExternal": true
  },
  {
    "id": "mini-sachuest-point-national-wildlife-refuge",
    "name": "Sachuest Point National Wildlife Refuge",
    "routeName": "Ocean View Loop",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Sachuest Point National Wildlife Refuge parking, Sachuest Point Road, Middletown RI 02842",
    "trailhead": [
      41.47995,
      -71.24337
    ],
    "distance": 1.5,
    "gain": 23,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "Circle the headland above the rocky shoreline.",
    "terrain": "The main loop crosses coastal terrain. Price Neck Overlook is a separate spur.",
    "source": "https://www.fws.gov/locations/sachuest-point-national-wildlife-refuge/plan-your-visit",
    "gainSource": "https://hikene.com/peaks/ri/sachuest-point-national-wildlife-refuge#routes"
  },
  {
    "id": "mini-cumberland-monastery",
    "name": "Cumberland Monastery",
    "routeName": "Beauregard Loop",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Cumberland Monastery parking, Cumberland RI",
    "trailhead": [
      41.93423,
      -71.40597
    ],
    "distance": 1.18,
    "gain": 31,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/cumberland-monastery#routes"
  },
  {
    "id": "mini-burlingame-preserve",
    "name": "Burlingame Preserve",
    "routeName": "Burlingame Loop Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Burlingame Preserve trailhead, Nate Whipple Highway, Cumberland RI",
    "trailhead": [
      41.97767,
      -71.43615
    ],
    "distance": 1.91,
    "gain": 107,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/burlingame-preserve#routes"
  },
  {
    "id": "mini-canonchet-farm",
    "name": "Canonchet Farm",
    "routeName": "Canonchet Farm History Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Canonchet Farm West Beach parking, Anne Hoxsie Lane, Narragansett RI",
    "trailhead": [
      41.43695,
      -71.45734
    ],
    "distance": 1.3,
    "gain": 36,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/canonchet-farm#routes"
  },
  {
    "id": "mini-maxwell-mays-wildlife-refuge",
    "name": "Maxwell Mays Wildlife Refuge",
    "routeName": "White Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Maxwell Mays Wildlife Refuge parking, Victory Highway, Coventry RI 02816",
    "trailhead": [
      41.67066,
      -71.69436
    ],
    "distance": 1.58,
    "gain": 75,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/maxwell-mays-wildlife-refuge#routes"
  },
  {
    "id": "mini-grass-pond-preserve",
    "name": "Grass Pond Preserve",
    "routeName": "Yellow Loop Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Grass Pond Preserve trailhead, Wilbur Hill Road, Richmond RI",
    "trailhead": [
      41.49245,
      -71.6505
    ],
    "distance": 1.12,
    "gain": 87,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/grass-pond-preserve#routes"
  },
  {
    "id": "mini-hawkins-pond",
    "name": "Hawkins Pond",
    "routeName": "Hawkins Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Hawkins Pond parking, Putnam Pike, Glocester RI",
    "trailhead": [
      41.91717,
      -71.79277
    ],
    "distance": 1.13,
    "gain": 46,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/hawkins-pond#routes"
  },
  {
    "id": "mini-fisherville-brook-wildlife-refuge",
    "name": "Fisherville Brook Wildlife Refuge",
    "routeName": "Blue Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Fisherville Brook Wildlife Refuge parking, Pardon Joslin Road, Exeter RI 02822",
    "trailhead": [
      41.58999,
      -71.57021
    ],
    "distance": 1.16,
    "gain": 21,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/fisherville-brook-wildlife-refuge#routes"
  },
  {
    "id": "mini-fort-wildlife-refuge",
    "name": "Fort Wildlife Refuge",
    "routeName": "Blue Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Fort Wildlife Refuge parking, Providence Pike, North Smithfield RI 02896",
    "trailhead": [
      41.9609,
      -71.55281
    ],
    "distance": 1.54,
    "gain": 109,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/fort-wildlife-refuge#routes"
  },
  {
    "id": "mini-rodmans-hollow",
    "name": "Rodman's Hollow",
    "routeName": "Plover Hill Loop",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Rodman's Hollow trailhead, Cooneymus Road, New Shoreham RI 02807",
    "trailhead": [
      41.15999,
      -71.59114
    ],
    "distance": 2.23,
    "gain": 161,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/rodmans-hollow#routes"
  },
  {
    "id": "mini-stillwater-scenic-trail",
    "name": "Stillwater Scenic Trail",
    "routeName": "Stillwater Scenic Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Stillwater Scenic Trail parking, Farnum Pike, Smithfield RI",
    "trailhead": [
      41.90718,
      -71.53914
    ],
    "distance": 2.25,
    "gain": 22,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/stillwater-scenic-trail#routes"
  },
  {
    "id": "mini-yawgoo-pond-preserve",
    "name": "Yawgoo Pond Preserve",
    "routeName": "Yawgoo Pond Trail and Founders Loop",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Yawgoo Pond Trail trailhead, Barbers Pond Road, West Kingston RI 02892",
    "trailhead": [
      41.50584,
      -71.56242
    ],
    "distance": 2.06,
    "gain": 125,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/yawgoo-pond-preserve#routes"
  },
  {
    "id": "mini-hodge-family-wildlife-preserve",
    "name": "Hodge Family Wildlife Preserve",
    "routeName": "Hodge Family Wildlife Preserve Loop",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Hodge Family Wildlife Preserve trailhead, Corn Neck Road, New Shoreham RI 02807",
    "trailhead": [
      41.21378,
      -71.56696
    ],
    "distance": 0.84,
    "gain": 80,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Coast"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/hodge-family-wildlife-preserve#routes"
  },
  {
    "id": "mini-dr-john-champlin-glacier-park",
    "name": "Dr. John Champlin Glacier Park",
    "routeName": "Blue Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Dr. John Champlin Glacier Park trailhead, Westerly RI 02891",
    "trailhead": [
      41.33373,
      -71.80494
    ],
    "distance": 1.4,
    "gain": 139,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/dr-john-champlin-glacier-park#routes"
  },
  {
    "id": "mini-cuttyhunk-brook-preserve",
    "name": "Cuttyhunk Brook Preserve",
    "routeName": "Yellow Loop Trail",
    "place": "Rhode Island",
    "region": "rhode-island",
    "stateCode": "RI",
    "trailheadName": "Cuttyhunk Brook Preserve parking, Sunderland Road, Exeter RI",
    "trailhead": [
      41.58347,
      -71.55502
    ],
    "distance": 2.5,
    "gain": 158,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ri/cuttyhunk-brook-preserve#routes"
  },
  {
    "id": "mini-arcadia-wildlife-sanctuary",
    "name": "Arcadia Wildlife Sanctuary",
    "routeName": "Old Coach Road-Fern Trail Loop",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Visitor Center parking, Arcadia Wildlife Sanctuary",
    "trailhead": [
      42.28942,
      -72.64499
    ],
    "distance": 1.61,
    "gain": 70,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/arcadia-wildlife-sanctuary#routes"
  },
  {
    "id": "mini-amethyst-brook-wildlands",
    "name": "Amethyst Brook Wildlands",
    "routeName": "Dorie Goldman Trail",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Town of Amherst trailhead parking lot, Pelham Road at Thayer St.",
    "trailhead": [
      42.37652,
      -72.48614
    ],
    "distance": 1.68,
    "gain": 109,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/amethyst-brook-wildlands#routes"
  },
  {
    "id": "mini-appleton-farms-grass-rides",
    "name": "Appleton Farms Grass Rides",
    "routeName": "Grass Rides Loop",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Highland Street Parking Lot",
    "trailhead": [
      42.64949,
      -70.86967
    ],
    "distance": 2,
    "gain": 78,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/appleton-farms-grass-rides#routes"
  },
  {
    "id": "mini-bartholomew-s-cobble",
    "name": "Bartholomew's Cobble",
    "routeName": "From Ledges Trail, around Spero Trail and back",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Entrance parking, Weatogue Road",
    "trailhead": [
      42.05748,
      -73.35083
    ],
    "distance": 1.96,
    "gain": 106,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/bartholomew-s-cobble#routes"
  },
  {
    "id": "mini-rocky-hill-wildlife-sanctuary",
    "name": "Rocky Hill Wildlife Sanctuary",
    "routeName": "Vernal Pool Trail",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Rocky Hill Trail Head Parking",
    "trailhead": [
      42.58081,
      -71.53107
    ],
    "distance": 0.9,
    "gain": 77,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/rocky-hill-wildlife-sanctuary#routes"
  },
  {
    "id": "mini-noanet-woodlands",
    "name": "Noanet Woodlands",
    "routeName": "Peabody Loop Trail",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Noanet Woodlands parking, Powissett Street entrance",
    "trailhead": [
      42.22862,
      -71.2568
    ],
    "distance": 2.49,
    "gain": 132,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/noanet-woodlands#routes"
  },
  {
    "id": "mini-moose-hill-wildlife-sanctuary",
    "name": "Moose Hill Wildlife Sanctuary",
    "routeName": "Billings Loop",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Nature Center parking, Moose Hill Wildlife Sanctuary",
    "trailhead": [
      42.12383,
      -71.20694
    ],
    "distance": 0.69,
    "gain": 30,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/moose-hill-wildlife-sanctuary#routes"
  },
  {
    "id": "mini-noon-hill",
    "name": "Noon Hill",
    "routeName": "Yellow Loop",
    "place": "Massachusetts",
    "region": "massachusetts",
    "stateCode": "MA",
    "trailheadName": "Noon Hill Road parking",
    "trailhead": [
      42.16486,
      -71.31828
    ],
    "distance": 2.5,
    "gain": 291,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ma/noon-hill#routes"
  },
  {
    "id": "mini-amherst-mountains-community-forest",
    "name": "Amherst Mountains Community Forest",
    "routeName": "Ducktail Pond Trail",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Ducktail Pond Trailhead",
    "trailhead": [
      44.85725,
      -68.3842
    ],
    "distance": 1.42,
    "gain": 265,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/amherst-mountains-community-forest#routes"
  },
  {
    "id": "mini-androscoggin-river-bicycle-and-pedestrian-path",
    "name": "Androscoggin River Bicycle Path",
    "routeName": "Androscoggin River Bike and Pedestrian Path",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Water Street parking area",
    "trailhead": [
      43.9221,
      -69.9562
    ],
    "distance": 2.64,
    "gain": 60,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "River"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/androscoggin-river-bicycle-and-pedestrian-path#routes"
  },
  {
    "id": "mini-bald-pate-preserve",
    "name": "Bald Pate Mountain Preserve",
    "routeName": "Foster Pond Lookout Trail",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bob Chase Loop trailhead main parking area",
    "trailhead": [
      43.96951,
      -70.70866
    ],
    "distance": 1.25,
    "gain": 190,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/bald-pate-preserve#routes"
  },
  {
    "id": "mini-bradbury-mountain",
    "name": "Bradbury Mountain",
    "routeName": "Summit Trail",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Bradbury Mountain State Park parking",
    "trailhead": [
      43.90021,
      -70.17925
    ],
    "distance": 0.49,
    "gain": 216,
    "difficulty": "Medium",
    "type": "Out and back",
    "scenery": [
      "Summit"
    ],
    "description": "Climb the short Summit Trail to the open ledges.",
    "terrain": "Short but steep in places.",
    "source": "https://hikene.com/peaks/me/bradbury-mountain#routes",
    "summitElevation": 486,
    "point": [
      43.9023677,
      -70.1818227
    ],
    "pointName": "Bradbury Mountain",
    "photoAlt": "Sunset from the top of Bradbury Mountain.",
    "photoCredit": "Me in ME / Wikimedia Commons",
    "photoSource": "https://commons.wikimedia.org/wiki/File:Bradbury_Mountain_State_Park.jpg",
    "photoExternal": true
  },
  {
    "id": "mini-crystal-spring-farm-north",
    "name": "Crystal Spring Farm – North",
    "routeName": "Main Loop",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Maurice Drive parking area",
    "trailhead": [
      43.89704,
      -69.98159
    ],
    "distance": 2,
    "gain": 41,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/crystal-spring-farm-north#routes"
  },
  {
    "id": "mini-crystal-spring-farm-south",
    "name": "Crystal Spring Farm – South",
    "routeName": "Blueberry Loop",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Crystal Spring Farm – South gravel parking lot, 277 Pleasant Hill Rd",
    "trailhead": [
      43.89067,
      -69.99618
    ],
    "distance": 2.52,
    "gain": 68,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/crystal-spring-farm-south#routes"
  },
  {
    "id": "mini-cutts-island-trail",
    "name": "Cutts Island Trail",
    "routeName": "Cutts Island Trail",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Cutts Island Trail Head",
    "trailhead": [
      43.08784,
      -70.67559
    ],
    "distance": 1.85,
    "gain": 46,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Coast"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/cutts-island-trail#routes"
  },
  {
    "id": "mini-fields-pond",
    "name": "Fields Pond Audubon Center",
    "routeName": "Fields Pond Loop",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Fields Pond Audubon Center parking, Fields Pond Road",
    "trailhead": [
      44.73881,
      -68.72768
    ],
    "distance": 1.92,
    "gain": 264,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/fields-pond#routes"
  },
  {
    "id": "mini-head-of-tide-preserve",
    "name": "Head of Tide Preserve",
    "routeName": "River Loop",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "Head of Tide Preserve parking, Doak Rd",
    "trailhead": [
      44.44583,
      -69.04774
    ],
    "distance": 1.1,
    "gain": 125,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "River"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/head-of-tide-preserve#routes"
  },
  {
    "id": "mini-la-verna-preserve",
    "name": "La Verna Preserve",
    "routeName": "La Verna Trail to Leighton Head",
    "place": "Maine",
    "region": "maine",
    "stateCode": "ME",
    "trailheadName": "La Verna Preserve Parking",
    "trailhead": [
      43.90269,
      -69.48
    ],
    "distance": 2.37,
    "gain": 197,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Coast"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/me/la-verna-preserve#routes"
  },
  {
    "id": "mini-burr-pond-state-park",
    "name": "Burr Pond State Park",
    "routeName": "Walcott Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Burr Pond State Park parking",
    "trailhead": [
      41.86963,
      -73.09353
    ],
    "distance": 2.5,
    "gain": 182,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/burr-pond-state-park#routes"
  },
  {
    "id": "mini-dividend-pond-open-space",
    "name": "Dividend Pond Trails & Archaeological District",
    "routeName": "June’s Green Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Pleasant Valley Road lot",
    "trailhead": [
      41.64305,
      -72.64047
    ],
    "distance": 1.06,
    "gain": 99,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/dividend-pond-open-space#routes"
  },
  {
    "id": "mini-hopeville-pond-state-park",
    "name": "Hopeville Pond State Park",
    "routeName": "Nehantic Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Hopeville Road parking area",
    "trailhead": [
      41.60765,
      -71.92501
    ],
    "distance": 1.57,
    "gain": 105,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/hopeville-pond-state-park#routes"
  },
  {
    "id": "mini-millers-pond-state-park",
    "name": "Millers Pond State Park",
    "routeName": "Millers Pond",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Park Entrance, Millers Pond State Park",
    "trailhead": [
      41.48038,
      -72.62926
    ],
    "distance": 1.39,
    "gain": 91,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/millers-pond-state-park#routes"
  },
  {
    "id": "mini-mono-pond-state-park-reserve",
    "name": "Mono Pond State Park Reserve",
    "routeName": "Yellow Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Mono Pond Boat Launch parking, Hunt Road",
    "trailhead": [
      41.67896,
      -72.31039
    ],
    "distance": 0.89,
    "gain": 33,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/mono-pond-state-park-reserve#routes"
  },
  {
    "id": "mini-bafflin-sanctuary",
    "name": "Bafflin Sanctuary",
    "routeName": "Bog Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "The Center at Pomfret",
    "trailhead": [
      41.8726,
      -71.94535
    ],
    "distance": 1.01,
    "gain": 47,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/bafflin-sanctuary#routes"
  },
  {
    "id": "mini-babcock-preserve",
    "name": "Babcock Preserve",
    "routeName": "Yellow Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "North Street Entrance/Parking",
    "trailhead": [
      41.10294,
      -73.63154
    ],
    "distance": 1.67,
    "gain": 83,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/babcock-preserve#routes"
  },
  {
    "id": "mini-ames-family-open-space",
    "name": "Ames Family Open Space",
    "routeName": "Blue Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Evergreen Trailhead Main Entrance",
    "trailhead": [
      41.32734,
      -72.30825
    ],
    "distance": 2.32,
    "gain": 247,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/ct/ames-family-open-space#routes"
  },
  {
    "id": "mini-mohawk-state-forest",
    "name": "Mohawk State Forest",
    "routeName": "Black Spruce Bog Trail",
    "place": "Connecticut",
    "region": "connecticut",
    "stateCode": "CT",
    "trailheadName": "Mohawk Mountain Road parking",
    "trailhead": [
      41.83173,
      -73.29957
    ],
    "distance": 0.27,
    "gain": 38,
    "difficulty": "Easy",
    "type": "Out and back",
    "scenery": [
      "Forest"
    ],
    "description": "Take a short walk into a spruce bog.",
    "terrain": "Use the mapped trail and turn back at its end.",
    "source": "https://hikene.com/peaks/ct/mohawk-state-forest#routes"
  },
  {
    "id": "mini-centennial-woods-natural-area",
    "name": "Centennial Woods Natural Area",
    "routeName": "Main Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Centennial Woods Way",
    "trailhead": [
      44.47518,
      -73.18911
    ],
    "distance": 1.17,
    "gain": 205,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/centennial-woods-natural-area#routes"
  },
  {
    "id": "mini-eagle-mountain-natural-area",
    "name": "Eagle Mountain Natural Area",
    "routeName": "Mountaintop Trail & Summit Loop",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Henry Rd. Access Main Parking Area",
    "trailhead": [
      44.67126,
      -73.20131
    ],
    "distance": 1.02,
    "gain": 192,
    "difficulty": "Easy",
    "type": "Out and back with loop",
    "scenery": [
      "Summit"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/eagle-mountain-natural-area#routes",
    "summitElevation": 498,
    "point": [
      44.669517,
      -73.209621
    ],
    "pointName": "Eagle Mountain Natural Area",
    "photoAlt": "Lake Champlain from Hoyt Lookout, by the summit of Eagle Mountain.",
    "photoCredit": "Town of Milton",
    "photoSource": "https://miltonvt.gov/DocumentCenter/View/254/Eagle-Mountain-Natura-Area-Brochureand-Map-PDF",
    "photoExternal": true
  },
  {
    "id": "mini-emerald-lake-state-park",
    "name": "Emerald Lake State Park",
    "routeName": "Lake Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Emerald Lake State Park main parking lot",
    "trailhead": [
      43.28148,
      -73.0045
    ],
    "distance": 1.24,
    "gain": 127,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/emerald-lake-state-park#routes"
  },
  {
    "id": "mini-georgia-town-forest",
    "name": "Silver Lake Woods",
    "routeName": "Georgia Town Forest Loop",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Silver Lake Rd. parking",
    "trailhead": [
      44.69636,
      -73.05939
    ],
    "distance": 1.73,
    "gain": 240,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/georgia-town-forest#routes"
  },
  {
    "id": "mini-groton-state-forest",
    "name": "Groton State Forest",
    "routeName": "Kettle Pond Loop Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Kettle Pond Day Use Area Parking",
    "trailhead": [
      44.29511,
      -72.30482
    ],
    "distance": 2.76,
    "gain": 57,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/groton-state-forest#routes"
  },
  {
    "id": "mini-hubbard-park",
    "name": "Hubbard Park",
    "routeName": "Stone Tower Path",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "New Shelter Parking",
    "trailhead": [
      44.26974,
      -72.57678
    ],
    "distance": 1,
    "gain": 119,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/hubbard-park#routes"
  },
  {
    "id": "mini-kingsland-bay-state-park",
    "name": "Kingsland Bay State Park",
    "routeName": "McDonough Point Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Kingsland Bay State Park parking",
    "trailhead": [
      44.24063,
      -73.29597
    ],
    "distance": 0.84,
    "gain": 98,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/kingsland-bay-state-park#routes"
  },
  {
    "id": "mini-lowell-lake-state-park",
    "name": "Lowell Lake State Park",
    "routeName": "Lowell Lake Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Lowell Lake State Park parking area",
    "trailhead": [
      43.22308,
      -72.7655
    ],
    "distance": 3.5,
    "gain": 189,
    "difficulty": "Medium",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "Circle Lowell Lake through pine woods and wetlands.",
    "terrain": "The loop uses both footpaths and short road sections.",
    "source": "https://www.vtstateparks.com/parks/lowell-lake",
    "gainSource": "https://hikene.com/peaks/vt/lowell-lake-state-park#routes"
  },
  {
    "id": "mini-maple-shade-town-forest",
    "name": "Maple Shade Town Forest",
    "routeName": "Stone Wall Trail",
    "place": "Vermont",
    "region": "vermont",
    "stateCode": "VT",
    "trailheadName": "Westford School parking, Brookside Road",
    "trailhead": [
      44.60332,
      -73.02055
    ],
    "distance": 0.68,
    "gain": 63,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/vt/maple-shade-town-forest#routes"
  },
  {
    "id": "mini-depierrefeu-willard-pond-wildlife-sanc",
    "name": "dePierrefeu-Willard Pond Wildlife Sanctuary",
    "routeName": "Tudor Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Parking",
    "trailhead": [
      43.01648,
      -72.02091
    ],
    "distance": 1.94,
    "gain": 69,
    "difficulty": "Easy",
    "type": "Day hike",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/nh/depierrefeu-willard-pond-wildlife-sanc#routes"
  },
  {
    "id": "mini-foster-s-pond-natural-area",
    "name": "Foster's Pond",
    "routeName": "Foster's Pond Loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Nashua Rd Court Parking",
    "trailhead": [
      42.82567,
      -71.32853
    ],
    "distance": 1.29,
    "gain": 21,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/nh/foster-s-pond-natural-area#routes"
  },
  {
    "id": "mini-greater-goose-pond-forest",
    "name": "Greater Goose Pond Forest",
    "routeName": "Pond Loop Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Main parking area on East Surry Road",
    "trailhead": [
      42.9705,
      -72.29909
    ],
    "distance": 2.04,
    "gain": 201,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/nh/greater-goose-pond-forest#routes"
  },
  {
    "id": "mini-gumpas-pond-reservation-area",
    "name": "Gumpas Pond Conservation Area",
    "routeName": "Blue Trail Loop",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Hinds Ln Parking Lot",
    "trailhead": [
      42.7278,
      -71.36933
    ],
    "distance": 0.93,
    "gain": 69,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Forest"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/nh/gumpas-pond-reservation-area#routes"
  },
  {
    "id": "mini-kimball-pond-tract",
    "name": "Kimball Pond Tract",
    "routeName": "Loop Trail",
    "place": "New Hampshire",
    "region": "new-hampshire",
    "stateCode": "NH",
    "trailheadName": "Kimball Pond boat launch parking",
    "trailhead": [
      43.08152,
      -71.57532
    ],
    "distance": 2.6,
    "gain": 118,
    "difficulty": "Easy",
    "type": "Loop",
    "scenery": [
      "Lake"
    ],
    "description": "",
    "terrain": "",
    "source": "https://hikene.com/peaks/nh/kimball-pond-tract#routes"
  }
];
