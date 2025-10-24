import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { Search, MapPin, Star, Wifi, Coffee, Car, X } from 'lucide-react';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, []);

  useEffect(() => {
    filterHotels();
  }, [hotels, searchTerm]);

  const fetchHotels = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'hotels'));
      const hotelsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setHotels(hotelsData);
    } catch (error) {
      console.error('Error:', error);
      setHotels([
        {
          id: 1,
          name: 'Kigali Serena Hotel',
          location: 'Kigali City Center',
          pricePerNight: 250000,
          rating: 5,
          amenities: ['WiFi', 'Parking', 'Restaurant', 'Pool'],
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'
        },
        {
          id: 2,
          name: 'Radisson Blu Hotel',
          location: 'Kigali Convention Centre',
          pricePerNight: 200000,
          rating: 4,
          amenities: ['WiFi', 'Parking', 'Restaurant', 'Gym'],
          image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400'
        }
      ]);
    }
    setLoading(false);
  };

  const filterHotels = () => {
    let filtered = hotels;
    if (searchTerm) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredHotels(filtered);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'hotelBookings'), {
        customerName: bookingData.name,
        customerEmail: bookingData.email,
        customerPhone: bookingData.phone,
        hotelName: selectedHotel.name,
        hotelId: selectedHotel.id,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        serviceFee: 4999,
        status: 'pending',
        createdAt: new Date()
      });
      setBookingData({ name: '', email: '', phone: '', checkIn: '', checkOut: '' });
      setShowBookingForm(false);
      setSelectedHotel(null);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>Loading hotels...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '100px 0', background: '#fff' }}>
      <div className="container">
        <div className="animate-fade-up" style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 600, color: '#171717', marginBottom: '12px' }}>
            Hotels & Accommodations
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '32px' }}>
            Find the perfect place to stay
          </p>
          
          <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              type="text"
              placeholder="Search hotels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
              style={{ paddingLeft: '44px' }}
            />
          </div>
        </div>

        {filteredHotels.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>No hotels found</p>
            <button onClick={() => setSearchTerm('')} className="btn-secondary">Clear Search</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {filteredHotels.map((hotel, index) => (
              <div key={hotel.id} className="card animate-scale" style={{ cursor: 'pointer', animationDelay: `${index * 0.1}s` }} onClick={() => setSelectedHotel(hotel)}>
                <img src={hotel.image} alt={hotel.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 500, color: '#171717' }}>{hotel.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={16} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{hotel.rating}</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                    <MapPin size={14} style={{ color: '#6b7280' }} />
                    <p style={{ fontSize: '14px', color: '#6b7280' }}>{hotel.location}</p>
                  </div>
                  
                  <p style={{ fontSize: '20px', fontWeight: 600, color: '#171717', marginBottom: '16px' }}>
                    RWF {hotel.pricePerNight?.toLocaleString()}/night
                  </p>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {hotel.amenities?.slice(0, 3).map(amenity => (
                      <span key={amenity} className="badge" style={{ fontSize: '11px' }}>{amenity}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showBookingForm && selectedHotel && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.5)', zIndex: 101, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setShowBookingForm(false)}>
            <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '32px' }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 600 }}>Book Hotel</h3>
                <button onClick={() => setShowBookingForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>
              
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
                {selectedHotel.name} - RWF {selectedHotel.pricePerNight?.toLocaleString()}/night
              </p>
              
              <div style={{ background: '#eff6ff', padding: '16px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #dbeafe' }}>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#1e40af', marginBottom: '8px' }}>Service Fee: RWF 4,999</p>
                <p style={{ fontSize: '13px', color: '#1e40af', lineHeight: 1.5 }}>
                  We mediate your booking and coordinate with the hotel. Simply arrive at your scheduled check-in time - we handle all the arrangements for you.
                </p>
              </div>
              
              <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={bookingData.name}
                  onChange={(e) => setBookingData(prev => ({ ...prev, name: e.target.value }))}
                  className="input"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={bookingData.email}
                  onChange={(e) => setBookingData(prev => ({ ...prev, email: e.target.value }))}
                  className="input"
                  required
                />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData(prev => ({ ...prev, phone: e.target.value }))}
                  className="input"
                  required
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px', color: '#374151' }}>Check-in</label>
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => setBookingData(prev => ({ ...prev, checkIn: e.target.value }))}
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px', color: '#374151' }}>Check-out</label>
                    <input
                      type="date"
                      value={bookingData.checkOut}
                      onChange={(e) => setBookingData(prev => ({ ...prev, checkOut: e.target.value }))}
                      className="input"
                      required
                    />
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Confirm Booking'}
                  </button>
                  <button type="button" onClick={() => setShowBookingForm(false)} className="btn-secondary" style={{ flex: 1 }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedHotel && !showBookingForm && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setSelectedHotel(null)}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
              <img src={selectedHotel.image} alt={selectedHotel.name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '24px' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#171717', marginBottom: '8px' }}>{selectedHotel.name}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={16} style={{ color: '#6b7280' }} />
                      <p style={{ fontSize: '14px', color: '#6b7280' }}>{selectedHotel.location}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedHotel(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <X size={24} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} style={{ color: i < selectedHotel.rating ? '#f59e0b' : '#e5e7eb', fill: i < selectedHotel.rating ? '#f59e0b' : '#e5e7eb' }} />
                  ))}
                  <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '8px' }}>{selectedHotel.rating} stars</span>
                </div>
                
                <p style={{ fontSize: '28px', fontWeight: 600, color: '#171717', marginBottom: '24px' }}>
                  RWF {selectedHotel.pricePerNight?.toLocaleString()}/night
                </p>

                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Amenities</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                    {selectedHotel.amenities?.map(amenity => (
                      <div key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {amenity === 'WiFi' && <Wifi size={16} style={{ color: '#6b7280' }} />}
                        {amenity === 'Parking' && <Car size={16} style={{ color: '#6b7280' }} />}
                        {amenity === 'Restaurant' && <Coffee size={16} style={{ color: '#6b7280' }} />}
                        <span style={{ fontSize: '14px', color: '#6b7280' }}>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedHotel.description && (
                  <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>Description</h3>
                    <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6 }}>{selectedHotel.description}</p>
                  </div>
                )}
                
                <button onClick={() => setShowBookingForm(true)} className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;
