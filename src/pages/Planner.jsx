import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Sparkles,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  IndianRupee,
  Users,
  Compass,
  ArrowRight,
  ArrowLeft,
  Clock,
  Wand2,
  Flame,
  Check,
} from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { DESTINATIONS } from '../services/mockData';
import Button from '../components/Button';

export const Planner = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paramDestId = searchParams.get('destinationId');

  const { plannerDraft, setPlannerDraft, addNewBooking } = useTrips();
  const [currentStep, setCurrentStep] = useState(1);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // AI / Smart Recommendation Assistant State
  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const [aiBudget, setAiBudget] = useState(25000);
  const [aiDuration, setAiDuration] = useState(4);
  const [aiInterest, setAiInterest] = useState('Adventure');
  const [aiRecommendations, setAiRecommendations] = useState([]);

  // Form State
  const [tripTitle, setTripTitle] = useState(plannerDraft.tripTitle || 'My Himalayan Adventure');
  const [selectedDestId, setSelectedDestId] = useState(paramDestId || plannerDraft.destinationId || 'dest-manali');
  const [startDate, setStartDate] = useState(plannerDraft.startDate || '2026-10-10');
  const [endDate, setEndDate] = useState(plannerDraft.endDate || '2026-10-15');
  const [travelers, setTravelers] = useState(plannerDraft.travelers || 2);
  const [travelStyle, setTravelStyle] = useState(plannerDraft.travelStyle || 'Adventure & Treks');
  const [budgetTier, setBudgetTier] = useState(plannerDraft.budgetTier || 'Comfort (₹15,000 - ₹40,000)');

  // Itinerary Days
  const [days, setDays] = useState(plannerDraft.days || []);

  // Filter only Indian destinations
  const indianDestinations = DESTINATIONS.filter((d) => d.country === 'India');
  const selectedDestination = indianDestinations.find((d) => d.id === selectedDestId) || indianDestinations[0];

  useEffect(() => {
    if (paramDestId) {
      setSelectedDestId(paramDestId);
      const targetDest = indianDestinations.find((d) => d.id === paramDestId);
      if (targetDest) {
        setTripTitle(`My ${targetDest.name} Getaway`);
        if (!plannerDraft.days || plannerDraft.days.length === 0) {
          handleSelectRecommendedDestination(targetDest);
        }
      }
    }
  }, [paramDestId]);

  // Smart Recommender Trigger
  const handleGenerateRecommendations = () => {
    let matches = indianDestinations.filter((d) => {
      const budgetOk = (d.estimatedBudget || d.priceFrom || 0) <= aiBudget;
      const interestOk =
        aiInterest === 'All' ||
        (d.category && d.category.toLowerCase() === aiInterest.toLowerCase()) ||
        (d.description && d.description.toLowerCase().includes(aiInterest.toLowerCase())) ||
        (d.activities && d.activities.some((a) => a.tag.toLowerCase().includes(aiInterest.toLowerCase()) || a.title.toLowerCase().includes(aiInterest.toLowerCase())));
      return budgetOk && interestOk;
    });

    if (matches.length === 0) {
      // Fallback to top Indian destinations within budget
      matches = indianDestinations.filter((d) => (d.estimatedBudget || d.priceFrom || 0) <= aiBudget);
    }

    setAiRecommendations(matches.slice(0, 4));
  };

  // New Activity Modal State
  const [activeDayIndex, setActiveDayIndex] = useState(null);
  const [newActTime, setNewActTime] = useState('10:00');
  const [newActText, setNewActText] = useState('');
  const [newActCost, setNewActCost] = useState(800);

  const handleSelectRecommendedDestination = (dest) => {
    setSelectedDestId(dest.id);
    setTripTitle(`My ${dest.name} Getaway`);

    const attrs = dest.popularAttractions || [];
    const acts = dest.activities || [];

    const attr1 = attrs[0]?.name || (dest.attractions ? dest.attractions[0] : 'Local Heritage Promenade');
    const attr2 = attrs[1]?.name || (dest.attractions && dest.attractions[1] ? dest.attractions[1] : 'Scenic Mountain Viewpoint');
    const attr3 = attrs[2]?.name || (dest.attractions && dest.attractions[2] ? dest.attractions[2] : 'Nature Reserve & Waterfall');
    const attr4 = attrs[3]?.name || (dest.attractions && dest.attractions[3] ? dest.attractions[3] : 'Historic Ridge & Sunset Point');

    const generatedDays = [
      {
        day: 1,
        title: `Arrival in ${dest.name} & Iconic Exploration`,
        activities: [
          { time: '12:00', text: `Check in to hotel & welcome refreshments in ${dest.name}`, cost: 0 },
          { time: '16:00', text: `${attr1} walk, sightseeing & photography`, cost: 300 },
          { time: '19:30', text: `Traditional dinner & evening stroll at ${attr2}`, cost: 800 },
        ],
      },
      {
        day: 2,
        title: `${acts[0]?.tag || 'Signature Adventure'} & Highlights`,
        activities: [
          { time: '09:30', text: acts[0]?.title || `Excursion to ${attr2}`, cost: acts[0]?.price || 1200 },
          { time: '14:30', text: `Exploration of ${attr3}`, cost: 500 },
          { time: '18:00', text: `Sunset tea & viewpoint photography`, cost: 400 },
        ],
      },
      {
        day: 3,
        title: `${attrs[3]?.tag || 'Hidden Gem'} & Local Discoveries`,
        activities: [
          { time: '09:00', text: `Morning nature trail to ${attr4}`, cost: 400 },
          { time: '13:30', text: acts[1]?.title || `Local craft market & culinary tasting`, cost: acts[1]?.price || 600 },
          { time: '17:00', text: `Farewell scenic walk & souvenir shopping`, cost: 500 },
        ],
      },
    ];

    setDays(generatedDays);
    setShowAiAssistant(false);
  };

  const handleAddActivity = (dayIndex) => {
    if (!newActText.trim()) return;
    const updatedDays = [...days];
    updatedDays[dayIndex].activities.push({
      time: newActTime,
      text: newActText,
      cost: Number(newActCost) || 0,
    });
    setDays(updatedDays);
    setNewActText('');
    setActiveDayIndex(null);
  };

  const handleDeleteActivity = (dayIndex, actIndex) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities.splice(actIndex, 1);
    setDays(updatedDays);
  };

  const handleAddNewDay = () => {
    const nextDayNum = days.length + 1;
    setDays([
      ...days,
      {
        day: nextDayNum,
        title: `Day ${nextDayNum} - Custom Exploration in ${selectedDestination.name}`,
        activities: [
          { time: '09:30', text: 'Morning sightseeing & local Indian breakfast', cost: 400 },
        ],
      },
    ]);
  };

  const calculateTotalActivitiesCost = () => {
    return days.reduce((acc, day) => {
      const dayTotal = day.activities.reduce((dAcc, act) => dAcc + (act.cost || 0), 0);
      return acc + dayTotal;
    }, 0);
  };

  const handleSaveItinerary = () => {
    const totalEstimated = calculateTotalActivitiesCost() * travelers + (selectedDestination.priceFrom || 10000) * travelers;
    const updated = {
      destinationId: selectedDestId,
      destinationName: selectedDestination.name,
      tripTitle,
      startDate,
      endDate,
      travelers,
      travelStyle,
      budgetTier,
      days,
    };
    setPlannerDraft(updated);

    // Add to mock bookings for seamless trip management in INR
    addNewBooking({
      title: tripTitle,
      destination: `${selectedDestination.name}, ${selectedDestination.state}`,
      image: selectedDestination.image,
      startDate,
      endDate,
      travelers,
      totalPrice: totalEstimated,
      status: 'Confirmed',
      paymentStatus: `Confirmed (₹${totalEstimated.toLocaleString('en-IN')})`,
      hotel: `${selectedDestination.name} Luxury Boutique Stay`,
    });

    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/my-trips');
    }, 1500);
  };

  const travelStylesList = [
    { id: 'Adventure & Treks', label: 'Adventure & Treks', desc: 'Rafting, Himalayan trails, paragliding & camping' },
    { id: 'Spiritual & Heritage', label: 'Spiritual & Heritage', desc: 'Ganga aarti, ancient UNESCO temples & royal palaces' },
    { id: 'Relaxation & Beach', label: 'Relaxation & Beach', desc: 'Goa shores, Ayurvedic spa & Alleppey backwaters' },
    { id: 'Wildlife & Nature', label: 'Wildlife & Nature', desc: 'Tiger reserves, tea plantations & jungle safaris' },
  ];

  return (
    <div className="planner-page">
      {/* Planner Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
            <Sparkles size={14} /> Smart Indian Itinerary Builder (INR)
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', marginBottom: '0.75rem' }}>
            Plan Your Synchronized Indian Getaway
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem' }}>
            Customize your days, add local Indian activities, track real-time budgets in INR (₹), and export ready-to-go vouchers.
          </p>

          {/* Stepper Indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            {[
              { num: 1, label: 'Destination & Dates' },
              { num: 2, label: 'Travel Style & Budget' },
              { num: 3, label: 'Customize Itinerary' },
            ].map((step) => (
              <div
                key={step.num}
                onClick={() => setCurrentStep(step.num)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer',
                  opacity: currentStep === step.num ? 1 : 0.6,
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: currentStep === step.num ? 'var(--primary-500)' : 'rgba(255,255,255,0.1)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                  }}
                >
                  {step.num}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container section-padding">
        {savedSuccess && (
          <div style={{ backgroundColor: 'var(--success-bg)', border: '1px solid var(--success)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', color: '#065f46' }}>
            <CheckCircle2 size={24} color="var(--success)" />
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Itinerary Saved to My Trips!</h4>
              <p style={{ fontSize: '0.9rem' }}>Redirecting to your travel dashboard...</p>
            </div>
          </div>
        )}

        {/* STEP 1: Destination & Dates */}
        {currentStep === 1 && (
          <div className="card" style={{ maxWidth: '780px', margin: '0 auto', padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Step 1: Choose Indian Destination & Dates</h2>
              <Button
                variant="outline"
                size="sm"
                icon={Wand2}
                onClick={() => {
                  setShowAiAssistant(!showAiAssistant);
                  if (!showAiAssistant && aiRecommendations.length === 0) {
                    handleGenerateRecommendations();
                  }
                }}
              >
                {showAiAssistant ? 'Hide Recommendation Engine' : 'Need Recommendations?'}
              </Button>
            </div>

            {/* Smart Recommender Assistant Box */}
            {showAiAssistant && (
              <div style={{ background: 'var(--primary-50)', border: '1.5px solid var(--primary-300)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Sparkles size={20} color="var(--primary-700)" />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary-900)' }}>
                    Smart Indian Destination Recommender
                  </h4>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                      Budget Target (₹)
                    </label>
                    <select
                      className="form-control"
                      value={aiBudget}
                      onChange={(e) => setAiBudget(Number(e.target.value))}
                    >
                      <option value="15000">Under ₹15,000</option>
                      <option value="25000">₹15,000 - ₹25,000</option>
                      <option value="40000">₹25,000 - ₹40,000</option>
                      <option value="80000">₹40,000+ Luxury</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                      Duration (Days)
                    </label>
                    <select
                      className="form-control"
                      value={aiDuration}
                      onChange={(e) => setAiDuration(Number(e.target.value))}
                    >
                      <option value="3">3 Days (Weekend Escape)</option>
                      <option value="4">4-5 Days (Explorer)</option>
                      <option value="7">6-7 Days (Deep Discovery)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                      Primary Interest
                    </label>
                    <select
                      className="form-control"
                      value={aiInterest}
                      onChange={(e) => setAiInterest(e.target.value)}
                    >
                      <option value="Adventure">Adventure & Treks</option>
                      <option value="Nature">Nature & Hills</option>
                      <option value="Beach">Beach & Coastal</option>
                      <option value="Historical">Historical & Forts</option>
                      <option value="Spiritual">Spiritual & Ghats</option>
                      <option value="Wildlife">Wildlife & Safaris</option>
                    </select>
                  </div>
                </div>

                <Button variant="primary" size="sm" icon={Wand2} onClick={handleGenerateRecommendations}>
                  Find Matching Indian Getaways
                </Button>

                {aiRecommendations.length > 0 && (
                  <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {aiRecommendations.map((rec) => (
                      <div
                        key={rec.id}
                        onClick={() => handleSelectRecommendedDestination(rec)}
                        style={{
                          background: '#ffffff',
                          border: '1px solid var(--border-light)',
                          borderRadius: 'var(--radius-md)',
                          padding: '1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          transition: 'all 0.2s ease',
                          boxShadow: 'var(--shadow-sm)',
                        }}
                      >
                        <img src={rec.image} alt={rec.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: '700', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {rec.name}, {rec.state}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--primary-700)', fontWeight: '600' }}>
                            From ₹{(rec.estimatedBudget || rec.priceFrom).toLocaleString('en-IN')}
                          </div>
                        </div>
                        <Check size={16} color="var(--primary-600)" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Trip Title</label>
              <input
                type="text"
                className="form-control"
                value={tripTitle}
                onChange={(e) => setTripTitle(e.target.value)}
                placeholder="e.g. 5-Day Manali Adventure with Friends"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Selected Indian Destination</label>
              <select
                className="form-control"
                value={selectedDestId}
                onChange={(e) => setSelectedDestId(e.target.value)}
              >
                {indianDestinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}, {d.state} (India) — Base Est. ₹{(d.estimatedBudget || d.priceFrom).toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">Start Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">End Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Travel Party</label>
              <select
                className="form-control"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
              >
                <option value={1}>1 Solo Explorer</option>
                <option value={2}>2 Travelers (Couple / Friends)</option>
                <option value={3}>3 Travelers</option>
                <option value={4}>4 Travelers (Family Group)</option>
                <option value={6}>6 Travelers (Group Expedition)</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <Button variant="primary" size="lg" onClick={() => setCurrentStep(2)} icon={ArrowRight} iconPosition="right">
                Continue to Style & Budget
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Style & Budget */}
        {currentStep === 2 && (
          <div className="card" style={{ maxWidth: '780px', margin: '0 auto', padding: '2.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Step 2: Travel Style & Budget Target (INR)</h2>

            <div className="form-group">
              <label className="form-label">Select Your Travel Vibe</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
                {travelStylesList.map((style) => (
                  <div
                    key={style.id}
                    onClick={() => setTravelStyle(style.id)}
                    style={{
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-md)',
                      border: travelStyle === style.id ? '2px solid var(--primary-600)' : '1px solid var(--border-light)',
                      backgroundColor: travelStyle === style.id ? 'var(--primary-50)' : '#ffffff',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <h4 style={{ fontSize: '1.05rem', color: travelStyle === style.id ? 'var(--primary-800)' : 'var(--text-main)', marginBottom: '0.35rem' }}>
                      {style.label}
                    </h4>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{style.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '2rem' }}>
              <label className="form-label">Target Budget Tier per Traveler (₹ INR)</label>
              <select
                className="form-control"
                value={budgetTier}
                onChange={(e) => setBudgetTier(e.target.value)}
              >
                <option value="Backpacker / Budget (Under ₹15,000)">Backpacker / Budget (Under ₹15,000)</option>
                <option value="Comfort (₹15,000 - ₹40,000)">Comfort & Boutique (₹15,000 - ₹40,000)</option>
                <option value="Luxury & Heritage (₹40,000 - ₹1,00,000+)">Luxury & Heritage (₹40,000 - ₹1,00,000+)</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem' }}>
              <Button variant="outline" size="md" onClick={() => setCurrentStep(1)} icon={ArrowLeft}>
                Back
              </Button>
              <Button variant="primary" size="lg" onClick={() => setCurrentStep(3)} icon={ArrowRight} iconPosition="right">
                Customize Itinerary
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Customize Itinerary */}
        {currentStep === 3 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem', alignItems: 'start' }}>
            {/* Left Column: Itinerary Days */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.6rem', marginBottom: '0.25rem' }}>{tripTitle}</h2>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {selectedDestination.name}, {selectedDestination.state} • {days.length} Days Planned • {travelers} Travelers
                  </span>
                </div>
                <Button variant="outline" size="sm" icon={Plus} onClick={handleAddNewDay}>
                  Add Day
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {days.map((day, dIndex) => (
                  <div key={dIndex} className="card" style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span className="badge badge-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                          Day {day.day}
                        </span>
                        <input
                          type="text"
                          value={day.title}
                          onChange={(e) => {
                            const updated = [...days];
                            updated[dIndex].title = e.target.value;
                            setDays(updated);
                          }}
                          style={{
                            fontWeight: '700',
                            fontSize: '1.05rem',
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            width: '100%',
                          }}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const updated = days.filter((_, idx) => idx !== dIndex);
                          setDays(updated);
                        }}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }}
                        title="Delete Day"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Activities in Day */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                      {day.activities.map((act, aIndex) => (
                        <div
                          key={aIndex}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            background: 'var(--bg-main)',
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-light)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary-700)', fontWeight: '700', fontSize: '0.85rem' }}>
                              <Clock size={14} />
                              {act.time}
                            </div>
                            <span style={{ fontSize: '0.925rem' }}>{act.text}</span>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                              ₹{(act.cost || 0).toLocaleString('en-IN')}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteActivity(dIndex, aIndex)}
                              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Activity Trigger / Form */}
                    {activeDayIndex === dIndex ? (
                      <div style={{ background: 'var(--primary-50)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-200)', marginTop: '0.75rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr 110px', gap: '0.75rem', marginBottom: '0.75rem' }}>
                          <input
                            type="time"
                            className="form-control"
                            value={newActTime}
                            onChange={(e) => setNewActTime(e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Activity (e.g. Paragliding, Shikara ride)"
                            value={newActText}
                            onChange={(e) => setNewActText(e.target.value)}
                          />
                          <input
                            type="number"
                            className="form-control"
                            placeholder="Cost (₹)"
                            value={newActCost}
                            onChange={(e) => setNewActCost(e.target.value)}
                          />
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <Button variant="ghost" size="sm" onClick={() => setActiveDayIndex(null)}>
                            Cancel
                          </Button>
                          <Button variant="primary" size="sm" onClick={() => handleAddActivity(dIndex)}>
                            Save Activity
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDayIndex(dIndex);
                          setNewActText('');
                        }}
                        style={{
                          width: '100%',
                          padding: '0.65rem',
                          background: 'transparent',
                          border: '1px dashed var(--primary-400)',
                          borderRadius: 'var(--radius-md)',
                          color: 'var(--primary-700)',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                        }}
                      >
                        <Plus size={16} /> Add Activity to Day {day.day}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Live Budget Summary (INR) */}
            <div className="card" style={{ padding: '1.75rem', position: 'sticky', top: 'calc(var(--navbar-height) + 1.5rem)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Live Budget Tracker (INR)</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span>Activities Total:</span>
                  <strong>₹{(calculateTotalActivitiesCost() * travelers).toLocaleString('en-IN')}</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span>Base Resort & Transit ({travelers} travelers):</span>
                  <strong>₹{((selectedDestination.priceFrom || 10000) * travelers).toLocaleString('en-IN')}</strong>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', color: 'var(--primary-900)' }}>
                  <span style={{ fontWeight: '700' }}>Estimated Total:</span>
                  <strong style={{ color: 'var(--primary-800)' }}>
                    ₹{(calculateTotalActivitiesCost() * travelers + (selectedDestination.priceFrom || 10000) * travelers).toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Button variant="accent" size="lg" fullWidth icon={Save} onClick={handleSaveItinerary}>
                  Save & Sync to My Trips
                </Button>
                <Button variant="outline" size="md" fullWidth onClick={() => setCurrentStep(2)} icon={ArrowLeft}>
                  Back to Style & Budget
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Planner;
