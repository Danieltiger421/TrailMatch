// I used OpenAI Codex to help find trail and park photos and organize their source links and credits for the trail cards.
const cardPhotos = {
  "garfield": {
    "photoExternal": false
  },
  "kearsarge-north": {
    "photoExternal": false
  },
  "south-moat": {
    "photoExternal": false
  },
  "welch-dickey": {
    "photoExternal": false
  },
  "crawford": {
    "photoExternal": false
  },
  "cardigan": {
    "photoExternal": false
  },
  "tecumseh": {
    "photoExternal": false
  },
  "carrigain": {
    "photoExternal": false
  },
  "galehead": {
    "photoExternal": false
  },
  "isolation": {
    "photoExternal": false
  },
  "jefferson": {
    "photoExternal": false
  },
  "moosilauke": {
    "photoExternal": false
  },
  "pierce": {
    "photoExternal": false
  },
  "passaconaway": {
    "photoExternal": false
  },
  "eisenhower": {
    "photoExternal": false
  },
  "moriah": {
    "photoExternal": false
  },
  "whiteface": {
    "photoExternal": false
  },
  "waumbek": {
    "photoExternal": false
  },
  "cannon": {
    "photoExternal": false
  },
  "chocorua": {
    "photoExternal": false
  },
  "pemigewasset": {
    "photoExternal": false
  },
  "roberts": {
    "photoExternal": false
  },
  "parker": {
    "photoExternal": false
  },
  "sandwich-dome": {
    "photoExternal": false
  },
  "cube": {
    "photoExternal": false
  },
  "smarts": {
    "photoExternal": false
  },
  "hight": {
    "photoExternal": false
  },
  "stratton-mountain": {
    "photoExternal": false
  },
  "dorset-mountain": {
    "photoExternal": false
  },
  "mount-everett-and-mount-race-via-race-brook-falls": {
    "photoExternal": false
  },
  "champlain-mountain-via-precipice-trail": {
    "photoExternal": false
  },
  "equinox-mountain": {
    "photoExternal": false
  },
  "mount-ascutney-via-windsor-and-brownsville-trails": {
    "photoExternal": false
  },
  "south-turner-mountain": {
    "photoExternal": false
  },
  "ma-sanderson-brook-falls": {
    "photoSource": "https://hikene.com/peaks/ma/sanderson-brook-falls#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Sanderson Brook Falls area",
    "photoExternal": false
  },
  "ri-powder-mill-ledges": {
    "photoSource": "https://hikene.com/peaks/ri/powder-mill-ledges-wildlife-refuge#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Powder Mill Ledges Wildlife Refuge area",
    "photoExternal": false
  },
  "ri-carter-preserve": {
    "photoSource": "https://hikene.com/peaks/ri/francis-c-carter-memorial-preserve#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Francis C. Carter Memorial Preserve area",
    "photoExternal": false
  },
  "ct-west-rock-ridge": {
    "photoSource": "https://hikene.com/peaks/ct/west-rock-ridge#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "West Rock Ridge area",
    "photoExternal": false
  },
  "ct-ragged-mountain": {
    "photoSource": "https://hikene.com/peaks/ct/ragged-mountain-ct#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Ragged Mountain area",
    "photoExternal": false
  },
  "ma-broadmoor": {
    "photoSource": "https://hikene.com/peaks/ma/broadmoor-wildlife-sanctuary#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Broadmoor Wildlife Sanctuary area",
    "photoExternal": false
  },
  "ma-whitney-thayer-woods": {
    "photoSource": "https://hikene.com/peaks/ma/whitney-and-thayer-woods#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Whitney and Thayer Woods area",
    "photoExternal": false
  },
  "ct-mount-tom-tower": {
    "photoSource": "https://hikene.com/peaks/ct/mount-tom-ct#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Mount Tom area",
    "photoExternal": false
  },
  "ma-bryant-homestead": {
    "photoSource": "https://hikene.com/peaks/ma/william-cullen-bryant-homestead#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "William Cullen Bryant Homestead area",
    "photoExternal": false
  },
  "ma-wachusett-meadow": {
    "photoSource": "https://hikene.com/peaks/ma/wachusett-meadow-wildlife-sanctuary#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Wachusett Meadow Wildlife Sanctuary area",
    "photoExternal": false
  },
  "ma-daniel-webster": {
    "photoSource": "https://hikene.com/peaks/ma/fox-hill#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Daniel Webster Wildlife Sanctuary area",
    "photoExternal": false
  },
  "regional-old-speck-mountain": {
    "photoExternal": false
  },
  "regional-mount-katahdin-hamlin-peak": {
    "photoExternal": false
  },
  "regional-lincoln-peak-vt": {
    "photoExternal": false
  },
  "regional-mount-abraham-vermont": {
    "photoExternal": false
  },
  "regional-saddleback-the-horn": {
    "photoExternal": false
  },
  "regional-mount-holyoke": {
    "photoExternal": false
  },
  "regional-mount-sugarloaf-ma": {
    "photoExternal": false
  },
  "regional-mount-nonotuck": {
    "photoExternal": false
  },
  "regional-sleeping-giant": {
    "photoExternal": false
  },
  "regional-talcott-mountain": {
    "photoExternal": false
  },
  "regional-east-rock": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/9/96/New_Haven_Soldiers_and_Sailors_Monument.jpg",
    "photoExternal": false
  },
  "regional-black-rock": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Black_Rock_State_Park_Black_Rock_Scenic_View_Looking_North_off_Mattatuck_Trail.jpg",
    "photoExternal": false
  },
  "regional-haystack-mountain-ct": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Haystack_Mountain_Tower_%2853531157507%29.jpg",
    "photoExternal": false
  },
  "regional-lantern-hill": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c1/View_east_from_Lantern_Hill%2C_December_2023.jpg",
    "photoExternal": false
  },
  "regional-lions-head": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Foggy_view_east_from_Lion%27s_Head.jpg",
    "photoExternal": false
  },
  "regional-pine-knob": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Appalachian_Trail_Pine_Knob_Loop_Trail_section_in_Housatonic_Meadows_State_Park_scenic_overlook_of_the_Housatonic_River.JPG",
    "photoExternal": false
  },
  "regional-pine-knob-new-milford": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/CFPAHousatonicRangeTrailRiverValleyView1.jpg",
    "photoExternal": false
  },
  "regional-pinnacle-rock": {
    "photoExternal": false
  },
  "regional-short-mountain": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Short_mtn.jpg",
    "photoExternal": false
  },
  "regional-soapstone-mountain": {
    "photoUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/View_from_Soapstone_Mountain_summit_lookout_tower_in_Connecticut%27s_Shenipsit_State_Forest..JPG",
    "photoExternal": false
  },
  "regional-peak-mountain": {
    "photoUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Peakedmountain_newgateview.jpg/1280px-Peakedmountain_newgateview.jpg",
    "photoExternal": false
  },
  "nh-mount-webster-and-mount-jackson": {
    "photoExternal": false
  },
  "nh-shelburne-moriah-mountain": {
    "photoExternal": false
  },
  "nh-sugarloaf-mountain-nash-stream": {
    "photoExternal": false
  },
  "nh-north-and-south-baldface": {
    "photoExternal": false
  },
  "nh-cherry-mountain": {
    "photoExternal": false
  },
  "nh-mount-avalon": {
    "photoExternal": false
  },
  "nh-north-percy-peak": {
    "photoExternal": false
  },
  "nh-magalloway-mountain": {
    "photoExternal": false
  },
  "nh-north-and-south-doublehead": {
    "photoExternal": false
  },
  "nh-eastman-mountain": {
    "photoExternal": false
  },
  "nh-stinson-mountain": {
    "photoExternal": false
  },
  "nh-mount-israel": {
    "photoExternal": false
  },
  "nh-middle-and-north-sugarloaf": {
    "photoExternal": false
  },
  "nh-mount-morgan-and-mount-percival": {
    "photoExternal": false
  },
  "nh-mount-adams-and-mount-madison": {
    "photoExternal": false
  },
  "nh-north-twin-and-south-twin": {
    "photoExternal": false
  },
  "nh-mount-hancock-and-south-hancock": {
    "photoExternal": false
  },
  "nh-north-and-south-kinsman": {
    "photoExternal": false
  },
  "nh-mount-tom-and-mount-field": {
    "photoExternal": false
  },
  "nh-bondcliff": {
    "photoExternal": false
  },
  "nh-mount-tripyramid": {
    "photoExternal": false
  },
  "nh-artist-s-bluff-and-bald-mountain": {
    "photoExternal": false
  },
  "nh-red-hill": {
    "photoExternal": false
  },
  "nh-black-cap": {
    "photoExternal": false
  },
  "diamond-hill": {
    "photoExternal": false
  },
  "neutaconkanut-hill": {
    "photoExternal": false
  },
  "clay-head-preserve": {
    "photoExternal": false
  },
  "mount-watatic": {
    "photoUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Mount_Watatic_135814.jpg/1280px-Mount_Watatic_135814.jpg",
    "photoExternal": false
  },
  "mount-toby": {
    "photoUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Mttobyfiretower.jpg/1280px-Mttobyfiretower.jpg",
    "photoExternal": false
  },
  "alander-mountain": {
    "photoExternal": false
  },
  "pine-cobble-preserve": {
    "photoExternal": false
  },
  "mini-grass-pond-preserve": {
    "photoSource": "https://hikene.com/peaks/ri/grass-pond-preserve#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Grass Pond Preserve area",
    "photoExternal": false
  },
  "mini-stillwater-scenic-trail": {
    "photoSource": "https://hikene.com/peaks/ri/stillwater-scenic-trail#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Stillwater Scenic Trail area",
    "photoExternal": false
  },
  "mini-appleton-farms-grass-rides": {
    "photoSource": "https://hikene.com/peaks/ma/appleton-farms-grass-rides#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Appleton Farms Grass Rides area",
    "photoExternal": false
  },
  "mini-bartholomew-s-cobble": {
    "photoSource": "https://hikene.com/peaks/ma/bartholomew-s-cobble#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Bartholomew's Cobble area",
    "photoExternal": false
  },
  "mini-rocky-hill-wildlife-sanctuary": {
    "photoSource": "https://hikene.com/peaks/ma/rocky-hill-wildlife-sanctuary#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Rocky Hill Wildlife Sanctuary area",
    "photoExternal": false
  },
  "mini-noanet-woodlands": {
    "photoSource": "https://hikene.com/peaks/ma/noanet-woodlands#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Noanet Woodlands area",
    "photoExternal": false
  },
  "mini-moose-hill-wildlife-sanctuary": {
    "photoSource": "https://hikene.com/peaks/ma/moose-hill-wildlife-sanctuary#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Moose Hill Wildlife Sanctuary area",
    "photoExternal": false
  },
  "mini-noon-hill": {
    "photoSource": "https://hikene.com/peaks/ma/noon-hill#photos",
    "photoCredit": "HikeNE photo gallery",
    "photoAlt": "Noon Hill area",
    "photoExternal": false
  },
  "me-sabattus-mountain": {
    "photoSource": "https://www.hikingproject.com/trail/7111396/sabattus-mountain-loop-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Sabattus Mountain trail area",
    "photoExternal": false
  },
  "vt-sterling-pond": {
    "photoSource": "https://www.hikingproject.com/trail/7085447/sterling-pond-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Sterling Pond trail area",
    "photoExternal": false
  },
  "ma-maudslay": {
    "photoSource": "https://www.hikingproject.com/trail/7087490/maudslay-state-park-loop",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Maudslay State Park trail area",
    "photoExternal": false
  },
  "me-maiden-cliff": {
    "photoSource": "https://www.hikingproject.com/trail/7007074/maiden-cliff-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Maiden Cliff trail area",
    "photoExternal": false
  },
  "me-french-mountain": {
    "photoSource": "https://www.hikingproject.com/trail/7108901/french-mountain-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "French Mountain trail area",
    "photoExternal": false
  },
  "me-bald-rock-mountain": {
    "photoSource": "https://www.hikingproject.com/trail/7085212/bald-rock-mountain-loop",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Bald Rock Mountain trail area",
    "photoExternal": false
  },
  "vt-texas-falls": {
    "photoSource": "https://www.hikingproject.com/trail/7061724/texas-falls-nature-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Texas Falls trail area",
    "photoExternal": false
  },
  "vt-deer-leap": {
    "photoSource": "https://www.hikingproject.com/trail/7032203/deer-leap-overlook",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Deer Leap trail area",
    "photoExternal": false
  },
  "ri-stepstone-falls": {
    "photoSource": "https://www.theoutbound.com/rhode-island/hiking/stepstone-falls-via-ben-utter-trail",
    "photoCredit": "Photo via theoutbound.com",
    "photoAlt": "Stepstone Falls trail area",
    "photoExternal": false
  },
  "me-great-head": {
    "photoSource": "https://www.hikingproject.com/trail/7007506/great-head-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Great Head trail area",
    "photoExternal": false
  },
  "me-acadia-mountain": {
    "photoSource": "https://www.hikingproject.com/trail/7019230/acadia-mountain",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Acadia Mountain trail area",
    "photoExternal": false
  },
  "me-wonderland": {
    "photoSource": "https://www.hikingproject.com/trail/7005465/wonderland-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Wonderland trail area",
    "photoExternal": false
  },
  "me-schoodic-head": {
    "photoSource": "https://www.hikingproject.com/trail/7093812/schoodic-head-loop",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Schoodic Head trail area",
    "photoExternal": false
  },
  "me-mount-pisgah-winthrop": {
    "photoSource": "https://www.komoot.com/smarttour/e1382992764/mount-pisgah-loop-via-blueberry-and-tower-trail",
    "photoAlt": "Mount Pisgah trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-purgatory-falls": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Purgatory%20Falls",
    "photoAlt": "Purgatory Falls trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-lockes-hill": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Lockes%20Hill",
    "photoAlt": "Lockes Hill trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-bald-knob": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Bald%20Knob",
    "photoAlt": "Bald Knob trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-bald-ledge": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Bald%20Ledge",
    "photoAlt": "Bald Ledge trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-dianas-baths": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Diana%27s%20Baths",
    "photoAlt": "Diana's Baths trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "nh-ripley-falls": {
    "photoSource": "http://www.nhfamilyhikes.com/hikes.php?hike=Ripley%20Falls",
    "photoAlt": "Ripley Falls trail area",
    "photoCredit": "Photo credited in the route guide",
    "photoExternal": false
  },
  "me-step-falls-preserve": {
    "photoSource": "https://www.flickr.com/photos/7327243@N05/8186996217",
    "photoCredit": "Dougtone",
    "photoAlt": "Step Falls Preserve - North Newry, Maine",
    "license": [
      "CC BY-SA",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ],
    "photoExternal": false
  },
  "nh-flume-gorge": {
    "photoSource": "https://www.flickr.com/photos/46765782@N06/42253221250",
    "photoCredit": "SridharSaraf",
    "photoAlt": "Waterfall at Flume Gorge, New Hampshire (USA)",
    "license": [
      "CC BY-SA",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ],
    "photoExternal": false
  },
  "vt-niquette-bay-state-park": {
    "photoSource": "https://www.flickr.com/photos/28555778@N00/14642627324",
    "photoCredit": "found_drama",
    "photoAlt": "Niquette Bay State Park",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ma-olivias-overlook": {
    "photoSource": "https://www.flickr.com/photos/7327243@N05/6490195005",
    "photoCredit": "Dougtone",
    "photoAlt": "Olivia's Overlook - Massachusetts",
    "license": [
      "CC BY-SA",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ],
    "photoExternal": false
  },
  "me-vaughan-woods": {
    "photoSource": "https://www.flickr.com/photos/26824423@N02/37649701386",
    "photoCredit": "dchotin",
    "photoAlt": "Autumn Waterfall in Vaughan Woods, Maine",
    "license": [
      "CC BY-NC",
      "https://creativecommons.org/licenses/by-nc/2.0/"
    ],
    "photoExternal": false
  },
  "vt-wheeler-mountain": {
    "photoSource": "https://www.flickr.com/photos/32304041@N07/3776171533",
    "photoCredit": "jcantroot",
    "photoAlt": "Wheeler mountain, Vermont",
    "license": [
      "CC BY",
      "https://creativecommons.org/licenses/by/2.0/"
    ],
    "photoExternal": false
  },
  "ct-gay-city-state-park": {
    "photoSource": "https://www.flickr.com/photos/29931394@N00/1534542886",
    "photoCredit": "tiredofh2o",
    "photoAlt": "Gay city state park",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "me-sears-island": {
    "photoSource": "https://www.flickr.com/photos/21201464@N00/17919389854",
    "photoCredit": "Tapir Girl",
    "photoAlt": "Sears Island, Maine",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ma-middlesex-fells": {
    "photoSource": "https://www.flickr.com/photos/31608675@N00/10225681454",
    "photoCredit": "Paul-W",
    "photoAlt": "Middlesex Fells Reservation 044-6x9",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ma-bear-swamp": {
    "photoSource": "https://www.flickr.com/photos/31608675@N00/52266291477",
    "photoCredit": "Paul-W",
    "photoAlt": "2022-08-06 Bear Swamp - TTOR - pixel (2)",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ct-topsmead-state-forest": {
    "photoSource": "https://www.flickr.com/photos/18804176@N00/3779241287",
    "photoCredit": "nhighberg",
    "photoAlt": "Topsmead State Forest, Litchfield, CT",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "vt-wrights-mountain": {
    "photoSource": "https://www.flickr.com/photos/17177034@N00/24449908895",
    "photoCredit": "mjtsai",
    "photoAlt": "Wright’s Mountain",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ct-tarrywile-park": {
    "photoSource": "https://www.flickr.com/photos/12929431@N07/6168331330",
    "photoCredit": "wundoroo",
    "photoAlt": "tarrywile park 2",
    "license": [
      "CC BY-NC-SA",
      "https://creativecommons.org/licenses/by-nc-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ct-saugatuck-falls-natural-area": {
    "photoSource": "https://www.flickr.com/photos/69115548@N00/152737203",
    "photoCredit": "AskJoanne",
    "photoAlt": "Saugatuck Falls Natural Area",
    "license": [
      "CC BY-SA",
      "https://creativecommons.org/licenses/by-sa/2.0/"
    ],
    "photoExternal": false
  },
  "ri-norman-bird-sanctuary": {
    "photoSource": "https://commons.wikimedia.org/wiki/File:Norman_Bird_Sanctuary_in_Middletown%2C_Rhode_Island_1.jpg",
    "photoCredit": "Swampyank",
    "photoAlt": "Norman Bird Sanctuary in Middletown, Rhode Island",
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ],
    "photoExternal": false
  },
  "mini-burr-pond-state-park": {
    "photoSource": "https://ctparks.com/parks/burr-pond-state-park",
    "photoCredit": "Connecticut State Parks / Shutterstock",
    "photoAlt": "Burr Pond in autumn",
    "photoExternal": false
  },
  "mini-hopeville-pond-state-park": {
    "photoSource": "https://ctparks.com/parks/hopeville-pond-state-park",
    "photoCredit": "Connecticut State Parks / AllTrails",
    "photoAlt": "Summer trail at Hopeville Pond",
    "photoExternal": false
  },
  "ct-machimoodus-state-park": {
    "photoSource": "https://ctparks.com/parks/machimoodus-state-park",
    "photoCredit": "@ash1ey_bergeron via Connecticut State Parks",
    "photoAlt": "Autumn at Machimoodus State Park",
    "photoExternal": false
  },
  "mini-millers-pond-state-park": {
    "photoSource": "https://ctparks.com/parks/millers-pond-state-park",
    "photoCredit": "@chelseawanders via Connecticut State Parks",
    "photoAlt": "Woodland path at Millers Pond",
    "photoExternal": false
  },
  "ct-nehantic-state-forest": {
    "photoSource": "https://ctparks.com/parks/nehantic-state-forest",
    "photoCredit": "Connecticut State Parks",
    "photoAlt": "Hiking by a rock formation in Nehantic State Forest",
    "photoExternal": false
  },
  "ri-moshassuck-river-preserve": {
    "photoSource": "https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/rhode-island-moshassuck-river-preserve/",
    "photoCredit": "Tim Mooney / The Nature Conservancy",
    "photoAlt": "Footbridge on Yellow Trail",
    "photoExternal": false
  },
  "ri-mercy-woods-preserve": {
    "photoSource": "https://marjorieturner.com/2020/03/25/mercy-woods-cumberland-ri/",
    "photoCredit": "Marjorie Turner Hollman",
    "photoAlt": "Woodland at Mercy Woods",
    "photoExternal": false
  },
  "nh-northwood-meadows": {
    "photoSource": "https://www.nhstateparks.org/find-parks-trails/northwood-meadows-state-park",
    "photoCredit": "NH State Parks",
    "photoAlt": "wooded path through northwood meadows state park",
    "photoExternal": false
  },
  "nh-rhododendron-state-park": {
    "photoSource": "https://www.nhstateparks.org/find-parks-trails/rhododendron-state-park",
    "photoCredit": "NH State Parks",
    "photoAlt": "narrow path through rhododendron state park",
    "photoExternal": false
  },
  "ma-ravenswood-park": {
    "photoSource": "https://thetrustees.org/place/ravenswood-park",
    "photoCredit": "The Trustees of Reservations",
    "photoAlt": "Ravenswood boulder",
    "photoExternal": false
  },
  "ma-old-town-hill": {
    "photoSource": "https://thetrustees.org/place/old-town-hill",
    "photoCredit": "The Trustees of Reservations",
    "photoAlt": "Old Town Hill creek",
    "photoExternal": false
  },
  "mini-arcadia-wildlife-sanctuary": {
    "photoSource": "https://www.massaudubon.org/places-to-explore/wildlife-sanctuaries/arcadia",
    "photoCredit": "Mass Audubon",
    "photoAlt": "Trail in a forest at Arcadia",
    "photoExternal": false
  },
  "ma-tidmarsh": {
    "photoSource": "https://www.massaudubon.org/places-to-explore/wildlife-sanctuaries/tidmarsh",
    "photoCredit": "K. Foresto / Mass Audubon",
    "photoAlt": "A wooden boardwalk cuts through green vegetation and trees.",
    "photoExternal": false
  },
  "ma-eagle-lake": {
    "photoSource": "https://www.massaudubon.org/places-to-explore/wildlife-sanctuaries/eagle-lake",
    "photoCredit": "K. Foresto / Mass Audubon",
    "photoAlt": "Trail covered in orange and yellow fallen leaves, leading into a forest with yellow leaves.",
    "photoExternal": false
  },
  "mini-hubbard-park": {
    "photoSource": "https://commons.wikimedia.org/wiki/File:MontpelierVT_HubbardParkTower_20170813_%2835783516913%29.jpg",
    "photoCredit": "Photographer credited on Wikimedia Commons",
    "photoAlt": "The stone observation tower in Hubbard Park",
    "photoExternal": false
  },
  "vt-elmore-mountain": {
    "photoSource": "https://commons.wikimedia.org/wiki/File:Elmore_State_Park_-_fire_tower_%284285020043%29.jpg",
    "photoCredit": "Photographer credited on Wikimedia Commons",
    "photoAlt": "The fire tower at Elmore State Park",
    "photoExternal": false
  },
  "mount-norwottuck": {
    "photoSource": "https://commons.wikimedia.org/wiki/File:Mount_Norwottuck.JPG",
    "photoCredit": "Ericshawwhite / Wikimedia Commons",
    "photoAlt": "The valley from the summit of Mount Norwottuck",
    "photoExternal": false,
    "license": [
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/"
    ]
  },
  "mini-bradbury-mountain": {
    "photoSource": "https://commons.wikimedia.org/wiki/File:Bradbury_Mountain_State_Park.jpg",
    "photoCredit": "Me in ME / Wikimedia Commons",
    "photoAlt": "Sunset from Bradbury Mountain",
    "photoExternal": false
  },
  "me-bethel-community-forest": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/bethel-community-forest-hiking",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Overlook in Bethel Community Forest",
    "photoExternal": false
  },
  "ri-roger-williams-park": {
    "photoSource": "https://www.tclf.org/landscapes/roger-williams-park",
    "photoCredit": "Photo via tclf.org",
    "photoAlt": "Roger Williams Park Footbridge",
    "photoExternal": false
  },
  "me-roberts-farm-preserve": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/roberts-farm-preserve",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Autumn Forest Trail at Roberts Farm Preserve",
    "photoExternal": false
  },
  "ri-wolf-hill-forest-preserve": {
    "photoSource": "https://www.visitrhodeisland.com/listing/wolf-hill-forest-preserve-mercer-overlook/11439/",
    "photoCredit": "Photo via visitrhodeisland.com",
    "photoAlt": "Wolf Hill Forest Preserve Trail",
    "photoExternal": false
  },
  "me-noyes-mountain": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/noyes-mountain-preserve",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Overlook on Noyes Mountain Preserve",
    "photoExternal": false
  },
  "nh-blue-job-mountain": {
    "photoSource": "https://www.weareoutgrown.org/places/blue-job-mountain-2",
    "photoCredit": "Photo via weareoutgrown.org",
    "photoAlt": "Blue Job Mountain Trail",
    "photoExternal": false
  },
  "ri-lime-rock-preserve": {
    "photoSource": "https://tourblackstone.com/listing/lime-rock-preserve/1206/",
    "photoCredit": "Photo via tourblackstone.com",
    "photoAlt": "Summer Hike at Lime Rock Preserve",
    "photoExternal": false
  },
  "me-bald-mountain-oquossoc": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/bald-mountain/1000",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Sunset Summit Solitude",
    "photoExternal": false
  },
  "vt-shelburne-bay-park": {
    "photoSource": "https://www.trailfinder.info/trails/trail/shelburne-bay-park",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Shelburne Bay Park Rec Path",
    "photoExternal": false
  },
  "me-ferry-beach-state-park": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/ferry-beach-state-park",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Autumn Boardwalk Trail",
    "photoExternal": false
  },
  "me-androscoggin-riverlands": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/androscoggin-riverlands-state-park-snowshoe-trails",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Winter Forest Snowshoe Trail",
    "photoExternal": false
  },
  "vt-mills-riverside-park": {
    "photoSource": "https://www.millsriversidepark.org/",
    "photoCredit": "Photo via millsriversidepark.org",
    "photoAlt": "Red Covered Bridge at Mills Riverside Park",
    "photoExternal": false
  },
  "me-saco-heath-preserve": {
    "photoSource": "https://mymaine.org/hikesandtrails/sacoheathpreserve",
    "photoCredit": "Photo via mymaine.org",
    "photoAlt": "Saco Heath Preserve Boardwalk",
    "photoExternal": false
  },
  "me-bauneg-beg-mountain": {
    "photoSource": "https://www.nhmountainhiking.com/hike/bauneg/whack-big.html",
    "photoCredit": "Photo via nhmountainhiking.com",
    "photoAlt": "Bauneg Beg Mountain Forest Trail",
    "photoExternal": false
  },
  "vt-cady-hill-forest": {
    "photoSource": "https://www.stowelandtrust.org/work/land-protection/conserved/cady-hill-forest",
    "photoCredit": "Photo via stowelandtrust.org",
    "photoAlt": "Forest Trail Exploration",
    "photoExternal": false
  },
  "ma-fresh-pond": {
    "photoSource": "https://www.cambridgema.gov/digital/stories/2026/thecambridgelifespring2026/freshpondreservationarespitefromhecticcitylife",
    "photoCredit": "Photo via cambridgema.gov",
    "photoAlt": "Fresh Pond Reservation Pathway",
    "photoExternal": false
  },
  "nh-skatutakee-mountain": {
    "photoSource": "https://www.vftt.org/threads/skatutakee-mountain-hiking-in-the-harris-center-preserve-hancock-nh.44695/",
    "photoCredit": "Photo via vftt.org",
    "photoAlt": "Summit View on Skatutakee Mountain",
    "photoExternal": false
  },
  "ma-benedict-pond": {
    "photoSource": "https://berkshirehikes.blogspot.com/2011/12/benedict-pond-loop-trail-in-beartown.html",
    "photoCredit": "Photo via berkshirehikes.blogspot.com",
    "photoAlt": "Benedict Pond Loop Trail Reflection",
    "photoExternal": false
  },
  "me-kennebec-highlands-sanders-hill": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/kennebec-highlands-sanders-hill",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Kennebec Highlands Ridge Trail",
    "photoExternal": false
  },
  "ma-hoosac-range-sunset-rock": {
    "photoSource": "https://www.bnrc.org/story/bnrc-and-you-expand-hoosac-range-reserve-for-wildlife",
    "photoCredit": "Photo via bnrc.org",
    "photoAlt": "Hikers on the Hoosac Range Overlook",
    "photoExternal": false
  },
  "ri-sakonnet-greenway": {
    "photoSource": "https://meredithewenson.com/rhode-island-hiking-collective",
    "photoCredit": "Photo via meredithewenson.com",
    "photoAlt": "Autumn Hike on Sakonnet Greenway Trail",
    "photoExternal": false
  },
  "ma-spruce-hill": {
    "photoSource": "https://www.nhmountainhiking.com/hike/spruce5/trail-big.html",
    "photoCredit": "Photo via nhmountainhiking.com",
    "photoAlt": "Busby Trail on Spruce Hill",
    "photoExternal": false
  },
  "vt-victory-basin": {
    "photoSource": "https://www.trailfinder.info/trails/trail/victory-state-forest-trails",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Autumn Boardwalk Trail",
    "photoExternal": false
  },
  "nh-belknap-mountain": {
    "photoSource": "https://www.franklinsites.com/hikephotos/NewHampshire/belknapmtn-2015-1027.php",
    "photoCredit": "Photo via franklinsites.com",
    "photoAlt": "Belknap Mountain Red Trail in Autumn",
    "photoExternal": false
  },
  "ri-weetamoo-woods": {
    "photoSource": "https://www.visitrhodeisland.com/listing/weetamoo-woods/8683/",
    "photoCredit": "Photo via visitrhodeisland.com",
    "photoAlt": "Weetamoo Woods Rocky Ridge Trail",
    "photoExternal": false
  },
  "me-debsconeag-ice-caves": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/debsconeag-lakes-wilderness-area-ice-caves",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Ice Cave Trail in Debsconeag Lakes Wilderness Area",
    "photoExternal": false
  },
  "me-blue-hill-mountain": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/blue-hill-mountain",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Blue Hill Mountain Stone Stairway",
    "photoExternal": false
  },
  "ri-pocasset-ridge": {
    "photoSource": "https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/pocasset-ridge-conservation-area/",
    "photoCredit": "Photo via nature.org",
    "photoAlt": "Autumn Forest Lane",
    "photoExternal": false
  },
  "me-bradley-sunkhaze-preserve": {
    "photoSource": "https://hikinginmaine.blog/2024/10/30/bradley-sunkhaze-preserve/",
    "photoCredit": "Photo via hikinginmaine.blog",
    "photoAlt": "Sunrise Over Boggy Meadow",
    "photoExternal": false
  },
  "ct-northwest-park": {
    "photoSource": "https://myhikes.org/trails/brookside-trail-northwest-park",
    "photoCredit": "Photo via myhikes.org",
    "photoAlt": "Brookside Trail Autumn Scene",
    "photoExternal": false
  },
  "ct-west-suffield-mountain": {
    "photoSource": "https://boxingthenet.blogspot.com/2012/10/west-suffield-mountain.html",
    "photoCredit": "Photo via boxingthenet.blogspot.com",
    "photoAlt": "West Suffield Mountain Autumn Ridge",
    "photoExternal": false
  },
  "me-scopan-mountain": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/scopan-mountain-trail",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Scopan Mountain Trail Overlook",
    "photoExternal": false
  },
  "ri-tillinghast-pond": {
    "photoSource": "https://www.masterson-photography.com/store/p/tillinghast-pond-management-area",
    "photoCredit": "Photo via masterson-photography.com",
    "photoAlt": "Tillinghast Pond Management Area",
    "photoExternal": false
  },
  "nh-pine-park": {
    "photoSource": "https://www.trailfinder.info/trails/trail/pine-park-trails",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Pine Park Accessible Trail",
    "photoExternal": false
  },
  "vt-camp-plymouth-vista-trail": {
    "photoSource": "https://www.trailfinder.info/trails/trail/camp-plymouth-state-park",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Rustic Log Steps on Vista Trail",
    "photoExternal": false
  },
  "nh-farnum-hill-reserve": {
    "photoSource": "https://lebanonnh.gov/CivicAlerts.asp?AID=1866&ARC=3962",
    "photoCredit": "Photo via lebanonnh.gov",
    "photoAlt": "Farnum Hill Reserve Winter Forest",
    "photoExternal": false
  },
  "ma-mount-pisgah": {
    "photoSource": "https://www.svtweb.org/properties/page/mount-pisgah-conservation-area-berlin-and-northborough",
    "photoCredit": "Photo via svtweb.org",
    "photoAlt": "Meadow Trail at Mount Pisgah",
    "photoExternal": false
  },
  "ct-old-furnace-ross-cliffs": {
    "photoSource": "https://www.cttrailfinder.com/trails/trail/old-furnace-state-park",
    "photoCredit": "Photo via cttrailfinder.com",
    "photoAlt": "Old Furnace State Park Boardwalk Trail",
    "photoExternal": false
  },
  "me-cutler-coast": {
    "photoSource": "https://mymaine.org/hikesandtrails/Cutlercoast",
    "photoCredit": "Photo via mymaine.org",
    "photoAlt": "Forest Trail with Exposed Roots",
    "photoExternal": false
  },
  "vt-putney-mountain": {
    "photoSource": "https://www.trailfinder.info/trails/trail/putney-mountain-association-putney-mountain-trails/1000",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Putney Mountain Summit View",
    "photoExternal": false
  },
  "vt-retreat-farm": {
    "photoSource": "https://www.retreatfarm.org/whats-new/hogel-trail",
    "photoCredit": "Photo via retreatfarm.org",
    "photoAlt": "Hogle Trail Meadow Boardwalk",
    "photoExternal": false
  },
  "regional-mount-agamenticus": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/mount-agamenticus",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Mount Agamenticus Universal Access Trail",
    "photoExternal": false
  },
  "vt-hogback-mountain": {
    "photoSource": "https://www.trailfinder.info/trails/trail/hogback-mountain-conservation-area-south-side",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Sunset Snowshoe Hike",
    "photoExternal": false
  },
  "regional-east-peak-hanging-hills": {
    "photoSource": "https://www.raggedmtn.org/east-peak-bouldering",
    "photoCredit": "Photo via raggedmtn.org",
    "photoAlt": "East Peak Bouldering Approach",
    "photoExternal": false
  },
  "regional-west-peak-hanging-hills": {
    "photoSource": "https://boxingthenet.blogspot.com/2012/04/west-peak-meriden.html",
    "photoCredit": "Photo via boxingthenet.blogspot.com",
    "photoAlt": "West Peak Overlook",
    "photoExternal": false
  },
  "mini-sachuest-point-national-wildlife-refuge": {
    "photoSource": "https://www.discovernewport.org/listing/sachuest-point-national-wildlife-refuge/389/",
    "photoCredit": "Photo via discovernewport.org",
    "photoAlt": "Coastal Family Hike at Sachuest Point",
    "photoExternal": false
  },
  "mini-canonchet-farm": {
    "photoSource": "https://www.canonchet.org/habitat.php",
    "photoCredit": "Photo via canonchet.org",
    "photoAlt": "Canonchet Farm Forest Trail",
    "photoExternal": false
  },
  "mini-maxwell-mays-wildlife-refuge": {
    "photoSource": "https://www.komoot.com/es-es/explore/232149/maxwell-mays-wildlife-refuge-cosas-que-hacer",
    "photoCredit": "Photo via komoot.com",
    "photoAlt": "Pine Forest Trail in Maxwell Mays Wildlife Refuge",
    "photoExternal": false
  },
  "mini-fisherville-brook-wildlife-refuge": {
    "photoSource": "https://asri.org/hike/wildliferefuges/fisherville-brook-wildlife-refuge.html",
    "photoCredit": "Photo via asri.org",
    "photoAlt": "Fisherville Brook Boardwalk",
    "photoExternal": false
  },
  "mini-rodmans-hollow": {
    "photoSource": "https://www.blockislandinfo.com/listing/rodmans-hollow/315/",
    "photoCredit": "Photo via blockislandinfo.com",
    "photoAlt": "Rodman’s Hollow Trail Vista",
    "photoExternal": false
  },
  "mini-hodge-family-wildlife-preserve": {
    "photoSource": "https://www.bostonglobe.com/2024/02/20/metro/state-that-values-farms-forests-open-space-must-fund-land-conservation/",
    "photoCredit": "Photo via bostonglobe.com",
    "photoAlt": "Sunset Path at Hodge Family Wildlife Preserve",
    "photoExternal": false
  },
  "mini-bald-pate-preserve": {
    "photoSource": "https://www.mainetourism.com/listing/bald-pate-mountain-preserve/7040/",
    "photoCredit": "Photo via mainetourism.com",
    "photoAlt": "Forest Trail at Bald Pate Mountain Preserve",
    "photoExternal": false
  },
  "mini-amherst-mountains-community-forest": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/amherst-mountains-community-forest-ducktail-and-partridge-pond-trails",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Ducktail Pond Trail in Amherst Mountains Community Forest",
    "photoExternal": false
  },
  "mini-la-verna-preserve": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/la-verna-preserve",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "La Verna Preserve Coastal View",
    "photoExternal": false
  },
  "mini-fields-pond": {
    "photoSource": "https://hikinginmaine.blog/2023/09/19/fields-pond-audubon-center-holden-me/",
    "photoCredit": "Photo via hikinginmaine.blog",
    "photoAlt": "Fields Pond Audubon Center Mowed Path",
    "photoExternal": false
  },
  "mini-bafflin-sanctuary": {
    "photoSource": "https://explorect.org/bafflin-sanctuary/",
    "photoCredit": "Photo via explorect.org",
    "photoAlt": "Wappoquia Brook at Bafflin Sanctuary",
    "photoExternal": false
  },
  "mini-babcock-preserve": {
    "photoSource": "https://www.greenwichtime.com/local/article/Walking-into-Spring-at-Babcock-Preserve-13704093.php",
    "photoCredit": "Photo via greenwichtime.com",
    "photoAlt": "Spring Walk at Babcock Preserve",
    "photoExternal": false
  },
  "mini-mohawk-state-forest": {
    "photoSource": "https://stateparks.com/mohawk_state_forest_in_connecticut.html",
    "photoCredit": "Photo via stateparks.com",
    "photoAlt": "Mohawk State Forest Overlook",
    "photoExternal": false
  },
  "mini-centennial-woods-natural-area": {
    "photoSource": "https://litterwithastorytotell.blogspot.com/2015/03/uvm-centennial-woods-natural-area-south.html",
    "photoCredit": "Photo via litterwithastorytotell.blogspot.com",
    "photoAlt": "Winter Trail in Centennial Woods",
    "photoExternal": false
  },
  "mini-groton-state-forest": {
    "photoSource": "https://www.trailfinder.info/trails/trail/groton-state-forest-kettle-pond",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Kettle Pond Boardwalk in Groton State Forest",
    "photoExternal": false
  },
  "mini-depierrefeu-willard-pond-wildlife-sanc": {
    "photoSource": "https://www.trailfinder.info/trails/trail/depierrefeu-willard-pond-sanctuary-nh-audubon",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Winter at Willard Pond",
    "photoExternal": false
  },
  "mini-lowell-lake-state-park": {
    "photoSource": "https://www.trailfinder.info/trails/trail/lowell-lake-state-park",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Lowell Lake Trail Shoreline View",
    "photoExternal": false
  },
  "mini-foster-s-pond-natural-area": {
    "photoSource": "https://www.fosterspond.org/FP_reservation.html",
    "photoCredit": "Photo via fosterspond.org",
    "photoAlt": "Foster’s Pond Reservation Trail",
    "photoExternal": false
  },
  "me-bangor-city-forest": {
    "photoSource": "https://www.bangormaine.gov/528/City-Forest-Boardwalk",
    "photoCredit": "Photo via bangormaine.gov",
    "photoAlt": "Rolland F. Perry City Forest Boardwalk",
    "photoExternal": false
  },
  "vt-paradise-park": {
    "photoSource": "https://www.trailfinder.info/trails/trail/paradise-park",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Paradise Park Trailhead Entrance",
    "photoExternal": false
  },
  "mini-cutts-island-trail": {
    "photoSource": "https://www.komoot.com/smarttour/e1378872780/cutt-s-island-trail-loop-rachel-carson-national-wildlife-refuge-kittery",
    "photoCredit": "Photo via komoot.com",
    "photoAlt": "Coastal Marsh Trail",
    "photoExternal": false
  },
  "nh-pawtuckaway-south-mountain": {
    "photoSource": "https://www.nhmountainhiking.com/hike/pawtuckaway/view.html",
    "photoCredit": "Photo via nhmountainhiking.com",
    "photoAlt": "View from the Pawtuckaway South Mountain fire tower",
    "photoExternal": false
  },
  "mini-cumberland-monastery": {
    "photoSource": "https://haunted-historical-places-to-explore-in-rhode-island-7.webnode.page/l/the-cumberland-monastery/",
    "photoCredit": "Photo via haunted-historical-places-to-explore-in-rhode-island-7.webnode.page",
    "photoAlt": "Sunlit Winter Forest Trail",
    "photoExternal": false
  },
  "mini-hawkins-pond": {
    "photoSource": "https://www.alltrails.com/poi/us/rhode-island/chepachet/hawkins-pond",
    "photoCredit": "Photo via alltrails.com",
    "photoAlt": "Tranquil Forest Pond",
    "photoExternal": false
  },
  "me-bald-ledge": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/bald-ledge-preserve",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Bald Ledge Preserve Trail",
    "photoExternal": false
  },
  "me-hunter-cove-uplands": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/hunter-cove-uplands",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Hunter Cove Uplands Lakeside View",
    "photoExternal": false
  },
  "ri-rome-point": {
    "photoSource": "https://www.asergeev.com/pictures/archives/compress/2004/426/18.htm",
    "photoCredit": "Photo via asergeev.com",
    "photoAlt": "Rome Point and Fox Island in Narragansett Bay",
    "photoExternal": false
  },
  "nh-pulpit-rock": {
    "photoSource": "https://www.theoutbound.com/new-hampshire/hiking/hike-pulpit-rock-conservation-area/photos",
    "photoCredit": "Photo via theoutbound.com",
    "photoAlt": "Autumn Trail at Pulpit Rock Conservation Area",
    "photoExternal": false
  },
  "nh-catamount-hill": {
    "photoSource": "https://www.trailforks.com/trails/catamount-hill/",
    "photoCredit": "Photo via trailforks.com",
    "photoAlt": "Catamount Hill Forest Trail",
    "photoExternal": false
  },
  "me-howard-hill": {
    "photoSource": "https://www.tklt.org/howardhill",
    "photoCredit": "Photo via tklt.org",
    "photoAlt": "Howard Hill Panorama",
    "photoExternal": false
  },
  "nh-pitcher-mountain": {
    "photoSource": "https://www.franklinsites.com/hikephotos/NewHampshire/pitchermtn-2013-0424.php",
    "photoCredit": "Photo via franklinsites.com",
    "photoAlt": "Pitcher Mountain Summit Panorama",
    "photoExternal": false
  },
  "ct-valley-falls-park": {
    "photoSource": "https://www.cttrailfinder.com/trails/trail/valley-falls-park-trails",
    "photoCredit": "Photo via cttrailfinder.com",
    "photoAlt": "Valley Falls Park Trail Fork",
    "photoExternal": false
  },
  "ma-rocky-woods": {
    "photoSource": "https://campsite-usa.com/campsite/rocky-woods-reservation",
    "photoCredit": "Photo via campsite-usa.com",
    "photoAlt": "Serene Pine-Forest Pond",
    "photoExternal": false
  },
  "ma-mount-grace": {
    "photoSource": "https://www.mit.edu/~jfc/pictures/Grace/",
    "photoCredit": "Photo via mit.edu",
    "photoAlt": "Mount Grace Autumn Vista",
    "photoExternal": false
  },
  "regional-lookout-mountain-manchester": {
    "photoSource": "https://www.hikingproject.com/trail/7093112/lookout-mountain-trail",
    "photoCredit": "Photo via hikingproject.com",
    "photoAlt": "Lookout Mountain Winter Overlook",
    "photoExternal": false
  },
  "great-blue-hill": {
    "photoSource": "https://www.komoot.com/smarttour/e1773933985/skyline-trail-loop-blue-hill-observatory-blue-hills-reservation",
    "photoCredit": "Photo via komoot.com",
    "photoAlt": "Great Blue Hill Skyline Trail Rock Section",
    "photoExternal": false
  },
  "mini-androscoggin-river-bicycle-and-pedestrian-path": {
    "photoSource": "https://www.bringfido.com/attraction/9069/",
    "photoCredit": "Photo via bringfido.com",
    "photoAlt": "Androscoggin River Bicycle Path",
    "photoExternal": false
  },
  "mini-mono-pond-state-park-reserve": {
    "photoSource": "https://www.ctvisit.com/listings/mono-pond-state-park-reserve",
    "photoCredit": "Photo via ctvisit.com",
    "photoAlt": "Autumn Reflection at Mono Pond State Park Reserve",
    "photoExternal": false
  },
  "mini-georgia-town-forest": {
    "photoSource": "https://storymaps.arcgis.com/stories/012e5c41e3b34a6b94d58ebf646ba64c",
    "photoCredit": "Photo via storymaps.arcgis.com",
    "photoAlt": "Silver Lake Woods",
    "photoExternal": false
  },
  "mini-kingsland-bay-state-park": {
    "photoSource": "https://sscruisingadventure.blogspot.com/2012/08/aug-20-kingsland-bay-state-park-vt.html",
    "photoCredit": "Photo via sscruisingadventure.blogspot.com",
    "photoAlt": "Kingsland Bay State Park Vista",
    "photoExternal": false
  },
  "me-table-rock-grafton-notch": {
    "photoSource": "https://www.aroundnewenglandpodcast.com/me-table-rock",
    "photoCredit": "Photo via aroundnewenglandpodcast.com",
    "photoAlt": "Summit View on Table Rock Trail",
    "photoExternal": false
  },
  "ma-lynn-woods": {
    "photoSource": "https://www.lynncommunitydevelopment.com/lynnwoods",
    "photoCredit": "Photo via lynncommunitydevelopment.com",
    "photoAlt": "Autumn Trail in Lynn Woods",
    "photoExternal": false
  },
  "me-barred-island-preserve": {
    "photoSource": "https://www.trailforks.com/trails/barred-island-trail/",
    "photoCredit": "Photo via trailforks.com",
    "photoAlt": "Barred Island Trail Rooted Path",
    "photoExternal": false
  },
  "mini-amethyst-brook-wildlands": {
    "photoSource": "https://www.patrickzephyrphoto.com/photo/forest-glow/",
    "photoCredit": "Photo via patrickzephyrphoto.com",
    "photoAlt": "Forest Glow at Amethyst Brook",
    "photoExternal": false
  },
  "mini-eagle-mountain-natural-area": {
    "photoSource": "https://www.trailfinder.info/trails/trail/eagle-mountain",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Eagle Mountain Autumn Overlook",
    "photoExternal": false
  },
  "mini-crystal-spring-farm-north": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/crystal-spring-farm-north",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Crystal Spring Farm North Trail",
    "photoExternal": false
  },
  "ct-mount-misery": {
    "photoSource": "https://www.ctinsider.com/connecticutmagazine/article/mount-misery-hiking-pachaug-state-forest-18563924.php",
    "photoCredit": "Photo via ctinsider.com",
    "photoAlt": "Mount Misery Summit Panorama",
    "photoExternal": false
  },
  "mini-emerald-lake-state-park": {
    "photoSource": "https://www.trailfinder.info/trails/trail/emerald-lake-state-park",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Emerald Lake Ridge Overlook",
    "photoExternal": false
  },
  "me-basin-preserve": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/sprague-pond-preserve?lid=14",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Sprague Pond Overlook",
    "photoExternal": false
  },
  "ri-duval-trail": {
    "photoSource": "https://nehikes.wixsite.com/nehikes/post/duval-trail",
    "photoCredit": "Photo via nehikes.wixsite.com",
    "photoAlt": "DuVal Trail Pond View",
    "photoExternal": false
  },
  "me-ovens-mouth-west": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/ovens-mouth-preserve",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Ovens Mouth Preserve Shoreline",
    "photoExternal": false
  },
  "ri-browning-woods": {
    "photoSource": "https://sports.yahoo.com/want-great-place-educational-family-100137129.html",
    "photoCredit": "Photo via sports.yahoo.com",
    "photoAlt": "Browning Woods Farm Boardwalk",
    "photoExternal": false
  },
  "ri-canonchet-brook-preserve": {
    "photoSource": "https://www.islands.com/1976989/hopkinton-rhode-island-favorite-small-town-historic-treasure-beaches-birdwatching-miles-trails/",
    "photoCredit": "Photo via islands.com",
    "photoAlt": "Canonchet Brook Preserve Stream",
    "photoExternal": false
  },
  "me-woodbury-sanctuary": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/woodbury-nature-conservancy",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Woodbury Nature Conservancy Trail",
    "photoExternal": false
  },
  "ma-mahanna-cobble": {
    "photoSource": "https://www.bnrc.org/story/my-visit-to-mahanna-cobble",
    "photoCredit": "Photo via bnrc.org",
    "photoAlt": "Winter Vista at Mahanna Cobble",
    "photoExternal": false
  },
  "vt-shaw-outdoor-center": {
    "photoSource": "https://www.trailfinder.info/trails/trail/paine-mountain-trail-system",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Autumn Forest Trail",
    "photoExternal": false
  },
  "ri-mount-tom-arcadia": {
    "photoSource": "https://www.trailforks.com/trails/mt-tom-trail-e/",
    "photoCredit": "Photo via trailforks.com",
    "photoAlt": "Forest Trail Blocked by Fallen Log",
    "photoExternal": false
  },
  "ma-dar-state-forest-moore-hill": {
    "photoSource": "https://thedyrt.com/camping/massachusetts/massachusetts-d-a-r-state-forest",
    "photoCredit": "Photo via thedyrt.com",
    "photoAlt": "Forest Hike at DAR State Forest",
    "photoExternal": false
  },
  "vt-buckner-preserve": {
    "photoSource": "https://youngforest.org/sites/default/files/2023-08/buckner-preserve-description-2023_1.pdf#page=1",
    "photoCredit": "The Nature Conservancy in Vermont",
    "photoAlt": "View over the lake and valleys at the Buckner Memorial Preserve",
    "photoExternal": false
  },
  "ri-sprague-farm": {
    "photoSource": "https://www.trailforks.com/trails/sprague-trail-white-rectangle/",
    "photoCredit": "Photo via trailforks.com",
    "photoAlt": "Sprague Farm Town Forest Trailhead Sign",
    "photoExternal": false
  },
  "ma-blackstone-lookout-rock": {
    "photoSource": "https://www.discovercentralma.org/listing/lookout-rock/378/",
    "photoCredit": "Photo via discovercentralma.org",
    "photoAlt": "Lookout Rock Panorama",
    "photoExternal": false
  },
  "mini-dr-john-champlin-glacier-park": {
    "photoSource": "https://www.trailforks.com/trails/the-other-one-438902/",
    "photoCredit": "Photo via trailforks.com",
    "photoAlt": "Stone Slab Staircase on Forest Trail",
    "photoExternal": false
  },
  "mini-cuttyhunk-brook-preserve": {
    "photoSource": "https://ehaweb.blogspot.com/2012/05/new-hiking-trail-in-exeter-from-nature.html",
    "photoCredit": "Photo via ehaweb.blogspot.com",
    "photoAlt": "Historic Stone Foundation in Exeter Forest",
    "photoExternal": false
  },
  "mini-crystal-spring-farm-south": {
    "photoSource": "https://www.mainetrailfinder.com/trails/trail/crystal-spring-farm-north",
    "photoCredit": "Photo via mainetrailfinder.com",
    "photoAlt": "Forest Labyrinth Walk",
    "photoExternal": false
  },
  "mini-dividend-pond-open-space": {
    "photoSource": "https://www.mikegetslost.com/post/dividend-pond-rocky-hill-connecticut",
    "photoCredit": "Photo via mikegetslost.com",
    "photoAlt": "Waterfall and Ruins at Dividend Pond",
    "photoExternal": false
  },
  "mini-greater-goose-pond-forest": {
    "photoSource": "https://gettinglosttogether.com/hiking-trail-reviews/2021/3/14/goose-pond",
    "photoCredit": "Photo via gettinglosttogether.com",
    "photoAlt": "Winter Trail by a Frozen Pond",
    "photoExternal": false
  },
  "mini-gumpas-pond-reservation-area": {
    "photoSource": "https://www.nhmagazine.com/pelhams-hidden-gems/",
    "photoCredit": "Photo via nhmagazine.com",
    "photoAlt": "Gumpas Pond Serenity",
    "photoExternal": false
  },
  "mini-kimball-pond-tract": {
    "photoSource": "https://www.dunbartonconservation.org/news/2018/6/14/new-foot-bridge-built-at-kimball-pond",
    "photoCredit": "Photo via dunbartonconservation.org",
    "photoAlt": "New Footbridge at Kimball Pond",
    "photoExternal": false
  },
  "vt-preston-pond": {
    "photoSource": "https://friendsofprestonpond.blogspot.com/",
    "photoCredit": "Photo via friendsofprestonpond.blogspot.com",
    "photoAlt": "Preston Pond’s Autumn Beavers",
    "photoExternal": false
  },
  "mini-fort-wildlife-refuge": {
    "photoSource": "https://www.theoutbound.com/rhode-island/hiking/hike-the-fort-wildlife-refuge",
    "photoCredit": "Photo via theoutbound.com",
    "photoAlt": "Pond One at Fort Wildlife Refuge",
    "photoExternal": false
  },
  "nh-oyster-river-forest": {
    "photoSource": "https://www.trailfinder.info/trails/trail/oyster-river-forest-and-spruce-hole-conservation-area",
    "photoCredit": "Photo via trailfinder.info",
    "photoAlt": "Oyster River Forest Trailhead",
    "photoExternal": false
  },
  "mini-head-of-tide-preserve": {
    "photoSource": "https://www.coastalmountains.org/preserves/head-of-tide-preserve/",
    "photoCredit": "OPIA Creative via Coastal Mountains Land Trust",
    "photoAlt": "Head of Tide Preserve in Belfast, Maine",
    "photoExternal": false
  },
  "ri-crawley-preserve": {
    "photoSource": "https://exploreri.org/gSiteReport2.php?siteID=11&src=siteList",
    "photoCredit": "Photo via exploreri.org",
    "photoAlt": "Falls at Crawley Preserve",
    "photoExternal": false
  },
  "ma-mount-warner": {
    "photoSource": "https://thetrustees.org/place/mount-warner/",
    "photoCredit": "Photo via thetrustees.org",
    "photoAlt": "Mount Warner Reservation",
    "photoExternal": false
  },
  "vt-amity-pond": {
    "photoSource": "https://theparkexplorervt.wordpress.com/2019/11/03/amity-pond-natural-area-an-unexpected-treat/",
    "photoCredit": "The Park Explorer VT",
    "photoAlt": "Entrance sign at Amity Pond Natural Area",
    "photoExternal": false
  },
  "mini-ames-family-open-space": {
    "photoSource": "https://oldlyme-ct.gov/376/Ames-Open-Space",
    "photoCredit": "Photo via oldlyme-ct.gov",
    "photoAlt": "Sheep’s Ledge on the Blue Trail at Ames Open Space",
    "photoExternal": false
  },
  "mini-maple-shade-town-forest": {
    "photoSource": "https://northernwoodlands.org/blog/article/ethan-tapper",
    "photoCredit": "Photo via northernwoodlands.org",
    "photoAlt": "A guided walk in Maple Shade Town Forest, Westford",
    "photoExternal": false
  },
  "mini-burlingame-preserve": {
    "photoSource": "https://mandyandlexi.com/other_states/cumberland.html#burlingame",
    "photoCredit": "Photo via mandyandlexi.com",
    "photoAlt": "Burlingame Preserve trail in Cumberland",
    "photoExternal": false
  },
  "mini-yawgoo-pond-preserve": {
    "photoSource": "https://sklt.org/wp-content/uploads/2022/02/SKLT-SiteLines_WINTER2022Issue.pdf#page=1",
    "photoCredit": "South Kingstown Land Trust",
    "photoAlt": "Winter pond photograph accompanying the land trust’s Yawgoo Pond feature",
    "photoExternal": false
  }
};

// Match photo information by hike id. Object.assign adds those fields to the trail object.
for (const trail of trails) {
  if (cardPhotos[trail.id]) Object.assign(trail, cardPhotos[trail.id]);
}
