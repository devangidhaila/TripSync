import fs from 'fs';

function a(name, destination, state, description, category, tag, popularityType, image, location, coordinates, bestTimeToVisit, suggestedDuration, entryFee, activities, travelTips = '') {
  return {
    name,
    destination,
    state,
    country: 'India',
    description,
    category,
    tag,
    popularityType,
    image,
    location,
    coordinates,
    bestTimeToVisit,
    suggestedDuration,
    entryFee,
    activities,
    travelTips
  };
}

const D = [];

// 1. MUSSOORIE (Uttarakhand)
D.push({
  id: 'dest-mussoorie',
  name: 'Mussoorie',
  city: 'Mussoorie',
  district: 'Dehradun',
  state: 'Uttarakhand',
  country: 'India',
  region: 'North India',
  category: 'Hill Station',
  season: 'Summer',
  tagline: 'Queen of the Hills — misty ridges, colonial heritage & cascading waterfalls',
  description: 'Perched at 2,005 meters on the Garhwal Himalayan foothills overlooking the Doon Valley, Mussoorie is one of India\'s most celebrated mountain getaways. Famous for its colonial charm, bustling Mall Road, cable car to Gun Hill, and roaring waterfalls like Kempty and Bhatta Falls, it also serves as the gateway to the literary paradise of Landour and quiet deodar trails.',
  overview: 'Mussoorie offers a dynamic blend of lively promenades and serene alpine escapes. Walk the historic Camel\'s Back Road at sunset, ride the ropeway to Gun Hill, hike to the historic George Everest House, sample Tibetan steamed momos in Happy Valley, and explore peaceful waterfalls hidden in dense oak and pine woods.',
  rating: 4.8,
  reviewsCount: 1420,
  priceFrom: 7500,
  estimatedBudget: 7500,
  durationDays: 3,
  image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=800&q=80'
  ],
  highlights: [
    'Iconic Mall Road colonial promenade & local handicraft markets',
    'Kempty Falls — multi-tiered mountain cascade with natural pools',
    'Gun Hill second-highest peak with 400m ropeway cable car',
    'Lal Tibba highest viewpoint at 2,275m overlooking snow-clad peaks',
    'Sir George Everest 1832 historic laboratory & 360-degree ridge trek',
    'Cloud\'s End 2,000-acre deodar forest sanctuary & heritage bungalow',
    'Camel\'s Back Road 3 km scenic sunset nature walk',
    'Char Dukan & Prakash Bakery artisan treats in Landour',
    'Company Garden manicured floral beds, artificial falls & boating',
    'Jabarkhet Nature Reserve private biodiversity eco-park'
  ],
  popularAttractions: [
    a('Mall Road & Kulri Bazaar', 'Mussoorie', 'Uttarakhand', 'The beating heart of Mussoorie stretching from Library Point to Picture Palace. Lined with colonial architecture, cafes, woolen shops, and wooden craft emporiums.', 'Shopping', 'Promenade & Shopping', 'Popular', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', 'Mall Road, Mussoorie', { lat: 30.4598, lng: 78.0644 }, 'Evening (5:00 PM - 9:00 PM)', '2 - 3 Hours', 'Free', ['Walking tour', 'Street food tasting', 'Souvenir shopping', 'Photography']),
    a('Kempty Falls', 'Mussoorie', 'Uttarakhand', 'A colossal 40-foot waterfall cascading down five tiers into natural rock swimming pools, surrounded by high mountain cliffs. Features a scenic ropeway ride down to the pool basin.', 'Waterfall', 'Waterfall & Cable Car', 'Popular', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80', '15 km from Mussoorie on Chakrata Road', { lat: 30.4900, lng: 78.0300 }, 'Summer & Post-Monsoon (8:00 AM - 5:00 PM)', '2 - 3 Hours', 'Free (Ropeway ₹150)', ['Swimming in natural pool', 'Ropeway ride', 'Waterfall photography', 'Picnic']),
    a('Gun Hill Point & Cable Car', 'Mussoorie', 'Uttarakhand', 'The second highest peak in Mussoorie (2,024 m), reachable via a thrilling 400-meter aerial ropeway ride. Offers 360-degree views of Bunderpunch, Kedarnath, and the Doon Valley.', 'Viewpoint', 'Aerial Cable Car & Peak', 'Popular', 'https://images.unsplash.com/photo-1571401835393-8c5f353283ce?auto=format&fit=crop&w=600&q=80', 'Mall Road Ropeway Station', { lat: 30.4610, lng: 78.0740 }, 'Clear afternoons & sunset', '1.5 - 2 Hours', 'Ropeway: ₹125 return', ['Cable car ride', 'Telescope viewing', 'Sunset photography']),
    a('Lal Tibba Scenic Point', 'Mussoorie (Landour)', 'Uttarakhand', 'The highest point in the Mussoorie-Landour ridge at 2,275 meters. Features high-powered Japanese telescopes mounted on a rooftop cafe to view Nanda Devi, Kedarnath, and Badrinath.', 'Viewpoint', 'Highest Mountain Vista', 'Popular', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', 'Upper Landour, 4.5 km from Library Chowk', { lat: 30.4670, lng: 78.1020 }, 'Sunrise & morning for crystal clear peaks', '1.5 Hours', 'Rooftop Cafe Viewing: ₹50', ['Himalayan peak spotting', 'Telescope viewing', 'Photography']),
    a('Company Garden (Municipal Garden)', 'Mussoorie', 'Uttarakhand', 'A lush Victorian-style botanical park maintained by the Garden Welfare Association, featuring manicured flowerbeds, an artificial waterfall, nursery, and amusement lake with paddle boats.', 'Nature', 'Botanical Garden & Boating', 'Popular', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', '3.5 km from Library Chowk', { lat: 30.4680, lng: 78.0480 }, 'Daytime (9:00 AM - 6:00 PM)', '2 Hours', '₹25 per person (Boating extra)', ['Botanical photography', 'Paddle boating', 'Flower show viewing']),
    a('Camel\'s Back Road', 'Mussoorie', 'Uttarakhand', 'A peaceful 3 km promenade curving around the mountain ridge, named after a natural rock outcrop that resembles a resting camel. Popular for morning jogs, pony rides, and sunset views.', 'Heritage', 'Sunset Ridge Walk', 'Popular', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', 'Starts from Kulri Bazaar to Library Chowk', { lat: 30.4570, lng: 78.0770 }, 'Early morning & sunset', '1.5 - 2 Hours', 'Free', ['Sunset walking', 'Pony riding', 'Himalayan cemetery visit']),
    a('Sir George Everest House & Park Estate', 'Mussoorie', 'Uttarakhand', 'The 1832 estate and laboratory of Sir George Everest, Surveyor-General of India. Perched on a cliff edge with views of the Aglar River Valley on one side and Doon Valley on the other.', 'Adventure', 'Colonial Heritage & Cliff Ridge', 'Lesser Known', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '6 km west of Gandhi Chowk (Library)', { lat: 30.4560, lng: 78.0200 }, 'Sunrise and late afternoon for sunset', '2 - 3 Hours', '₹20 (Heritage site)', ['Ridge hike', 'Sunset photography', 'Aer sports (Hot air balloon / Carting)']),
    a('Cloud\'s End Sanctuary & Heritage Bungalow', 'Mussoorie', 'Uttarakhand', 'Marks the geographical end of the Mussoorie hill tract, spanning 2,000 acres of dense deodar and oak forest with an 1838 British heritage bungalow.', 'Nature', 'Dense Deodar Forest Sanctuary', 'Lesser Known', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', '8 km west of Library Chowk', { lat: 30.4490, lng: 77.9980 }, 'Year-round morning to evening', '2 - 3 Hours', '₹50 per person', ['Nature forest walks', 'Birdwatching', 'Photography', 'Heritage walk']),
    a('Mussoorie Lake & Adventure Park', 'Mussoorie', 'Uttarakhand', 'A scenic artificial lake developed by City Board and Mussoorie Dehradun Development Authority on the Dehradun-Mussoorie highway. Offers pedal boating, zip-lining, zorbing, and valley dining.', 'Nature', 'Lake Boating & Adventure', 'Lesser Known', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', '6 km before Mussoorie on Dehradun Road', { lat: 30.4350, lng: 78.0820 }, '9:00 AM - 6:00 PM', '1.5 - 2 Hours', '₹15 (Boating: ₹100, Zip-line extra)', ['Pedal boating', 'Zip-lining', 'Zorbing']),
    a('Jharipani Falls', 'Mussoorie', 'Uttarakhand', 'A secluded cascade nestled in wildflower-covered mountain slopes, accessed via a 1.5 km scenic forest trek from Jharipani village.', 'Waterfall', 'Secluded Forest Waterfall', 'Lesser Known', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80', '8.5 km from Mussoorie near Oak Grove School', { lat: 30.4280, lng: 78.0980 }, 'Post-monsoon & summer', '2 Hours', 'Free', ['Nature hike', 'Wildflower photography', 'Birdwatching']),
    a('Bhatta Falls', 'Mussoorie', 'Uttarakhand', 'A natural waterfall cascading into multiple crystal-clear pools with a modern ropeway from the highway, children’s park, and natural bathing basins.', 'Waterfall', 'Natural Bathing Falls & Ropeway', 'Lesser Known', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80', 'Bhatta Village, 10 km from Mussoorie', { lat: 30.4190, lng: 78.0760 }, '8:00 AM - 6:00 PM', '2 Hours', 'Free (Ropeway: ₹150)', ['Natural pool bathing', 'Ropeway ride', 'Picnic']),
    a('Benog Wildlife Sanctuary', 'Mussoorie', 'Uttarakhand', 'Part of Rajaji National Park sanctuary network, protecting fir and pine forest slopes that were the last recorded habitat of the Mountain Quail.', 'Wildlife', 'Bird Sanctuary & Pine Trails', 'Lesser Known', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', '11 km west of Library Chowk', { lat: 30.4720, lng: 77.9860 }, '7:00 AM - 5:00 PM', '3 - 4 Hours', '₹150 (Forest permit)', ['Birdwatching', 'Pine forest trekking', 'Wildlife photography']),
    a('Dhanaulti Eco Parks (Amber & Dhara)', 'Mussoorie (Nearby)', 'Uttarakhand', 'Twin ecological parks situated at 2,286 meters amidst dense deodar and silver oak forests, offering panoramic views of Swargarohini and Bandarpoonch.', 'Nature', 'Alpine Deodar Eco Park', 'Popular', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', '28 km from Mussoorie on Chamba Road', { lat: 30.4500, lng: 78.2300 }, '9:00 AM - 5:00 PM', '2 - 3 Hours', '₹50 per person', ['Canopy walking', 'Pine forest meditation', 'Snow peak viewing']),
    a('Surkanda Devi Temple', 'Mussoorie (Nearby)', 'Uttarakhand', 'A sacred Shaktipeeth temple perched at 2,756 meters offering 360-degree views of the Greater Himalayan peaks, reached via ropeway or 2.5 km steep paved trek.', 'Religious', 'High-Altitude Shaktipeeth', 'Popular', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '35 km from Mussoorie near Kaddukhal', { lat: 30.4120, lng: 78.2910 }, 'Year-round (Ganga Dussehra Festival in June)', '3 Hours', 'Free (Ropeway: ₹200 return)', ['Temple darshan', 'Ropeway ride', 'Himalayan panorama photography']),
    a('Char Dukan & Sister\'s Bazaar', 'Mussoorie (Landour)', 'Uttarakhand', 'Historic cluster of four iconic wooden shops next to St. Paul\'s Church, serving cinnamon banana pancakes, ginger lemon tea, and Prakash\'s handcrafted peanut butter and fruit jams.', 'Food', 'Heritage Bakery & Tea Trail', 'Hidden Gem', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', 'Landour Cantonment, 4 km from Mall Road', { lat: 30.4630, lng: 78.0980 }, 'Morning & evening (8:00 AM - 8:00 PM)', '1.5 - 2 Hours', 'Free (Food: ₹150 - ₹400)', ['Artisan bakery tasting', 'Heritage tea sipping', 'St. Paul\'s Church visit']),
    a('Jabarkhet Nature Reserve', 'Mussoorie', 'Uttarakhand', 'The first privately owned and managed nature reserve in Uttarakhand, covering 110 acres of oak and rhododendron forest with 8 walking trails, 140+ bird species, and camera-trapped leopards.', 'Nature', 'Private Eco-Nature Reserve', 'Hidden Gem', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', '5 km from Landour on Dhanaulti Road', { lat: 30.4480, lng: 78.1250 }, 'Daytime (Guided walks available)', '2 - 3 Hours', '₹350 (Includes guided map/expert)', ['Guided birdwatching', 'Mushroom & flower identification', 'Ridge trekking']),
    a('Nag Devta Temple', 'Mussoorie', 'Uttarakhand', 'An ancient shrine dedicated to the Snake God (Lord Shiva) perched on a quiet forested promontory on Cart Mackenzie Road, offering serene Doon valley views.', 'Religious', 'Ancient Forest Shrine', 'Offbeat', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '6 km from Library Chowk on Cart Mackenzie Road', { lat: 30.4410, lng: 78.0520 }, 'Morning & afternoon', '1 Hour', 'Free', ['Temple worship', 'Quiet forest meditation', 'Valley view']),
    a('Hathipaon & Park Woods Estate', 'Mussoorie', 'Uttarakhand', 'Named after a rock formation shaped like an elephant\'s foot, Hathipaon is a tranquil oak woodland area beloved by campers, adventure hikers, and history buffs exploring old British limestone kilns.', 'Adventure', 'Oak Woods & Wishing Well', 'Hidden Gem', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', 'En route to George Everest House, 5 km from Library', { lat: 30.4530, lng: 78.0320 }, 'Daytime', '2 Hours', 'Free', ['Nature hiking', 'Campfire experiences', 'Photography']),
    a('Happy Valley & Shedup Choephelling Buddhist Temple', 'Mussoorie', 'Uttarakhand', 'The birthplace of the Tibetan Government in Exile where the 14th Dalai Lama first settled in 1959. Features colorful prayer flags, stupas, Tibetan meditation halls, and authentic momos.', 'Religious', 'Tibetan Heritage Settlement', 'Offbeat', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '2.5 km west of Library Chowk', { lat: 30.4610, lng: 78.0430 }, '8:00 AM - 6:00 PM', '1.5 Hours', 'Free', ['Tibetan temple darshan', 'Prayer wheel spinning', 'Tibetan cuisine sampling']),
    a('Bhadraj Temple & High Ridge Forest Trail', 'Mussoorie', 'Uttarakhand', 'Perched atop a 2,200-meter conical hill on the westernmost edge of Mussoorie, dedicated to Lord Balbhadra (brother of Lord Krishna). Reached via an 8 km trek through oak forest and open meadows.', 'Religious', 'Conical Peak & Ridge Trek', 'Hidden Gem', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '15 km west of Library Chowk (Trek from Cloud\'s End)', { lat: 30.4420, lng: 77.9540 }, 'October to May (Annual Mela in August)', '5 - 6 Hours (Round Trek)', 'Free', ['Alpine meadow ridge trekking', 'Chakrata & Jaunsar valley viewing', 'Temple prayer'])
  ],
  activities: [
    { title: 'Sir George Everest Ridge Sunset & Heritage Hike', duration: '3 Hours', difficulty: 'Moderate', price: 600, tag: 'Viewpoint' },
    { title: 'Kempty Falls Priority Ropeway & Splash Tour', duration: '3 Hours', difficulty: 'Easy', price: 500, tag: 'Waterfall' },
    { title: 'Landour Heritage & Bakery Walking Trail', duration: '4 Hours', difficulty: 'Easy', price: 750, tag: 'Heritage' },
    { title: 'Gun Hill Cable Car & Doon Valley Sunset', duration: '2 Hours', difficulty: 'Easy', price: 400, tag: 'Ropeway' }
  ],
  bestTimeToVisit: 'March to June (Summer) & September to November (Autumn Views)',
  weather: { currentTemp: '18°C / 64°F', condition: 'Misty & Pleasant', humidity: '58%', uvIndex: '5 Moderate', rainfall: 'Low' },
  map: {
    coordinates: '30.4598° N, 78.0644° E',
    nearestAirport: 'Dehradun Jolly Grant Airport (DED - 58 km)',
    nearestRailway: 'Dehradun Railway Station (DDN - 34 km)',
    bestTransit: 'Private SUV / Tourist Bus from Dehradun Railway Station (1.2 hrs)'
  },
  featured: true,
  trending: true,
  hiddenGem: false,
  tags: ['hill station', 'waterfalls', 'colonial heritage', 'cable car', 'ropeway', 'landour', 'mussoorie', 'kempty falls', 'uttarakhand'],
  nearbyDestinations: ['dest-landour', 'dest-dhanaulti', 'dest-kanatal', 'dest-dehradun', 'dest-rishikesh', 'dest-chakrata'],
  altitude: '2,005 m',
  travelerTypes: ['families', 'couples', 'honeymooners', 'adventure seekers', 'history lovers']
});

// 2. JAGESHWAR (Almora District, Uttarakhand)
D.push({
  id: 'dest-jageshwar',
  name: 'Jageshwar',
  city: 'Jageshwar Dham',
  district: 'Almora',
  state: 'Uttarakhand',
  country: 'India',
  region: 'North India',
  category: 'Spiritual',
  season: 'All Seasons',
  tagline: 'Valley of Gods — 124 ancient stone temples nestled in dense deodar forests',
  description: 'Situated at 1,870 meters in the Jataganga river valley in Almora district, Jageshwar Dham is a sacred pilgrimage cluster comprising 124 stone temples dating from the 7th to 14th century CE. Built by the Katyuri and Chand dynasties, it is framed by towering deodar trees and revered as one of the ancient Nagesh Jyotirlinga shrines.',
  overview: 'Jageshwar combines profound spiritual tranquility with architectural heritage. Walk through centuries-old deodar groves, visit the grand Mahamrityunjaya and Tarun Jageshwar temples, discover rare statues in the ASI Archaeological Museum, and trek up to Vriddha Jageshwar for panoramic Himalayan views.',
  rating: 4.8,
  reviewsCount: 620,
  priceFrom: 5500,
  estimatedBudget: 5500,
  durationDays: 2,
  image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=800&q=80'
  ],
  highlights: [
    '124 Ancient Nagara-style stone temples cluster',
    'Tarun Jageshwar & Mahamrityunjaya Lingam Darshan',
    'Ancient deodar forest walk along Jataganga stream',
    'Vriddha Jageshwar hilltop panoramic sunrise vista',
    'ASI Archaeological Museum rare Kumaon sculptures',
    'Dandeshwar Temple colossal stone shrine'
  ],
  popularAttractions: [
    a('Jageshwar Main Temple Complex', 'Jageshwar', 'Uttarakhand', 'Cluster of 124 intricately carved stone temples dedicated to Lord Shiva, Tarun Jageshwar, Mahamrityunjaya, and Goddess Pushti Devi, nestled in a holy deodar valley.', 'Spiritual', 'Ancient Stone Temples', 'Popular', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', 'Jageshwar Valley, 36 km from Almora', { lat: 29.6368, lng: 79.8500 }, 'Year-round (Maha Shivratri & Shravan Mela)', '2 - 3 Hours', 'Free', ['Temple darshan', 'Aarti & chanting', 'Photography of ancient stone carvings']),
    a('Dandeshwar Temple Complex', 'Jageshwar', 'Uttarakhand', 'Largest single temple structure in the Jageshwar cluster, situated 1.5 km before the main complex. Known for its soaring curvilinear spire and massive stone Shiva lingam.', 'Heritage', 'Architectural Monument', 'Popular', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', '1.5 km downstream from main Jageshwar complex', { lat: 29.6320, lng: 79.8420 }, 'Year-round', '1 Hour', 'Free', ['Architectural photography', 'Spiritual reflection', 'River bank stroll']),
    a('Vriddha Jageshwar Temple & Viewpoint', 'Jageshwar', 'Uttarakhand', 'The historic original shrine perched on a high ridge 3 km uphill from Jageshwar, offering 360-degree views of the Nanda Devi, Trishul, and Panchachuli snow ranges.', 'Viewpoint', 'Himalayan Ridge Shrine', 'Lesser Known', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80', '3 km uphill drive / trek from Jageshwar', { lat: 29.6500, lng: 79.8600 }, 'Sunrise & morning hours for clear peak views', '1.5 - 2 Hours', 'Free', ['Himalayan peak viewing', 'Ancient shrine darshan', 'Ridge nature trek']),
    a('Jageshwar Archaeological Museum (ASI)', 'Jageshwar', 'Uttarakhand', 'Maintained by the Archaeological Survey of India, housing over 150 rare stone sculptures from 7th to 14th century, including the famous bronze Pon Raja statue and Dancing Ganesha.', 'Heritage', 'ASI Sculpture Museum', 'Lesser Known', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', 'Adjacent to main temple complex', { lat: 29.6370, lng: 79.8510 }, '10:00 AM - 5:00 PM (Closed Fridays)', '1 Hour', '₹20', ['Historical exploration', 'Ancient iconography study']),
    a('Jataganga Deodar Forest Sanctuary Trail', 'Jageshwar', 'Uttarakhand', 'A serene walking path through towering centuries-old deodar (cedar) trees along the bubbling Jataganga mountain stream, renowned for pure alpine air and birdwatching.', 'Nature', 'Sacred Deodar Trail', 'Hidden Gem', 'https://images.unsplash.com/photo-1586796676774-c93004ae009f?auto=format&fit=crop&w=600&q=80', 'Along Jataganga river bank', { lat: 29.6350, lng: 79.8480 }, 'Morning & evening', '1 - 2 Hours', 'Free', ['Deodar nature walk', 'Forest meditation', 'Birdwatching']),
    a('Airawat Gufa (Cave) & High Trail', 'Jageshwar', 'Uttarakhand', 'An ancient secluded cave where sages meditated, reached via a quiet 1 km forest trail above Jageshwar village.', 'Offbeat', 'Meditation Cave', 'Offbeat', 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=600&q=80', 'Forest slopes above Jageshwar', { lat: 29.6400, lng: 79.8550 }, 'Daytime', '1.5 Hours', 'Free', ['Short cave trek', 'Peaceful solitude'])
  ],
  activities: [
    { title: 'Jageshwar 124-Temple Guided Heritage & Iconography Tour', duration: '3 Hours', difficulty: 'Easy', price: 600, tag: 'Heritage' },
    { title: 'Vriddha Jageshwar Ridge Hike & Himalayan Sunrise', duration: '3 Hours', difficulty: 'Moderate', price: 500, tag: 'Viewpoint' },
    { title: 'Jataganga Deodar Forest Meditation Walk', duration: '2 Hours', difficulty: 'Easy', price: 300, tag: 'Nature' }
  ],
  bestTimeToVisit: 'April to June & September to November (Pleasant climate)',
  weather: { currentTemp: '16°C / 61°F', condition: 'Peaceful Valley Air', humidity: '55%', uvIndex: '5 Moderate', rainfall: 'Low' },
  map: {
    coordinates: '29.6368° N, 79.8500° E',
    nearestAirport: 'Pantnagar Airport (PGH - 150 km)',
    nearestRailway: 'Kathgodam Railway Station (120 km)',
    bestTransit: 'Taxi from Almora (36 km / 1 hr drive) or Kathgodam (3.5 hrs)'
  },
  featured: false,
  trending: true,
  hiddenGem: true,
  tags: ['spiritual', 'heritage', 'temple', 'ancient', 'shiva', 'deodar forest', 'hidden gem', 'jageshwar', 'uttarakhand', 'kumaon'],
  nearbyDestinations: ['dest-almora', 'dest-binsar', 'dest-mukteshwar', 'dest-kausani', 'dest-chaukori', 'dest-ranikhet'],
  altitude: '1,870 m',
  travelerTypes: ['pilgrims', 'history lovers', 'peace seekers', 'photographers', 'couples']
});

// Write to destinationsExpanded.js
const outPath = 'src/services/destinationsExpanded.js';
console.log(`Writing expanded dataset to ${outPath}...`);
