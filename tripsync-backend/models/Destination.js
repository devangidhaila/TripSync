import mongoose from 'mongoose';

const DestinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    country: {
      type: String,
      required: true,
      default: 'India',
      validate: {
        validator: function (v) {
          return v === 'India';
        },
        message: 'TripSync is strictly an India-only travel platform. Country must be "India".',
      },
    },
    region: {
      type: String,
      enum: [
        'North India',
        'South India',
        'East India',
        'West India',
        'Northeast India',
        'Central India',
      ],
      required: true,
    },
    category: {
      type: String,
      enum: [
        'Adventure',
        'Nature',
        'Beach',
        'Historical',
        'Spiritual',
        'Wildlife',
        'Food',
        'Shopping',
        'Family',
        'Romantic',
        'Backpacking',
      ],
      required: true,
    },
    season: {
      type: String,
      enum: ['Summer', 'Monsoon', 'Winter', 'Spring', 'Autumn', 'All Seasons'],
      default: 'All Seasons',
    },
    tagline: { type: String },
    description: { type: String },
    overview: { type: String },
    image: { type: String },
    images: [{ type: String }],
    gallery: [{ type: String }],
    attractions: [{ type: String }],
    popularAttractions: [
      {
        name: { type: String },
        description: { type: String },
        image: { type: String },
        tag: { type: String },
      },
    ],
    activities: [
      {
        title: { type: String },
        duration: { type: String },
        difficulty: { type: String },
        price: { type: Number }, // in INR
        tag: { type: String },
      },
    ],
    bestTime: { type: String },
    bestTimeToVisit: { type: String },
    estimatedBudget: { type: Number, required: true }, // in INR
    priceFrom: { type: Number },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    map: {
      coordinates: { type: String },
      nearestAirport: { type: String },
      nearestRailway: { type: String },
      bestTransit: { type: String },
    },
    weather: {
      currentTemp: { type: String },
      condition: { type: String },
      humidity: { type: String },
      uvIndex: { type: String },
      rainfall: { type: String },
    },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 120 },
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Pre-save safety hook enforcing Country === 'India'
DestinationSchema.pre('save', function (next) {
  if (this.country !== 'India') {
    return next(
      new Error('Validation Failed: TripSync only supports Indian destinations (country: "India").')
    );
  }
  next();
});

const Destination = mongoose.model('Destination', DestinationSchema);
export default Destination;

