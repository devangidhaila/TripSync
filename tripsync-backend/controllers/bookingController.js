import Booking from '../models/Booking.js';
import Package from '../models/Package.js';
import Destination from '../models/Destination.js';

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (authenticated users)
export const createBooking = async (req, res) => {
  try {
    const { packageId, travelDate, travellers, travellerDetails } = req.body;

    // Basic validation
    if (!packageId || !travelDate || !travellers || travellers < 1) {
      return res.status(400).json({ success: false, message: 'Missing or invalid booking fields' });
    }

    // Fetch the package to get price and destination reference
    const pkg = await Package.findById(packageId);
    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    // Compute pricing on server side
    const pricePerPerson = pkg.price; // assume price field is per person
    const totalPrice = pricePerPerson * travellers;

    // Resolve destination reference (Package stores destinationId string)
    const destination = await Destination.findOne({ name: pkg.destinationName });
    const destinationId = destination ? destination._id : null;

    const booking = await Booking.create({
      user: req.user.id,
      package: pkg._id,
      destination: destinationId,
      travelDate,
      travellers,
      travellerDetails: travellerDetails || [],
      pricePerPerson,
      totalPrice,
    });

    return res.status(201).json({ success: true, booking });
  } catch (error) {
    console.error('Create booking error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Get current user's bookings
// @route   GET /api/bookings/my
// @access  Private
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('package')
      .populate('destination');
    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error('Get my bookings error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Get a single booking by ID
// @route   GET /api/bookings/:id
// @access  Private (owner or admin)
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('package')
      .populate('destination');
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    // Authorization check
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    return res.status(200).json({ success: true, booking });
  } catch (error) {
    console.error('Get booking error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Cancel a pending booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private (owner only)
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    if (booking.bookingStatus !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Only pending bookings can be cancelled' });
    }
    booking.bookingStatus = 'Cancelled';
    await booking.save();
    return res.status(200).json({ success: true, booking });
  } catch (error) {
    console.error('Cancel booking error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Admin: Get all bookings
// @route   GET /api/admin/bookings
// @access  Private (admin only)
export const adminGetAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('package')
      .populate('destination');
    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error('Admin get all bookings error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Admin: Update booking status
// @route   PUT /api/admin/bookings/:id/status
// @access  Private (admin only)
export const adminUpdateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Confirmed', 'Cancelled', 'Completed'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    booking.bookingStatus = status;
    await booking.save();
    return res.status(200).json({ success: true, booking });
  } catch (error) {
    console.error('Admin update status error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};
