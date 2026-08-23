import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Calendar,
  Users,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Download,
  IndianRupee,
  Smartphone,
  Building,
} from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { DESTINATIONS, PACKAGES } from '../services/mockData';
import Button from '../components/Button';

export const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addNewBooking } = useTrips();

  const packageIdParam = searchParams.get('packageId');
  const destinationIdParam = searchParams.get('destinationId');
  const travelersParam = Number(searchParams.get('travelers')) || 2;
  const dateParam = searchParams.get('date') || '2026-10-15';

  const selectedPackage = PACKAGES.find((p) => p.id === packageIdParam);
  const selectedDest = DESTINATIONS.find((d) => d.id === destinationIdParam) || DESTINATIONS[0];

  const tripTitle = selectedPackage ? selectedPackage.title : `${selectedDest.name} Complete Experience`;
  const basePricePerPerson = selectedPackage ? selectedPackage.price : (selectedDest.priceFrom || selectedDest.estimatedBudget || 12000);
  const tripImage = selectedPackage ? selectedPackage.image : selectedDest.image;

  // Checkout Multi-Step
  const [step, setStep] = useState(1);

  // Step 1: Traveler Info
  const [leadName, setLeadName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@example.in');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [govId, setGovId] = useState('Aadhaar / Passport (India)');
  const [specialNotes, setSpecialNotes] = useState('Vegetarian meals requested during excursions.');

  // Step 2: Add-ons in INR
  const [insurance, setInsurance] = useState(true);
  const [airportPickup, setAirportPickup] = useState(true);
  const [localGuide, setLocalGuide] = useState(false);

  // Step 3: Payment
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('aarav@okhdfcbank');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Step 4: Completed Booking Ref
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Calculation in INR
  const insuranceCost = insurance ? 499 * travelersParam : 0;
  const pickupCost = airportPickup ? 1200 : 0;
  const guideCost = localGuide ? 800 * travelersParam : 0;
  const baseTotal = basePricePerPerson * travelersParam;
  const discountAmount = promoApplied ? 1500 : 0;
  const grandTotal = baseTotal + insuranceCost + pickupCost + guideCost - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (
      promoCode.trim().toUpperCase() === 'INDIA1000' ||
      promoCode.trim().toUpperCase() === 'WELCOME' ||
      promoCode.trim().toUpperCase() === 'SYNC1500'
    ) {
      setPromoApplied(true);
    } else {
      alert('Try promo code "INDIA1000" or "WELCOME" for ₹1,500 off your Indian getaway!');
    }
  };

  const handleConfirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      const newBooking = addNewBooking({
        title: tripTitle,
        destination: selectedPackage ? selectedPackage.destinationName : `${selectedDest.name}, ${selectedDest.state}`,
        image: tripImage,
        startDate: dateParam,
        endDate: '2026-10-20',
        travelers: travelersParam,
        totalPrice: grandTotal,
        hotel: `${selectedDest.name} Luxury Boutique Stay`,
        specialRequests: specialNotes,
        paymentStatus: `Paid via ${paymentMethod.toUpperCase()} (₹${grandTotal.toLocaleString('en-IN')})`,
      });

      setConfirmedBooking(newBooking);
      setProcessing(false);
      setStep(4);
    }, 1000);
  };

  return (
    <div className="booking-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
            <Lock size={14} /> 256-Bit SSL Encrypted Indian Gateway
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#ffffff', marginBottom: '0.5rem' }}>
            {step === 4 ? 'Reservation Confirmed!' : 'Complete Your Indian Getaway Booking'}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
            {step === 4
              ? 'Your booking is finalized and synchronized with our local Indian tour partners.'
              : 'Follow 3 simple steps to lock in your trip dates and best guaranteed INR rates.'}
          </p>

          {/* Checkout Steps */}
          {step < 4 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              {[
                { s: 1, name: '1. Traveler Info' },
                { s: 2, name: '2. Add-ons & Care' },
                { s: 3, name: '3. Payment (UPI / NetBanking)' },
              ].map((item) => (
                <span
                  key={item.s}
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: '700',
                    color: step === item.s ? 'var(--primary-400)' : '#64748b',
                    borderBottom: step === item.s ? '2px solid var(--primary-400)' : 'none',
                    paddingBottom: '0.25rem',
                  }}
                >
                  {item.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Container */}
      <div className="container section-padding">
        {step < 4 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', alignItems: 'start' }}>
            {/* Left Steps Content */}
            <div>
              {/* STEP 1: Traveler Info */}
              {step === 1 && (
                <div className="card" style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Lead Traveler Details</h2>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Full Name (As per Govt ID)</label>
                      <input
                        type="text"
                        className="form-control"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Mobile Number (India)</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Govt ID Type</label>
                      <select
                        className="form-control"
                        value={govId}
                        onChange={(e) => setGovId(e.target.value)}
                      >
                        <option value="Aadhaar">Aadhaar Card</option>
                        <option value="Passport (India)">Indian Passport</option>
                        <option value="Voter ID">Voter ID Card</option>
                        <option value="Driving License">Driving License</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Special Requests / Dietary Notes</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="e.g. Pure Vegetarian / Jain meals, early check-in, ground floor room"
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                    <Button variant="primary" size="lg" onClick={() => setStep(2)} icon={ArrowRight} iconPosition="right">
                      Continue to Add-ons
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2: Add-ons */}
              {step === 2 && (
                <div className="card" style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Trip Add-ons & Indian Travel Protection</h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Add-on 1: Comprehensive Travel Insurance */}
                    <div
                      onClick={() => setInsurance(!insurance)}
                      style={{
                        padding: '1.25rem',
                        borderRadius: 'var(--radius-md)',
                        border: insurance ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: insurance ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ padding: '0.4rem', background: 'var(--primary-100)', color: 'var(--primary-700)', borderRadius: '8px' }}>
                          <ShieldCheck size={24} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '1.05rem', margin: 0 }}>Comprehensive Domestic Travel Insurance</h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                            Covers medical emergencies, mountain rescue, baggage loss, and trip cancellations.
                          </p>
                        </div>
                      </div>
                      <strong style={{ fontSize: '1rem', color: 'var(--primary-800)', whiteSpace: 'nowrap' }}>
                        +₹{(499 * travelersParam).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    {/* Add-on 2: Private Chauffeur Pickup */}
                    <div
                      onClick={() => setAirportPickup(!airportPickup)}
                      style={{
                        padding: '1.25rem',
                        borderRadius: 'var(--radius-md)',
                        border: airportPickup ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: airportPickup ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ padding: '0.4rem', background: 'var(--accent-100)', color: 'var(--coral-500)', borderRadius: '8px' }}>
                          <Users size={24} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '1.05rem', margin: 0 }}>Airport / Railway Station Private AC Cab</h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                            Dedicated private transfer directly to your hotel / resort upon arrival.
                          </p>
                        </div>
                      </div>
                      <strong style={{ fontSize: '1rem', color: 'var(--primary-800)', whiteSpace: 'nowrap' }}>
                        +₹1,200
                      </strong>
                    </div>

                    {/* Add-on 3: Dedicated Local Guide */}
                    <div
                      onClick={() => setLocalGuide(!localGuide)}
                      style={{
                        padding: '1.25rem',
                        borderRadius: 'var(--radius-md)',
                        border: localGuide ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: localGuide ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ padding: '0.4rem', background: 'var(--success-bg)', color: 'var(--success)', borderRadius: '8px' }}>
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '1.05rem', margin: 0 }}>Certified Local Heritage & Nature Guide</h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                            Personalized guided monument storytelling & hidden gems exploration.
                          </p>
                        </div>
                      </div>
                      <strong style={{ fontSize: '1rem', color: 'var(--primary-800)', whiteSpace: 'nowrap' }}>
                        +₹{(800 * travelersParam).toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem' }}>
                    <Button variant="outline" size="md" onClick={() => setStep(1)} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button variant="primary" size="lg" onClick={() => setStep(3)} icon={ArrowRight} iconPosition="right">
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: Payment */}
              {step === 3 && (
                <div className="card" style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Secure Indian Payment Method</h2>

                  {/* Payment Method Selector */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        border: paymentMethod === 'upi' ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: paymentMethod === 'upi' ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <Smartphone size={22} color={paymentMethod === 'upi' ? 'var(--primary-700)' : 'var(--text-muted)'} />
                      <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>UPI (GPay/PhonePe)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('netbanking')}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        border: paymentMethod === 'netbanking' ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: paymentMethod === 'netbanking' ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <Building size={22} color={paymentMethod === 'netbanking' ? 'var(--primary-700)' : 'var(--text-muted)'} />
                      <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Net Banking</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        border: paymentMethod === 'card' ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                        background: paymentMethod === 'card' ? 'var(--primary-50)' : '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <CreditCard size={22} color={paymentMethod === 'card' ? 'var(--primary-700)' : 'var(--text-muted)'} />
                      <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Cards (RuPay/Visa)</span>
                    </button>
                  </div>

                  {/* Payment Inputs */}
                  {paymentMethod === 'upi' && (
                    <div className="form-group">
                      <label className="form-label">UPI VPA ID</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="yourname@okhdfcbank / mobile@ybl"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                        Supports Google Pay, PhonePe, Paytm, BHIM & all Indian banks.
                      </span>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="form-group">
                      <label className="form-label">Select Your Bank</label>
                      <select
                        className="form-control"
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                        <option value="Punjab National Bank (PNB)">Punjab National Bank (PNB)</option>
                      </select>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div>
                      <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          className="form-control"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            className="form-control"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV</label>
                          <input
                            type="password"
                            className="form-control"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Promo Code Form */}
                  <form onSubmit={handleApplyPromo} style={{ marginTop: '1.5rem', marginBottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Coupon code (e.g. INDIA1000)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      disabled={promoApplied}
                    />
                    <Button type="submit" variant="outline" size="md" disabled={promoApplied}>
                      {promoApplied ? 'Applied' : 'Apply'}
                    </Button>
                  </form>

                  {promoApplied && (
                    <div style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <CheckCircle2 size={16} /> ₹1,500 Special Indian Travel Discount Applied!
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    <Button variant="outline" size="md" onClick={() => setStep(2)} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleConfirmPayment}
                      disabled={processing}
                      icon={ShieldCheck}
                    >
                      {processing ? 'Processing UPI Payment...' : `Pay ₹${grandTotal.toLocaleString('en-IN')} & Confirm`}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order Summary (INR) */}
            <div className="card" style={{ padding: '2rem', position: 'sticky', top: 'calc(var(--navbar-height) + 1.5rem)' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                <img src={tripImage} alt={tripTitle} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.25rem' }}>{tripTitle}</h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {selectedPackage ? selectedPackage.destinationName : `${selectedDest.name}, ${selectedDest.state}`}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--primary-700)', fontWeight: '600', marginTop: '0.25rem' }}>
                    {travelersParam} Travelers • {dateParam}
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Base Package ({travelersParam} × ₹{basePricePerPerson.toLocaleString('en-IN')})</span>
                  <span>₹{baseTotal.toLocaleString('en-IN')}</span>
                </div>
                {insurance && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span>Domestic Travel Protection</span>
                    <span>₹{insuranceCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {airportPickup && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span>Private Cab Transfer</span>
                    <span>₹{pickupCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {localGuide && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span>Local Heritage Guide</span>
                    <span>₹{guideCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {promoApplied && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--success)' }}>
                    <span>Special Promo Discount</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800' }}>
                  <span>Grand Total</span>
                  <span style={{ color: 'var(--primary-800)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* STEP 4: Success Voucher */
          <div className="card" style={{ maxWidth: '680px', margin: '0 auto', padding: '3rem', textAlign: 'center' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <CheckCircle2 size={42} />
            </div>

            <span className="badge badge-success" style={{ marginBottom: '0.75rem' }}>Payment Confirmed (INR)</span>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Booking Successfully Synced!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              Your reservation reference <strong>{confirmedBooking?.id}</strong> is active. All details have been dispatched to your email and synced to your travel dashboard.
            </p>

            <div style={{ background: 'var(--bg-main)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'left', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Destination</span>
                <strong>{confirmedBooking?.destination} (India)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Travel Dates</span>
                <strong>{confirmedBooking?.startDate} to {confirmedBooking?.endDate}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Party</span>
                <strong>{confirmedBooking?.travelers} Travelers</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Total Paid</span>
                <strong style={{ color: 'var(--primary-800)', fontSize: '1.1rem' }}>₹{grandTotal.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/my-trips">
                <Button variant="primary" size="lg">
                  View My Bookings & Vouchers
                </Button>
              </Link>
              <Link to="/destinations">
                <Button variant="outline" size="lg">
                  Explore More Indian Escapes
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
