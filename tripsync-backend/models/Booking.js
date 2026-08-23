import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
  travelDate: { type: Date, required: true },
  travellers: { type: Number, required: true, min: 1 },
  travellerDetails: [{
    name: { type: String, required: true },
    age: { type: Number },
    passportNumber: { type: String }
  }],
  pricePerPerson: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  bookingStatus: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'], default: 'Pending' }
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
