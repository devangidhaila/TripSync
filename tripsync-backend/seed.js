import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Destination from './models/Destination.js';
import Package from './models/Package.js';
import User from './models/User.js';

dotenv.config();

const indianDestinations = [
  {
    name: 'Manali',
    city: 'Manali',
    state: 'Himachal Pradesh',
    country: 'India',
    region: 'North India',
    category: 'Adventure',
    season: 'Summer',
    tagline: 'Snow-clad Himalayan peaks, Rohtang Pass & alpine rivers',
    description: 'Nestled in the Beas River valley, Manali is India’s premier Himalayan adventure hub.',
    overview: 'Located at 2,050m altitude in Himachal Pradesh, Manali is a magnetic year-round destination.',
    rating: 4.9,
    reviewsCount: 1420,
    priceFrom: 12500,
    estimatedBudget: 12500,
    durationDays: 5,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571401835393-8c5f353283ce?auto=format&fit=crop&w=800&q=80',
    ],
    attractions: ['Solang Valley', 'Hadimba Temple', 'Rohtang Pass', 'Jogini Falls', 'Atal Tunnel'],
    activities: [
      { title: 'Tandem Paragliding over Solang Valley', duration: '1 Hour', difficulty: 'Moderate', price: 3200, tag: 'Adventure' },
      { title: 'Beas River White Water Rafting', duration: '2 Hours', difficulty: 'Moderate', price: 1800, tag: 'Water Sports' },
    ],
    bestTime: 'October to June',
    bestTimeToVisit: 'October to June (Snow in Winter, Pleasant in Summer)',
    coordinates: { lat: 32.2432, lng: 77.1892 },
    map: {
      coordinates: '32.2432° N, 77.1892° E',
      nearestAirport: 'Bhuntar Airport, Kullu (50 km)',
      nearestRailway: 'Chandigarh / Una Railway Station',
      bestTransit: 'Luxury Volvo Coach / Private SUV',
    },
    weather: {
      currentTemp: '16°C / 61°F',
      condition: 'Crisp Himalayan Breeze',
      humidity: '55%',
      uvIndex: '6 Moderate',
      rainfall: 'Low',
    },
    featured: true,
    trending: true,
  },
  {
    name: 'Goa',
    city: 'Panaji',
    state: 'Goa',
    country: 'India',
    region: 'West India',
    category: 'Beach',
    season: 'Winter',
    tagline: 'Golden Arabian Sea shores, Portuguese heritage & coastal nightlife',
    description: 'Goa is India’s coastal jewel, boasting over 100 kilometers of sun-kissed coastline.',
    overview: 'Blending Indian coastal warmth with Portuguese heritage, Goa offers an eclectic tropical getaway.',
    rating: 4.8,
    reviewsCount: 2150,
    priceFrom: 14000,
    estimatedBudget: 14000,
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    ],
    attractions: ['Palolem Beach', 'Fontainhas Latin Quarter', 'Aguada Fort', 'Dudhsagar Waterfalls'],
    activities: [
      { title: 'Grand Island Scuba Diving & Parasailing', duration: '5 Hours', difficulty: 'Easy', price: 3500, tag: 'Marine' },
      { title: 'Dudhsagar Falls & Spice Plantation Safari', duration: '7 Hours', difficulty: 'Moderate', price: 2800, tag: 'Eco-Tour' },
    ],
    bestTime: 'November to February',
    bestTimeToVisit: 'November to February (Sun, Sand & Festivals)',
    coordinates: { lat: 15.2993, lng: 74.124 },
    map: {
      coordinates: '15.2993° N, 74.1240° E',
      nearestAirport: 'Mopa Airport (GOX) / Dabolim (GOI)',
      nearestRailway: 'Madgaon Junction / Thivim',
      bestTransit: 'Rented Scooter & Self-drive Cars',
    },
    weather: {
      currentTemp: '29°C / 84°F',
      condition: 'Tropical Sunny Breeze',
      humidity: '68%',
      uvIndex: '8 Very High',
      rainfall: 'Low',
    },
    featured: true,
    trending: true,
  },
  {
    name: 'Jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    region: 'West India',
    category: 'Historical',
    season: 'Winter',
    tagline: 'The Pink City of grand Rajput palaces, desert forts & royal heritage',
    description: 'The capital of Rajasthan, Jaipur is part of India’s legendary Golden Triangle.',
    overview: 'A UNESCO World Heritage City with grand terracotta walls, lavish courtyards, and royal feasts.',
    rating: 4.9,
    reviewsCount: 1890,
    priceFrom: 11000,
    estimatedBudget: 11000,
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
    ],
    attractions: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort'],
    activities: [
      { title: 'Hot Air Balloon Flight over Aravalli Hills', duration: '2 Hours', difficulty: 'Easy', price: 9500, tag: 'Adventure' },
      { title: 'Heritage Walking & Street Food Trail', duration: '3 Hours', difficulty: 'Easy', price: 1200, tag: 'Culinary' },
    ],
    bestTime: 'October to March',
    bestTimeToVisit: 'October to March (Pleasant Royal Winter)',
    coordinates: { lat: 26.9124, lng: 75.7873 },
    map: {
      coordinates: '26.9124° N, 75.7873° E',
      nearestAirport: 'Jaipur International Airport (JAI)',
      nearestRailway: 'Jaipur Junction (JP)',
      bestTransit: 'Metro, E-Rickshaws & Private Cabs',
    },
    weather: {
      currentTemp: '24°C / 75°F',
      condition: 'Sunny & Crisp',
      humidity: '40%',
      uvIndex: '7 High',
      rainfall: 'None',
    },
    featured: true,
    trending: true,
  },
  {
    name: 'Munnar',
    city: 'Munnar',
    state: 'Kerala',
    country: 'India',
    region: 'South India',
    category: 'Nature',
    season: 'Autumn',
    tagline: 'Rolling emerald tea plantations, misty Western Ghats & waterfalls',
    description: 'Situated at 1,600m in God’s Own Country, Munnar is famous for its sprawling tea estates.',
    overview: 'Favored summer resort of the British administration in South India with cascading waterfalls.',
    rating: 4.9,
    reviewsCount: 1640,
    priceFrom: 13500,
    estimatedBudget: 13500,
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    ],
    attractions: ['Kolukkumalai Tea Estate', 'Eravikulam National Park', 'Attukal Waterfalls', 'Mattupetty Dam'],
    activities: [
      { title: 'Kolukkumalai Cloud Bed Sunrise Safari', duration: '4 Hours', difficulty: 'Moderate', price: 2500, tag: 'Adventure' },
      { title: 'Tea Tasting & Factory History Tour', duration: '2 Hours', difficulty: 'Easy', price: 600, tag: 'Culture' },
    ],
    bestTime: 'September to March',
    bestTimeToVisit: 'September to March (Misty Hills & Clear Skies)',
    coordinates: { lat: 10.0889, lng: 77.0595 },
    map: {
      coordinates: '10.0889° N, 77.0595° E',
      nearestAirport: 'Cochin International Airport (COK - 110 km)',
      nearestRailway: 'Aluva / Ernakulam Junction',
      bestTransit: 'Private Cab & Mountain Road Drive',
    },
    weather: {
      currentTemp: '19°C / 66°F',
      condition: 'Misty & Pleasant',
      humidity: '75%',
      uvIndex: '5 Moderate',
      rainfall: 'Light Showers',
    },
    featured: true,
    trending: true,
  },
  {
    name: 'Rishikesh',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    country: 'India',
    region: 'North India',
    category: 'Spiritual',
    season: 'Spring',
    tagline: 'Yoga Capital of the World, Sacred Ganga Aarti & river rapids',
    description: 'Set along the holy banks of the Ganges River in the Himalayan foothills.',
    overview: 'Iconic sanctuary for spiritual seekers, yogis, and white-water rafters alike.',
    rating: 4.9,
    reviewsCount: 1780,
    priceFrom: 9500,
    estimatedBudget: 9500,
    durationDays: 3,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    ],
    attractions: ['Triveni Ghat', 'Beatles Ashram', 'Laxman Jhula', 'Neer Garh Waterfall'],
    activities: [
      { title: 'Grade III/IV Ganga White Water Rafting', duration: '3 Hours', difficulty: 'Moderate', price: 1500, tag: 'Adventure' },
      { title: '83-Meter Bungee Jumping & Giant Swing', duration: '2 Hours', difficulty: 'Challenging', price: 3800, tag: 'Adrenaline' },
    ],
    bestTime: 'September to May',
    bestTimeToVisit: 'September to May (Perfect for Rafting & Yoga)',
    coordinates: { lat: 30.0869, lng: 78.2676 },
    map: {
      coordinates: '30.0869° N, 78.2676° E',
      nearestAirport: 'Dehradun Airport (DED - 20 km)',
      nearestRailway: 'Yog Nagari Rishikesh / Haridwar',
      bestTransit: 'Express Train & Taxi',
    },
    weather: {
      currentTemp: '22°C / 72°F',
      condition: 'Clear Mountain Air',
      humidity: '50%',
      uvIndex: '6 Moderate',
      rainfall: 'None',
    },
    featured: true,
    trending: true,
  },
];

const seedDB = async () => {
  try {
    await connectDB();

    console.log('Clearing old collections...');
    await Destination.deleteMany({});
    await Package.deleteMany({});

    console.log('Seeding Indian Destinations (Strictly country: "India")...');
    const createdDestinations = await Destination.insertMany(indianDestinations);
    console.log(`Successfully seeded ${createdDestinations.length} Indian destinations.`);

    // Find Manali, Jaipur, Munnar
    const manali = createdDestinations.find((d) => d.name === 'Manali');
    const jaipur = createdDestinations.find((d) => d.name === 'Jaipur');
    const munnar = createdDestinations.find((d) => d.name === 'Munnar');

    const packages = [
      {
        title: 'Manali & Solang Valley Himalayan Adventure',
        destination: manali._id,
        destinationName: 'Manali, Himachal Pradesh',
        durationDays: 5,
        durationNights: 4,
        price: 18500,
        originalPrice: 22000,
        hotel: 'Himalayan River & Pine Boutique Resort',
        groupSize: '2-8 People',
        badge: 'Best Seller',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
        inclusions: ['4 Nights in Luxury Himalayan View Resort', 'Daily Breakfast & Dinner', 'Solang Valley Paragliding Pass', 'Private 4x4 for Rohtang Pass'],
        exclusions: ['Personal adventure insurance', 'Optional snowmobile hire'],
      },
      {
        title: 'Royal Rajasthan: Jaipur Heritage Odyssey',
        destination: jaipur._id,
        destinationName: 'Jaipur, Rajasthan',
        durationDays: 4,
        durationNights: 3,
        price: 16500,
        originalPrice: 20000,
        hotel: 'Restored Royal Heritage Haveli',
        groupSize: '2-6 People',
        badge: 'Royal Experience',
        image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
        inclusions: ['3 Nights in Heritage Haveli', 'Amber Fort Guided Jeep Tour', 'Chokhi Dhani Royal Dinner', 'Private AC Chauffeur'],
        exclusions: ['Camera fees', 'Personal shopping'],
      },
      {
        title: 'Kerala Backwaters & Munnar Tea Trails',
        destination: munnar._id,
        destinationName: 'Munnar, Kerala',
        durationDays: 5,
        durationNights: 4,
        price: 24000,
        originalPrice: 29000,
        hotel: 'Munnar Valley Resort & Private Luxury Houseboat',
        groupSize: '2-4 People',
        badge: 'Nature & Wellness',
        image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
        inclusions: ['3 Nights in Munnar Tea Chalet', '1 Night in Private Deluxe Houseboat', 'All Meals on Houseboat', 'Kolukkumalai Sunrise Safari'],
        exclusions: ['Ayurvedic upgrades', 'Tips'],
      },
    ];

    console.log('Seeding Indian Travel Packages with INR pricing...');
    await Package.insertMany(packages);
    console.log('Successfully seeded Indian Travel Packages.');

    console.log('Database seeding complete! Country = "India" enforced across all records.');
    process.exit(0);
  } catch (error) {
    console.error('Seed DB Error:', error);
    process.exit(1);
  }
};

seedDB();
