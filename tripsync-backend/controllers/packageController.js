import Package from '../models/Package.js';
import Destination from '../models/Destination.js';

// @desc    Get all Indian travel packages
// @route   GET /api/packages
// @access  Public
export const getPackages = async (req, res) => {
  try {
    const { destinationId, maxPrice, search } = req.query;
    const query = {};

    if (destinationId) {
      query.destination = destinationId;
    }

    if (maxPrice) {
      const priceNum = Number(maxPrice);
      if (!isNaN(priceNum)) {
        query.price = { $lte: priceNum };
      }
    }

    if (search && search.trim()) {
      const q = search.trim();
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { destinationName: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { inclusions: { $elemMatch: { $regex: q, $options: 'i' } } },
      ];
    }

    const packages = await Package.find(query).populate('destination');
    return res.status(200).json({ success: true, count: packages.length, packages });
  } catch (error) {
    console.error('Get packages error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Get single package by ID
// @route   GET /api/packages/:id
// @access  Public
export const getPackageById = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id).populate('destination');
    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }
    return res.status(200).json({ success: true, package: pkg });
  } catch (error) {
    console.error('Get package by ID error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Admin: Create package (must belong to an Indian destination)
// @route   POST /api/packages
// @access  Private (Admin only)
export const createPackage = async (req, res) => {
  try {
    const { destinationId, destination, title, price, durationDays, durationNights } = req.body;
    const destId = destinationId || destination;

    if (!destId) {
      return res.status(400).json({
        success: false,
        message: 'Destination ID is required. Package must be linked to an Indian destination.',
      });
    }

    const dest = await Destination.findById(destId);
    if (!dest || dest.country !== 'India') {
      return res.status(400).json({
        success: false,
        message: 'Invalid destination: Package must be linked to a valid Indian destination.',
      });
    }

    const packageData = {
      ...req.body,
      destination: dest._id,
      destinationName: dest.name,
      currency: 'INR',
    };

    const pkg = await Package.create(packageData);
    return res.status(201).json({ success: true, package: pkg });
  } catch (error) {
    console.error('Create package error:', error);
    return res.status(400).json({ success: false, message: error.message || 'Validation error' });
  }
};

// @desc    Admin: Update package
// @route   PUT /api/packages/:id
// @access  Private (Admin only)
export const updatePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('destination');

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    return res.status(200).json({ success: true, package: pkg });
  } catch (error) {
    console.error('Update package error:', error);
    return res.status(400).json({ success: false, message: error.message || 'Update error' });
  }
};

// @desc    Admin: Delete package
// @route   DELETE /api/packages/:id
// @access  Private (Admin only)
export const deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }
    return res.status(200).json({ success: true, message: 'Package deleted successfully' });
  } catch (error) {
    console.error('Delete package error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};
