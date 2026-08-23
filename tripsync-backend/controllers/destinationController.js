import Destination from '../models/Destination.js';

// @desc    Get all Indian destinations with rich filters & search
// @route   GET /api/destinations
// @access  Public
export const getDestinations = async (req, res) => {
  try {
    const {
      region,
      category,
      season,
      maxBudget,
      search,
      featured,
      trending,
      sort,
    } = req.query;

    // Build query - STRICTLY enforce country === 'India'
    const query = { country: 'India' };

    if (region && region !== 'all' && region !== 'All Regions') {
      query.region = new RegExp(`^${region}$`, 'i');
    }

    if (category && category !== 'all' && category !== 'All Categories') {
      query.category = new RegExp(`^${category}$`, 'i');
    }

    if (season && season !== 'All Seasons') {
      query.season = { $in: [new RegExp(`^${season}$`, 'i'), 'All Seasons'] };
    }

    if (maxBudget) {
      const budgetNum = Number(maxBudget);
      if (!isNaN(budgetNum)) {
        query.estimatedBudget = { $lte: budgetNum };
      }
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (trending === 'true') {
      query.trending = true;
    }

    if (search && search.trim()) {
      const q = search.trim();
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { city: { $regex: q, $options: 'i' } },
        { state: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { tagline: { $regex: q, $options: 'i' } },
        { attractions: { $elemMatch: { $regex: q, $options: 'i' } } },
        { 'activities.title': { $regex: q, $options: 'i' } },
      ];
    }

    let sortOptions = { rating: -1, reviewsCount: -1 };
    if (sort === 'price-low') sortOptions = { estimatedBudget: 1 };
    if (sort === 'price-high') sortOptions = { estimatedBudget: -1 };
    if (sort === 'rating') sortOptions = { rating: -1 };
    if (sort === 'popular') sortOptions = { reviewsCount: -1 };

    const destinations = await Destination.find(query).sort(sortOptions);
    return res.status(200).json({ success: true, count: destinations.length, destinations });
  } catch (error) {
    console.error('Get destinations error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Get single Indian destination by ID
// @route   GET /api/destinations/:id
// @access  Public
export const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination || destination.country !== 'India') {
      return res.status(404).json({ success: false, message: 'Indian Destination not found' });
    }
    return res.status(200).json({ success: true, destination });
  } catch (error) {
    console.error('Get destination by ID error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Admin: Create new destination (STRICTLY INDIA ONLY)
// @route   POST /api/destinations
// @access  Private (Admin only)
export const createDestination = async (req, res) => {
  try {
    const data = { ...req.body };

    // Force country to 'India' and reject foreign inputs
    if (data.country && data.country.trim().toLowerCase() !== 'india') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Country: TripSync is strictly an India-focused travel platform. Non-Indian destinations are not permitted.',
      });
    }
    data.country = 'India';

    if (!data.name || !data.city || !data.state || !data.region || !data.category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, city, state, region, and category for the Indian destination.',
      });
    }

    const destination = await Destination.create(data);
    return res.status(201).json({ success: true, destination });
  } catch (error) {
    console.error('Create destination error:', error);
    return res.status(400).json({ success: false, message: error.message || 'Validation error' });
  }
};

// @desc    Admin: Update destination
// @route   PUT /api/destinations/:id
// @access  Private (Admin only)
export const updateDestination = async (req, res) => {
  try {
    const data = { ...req.body };

    if (data.country && data.country.trim().toLowerCase() !== 'india') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Country: TripSync only allows Indian destinations.',
      });
    }
    data.country = 'India';

    const destination = await Destination.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    return res.status(200).json({ success: true, destination });
  } catch (error) {
    console.error('Update destination error:', error);
    return res.status(400).json({ success: false, message: error.message || 'Update error' });
  }
};

// @desc    Admin: Delete destination
// @route   DELETE /api/destinations/:id
// @access  Private (Admin only)
export const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    return res.status(200).json({ success: true, message: 'Destination deleted successfully' });
  } catch (error) {
    console.error('Delete destination error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// @desc    Smart Trip Planner Recommendation API (Strictly India Only)
// @route   POST /api/destinations/recommend
// @access  Public
export const getSmartRecommendations = async (req, res) => {
  try {
    const { budget, duration, interest, region, season } = req.body;

    // Base query: India ONLY
    const query = { country: 'India' };

    if (budget) {
      const maxB = Number(budget);
      if (!isNaN(maxB) && maxB > 0) {
        query.estimatedBudget = { $lte: maxB };
      }
    }

    if (interest && interest !== 'all') {
      query.$or = [
        { category: new RegExp(`^${interest}$`, 'i') },
        { 'activities.tag': new RegExp(`^${interest}$`, 'i') },
        { description: new RegExp(interest, 'i') },
      ];
    }

    if (region && region !== 'all') {
      query.region = new RegExp(`^${region}$`, 'i');
    }

    if (season && season !== 'all' && season !== 'All Seasons') {
      query.season = { $in: [new RegExp(`^${season}$`, 'i'), 'All Seasons'] };
    }

    const recommendations = await Destination.find(query)
      .sort({ rating: -1, reviewsCount: -1 })
      .limit(10);

    return res.status(200).json({
      success: true,
      count: recommendations.length,
      currency: 'INR',
      recommendations,
    });
  } catch (error) {
    console.error('Smart recommendation error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};
