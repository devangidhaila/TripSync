import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_BOOKINGS, MOCK_REVIEWS, DESTINATIONS, PACKAGES } from '../services/mockData';

const TripContext = createContext(null);

export const TripProvider = ({ children }) => {
  // Wishlist state (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('tripsync_wishlist');
    return saved ? JSON.parse(saved) : ['dest-manali', 'dest-goa', 'dest-jaipur'];
  });

  // User Bookings state
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('tripsync_bookings');
    return saved ? JSON.parse(saved) : MOCK_BOOKINGS;
  });

  // Community Reviews state
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('tripsync_reviews');
    return saved ? JSON.parse(saved) : MOCK_REVIEWS;
  });

  // Active Draft Itinerary in Planner (Default: Manali Himalayan Adventure)
  const [plannerDraft, setPlannerDraft] = useState({
    destinationId: 'dest-manali',
    destinationName: 'Manali',
    tripTitle: 'My Himalayan Adventure Getaway',
    startDate: '2026-10-10',
    endDate: '2026-10-15',
    travelers: 2,
    travelStyle: 'Adventure & Treks',
    budgetTier: 'Comfort (₹15,000 - ₹40,000)',
    days: [
      {
        day: 1,
        title: 'Arrival in Manali & Old Manali Cafe Trail',
        activities: [
          { time: '12:00', text: 'Hotel Check-in & Welcome Apple Cider', cost: 0 },
          { time: '15:30', text: 'Hadimba Devi Temple Pine Forest Walk', cost: 100 },
          { time: '18:30', text: 'Old Manali Riverside Cafe Dinner & Live Acoustic Music', cost: 1200 },
        ],
      },
      {
        day: 2,
        title: 'Solang Valley Paragliding & Adventure',
        activities: [
          { time: '09:00', text: 'Drive to Solang Adventure Valley', cost: 800 },
          { time: '10:30', text: 'Tandem Paragliding Flight over Himalayan Pine Valleys', cost: 3200 },
          { time: '14:00', text: 'Jogini Waterfalls Nature Hike & Packed Local Lunch', cost: 600 },
        ],
      },
      {
        day: 3,
        title: 'Atal Tunnel & Lahaul Sissu Waterfalls',
        activities: [
          { time: '08:30', text: 'Atal Tunnel High Altitude Drive to Lahaul Valley', cost: 2500 },
          { time: '11:00', text: 'Sissu Glacial Waterfall Excursion', cost: 500 },
          { time: '16:00', text: 'Mall Road Wooden Handicrafts & Woolen Shawl Shopping', cost: 1500 },
        ],
      },
    ],
  });

  // Active booking in progress (for checkout flow)
  const [activeBooking, setActiveBooking] = useState(null);

  useEffect(() => {
    localStorage.setItem('tripsync_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('tripsync_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('tripsync_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id) => wishlist.includes(id);

  const addNewBooking = (bookingData) => {
    const newEntry = {
      id: `TS-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'Confirmed',
      paymentStatus: 'Paid via UPI in INR',
      bookingDate: new Date().toISOString().split('T')[0],
      ...bookingData,
    };
    setBookings((prev) => [newEntry, ...prev]);
    return newEntry;
  };

  const cancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'Cancelled', paymentStatus: 'Refund Pending' } : b
      )
    );
  };

  const addNewReview = (newReviewData) => {
    const review = {
      id: `rev-${Date.now()}`,
      date: 'Just now',
      likesCount: 0,
      verified: true,
      ...newReviewData,
    };
    setReviews((prev) => [review, ...prev]);
    return review;
  };

  return (
    <TripContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        bookings,
        addNewBooking,
        cancelBooking,
        reviews,
        addNewReview,
        plannerDraft,
        setPlannerDraft,
        activeBooking,
        setActiveBooking,
        destinations: DESTINATIONS,
        packages: PACKAGES,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
};
