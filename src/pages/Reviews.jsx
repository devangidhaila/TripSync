import React, { useState } from 'react';
import {
  Star,
  Quote,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Filter,
  Plus,
  Image as ImageIcon,
} from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { DESTINATIONS } from '../services/mockData';
import Button from '../components/Button';

export const Reviews = () => {
  const { reviews, addNewReview } = useTrips();
  const [selectedRatingFilter, setSelectedRatingFilter] = useState('all');
  const [selectedDestFilter, setSelectedDestFilter] = useState('all');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [likedReviews, setLikedReviews] = useState({});

  // Write Review Form State
  const [authorName, setAuthorName] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [destinationId, setDestinationId] = useState('dest-manali');
  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleLike = (reviewId) => {
    setLikedReviews((prev) => ({
      ...prev,
      [reviewId]: !prev[reviewId],
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;

    const destObj = DESTINATIONS.find((d) => d.id === destinationId);

    addNewReview({
      destinationId,
      destinationName: destObj ? `${destObj.name}, ${destObj.state}` : 'Indian Getaway',
      author: authorName,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      location: authorLocation || 'India',
      rating,
      title: reviewTitle,
      comment: reviewComment,
      photos: [],
    });

    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsWriteModalOpen(false);
      setAuthorName('');
      setReviewTitle('');
      setReviewComment('');
    }, 1200);
  };

  const filteredReviews = reviews.filter((r) => {
    const matchesRating = selectedRatingFilter === 'all' || r.rating === Number(selectedRatingFilter);
    const matchesDest = selectedDestFilter === 'all' || r.destinationId === selectedDestFilter;
    return matchesRating && matchesDest;
  });

  return (
    <div className="reviews-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
              Verified Experiences
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '0.5rem' }}>
              Traveler Reviews & Stories
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
              Real insights and unvarnished feedback from genuine global adventurers.
            </p>
          </div>
          <Button variant="accent" size="lg" icon={Plus} onClick={() => setIsWriteModalOpen(true)}>
            Write a Review
          </Button>
        </div>
      </section>

      {/* Aggregate Score Bar */}
      <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '2rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1, color: 'var(--text-main)' }}>
                4.94
              </div>
              <div>
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.25rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  Based on 8,420+ Verified Bookings
                </span>
              </div>
            </div>

            {/* Filter Dropdowns */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <select
                className="form-control"
                style={{ width: 'auto' }}
                value={selectedRatingFilter}
                onChange={(e) => setSelectedRatingFilter(e.target.value)}
              >
                <option value="all">All Star Ratings</option>
                <option value="5">5 Stars Only</option>
                <option value="4">4 Stars Only</option>
              </select>

              <select
                className="form-control"
                style={{ width: 'auto' }}
                value={selectedDestFilter}
                onChange={(e) => setSelectedDestFilter(e.target.value)}
              >
                <option value="all">All Destinations</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Feed */}
      <section className="container section-padding">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '880px', margin: '0 auto' }}>
          {filteredReviews.map((review) => {
            const isLiked = likedReviews[review.id];
            const currentLikes = review.likesCount + (isLiked ? 1 : 0);

            return (
              <div key={review.id} className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img
                      src={review.avatar}
                      alt={review.author}
                      style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{review.author}</h4>
                        {review.verified && (
                          <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                            <CheckCircle2 size={10} /> Verified
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                        {review.location} • {review.date}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.15rem' }}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary-700)', fontWeight: '700', textTransform: 'uppercase' }}>
                    Traveled to: {review.destinationName}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginTop: '0.25rem' }}>
                    "{review.title}"
                  </h3>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                  {review.comment}
                </p>

                {review.photos && review.photos.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    {review.photos.map((p, pIdx) => (
                      <img
                        key={pIdx}
                        src={p}
                        alt="Traveler upload"
                        style={{ width: '100px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                      />
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
                  <button
                    type="button"
                    onClick={() => handleLike(review.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.85rem',
                      color: isLiked ? 'var(--primary-700)' : 'var(--text-muted)',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    <ThumbsUp size={16} fill={isLiked ? 'var(--primary-600)' : 'none'} />
                    <span>Helpful ({currentLikes})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Write Review Modal */}
      {isWriteModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '1.5rem',
          }}
          onClick={() => setIsWriteModalOpen(false)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '580px', padding: '2.5rem', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem' }}>Share Your Experience</h3>
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>

            {submitSuccess ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCircle2 size={48} color="var(--success)" style={{ margin: '0 auto 1rem' }} />
                <h3>Thank you for your review!</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  Your story has been synced to the TripSync traveler community.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Elena R."
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your City / Country</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Toronto, Canada"
                      value={authorLocation}
                      onChange={(e) => setAuthorLocation(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Destination</label>
                  <select
                    className="form-control"
                    value={destinationId}
                    onChange={(e) => setDestinationId(e.target.value)}
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Rating</label>
                  <div style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={28}
                        fill={star <= rating ? '#f59e0b' : 'none'}
                        color="#f59e0b"
                        onClick={() => setRating(star)}
                      />
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Headline / Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Unforgettable sunset and smooth transfers!"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Your Travel Story</label>
                  <textarea
                    rows={4}
                    className="form-control"
                    placeholder="Tell us about the highlights, guides, hotels, or recommendations for other travelers..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <Button variant="ghost" onClick={() => setIsWriteModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Publish Review
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
