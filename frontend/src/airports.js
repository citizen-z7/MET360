const airports = [
  {
    name: "Huntsville Airport",
    city: "Huntsville",
    state: "Alabama",
    lat: 34.6376946,
    lng: -86.7794022
  },
  {
    name: "Dothan Regional Airport",
    city: "Dothan",
    state: "Alabama",
    lat: 31.3148738,
    lng: -85.448721
  },
  {
    name: "Huntsville International Airport (Carl T. Jones Field)",
    city: "Huntsville",
    state: "Alabama",
    lat: 34.6376946,
    lng: -86.7794022
  },
  {
    name: "Mobile Regional Airport",
    city: "Mobile",
    state: "Alabama",
    lat: 30.6924905,
    lng: -88.2481238
  },
  {
    name: "Montgomery Regional Airport (Dannelly Field)",
    city: "Montgomery",
    state: "Alabama",
    lat: 32.3047807,
    lng: -86.3932201
  },
  {
    name: "Merrill Field",
    city: "Anchorage",
    state: "Alaska",
    lat: 61.2159196,
    lng: -149.844506
  },
  {
    name: "Ted Stevens Anchorage International Airport",
    city: "Anchorage",
    state: "Alaska",
    lat: 61.1769199,
    lng: -149.9931672
  },
  {
    name: "Bethel Airport (also see Bethel Seaplane Base)",
    city: "Bethel",
    state: "Alaska",
    lat: 60.791008,
    lng: -161.7627936
  },
  {
    name: "Merle K. (Mudhole) Smith Airport",
    city: "Cordova",
    state: "Alaska",
    lat: 60.4920493,
    lng: -145.4784537
  },
  {
    name: "Deadhorse Airport (Prudhoe Bay Airport)",
    city: "Deadhorse",
    state: "Alaska",
    lat: 70.1949619,
    lng: -148.4655297
  },
  {
    name: "Dillingham Airport",
    city: "Dillingham",
    state: "Alaska",
    lat: 59.0429384,
    lng: -158.5097679
  },
  {
    name: "Fairbanks International Airport",
    city: "Fairbanks",
    state: "Alaska",
    lat: 64.8155467,
    lng: -147.8620365
  },
  {
    name: "Gustavus Airport",
    city: "Gustavus",
    state: "Alaska",
    lat: 58.4268406,
    lng: -135.7089786
  },
  {
    name: "Homer Airport",
    city: "Homer",
    state: "Alaska",
    lat: 59.6438716,
    lng: -151.4910094
  },
  {
    name: "Juneau International Airport",
    city: "Juneau",
    state: "Alaska",
    lat: 58.3566415,
    lng: -134.579982
  },
  {
    name: "Kenai Municipal Airport",
    city: "Kenai",
    state: "Alaska",
    lat: 60.5650126,
    lng: -151.24934
  },
  {
    name: "Ketchikan International Airport",
    city: "Ketchikan",
    state: "Alaska",
    lat: 55.3546217,
    lng: -131.7148415
  },
  {
    name: "King Salmon Airport",
    city: "King Salmon",
    state: "Alaska",
    lat: 58.6779121,
    lng: -156.654402
  },
  {
    name: "Klawock Airport (also see Klawock Seaplane Base)",
    city: "Klawock",
    state: "Alaska",
    lat: 55.5545982,
    lng: -133.1043948
  },
  {
    name: "Kodiak Airport (Benny Benson State Airport)",
    city: "Kodiak",
    state: "Alaska",
    lat: 57.7517278,
    lng: -152.4970085
  },
  {
    name: "Ralph Wien Memorial Airport",
    city: "Kotzebue",
    state: "Alaska",
    lat: 66.8886155,
    lng: -162.6022188
  },
  {
    name: "Nome Airport",
    city: "Nome",
    state: "Alaska",
    lat: 64.5107147,
    lng: -165.4473427
  },
  {
    name: "Petersburg James A. Johnson Airport",
    city: "Petersburg",
    state: "Alaska",
    lat: 56.8012919,
    lng: -132.9495832
  },
  {
    name: "Sitka Rocky Gutierrez Airport",
    city: "Sitka",
    state: "Alaska",
    lat: 57.0530203,
    lng: -135.3666729
  },
  {
    name: "Unalaska Airport (Tom Madsen/Dutch Harbor Airport)",
    city: "Unalaska",
    state: "Alaska",
    lat: 53.8960512,
    lng: -166.5428138
  },
  {
    name: "Wiley Post–Will Rogers Memorial Airport",
    city: "Utqiaġvik (Barrow)",
    state: "Alaska",
    lat: 71.2876031,
    lng: -156.7775558
  },
  {
    name: "Wrangell Airport (also see Wrangell Seaplane Base)",
    city: "Wrangell",
    state: "Alaska",
    lat: 56.4861594,
    lng: -132.3780271
  },
  {
    name: "Yakutat Airport (also see Yakutat Seaplane Base)",
    city: "Yakutat",
    state: "Alaska",
    lat: 59.5624802,
    lng: -139.7436743
  },
  {
    name: "Flagstaff Pulliam Airport",
    city: "Flagstaff",
    state: "Arizona",
    lat: 35.1403001,
    lng: -111.6736225
  },
  {
    name: "Phoenix–Mesa Gateway Airport (formerly Williams AFB)",
    city: "Mesa",
    state: "Arizona",
    lat: 33.3089832,
    lng: -111.6585102
  },
  {
    name: "Page Municipal Airport",
    city: "Page",
    state: "Arizona",
    lat: 36.9244417,
    lng: -111.4536669
  },
  {
    name: "Phoenix Sky Harbor International Airport",
    city: "Phoenix",
    state: "Arizona",
    lat: 33.4358825,
    lng: -112.0130465
  },
  {
    name: "Prescott Municipal Airport (Ernest A. Love Field)",
    city: "Prescott",
    state: "Arizona",
    lat: 34.6501415,
    lng: -112.4308332
  },
  {
    name: "Tucson International Airport",
    city: "Tucson",
    state: "Arizona",
    lat: 32.1145102,
    lng: -110.9418018
  },
  {
    name: "Yuma International Airport / MCAS Yuma",
    city: "Yuma",
    state: "Arizona",
    lat: 32.6685512,
    lng: -114.6017132
  },
  {
    name: "Northwest Arkansas National Airport",
    city: "Fayetteville",
    state: "Arizona",
    lat: 36.2805881,
    lng: -94.3071565
  },
  {
    name: "Fort Smith Regional Airport",
    city: "Fort Smith",
    state: "Arizona",
    lat: 35.3375519,
    lng: -94.3681871
  },
  {
    name: "Bill and Hillary Clinton National Airport (Adams Field) (was Little Rock National)",
    city: "Little Rock",
    state: "Arizona",
    lat: 34.7315075,
    lng: -92.2259081
  },
  {
    name: "Texarkana Regional Airport (Webb Field)",
    city: "Texarkana",
    state: "Arizona",
    lat: 33.4515182,
    lng: -93.9920785
  },
  {
    name: "California Redwood Coast–Humboldt County Airport",
    city: "Arcata/Eureka",
    state: "California",
    lat: 40.9709237,
    lng: -124.1091574
  },
  {
    name: "Meadows Field",
    city: "Bakersfield",
    state: "California",
    lat: 35.435711,
    lng: -119.0600635
  },
  {
    name: "Hollywood Burbank Airport (was Bob Hope Airport)",
    city: "Burbank",
    state: "California",
    lat: 34.1983166,
    lng: -118.3599785
  },
  {
    name: "Fresno Yosemite International Airport",
    city: "Fresno",
    state: "California",
    lat: 36.7782316,
    lng: -119.7191166
  },
  {
    name: "Long Beach Airport (Daugherty Field)",
    city: "Long Beach",
    state: "California",
    lat: 33.8161108,
    lng: -118.1538307
  },
  {
    name: "Los Angeles International Airport",
    city: "Los Angeles",
    state: "California",
    lat: 33.9432711,
    lng: -118.4094963
  },
  {
    name: "Monterey Regional Airport (was Monterey Peninsula Airport)",
    city: "Monterey",
    state: "California",
    lat: 36.58715,
    lng: -121.8488071
  },
  {
    name: "Oakland International Airport",
    city: "Oakland",
    state: "California",
    lat: 37.7190408,
    lng: -122.2221642
  },
  {
    name: "Ontario International Airport",
    city: "Ontario",
    state: "California",
    lat: 34.056002,
    lng: -117.6006671
  },
  {
    name: "John Wayne Airport (was Orange County Airport)",
    city: "Orange County",
    state: "California",
    lat: 33.6784916,
    lng: -117.8673508
  },
  {
    name: "Palm Springs International Airport",
    city: "Palm Springs",
    state: "California",
    lat: 33.8303238,
    lng: -116.5096217
  },
  {
    name: "Redding Municipal Airport",
    city: "Redding",
    state: "California",
    lat: 40.5058225,
    lng: -122.3022524
  },
  {
    name: "Sacramento International Airport",
    city: "Sacramento",
    state: "California",
    lat: 38.6944062,
    lng: -121.5913865
  },
  {
    name: "San Bernardino International Airport",
    city: "San Bernardino",
    state: "California",
    lat: 34.1009454,
    lng: -117.2470208
  },
  {
    name: "San Diego International Airport (Lindbergh Field)",
    city: "San Diego",
    state: "California",
    lat: 32.7324093,
    lng: -117.206236
  },
  {
    name: "San Francisco International Airport",
    city: "San Francisco",
    state: "California",
    lat: 37.6156279,
    lng: -122.3923327
  },
  {
    name: "Norman Y. Mineta San José International Airport",
    city: "San Jose",
    state: "California",
    lat: 37.3677001,
    lng: -121.931765
  },
  {
    name: "San Luis Obispo County Regional Airport (McChesney Field)",
    city: "San Luis Obispo",
    state: "California",
    lat: 35.2392513,
    lng: -120.640618
  },
  {
    name: "Santa Barbara Municipal Airport (Santa Barbara Airport)",
    city: "Santa Barbara",
    state: "California",
    lat: 34.4274835,
    lng: -119.8446018
  },
  {
    name: "Santa Maria Public Airport (Capt G. Allan Hancock Field)",
    city: "Santa Maria",
    state: "California",
    lat: 34.9008386,
    lng: -120.4593047
  },
  {
    name: "Charles M. Schulz–Sonoma County Airport",
    city: "Santa Rosa",
    state: "California",
    lat: 38.5084323,
    lng: -122.8159
  },
  {
    name: "Stockton Metropolitan Airport",
    city: "Stockton",
    state: "California",
    lat: 37.8968971,
    lng: -121.254056
  },
  {
    name: "San Luis Valley Regional Airport (Bergman Field)",
    city: "Alamosa",
    state: "Colorado",
    lat: 37.4438508,
    lng: -105.8670867
  },
  {
    name: "Aspen/Pitkin County Airport (Sardy Field)",
    city: "Aspen",
    state: "Colorado",
    lat: 39.2212712,
    lng: -106.8702023
  },
  {
    name: "City of Colorado Springs Municipal Airport",
    city: "Colorado Springs",
    state: "Colorado",
    lat: 38.8037001,
    lng: -104.71378
  },
  {
    name: "Denver International Airport",
    city: "Denver",
    state: "Colorado",
    lat: 39.8535219,
    lng: -104.6832615
  },
  {
    name: "Durango–La Plata County Airport",
    city: "Durango",
    state: "Colorado",
    lat: 37.1596763,
    lng: -107.7532903
  },
  {
    name: "Eagle County Regional Airport",
    city: "Eagle/Vail",
    state: "Colorado",
    lat: 39.6423144,
    lng: -106.919574
  },
  {
    name: "Grand Junction Regional Airport (Walker Field)",
    city: "Grand Junction",
    state: "Colorado",
    lat: 39.1196008,
    lng: -108.5313895
  },
  {
    name: "Gunnison–Crested Butte Regional Airport",
    city: "Gunnison",
    state: "Colorado",
    lat: 38.537159,
    lng: -106.9381779
  },
  {
    name: "Yampa Valley Airport (Yampa Valley Regional)",
    city: "Hayden",
    state: "Colorado",
    lat: 40.4847529,
    lng: -107.2223014
  },
  {
    name: "Montrose Regional Airport",
    city: "Montrose",
    state: "Colorado",
    lat: 38.5002391,
    lng: -107.9017883
  },
  {
    name: "Bradley International Airport",
    city: "Hartford",
    state: "Connecticut",
    lat: 41.9388775,
    lng: -72.6886063
  },
  {
    name: "Tweed-New Haven Airport",
    city: "New Haven",
    state: "Connecticut",
    lat: 41.263426,
    lng: -72.8863867
  },
  {
    name: "Wilmington Airport",
    city: "Wilmington",
    state: "Delaware",
    lat: 34.2670494,
    lng: -77.9130415
  },
  {
    name: "Daytona Beach International Airport",
    city: "Daytona Beach",
    state: "Florida",
    lat: 29.1801732,
    lng: -81.0623534
  },
  {
    name: "Fort Lauderdale–Hollywood International Airport",
    city: "Fort Lauderdale",
    state: "Florida",
    lat: 26.0717677,
    lng: -80.1465085
  },
  {
    name: "Southwest Florida International Airport",
    city: "Fort Myers",
    state: "Florida",
    lat: 26.5318771,
    lng: -81.7621395
  },
  {
    name: "Destin–Fort Walton Beach Airport / Eglin Air Force Base",
    city: "Fort Walton Beach",
    state: "Florida",
    lat: 30.495564,
    lng: -86.5519515
  },
  {
    name: "Gainesville Regional Airport",
    city: "Gainesville",
    state: "Florida",
    lat: 29.6865531,
    lng: -82.2792339
  },
  {
    name: "Jacksonville International Airport",
    city: "Jacksonville",
    state: "Florida",
    lat: 30.4943354,
    lng: -81.6897246
  },
  {
    name: "Key West International Airport",
    city: "Key West",
    state: "Florida",
    lat: 24.5536756,
    lng: -81.7575486
  },
  {
    name: "Melbourne Orlando International Airport",
    city: "Melbourne",
    state: "Florida",
    lat: 28.1012706,
    lng: -80.6476529
  },
  {
    name: "Miami International Airport",
    city: "Miami",
    state: "Florida",
    lat: 25.79402,
    lng: -80.2891733
  },
  {
    name: "Orlando International Airport",
    city: "Orlando",
    state: "Florida",
    lat: 28.4238042,
    lng: -81.3286226
  },
  {
    name: "Northwest Florida Beaches International Airport",
    city: "Panama City",
    state: "Florida",
    lat: 30.3548589,
    lng: -85.8020883
  },
  {
    name: "Pensacola International Airport",
    city: "Pensacola",
    state: "Florida",
    lat: 30.4737625,
    lng: -87.188679
  },
  {
    name: "Punta Gorda Airport",
    city: "Punta Gorda",
    state: "Florida",
    lat: 26.9197397,
    lng: -81.9985497
  },
  {
    name: "Orlando Sanford International Airport",
    city: "Sanford",
    state: "Florida",
    lat: 28.7760202,
    lng: -81.2370419
  },
  {
    name: "Sarasota–Bradenton International Airport",
    city: "Sarasota",
    state: "Florida",
    lat: 27.3950813,
    lng: -82.5563741
  },
  {
    name: "St. Pete–Clearwater International Airport",
    city: "St. Petersburg",
    state: "Florida",
    lat: 27.9122156,
    lng: -82.691675
  },
  {
    name: "Tallahassee International Airport",
    city: "Tallahassee",
    state: "Florida",
    lat: 30.3954297,
    lng: -84.3476274
  },
  {
    name: "Tampa International Airport",
    city: "Tampa",
    state: "Florida",
    lat: 27.9793925,
    lng: -82.54023
  },
  {
    name: "Palm Beach International Airport",
    city: "West Palm Beach",
    state: "Florida",
    lat: 26.6857523,
    lng: -80.0953914
  },
  {
    name: "Southwest Georgia Regional Airport",
    city: "Albany",
    state: "Georgia",
    lat: 31.5326368,
    lng: -84.191677
  },
  {
    name: "Hartsfield–Jackson Atlanta International Airport",
    city: "Atlanta",
    state: "Georgia",
    lat: 33.6410564,
    lng: -84.4421567
  },
  {
    name: "Augusta Regional Airport (Bush Field)",
    city: "Augusta",
    state: "Georgia",
    lat: 33.6410564,
    lng: -84.4421567
  },
  {
    name: "Brunswick Golden Isles Airport",
    city: "Brunswick",
    state: "Georgia",
    lat: 31.2548377,
    lng: -81.469486
  },
  {
    name: "Columbus Airport",
    city: "Columbus",
    state: "Georgia",
    lat: 39.999944,
    lng: -82.8897516
  },
  {
    name: "Middle Georgia Regional Airport",
    city: "Macon",
    state: "Georgia",
    lat: 32.7014616,
    lng: -83.6526757
  },
  {
    name: "Savannah/Hilton Head International Airport",
    city: "Savannah",
    state: "Georgia",
    lat: 32.1294274,
    lng: -81.2044459
  },
  {
    name: "Valdosta Regional Airport",
    city: "Valdosta",
    state: "Georgia",
    lat: 30.7891597,
    lng: -83.2812313
  },
  {
    name: "Hilo International Airport",
    city: "Hilo, Hawaii",
    state: "Guam",
    lat: 19.7184376,
    lng: -155.0454494
  },
  {
    name: "Daniel K. Inouye International Airport",
    city: "Honolulu, Oahu",
    state: "Hawaii",
    lat: 21.3323379,
    lng: -157.9261084
  },
  {
    name: "Kahului Airport",
    city: "Kahului, Maui",
    state: "Hawaii",
    lat: 20.8939522,
    lng: -156.4418696
  },
  {
    name: "Ellison Onizuka Kona International Airport at Keahole",
    city: "Kailua-Kona, Hawaii",
    state: "Hawaii",
    lat: 19.736921,
    lng: -156.0454995
  },
  {
    name: "Molokai Airport (Hoolehua Airport)",
    city: "Kaunakakai, Molokai",
    state: "Hawaii",
    lat: 21.1556296,
    lng: -157.095678
  },
  {
    name: "Lanai Airport",
    city: "Lanai City, Lanai",
    state: "Hawaii",
    lat: 20.7905864,
    lng: -156.9524345
  },
  {
    name: "Lihue Airport",
    city: "Lihue, Kauai",
    state: "Hawaii",
    lat: 20.7905864,
    lng: -156.924345
  },
  {
    name: "Boise Airport (Boise Air Terminal) (Gowen Field)",
    city: "Boise",
    state: "Hawaii",
    lat: 43.5609491,
    lng: -116.2200242
  },
  {
    name: "Friedman Memorial Airport",
    city: "Hailey / Sun Valley",
    state: "Idaho",
    lat: 43.5065471,
    lng: -114.3038204
  },
  {
    name: "Idaho Falls Regional Airport (Fanning Field)",
    city: "Idaho Falls",
    state: "Idaho",
    lat: 43.5152294,
    lng: -112.0704592
  },
  {
    name: "Lewiston–Nez Perce County Airport",
    city: "Lewiston",
    state: "Idaho",
    lat: 46.3772659,
    lng: -117.013729
  },
  {
    name: "Pocatello Regional Airport",
    city: "Pocatello",
    state: "Idaho",
    lat: 42.9055766,
    lng: -112.5912032
  },
  {
    name: "Magic Valley Regional Airport (Joslin Field)",
    city: "Twin Falls",
    state: "Idaho",
    lat: 42.4833496,
    lng: -114.4872914
  },
  {
    name: "MidAmerica St. Louis Airport / Scott Air Force Base",
    city: "Belleville",
    state: "Idaho",
    lat: 38.5474848,
    lng: -89.8183192
  },
  {
    name: "Central Illinois Regional Airport at Bloomington-Normal",
    city: "Bloomington / Normal",
    state: "Illinois",
    lat: 40.4787411,
    lng: -88.9212829
  },
  {
    name: "University of Illinois - Willard Airport",
    city: "Champaign / Urbana / Savoy",
    state: "Illinois",
    lat: 40.0364962,
    lng: -88.2665628
  },
  {
    name: "Chicago Midway International Airport",
    city: "Chicago",
    state: "Illinois",
    lat: 41.7867759,
    lng: -87.7547633
  },
  {
    name: "Chicago O'Hare International Airport",
    city: "Chicago",
    state: "Illinois",
    lat: 41.9760929,
    lng: -87.9075983
  },
  {
    name: "Veterans Airport of Southern Illinois (Williamson County Regional Airport)",
    city: "Marion",
    state: "Illinois",
    lat: 37.7471237,
    lng: -89.0137519
  },
  {
    name: "Quad City International Airport",
    city: "Moline",
    state: "Illinois",
    lat: 41.4496341,
    lng: -90.5108455
  },
  {
    name: "General Downing-Peoria International Airport",
    city: "Peoria",
    state: "Illinois",
    lat: 40.6655468,
    lng: -89.6980991
  },
  {
    name: "Chicago Rockford International Airport (was Northwest Chicagoland Regional Airport at Rockford)",
    city: "Rockford",
    state: "Illinois",
    lat: 42.2018417,
    lng: -89.0983939
  },
  {
    name: "Abraham Lincoln Capital Airport",
    city: "Springfield",
    state: "Illinois",
    lat: 39.8442039,
    lng: -89.6744211
  },
  {
    name: "Evansville Regional Airport",
    city: "Evansville",
    state: "Illinois",
    lat: 38.0433641,
    lng: -87.5297503
  },
  {
    name: "Fort Wayne International Airport",
    city: "Fort Wayne",
    state: "Indiana ",
    lat: 40.9774304,
    lng: -85.1985609
  },
  {
    name: "Indianapolis International Airport",
    city: "Indianapolis",
    state: "Indiana ",
    lat: 39.7222992,
    lng: -86.3045311
  },
  {
    name: "South Bend International Airport",
    city: "South Bend",
    state: "Indiana ",
    lat: 41.7077069,
    lng: -86.3183735
  },
  {
    name: "Eastern Iowa Airport",
    city: "Cedar Rapids",
    state: "Indiana ",
    lat: 41.8890265,
    lng: -91.7029478
  },
  {
    name: "Des Moines International Airport",
    city: "Des Moines",
    state: "Iowa",
    lat: 41.5341343,
    lng: -93.6614032
  },
  {
    name: "Dubuque Regional Airport",
    city: "Dubuque",
    state: "Iowa",
    lat: 42.4015826,
    lng: -90.7120124
  },
  {
    name: "Sioux Gateway Airport (Brig. General Bud Day Field)",
    city: "Sioux City",
    state: "Iowa",
    lat: 42.4008903,
    lng: -96.3813056
  },
  {
    name: "Waterloo Regional Airport",
    city: "Waterloo",
    state: "Iowa",
    lat: 42.5503921,
    lng: -92.3992194
  },
  {
    name: "Garden City Regional Airport",
    city: "Garden City",
    state: "Iowa",
    lat: 37.9268913,
    lng: -100.7224452
  },
  {
    name: "Hays Regional Airport",
    city: "Hays",
    state: "Kansas",
    lat: 38.853909,
    lng: -99.2763609
  },
  {
    name: "Manhattan Regional Airport",
    city: "Manhattan",
    state: "Kansas",
    lat: 39.1371223,
    lng: -96.6725022
  },
  {
    name: "Salina Regional Airport",
    city: "Salina",
    state: "Kansas",
    lat: 38.7787423,
    lng: -97.6419396
  },
  {
    name: "Wichita Dwight D. Eisenhower National Airport (was Wichita Mid-Continent Airport)",
    city: "Wichita",
    state: "Kansas",
    lat: 37.6493348,
    lng: -97.4298944
  },
  {
    name: "Cincinnati/Northern Kentucky International Airport",
    city: "Cincinnati/Covington",
    state: "Kansas",
    lat: 39.051351,
    lng: -84.6697202
  },
  {
    name: "Blue Grass Airport",
    city: "Lexington",
    state: "Kentucky",
    lat: 38.0373396,
    lng: -84.6857989
  },
  {
    name: "Louisville International Airport (Standiford Field)",
    city: "Louisville",
    state: "Kentucky",
    lat: 38.1706549,
    lng: -85.7333422
  },
  {
    name: "Owensboro–Daviess County Regional Airport",
    city: "Owensboro",
    state: "Kentucky",
    lat: 37.7463697,
    lng: -87.1659626
  },
  {
    name: "Barkley Regional Airport",
    city: "Paducah",
    state: "Kentucky",
    lat: 37.0547571,
    lng: -88.7745611
  },
  {
    name: "Alexandria International Airport",
    city: "Alexandria",
    state: "Kentucky",
    lat: 31.3274006,
    lng: -92.547767
  },
  {
    name: "Baton Rouge Metropolitan Airport (Ryan Field)",
    city: "Baton Rouge",
    state: "Louisiana",
    lat: 30.5314872,
    lng: -91.1546697
  },
  {
    name: "Lafayette Regional Airport (Paul Fournet Field)",
    city: "Lafayette",
    state: "Louisiana",
    lat: 30.2081518,
    lng: -91.9937363
  },
  {
    name: "Lake Charles Regional Airport",
    city: "Lake Charles",
    state: "Louisiana",
    lat: 30.1229972,
    lng: -93.2236932
  },
  {
    name: "Monroe Regional Airport",
    city: "Monroe",
    state: "Louisiana",
    lat: 32.5102311,
    lng: -92.0461978
  },
  {
    name: "Louis Armstrong New Orleans International Airport",
    city: "New Orleans",
    state: "Louisiana",
    lat: 29.9954739,
    lng: -90.259355
  },
  {
    name: "Shreveport Regional Airport",
    city: "Shreveport",
    state: "Louisiana",
    lat: 32.4546292,
    lng: -93.8310544
  },
  {
    name: "Bangor International Airport",
    city: "Bangor",
    state: "Louisiana",
    lat: 44.8080178,
    lng: -68.8191621
  },
  {
    name: "Portland International Jetport",
    city: "Portland",
    state: "Maine",
    lat: 43.6460188,
    lng: -70.3089271
  },
  {
    name: "Presque Isle International Airport",
    city: "Presque Isle",
    state: "Maine",
    lat: 46.6922264,
    lng: -68.0478249
  },
  {
    name: "Knox County Regional Airport",
    city: "Rockland",
    state: "Maine",
    lat: 44.0607888,
    lng: -69.096663
  },
  {
    name: "Baltimore/Washington International Airport",
    city: "Baltimore",
    state: "Maine",
    lat: 39.1798251,
    lng: -76.6740409
  },
  {
    name: "Hagerstown Regional Airport (Richard A. Henson Field)",
    city: "Hagerstown",
    state: "Maryland",
    lat: 39.7053895,
    lng: -77.7335767
  },
  {
    name: "Salisbury–Ocean City–Wicomico Regional Airport",
    city: "Salisbury",
    state: "Maryland",
    lat: 38.339115,
    lng: -75.5101698
  },
  {
    name: "Gen. Edward Lawrence Logan International Airport",
    city: "Boston",
    state: "Maryland",
    lat: 42.3656341,
    lng: -71.0230882
  },
  {
    name: "Cape Cod Gateway Airport (Boardman/Polando Field)",
    city: "Hyannis",
    state: "Massachusetts",
    lat: 41.6669657,
    lng: -70.2895631
  },
  {
    name: "Nantucket Memorial Airport",
    city: "Nantucket",
    state: "Massachusetts",
    lat: 41.2569516,
    lng: -70.0663255
  },
  {
    name: "Martha's Vineyard Airport",
    city: "Vineyard Haven",
    state: "Massachusetts",
    lat: 41.3892707,
    lng: -70.6147804
  },
  {
    name: "Worcester Regional Airport",
    city: "Worcester",
    state: "Massachusetts",
    lat: 42.2674231,
    lng: -71.8778164
  },
  {
    name: "Alpena County Regional Airport",
    city: "Alpena",
    state: "Massachusetts",
    lat: 45.0703163,
    lng: -83.5691642
  },
  {
    name: "Detroit Metro Wayne County Airport",
    city: "Detroit",
    state: "Michigan",
    lat: 42.2162077,
    lng: -83.3746916
  },
  {
    name: "Delta County Airport",
    city: "Escanaba",
    state: "Michigan",
    lat: 45.7181005,
    lng: -87.0971291
  },
  {
    name: "Bishop International Airport",
    city: "Flint",
    state: "Michigan",
    lat: 42.9637024,
    lng: -83.7490082
  },
  {
    name: "Gerald R. Ford International Airport",
    city: "Grand Rapids",
    state: "Michigan",
    lat: 42.8825862,
    lng: -85.5265302
  },
  {
    name: "Houghton County Memorial Airport",
    city: "Hancock",
    state: "Michigan",
    lat: 47.1687043,
    lng: -88.4966918
  },
  {
    name: "Ford Airport",
    city: "Iron Mountain",
    state: "Michigan",
    lat: 44.3411938,
    lng: -88.1403084
  },
  {
    name: "Kalamazoo/Battle Creek International Airport",
    city: "Kalamazoo",
    state: "Michigan",
    lat: 42.2315886,
    lng: -85.5525815
  },
  {
    name: "Capital Region International Airport (was Lansing Capital City)",
    city: "Lansing",
    state: "Michigan",
    lat: 42.7746852,
    lng: -84.5949208
  },
  {
    name: "Sawyer International Airport",
    city: "Marquette",
    state: "Michigan",
    lat: 46.3497439,
    lng: -87.3899022
  },
  {
    name: "Muskegon County Airport",
    city: "Muskegon",
    state: "Michigan",
    lat: 43.1644506,
    lng: -86.240478
  },
  {
    name: "Pellston Regional/Emmet County Airport",
    city: "Pellston",
    state: "Michigan",
    lat: 45.5714903,
    lng: -84.7887583
  },
  {
    name: "MBS International Airport",
    city: "Saginaw",
    state: "Michigan",
    lat: 43.5386272,
    lng: -84.0846773
  },
  {
    name: "Chippewa County International Airport",
    city: "Sault Ste. Marie",
    state: "Michigan",
    lat: 46.2577577,
    lng: -84.4769923
  },
  {
    name: "Cherry Capital Airport (was Cherry County Airpark)",
    city: "Traverse City",
    state: "Michigan",
    lat: 44.7414276,
    lng: -85.5818546
  },
  {
    name: "Bemidji Regional Airport",
    city: "Bemidji",
    state: "Michigan",
    lat: 47.5065728,
    lng: -94.9362284
  },
  {
    name: "Brainerd Lakes Regional Airport",
    city: "Brainerd",
    state: "Minnesota",
    lat: 46.3930459,
    lng: -94.1438384
  },
  {
    name: "Duluth International Airport",
    city: "Duluth",
    state: "Minnesota",
    lat: 46.8383667,
    lng: -92.1826191
  },
  {
    name: "Range Regional Airport (was Chisholm–Hibbing Airport)",
    city: "Hibbing",
    state: "Minnesota",
    lat: 47.3923796,
    lng: -92.8448342
  },
  {
    name: "Minneapolis–St. Paul International/Wold-Chamberlain Airport",
    city: "Minneapolis-St. Paul",
    state: "Minnesota",
    lat: 44.8792193,
    lng: -93.2255302
  },
  {
    name: "Rochester International Airport",
    city: "Rochester",
    state: "Minnesota",
    lat: 43.9100292,
    lng: -92.4989186
  },
  {
    name: "St. Cloud Regional Airport",
    city: "St. Cloud",
    state: "Minnesota",
    lat: 45.5474213,
    lng: -94.068302
  },
  {
    name: "Golden Triangle Regional Airport",
    city: "Columbus",
    state: "Minnesota",
    lat: 33.4515977,
    lng: -88.5900896
  },
  {
    name: "Gulfport–Biloxi International Airport",
    city: "Gulfport / Biloxi",
    state: "Mississippi",
    lat: 30.413145,
    lng: -89.0753121
  },
  {
    name: "Hattiesburg–Laurel Regional Airport",
    city: "Hattiesburg / Laurel",
    state: "Mississippi",
    lat: 31.468239,
    lng: -89.3379959
  },
  {
    name: "Jackson–Medgar Wiley Evers International Airport",
    city: "Jackson",
    state: "Mississippi",
    lat: 32.3148675,
    lng: -90.0831152
  },
  {
    name: "Key Field",
    city: "Meridian",
    state: "Mississippi",
    lat: 32.333547,
    lng: -88.7477275
  },
  {
    name: "Tupelo Regional Airport (C.D. Lemons Field)",
    city: "Tupelo",
    state: "Mississippi",
    lat: 34.2639026,
    lng: -88.7693334
  },
  {
    name: "Branson Airport",
    city: "Branson",
    state: "Mississippi",
    lat: 36.5385446,
    lng: -93.2016478
  },
  {
    name: "Columbia Regional Airport",
    city: "Columbia",
    state: "Missouri",
    lat: 38.8173141,
    lng: -92.2241248
  },
  {
    name: "Waynesville-St. Robert Regional Airport (Forney Field)",
    city: "Fort Leonard Wood / Waynesville",
    state: "Missouri",
    lat: 37.7328155,
    lng: -92.1393775
  },
  {
    name: "Joplin Regional Airport",
    city: "Joplin",
    state: "Missouri",
    lat: 37.1575987,
    lng: -94.5045649
  },
  {
    name: "Kansas City International Airport (was Mid-Continent International)",
    city: "Kansas City",
    state: "Missouri",
    lat: 39.3014091,
    lng: -94.7130285
  },
  {
    name: "St. Louis Lambert International Airport",
    city: "St. Louis",
    state: "Missouri",
    lat: 38.7499403,
    lng: -90.3773939
  },
  {
    name: "Springfield–Branson National Airport",
    city: "Springfield",
    state: "Missouri",
    lat: 37.2445575,
    lng: -93.3929576
  },
  {
    name: "Billings Logan International Airport",
    city: "Billings",
    state: "Missouri",
    lat: 45.8035081,
    lng: -108.5404891
  },
  {
    name: "Bozeman Yellowstone International Airport (was Gallatin Field)",
    city: "Bozeman",
    state: "Montana",
    lat: 45.7784043,
    lng: -111.1638022
  },
  {
    name: "Bert Mooney Airport",
    city: "Butte",
    state: "Montana",
    lat: 45.9551935,
    lng: -112.5047726
  },
  {
    name: "Great Falls International Airport",
    city: "Great Falls",
    state: "Montana",
    lat: 47.4825016,
    lng: -111.3592048
  },
  {
    name: "Helena Regional Airport",
    city: "Helena",
    state: "Montana",
    lat: 46.6095791,
    lng: -111.9928015
  },
  {
    name: "Glacier Park International Airport",
    city: "Kalispell",
    state: "Montana",
    lat: 48.3067907,
    lng: -114.2546476
  },
  {
    name: "Missoula Montana Airport (was Missoula International Airport)",
    city: "Missoula",
    state: "Montana",
    lat: 46.918811,
    lng: -114.0861414
  },
  {
    name: "Yellowstone Airport",
    city: "West Yellowstone",
    state: "Montana",
    lat: 44.6867178,
    lng: -111.1171362
  },
  {
    name: "Central Nebraska Regional Airport",
    city: "Grand Island",
    state: "Montana",
    lat: 40.9693717,
    lng: -98.3211402
  },
  {
    name: "Kearney Regional Airport (was Kearney Municipal)",
    city: "Kearney",
    state: "Nebraska",
    lat: 40.7275123,
    lng: -99.014698
  },
  {
    name: "Lincoln Airport (was Lincoln Municipal)",
    city: "Lincoln",
    state: "Nebraska",
    lat: 40.8485424,
    lng: -96.7628773
  },
  {
    name: "North Platte Regional Airport (Lee Bird Field)",
    city: "North Platte",
    state: "Nebraska",
    lat: 41.1326828,
    lng: -100.7005271
  },
  {
    name: "Eppley Airfield",
    city: "Omaha",
    state: "Nebraska",
    lat: 41.3014753,
    lng: -95.8970956
  },
  {
    name: "Western Nebraska Regional Airport (William B. Heilig Field)",
    city: "Scottsbluff",
    state: "Nebraska",
    lat: 41.8696365,
    lng: -103.5951957
  },
  {
    name: "Boulder City Municipal Airport",
    city: "Boulder City",
    state: "Nebraska ",
    lat: 35.9482607,
    lng: -114.8577508
  },
  {
    name: "Elko Regional Airport (J.C. Harris Field)",
    city: "Elko",
    state: "Nevada ",
    lat: 40.8274959,
    lng: -115.7890485
  },
  {
    name: "Harry Reid International Airport",
    city: "Las Vegas",
    state: "Nevada ",
    lat: 36.0834341,
    lng: -115.1538523
  },
  {
    name: "Reno/Tahoe International Airport",
    city: "Reno",
    state: "Nevada ",
    lat: 39.5053099,
    lng: -119.7736282
  },
  {
    name: "Manchester–Boston Regional Airport",
    city: "Manchester",
    state: "Nevada ",
    lat: 42.929687,
    lng: -71.4377926
  },
  {
    name: "Portsmouth International Airport at Pease",
    city: "Portsmouth",
    state: "New Hampshire",
    lat: 43.0790626,
    lng: -70.8225957
  },
  {
    name: "Atlantic City International Airport",
    city: "Atlantic City",
    state: "New Hampshire",
    lat: 39.4528283,
    lng: -74.574018
  },
  {
    name: "Newark Liberty International Airport",
    city: "Newark",
    state: "New Jersey",
    lat: 40.6893868,
    lng: -74.1913172
  },
  {
    name: "Trenton Mercer Airport",
    city: "Trenton",
    state: "New Jersey",
    lat: 40.2770583,
    lng: -74.820694
  },
  {
    name: "Albuquerque International Sunport",
    city: "Albuquerque",
    state: "New Jersey",
    lat: 35.0405314,
    lng: -106.6123745
  },
  {
    name: "Lea County Regional Airport",
    city: "Hobbs",
    state: "New Mexico",
    lat: 32.6923483,
    lng: -103.2169389
  },
  {
    name: "Roswell Air Center",
    city: "Roswell",
    state: "New Mexico",
    lat: 33.3024659,
    lng: -104.5283389
  },
  {
    name: "Santa Fe Municipal Airport",
    city: "Santa Fe",
    state: "New Mexico",
    lat: 35.6182563,
    lng: -106.0871064
  },
  {
    name: "Albany International Airport",
    city: "Albany",
    state: "New Mexico",
    lat: 42.7463907,
    lng: -73.8119361
  },
  {
    name: "Greater Binghamton Airport (Edwin A. Link Field)",
    city: "Binghamton",
    state: "New York",
    lat: 42.2081084,
    lng: -75.9846382
  },
  {
    name: "Buffalo Niagara International Airport",
    city: "Buffalo",
    state: "New York",
    lat: 42.9347612,
    lng: -78.7347983
  },
  {
    name: "Elmira/Corning Regional Airport",
    city: "Elmira / Corning",
    state: "New York",
    lat: 42.1607611,
    lng: -76.8951965
  },
  {
    name: "Ithaca Tompkins International Airport",
    city: "Ithaca",
    state: "New York",
    lat: 42.4910833,
    lng: -76.4610767
  },
  {
    name: "John F. Kennedy International Airport (was New York International Airport)",
    city: "New York",
    state: "New York",
    lat: 40.6437162,
    lng: -73.7941215
  },
  {
    name: "LaGuardia Airport (and Marine Air Terminal)",
    city: "New York",
    state: "New York",
    lat: 40.7736999,
    lng: -73.8875257
  },
  {
    name: "Long Island MacArthur Airport",
    city: "New York / Islip",
    state: "New York",
    lat: 40.7956382,
    lng: -73.1013323
  },
  {
    name: "New York Stewart International Airport",
    city: "Newburgh",
    state: "New York",
    lat: 41.4984032,
    lng: -74.1034376
  },
  {
    name: "Niagara Falls International Airport",
    city: "Niagara Falls",
    state: "New York",
    lat: 43.1070821,
    lng: -78.9458798
  },
  {
    name: "Ogdensburg International Airport",
    city: "Ogdensburg",
    state: "New York",
    lat: 44.6820927,
    lng: -75.4794047
  },
  {
    name: "Plattsburgh International Airport",
    city: "Plattsburgh",
    state: "New York",
    lat: 44.6575396,
    lng: -73.4695341
  },
  {
    name: "Frederick Douglass/Greater Rochester International Airport",
    city: "Rochester",
    state: "New York",
    lat: 43.1164111,
    lng: -77.6773516
  },
  {
    name: "Syracuse Hancock International Airport",
    city: "Syracuse",
    state: "New York",
    lat: 43.1112166,
    lng: -76.1168429
  },
  {
    name: "Watertown International Airport",
    city: "Watertown",
    state: "New York",
    lat: 43.9941139,
    lng: -76.0259055
  },
  {
    name: "Westchester County Airport",
    city: "White Plains",
    state: "New York",
    lat: 41.0683325,
    lng: -73.711239
  },
  {
    name: "Asheville Regional Airport",
    city: "Asheville",
    state: "New York",
    lat: 35.4348962,
    lng: -82.540429
  },
  {
    name: "Charlotte Douglas International Airport",
    city: "Charlotte",
    state: "North Carolina",
    lat: 35.221262,
    lng: -80.949163
  },
  {
    name: "Concord-Padgett Regional Airport",
    city: "Concord",
    state: "North Carolina",
    lat: 35.3804095,
    lng: -80.7167157
  },
  {
    name: "Fayetteville Regional Airport (Grannis Field)",
    city: "Fayetteville",
    state: "North Carolina",
    lat: 34.992579,
    lng: -78.8872389
  },
  {
    name: "Piedmont Triad International Airport",
    city: "Greensboro",
    state: "North Carolina",
    lat: 36.1029481,
    lng: -79.9335219
  },
  {
    name: "Pitt–Greenville Airport",
    city: "Greenville",
    state: "North Carolina",
    lat: 35.6338958,
    lng: -77.3837928
  },
  {
    name: "Albert J. Ellis Airport",
    city: "Jacksonville",
    state: "North Carolina",
    lat: 34.8290359,
    lng: -77.6095207
  },
  {
    name: "Coastal Carolina Regional Airport (was Craven County Regional)",
    city: "New Bern",
    state: "North Carolina",
    lat: 35.073541,
    lng: -77.0438299
  },
  {
    name: "Raleigh–Durham International Airport",
    city: "Raleigh",
    state: "North Carolina",
    lat: 35.8761055,
    lng: -78.7970413
  },
  {
    name: "Wilmington International Airport",
    city: "Wilmington",
    state: "North Carolina",
    lat: 34.267045,
    lng: -77.9130415
  },
  {
    name: "Bismarck Municipal Airport",
    city: "Bismarck",
    state: "North Carolina",
    lat: 46.7754184,
    lng: -100.759312
  },
  {
    name: "Dickinson Theodore Roosevelt Regional Airport",
    city: "Dickinson",
    state: "North Dakota",
    lat: 46.8016664,
    lng: -102.7954592
  },
  {
    name: "Hector International Airport",
    city: "Fargo",
    state: "North Dakota",
    lat: 46.9218308,
    lng: -96.8192774
  },
  {
    name: "Grand Forks International Airport",
    city: "Grand Forks",
    state: "North Dakota",
    lat: 47.9428783,
    lng: -97.1789223
  },
  {
    name: "Jamestown Regional Airport",
    city: "Jamestown",
    state: "North Dakota",
    lat: 46.9263458,
    lng: -98.6816444
  },
  {
    name: "Minot International Airport",
    city: "Minot",
    state: "North Dakota",
    lat: 48.2556712,
    lng: -101.2908014
  },
  {
    name: "Williston Basin International Airport",
    city: "Williston",
    state: "North Dakota",
    lat: 48.2578206,
    lng: -103.7442844
  },
  {
    name: "Akron-Canton Regional Airport",
    city: "Akron / Canton",
    state: "North Dakota",
    lat: 40.9153709,
    lng: -81.4442073
  },
  {
    name: "Cleveland Hopkins International Airport",
    city: "Cleveland",
    state: "Northern Marianas",
    lat: 41.4057985,
    lng: -81.8564418
  },
  {
    name: "John Glenn Columbus International Airport",
    city: "Columbus",
    state: "Northern Marianas",
    lat: 39.9999399,
    lng: -82.8897516
  },
  {
    name: "Rickenbacker International Airport",
    city: "Columbus",
    state: "Ohio",
    lat: 39.8173811,
    lng: -82.9384211
  },
  {
    name: "James M. Cox Dayton International Airport",
    city: "Dayton",
    state: "Ohio",
    lat: 39.9025242,
    lng: -84.2243468
  },
  {
    name: "Eugene F. Kranz Toledo Express Airport",
    city: "Toledo",
    state: "Ohio",
    lat: 41.5891524,
    lng: -83.8063404
  },
  {
    name: "Lawton–Fort Sill Regional Airport",
    city: "Lawton",
    state: "Ohio",
    lat: 34.5690758,
    lng: -98.4181509
  },
  {
    name: "Will Rogers World Airport",
    city: "Oklahoma City",
    state: "Ohio",
    lat: 35.3962425,
    lng: -97.6014037
  },
  {
    name: "Stillwater Regional Airport",
    city: "Stillwater",
    state: "Ohio",
    lat: 36.1578398,
    lng: -97.0864492
  },
  {
    name: "Tulsa International Airport",
    city: "Tulsa",
    state: "Oklahoma",
    lat: 36.2011836,
    lng: -95.8875395
  },
  {
    name: "Mahlon Sweet Field",
    city: "Eugene",
    state: "Oklahoma",
    lat: 44.1217811,
    lng: -123.2184752
  },
  {
    name: "Rogue Valley International–Medford Airport",
    city: "Medford",
    state: "Oklahoma",
    lat: 42.3744821,
    lng: -122.8765032
  },
  {
    name: "Southwest Oregon Regional Airport (was North Bend Municipal)",
    city: "North Bend",
    state: "Oklahoma",
    lat: 43.4159682,
    lng: -124.248054
  },
  {
    name: "Portland International Airport",
    city: "Portland",
    state: "Oregon",
    lat: 45.588608,
    lng: -122.5986605
  },
  {
    name: "Roberts Field",
    city: "Redmond",
    state: "Oregon",
    lat: 44.253025,
    lng: -121.16341
  },
  {
    name: "Lehigh Valley International Airport (was Allentown–Bethlehem–Easton International Airport)",
    city: "Allentown",
    state: "Oregon",
    lat: 40.6510611,
    lng: -75.4464602
  },
  {
    name: "Erie International Airport (Tom Ridge Field)",
    city: "Erie",
    state: "Oregon",
    lat: 42.0851297,
    lng: -80.1739061
  },
  {
    name: "Harrisburg International Airport",
    city: "Harrisburg",
    state: "Oregon",
    lat: 40.1928753,
    lng: -76.7564024
  },
  {
    name: "Arnold Palmer Regional Airport",
    city: "Latrobe",
    state: "Pennsylvania",
    lat: 40.2723716,
    lng: -79.4080931
  },
  {
    name: "Philadelphia International Airport",
    city: "Philadelphia",
    state: "Pennsylvania",
    lat: 39.8771305,
    lng: -75.2543977
  },
  {
    name: "Pittsburgh International Airport",
    city: "Pittsburgh",
    state: "Pennsylvania",
    lat: 40.4928542,
    lng: -80.239869
  },
  {
    name: "University Park Airport",
    city: "State College",
    state: "Pennsylvania",
    lat: 40.8513145,
    lng: -77.8534202
  },
  {
    name: "Wilkes-Barre/Scranton International Airport",
    city: "Wilkes-Barre / Scranton",
    state: "Pennsylvania",
    lat: 41.3377564,
    lng: -75.726357
  },
  {
    name: "Block Island State Airport",
    city: "Block Island",
    state: "Pennsylvania",
    lat: 41.1693017,
    lng: -71.582725
  },
  {
    name: "Rhode Island T. F. Green International Airport",
    city: "Providence",
    state: "Pennsylvania",
    lat: 41.723512,
    lng: -71.4295625
  },
  {
    name: "Westerly State Airport",
    city: "Westerly",
    state: "Pennsylvania",
    lat: 41.3500428,
    lng: -71.8093661
  },
  {
    name: "Charleston International Airport / Charleston AFB",
    city: "Charleston",
    state: "Puerto Rico",
    lat: 32.8916648,
    lng: -80.0420982
  },
  {
    name: "Columbia Metropolitan Airport",
    city: "Columbia",
    state: "Puerto Rico",
    lat: 33.941917,
    lng: -81.1245764
  },
  {
    name: "Florence Regional Airport",
    city: "Florence",
    state: "Puerto Rico",
    lat: 34.1931906,
    lng: -79.7307671
  },
  {
    name: "Greenville–Spartanburg International Airport (Roger Milliken Field)",
    city: "Greenville",
    state: "Puerto Rico",
    lat: 34.8959008,
    lng: -82.2198087
  },
  {
    name: "Hilton Head Airport",
    city: "Hilton Head",
    state: "Puerto Rico",
    lat: 32.2248476,
    lng: -80.6997397
  },
  {
    name: "Myrtle Beach International Airport",
    city: "Myrtle Beach",
    state: "Puerto Rico",
    lat: 33.6822019,
    lng: -78.9304692
  },
  {
    name: "Aberdeen Regional Airport",
    city: "Aberdeen",
    state: "Puerto Rico",
    lat: 45.4530258,
    lng: -98.421009
  },
  {
    name: "Pierre Regional Airport",
    city: "Pierre",
    state: "Rhode Island",
    lat: 44.383171,
    lng: -100.2993964
  },
  {
    name: "Rapid City Regional Airport",
    city: "Rapid City",
    state: "Rhode Island",
    lat: 44.0383798,
    lng: -103.0630912
  },
  {
    name: "Joe Foss Field",
    city: "Sioux Falls",
    state: "Rhode Island",
    lat: 43.5828065,
    lng: -96.742792
  },
  {
    name: "Watertown Regional Airport",
    city: "Watertown",
    state: "South Carolina",
    lat: 44.9224101,
    lng: -97.1605495
  },
  {
    name: "Lovell Field",
    city: "Chattanooga",
    state: "South Carolina",
    lat: 42.2159843,
    lng: -70.926112
  },
  {
    name: "McGhee Tyson Airport",
    city: "Knoxville",
    state: "South Carolina",
    lat: 35.806504,
    lng: -84.0008075
  },
  {
    name: "Memphis International Airport",
    city: "Memphis",
    state: "South Carolina",
    lat: 35.0443357,
    lng: -89.9791936
  },
  {
    name: "Nashville International Airport (Berry Field)",
    city: "Nashville",
    state: "South Carolina",
    lat: 36.1306071,
    lng: -86.672132
  },
  {
    name: "Tri-Cities Airport",
    city: "Tri-Cities",
    state: "South Carolina",
    lat: 36.4816731,
    lng: -82.4102918
  },
  {
    name: "Abilene Regional Airport",
    city: "Abilene",
    state: "South Dakota",
    lat: 32.4118941,
    lng: -99.6826213
  },
  {
    name: "Rick Husband Amarillo International Airport",
    city: "Amarillo",
    state: "South Dakota",
    lat: 35.2182002,
    lng: -101.7089638
  },
  {
    name: "Austin–Bergstrom International Airport",
    city: "Austin",
    state: "South Dakota",
    lat: 30.1978172,
    lng: -97.6722114
  },
  {
    name: "Jack Brooks Regional Airport (was Southeast Texas Regional)",
    city: "Beaumont",
    state: "South Dakota",
    lat: 29.955004,
    lng: -94.0210049
  },
  {
    name: "Brownsville/South Padre Island International Airport",
    city: "Brownsville",
    state: "South Dakota",
    lat: 25.9060364,
    lng: -97.4354619
  },
  {
    name: "Easterwood Field",
    city: "College Station",
    state: "Tennessee",
    lat: 30.5936801,
    lng: -96.3691802
  },
  {
    name: "Corpus Christi International Airport",
    city: "Corpus Christi",
    state: "Tennessee",
    lat: 27.7723852,
    lng: -97.5047385
  },
  {
    name: "Dallas Love Field",
    city: "Dallas",
    state: "Tennessee",
    lat: 32.8431479,
    lng: -96.8515127
  },
  {
    name: "Dallas Fort Worth International Airport",
    city: "Dallas",
    state: "Tennessee",
    lat: 32.8976361,
    lng: -97.0509282
  },
  {
    name: "Del Rio International Airport",
    city: "Del Rio",
    state: "Tennessee",
    lat: 29.3705861,
    lng: -100.9227879
  },
  {
    name: "El Paso International Airport",
    city: "El Paso",
    state: "Texas",
    lat: 31.8058228,
    lng: -106.3731128
  },
  {
    name: "Valley International Airport",
    city: "Harlingen",
    state: "Texas",
    lat: 26.2234764,
    lng: -97.664938
  },
  {
    name: "George Bush Intercontinental/Houston Airport",
    city: "Houston",
    state: "Texas",
    lat: 29.986522,
    lng: -95.3519559
  },
  {
    name: "William P. Hobby Airport",
    city: "Houston",
    state: "Texas",
    lat: 29.6537498,
    lng: -95.2798555
  },
  {
    name: "Killeen–Fort Hood Regional Airport / Robert Gray Army Airfield",
    city: "Killeen",
    state: "Texas",
    lat: 31.0736857,
    lng: -97.8382102
  },
  {
    name: "Laredo International Airport",
    city: "Laredo",
    state: "Texas",
    lat: 27.5430371,
    lng: -99.4647245
  },
  {
    name: "East Texas Regional Airport",
    city: "Longview",
    state: "Texas",
    lat: 32.3876264,
    lng: -94.7216935
  },
  {
    name: "Lubbock Preston Smith International Airport",
    city: "Lubbock",
    state: "Texas",
    lat: 33.6565685,
    lng: -101.8248348
  },
  {
    name: "McAllen Miller International Airport",
    city: "McAllen",
    state: "Texas",
    lat: 26.1770587,
    lng: -98.2417138
  },
  {
    name: "Midland International Air and Space Port",
    city: "Midland / Odessa",
    state: "Texas",
    lat: 31.9417386,
    lng: -102.2073246
  },
  {
    name: "San Angelo Regional Airport (Mathis Field)",
    city: "San Angelo",
    state: "Texas",
    lat: 31.3572857,
    lng: -100.5054208
  },
  {
    name: "San Antonio International Airport",
    city: "San Antonio",
    state: "Texas",
    lat: 29.5268257,
    lng: -98.4745655
  },
  {
    name: "Tyler Pounds Regional Airport",
    city: "Tyler",
    state: "Texas",
    lat: 32.3511258,
    lng: -95.4122042
  },
  {
    name: "Waco Regional Airport",
    city: "Waco",
    state: "Texas",
    lat: 31.6142489,
    lng: -97.2287019
  },
  {
    name: "Wichita Falls Municipal Airport / Sheppard Air Force Base",
    city: "Wichita Falls",
    state: "Texas",
    lat: 33.9642825,
    lng: -98.4943974
  },
  {
    name: "Cedar City Regional Airport",
    city: "Cedar City",
    state: "Texas",
    lat: 37.6955973,
    lng: -113.1013547
  },
  {
    name: "Canyonlands Regional Airport",
    city: "Moab",
    state: "Texas",
    lat: 38.7613296,
    lng: -109.7475013
  },
  {
    name: "Ogden-Hinckley Airport",
    city: "Ogden",
    state: "Texas",
    lat: 41.1934018,
    lng: -112.0114368
  },
  {
    name: "Provo Municipal Airport",
    city: "Provo",
    state: "Texas",
    lat: 40.215021,
    lng: -111.7145192
  },
  {
    name: "St. George Regional Airport",
    city: "St. George",
    state: "Texas",
    lat: 37.0308263,
    lng: -113.5115051
  },
  {
    name: "Salt Lake City International Airport",
    city: "Salt Lake City",
    state: "Texas",
    lat: 40.7859412,
    lng: -111.9906711
  },
  {
    name: "Burlington International Airport",
    city: "Burlington",
    state: "Texas",
    lat: 44.4728059,
    lng: -73.1540737
  },
  {
    name: "Charlottesville–Albemarle Airport",
    city: "Charlottesville",
    state: "Texas",
    lat: 38.1390405,
    lng: -78.4543463
  },
  {
    name: "Lynchburg Regional Airport (Preston Glenn Field)",
    city: "Lynchburg",
    state: "Texas",
    lat: 37.3254785,
    lng: -79.2040523
  },
  {
    name: "Newport News/Williamsburg International Airport (Patrick Henry Field)",
    city: "Newport News",
    state: "Texas",
    lat: 37.1302795,
    lng: -76.5051688
  },
  {
    name: "Norfolk International Airport",
    city: "Norfolk",
    state: "U.S. Virgin Islands",
    lat: 36.8935106,
    lng: -76.2019456
  },
  {
    name: "Richmond International Airport (Byrd Field)",
    city: "Richmond",
    state: "U.S. Virgin Islands",
    lat: 37.5105562,
    lng: -77.329274
  },
  {
    name: "Roanoke–Blacksburg Regional Airport (Woodrum Field)",
    city: "Roanoke",
    state: "Utah",
    lat: 37.3205785,
    lng: -79.9729511
  },
  {
    name: "Shenandoah Valley Regional Airport",
    city: "Staunton / Waynesboro / Harrisonburg",
    state: "Utah",
    lat: 38.263462,
    lng: -78.9031377
  },
  {
    name: "Ronald Reagan Washington National Airport",
    city: "Washington, D.C. / Arlington",
    state: "Utah",
    lat: 38.8522923,
    lng: -77.0478587
  },
  {
    name: "Washington Dulles International Airport",
    city: "Washington, D.C. / Dulles / Chantilly",
    state: "Utah",
    lat: 38.9495915,
    lng: -77.4529648
  },
  {
    name: "Bellingham International Airport",
    city: "Bellingham",
    state: "Utah",
    lat: 48.7955792,
    lng: -122.5356391
  },
  {
    name: "Orcas Island Airport",
    city: "Eastsound",
    state: "Utah",
    lat: 48.7048988,
    lng: -122.911991
  },
  {
    name: "Paine Field (Snohomish County Airport)",
    city: "Everett",
    state: "Vermont",
    lat: 47.908145,
    lng: -122.2839723
  },
  {
    name: "Friday Harbor Airport",
    city: "Friday Harbor",
    state: "Virginia",
    lat: 48.5248261,
    lng: -123.0287598
  },
  {
    name: "Tri-Cities Airport",
    city: "Pasco",
    state: "Virginia",
    lat: 36.4816731,
    lng: -82.4102918
  },
  {
    name: "Pullman–Moscow Regional Airport",
    city: "Pullman / Moscow, Idaho",
    state: "Virginia",
    lat: 46.7443361,
    lng: -117.1092815
  },
  {
    name: "King County International Airport (Boeing Field)",
    city: "Seattle",
    state: "Virginia",
    lat: 47.5369043,
    lng: -122.3064304
  },
  {
    name: "Seattle–Tacoma International Airport",
    city: "Seattle / Tacoma (SeaTac)",
    state: "Virginia",
    lat: 47.4439152,
    lng: -122.3121421
  },
  {
    name: "Spokane International Airport (Geiger Field)",
    city: "Spokane",
    state: "Virginia",
    lat: 47.6212063,
    lng: -117.535947
  },
  {
    name: "Walla Walla Regional Airport",
    city: "Walla Walla",
    state: "Virginia",
    lat: 46.0873172,
    lng: -118.2870338
  },
  {
    name: "Pangborn Memorial Airport",
    city: "Wenatchee",
    state: "Virginia",
    lat: 47.4045104,
    lng: -120.2128104
  },
  {
    name: "Yakima Air Terminal (McAllister Field)",
    city: "Yakima",
    state: "Virginia",
    lat: 46.5675281,
    lng: -120.541792
  },
  {
    name: "Yeager Airport",
    city: "Charleston",
    state: "Washington",
    lat: 38.3714489,
    lng: -81.5960671
  },
  {
    name: "North Central West Virginia Airport (was Harrison-Marion Regional)",
    city: "Clarksburg",
    state: "Washington",
    lat: 39.2967239,
    lng: -80.2337759
  },
  {
    name: "Tri-State Airport (Milton J. Ferguson Field)",
    city: "Huntington",
    state: "Washington",
    lat: 38.3693378,
    lng: -82.5583058
  },
  {
    name: "Greenbrier Valley Airport",
    city: "Lewisburg",
    state: "Washington",
    lat: 37.8572243,
    lng: -80.4066308
  },
  {
    name: "Appleton International Airport",
    city: "Appleton",
    state: "Washington",
    lat: 44.2605,
    lng: -88.5136749
  },
  {
    name: "Chippewa Valley Regional Airport",
    city: "Eau Claire",
    state: "Washington",
    lat: 44.8607489,
    lng: -91.4841319
  },
  {
    name: "Green Bay–Austin Straubel International Airport",
    city: "Green Bay",
    state: "Washington",
    lat: 44.4923396,
    lng: -88.130329
  },
  {
    name: "La Crosse Regional Airport",
    city: "La Crosse",
    state: "Washington",
    lat: 43.8753534,
    lng: -91.2661329
  },
  {
    name: "Dane County Regional Airport (Truax Field)",
    city: "Madison",
    state: "Washington",
    lat: 43.1388867,
    lng: -89.3394999
  },
  {
    name: "Milwaukee Mitchell International Airport",
    city: "Milwaukee",
    state: "Washington",
    lat: 42.9438861,
    lng: -87.9033404
  },
  {
    name: "Central Wisconsin Airport",
    city: "Mosinee",
    state: "Washington",
    lat: 44.7787056,
    lng: -89.6736843
  },
  {
    name: "Rhinelander–Oneida County Airport",
    city: "Rhinelander",
    state: "Washington",
    lat: 45.6262702,
    lng: -89.4644202
  },
  {
    name: "Casper–Natrona County International Airport",
    city: "Casper",
    state: "West Virginia",
    lat: 42.8972751,
    lng: -106.4674535
  },
  {
    name: "Yellowstone Regional Airport",
    city: "Cody",
    state: "West Virginia",
    lat: 44.5170669,
    lng: -109.0253181
  },
  {
    name: "Gillette–Campbell County Airport",
    city: "Gillette",
    state: "West Virginia",
    lat: 44.3483384,
    lng: -105.5420202
  },
  {
    name: "Jackson Hole Airport",
    city: "Jackson",
    state: "West Virginia",
    lat: 43.608809,
    lng: -110.7401563
  },
  {
    name: "Laramie Regional Airport",
    city: "Laramie",
    state: "Wisconsin",
    lat: 41.3190492,
    lng: -105.6735217
  },
  {
    name: "Central Wyoming Regional Airport (was Riverton Regional)",
    city: "Riverton",
    state: "Wisconsin",
    lat: 43.0613253,
    lng: -108.4609934
  },
  {
    name: "Southwest Wyoming Regional Airport (Rock Springs–Sweetwater County Airport)",
    city: "Rock Springs",
    state: "Wisconsin",
    lat: 41.5988254,
    lng: -109.0744631
  },
  {
    name: "Sheridan County Airport",
    city: "Sheridan",
    state: "Wisconsin",
    lat: 44.7738431,
    lng: -106.972935
  },
  {
    name: "Antonio B. Won Pat International Airport",
    city: "Agana / Tamuning",
    state: "Wisconsin",
    lat: 13.4856449,
    lng: 144.7975629
  },
  {
    name: "Saipan International Airport (Francisco C. Ada)",
    city: "Obyan, Saipan Island",
    state: "Wisconsin",
    lat: 15.1197429,
    lng: 145.725704
  },
  {
    name: "Tinian International Airport (West Tinian)",
    city: "Tinian Island",
    state: "Wisconsin",
    lat: 14.9992113,
    lng: 145.6222294
  },
  {
    name: "Rafael Hernández Airport",
    city: "Aguadilla",
    state: "Wisconsin",
    lat: 18.4953813,
    lng: -67.1381528
  },
  {
    name: "José Aponte de la Torre Airport",
    city: "Ceiba",
    state: "Wyoming",
    lat: 18.25354,
    lng: -65.6466787
  },
  {
    name: "Benjamín Rivera Noriega Airport",
    city: "Culebra",
    state: "Wyoming",
    lat: 18.3124647,
    lng: -65.3064651
  },
  {
    name: "Mercedita Airport",
    city: "Ponce",
    state: "Wyoming",
    lat: 18.010628,
    lng: -66.5658949
  },
  {
    name: "Fernando Luis Ribas Dominicci Airport (Isla Grande Airport)",
    city: "San Juan",
    state: "Wyoming",
    lat: 18.4558203,
    lng: -66.1004649
  },
  {
    name: "Luis Muñoz Marín International Airport",
    city: "San Juan / Carolina",
    state: "Wyoming",
    lat: 18.4395043,
    lng: -66.0018024
  },
  {
    name: "Antonio Rivera Rodríguez Airport",
    city: "Vieques",
    state: "Wyoming",
    lat: 18.1336091,
    lng: -65.4910603
  },
  {
    name: "Cyril E. King Airport",
    city: "Charlotte Amalie, St. Thomas",
    state: "Wyoming",
    lat: 18.3366716,
    lng: -64.9752526
  },
  {
    name: "Henry E. Rohlsen Airport",
    city: "Christiansted, St. Croix",
    state: "Wyoming",
    lat: 17.699152,
    lng: -64.7996824
  }
];

export default airports;