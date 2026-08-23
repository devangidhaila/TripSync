import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
    },
    destinationName: { type: String, required: true },
    description: { type: String },
    overview: { type: String },
    durationDays: { type: Number, required: true },
    durationNights: { type: Number, required: true },
    duration: { type: Number }, // legacy support in days
    price: { type: Number, required: true }, // in INR
    originalPrice: { type: Number }, // in INR
    hotel: { type: String },
    groupSize: { type: String, default: '2-8 People' },
    badge: { type: String },
    image: { type: String },
    images: [{ type: String }],
    activities: [{ type: String }],
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    itinerary: [
      {
        day: { type: Number },
        title: { type: String },
        description: { type: String },
      },
    ],
    availability: { type: Boolean, default: true },
    rating: { type: Number, min: 0, max: 5, default: 4.8 },
  },
  { timestamps: true }
);

const Package = mongoose.model('Package', PackageSchema);
export default Package;

