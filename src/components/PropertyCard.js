import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';

const PropertyCard = ({ property }) => {
  const [showModal, setShowModal] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: ''
  });
  const [submitting, setSubmitting] = useState(false);
  
  const images = property.images && property.images.length > 0 
    ? property.images 
    : [property.image || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'];

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
      <div className="card" onClick={() => setShowModal(true)} style={{ cursor: 'pointer' }}>
        <img
          src={images[0]}
          alt={property.title}
          style={{ width: '100%', height: '220px', objectFit: 'cover' }}
        />
        
        <div style={{ padding: '20px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <h3 style={{ 
              fontSize: '16px', 
              fontWeight: 500, 
              color: '#171717',
              lineHeight: 1.4
            }}>
              {property.title}
            </h3>
            <span className="badge">{property.type}</span>
          </div>
          
          <p style={{ 
            fontSize: '14px', 
            color: '#6b7280',
            marginBottom: '16px'
          }}>
            {property.location}
          </p>
          
          <p style={{ 
            fontSize: '20px', 
            fontWeight: 600, 
            color: '#171717',
            marginBottom: '16px'
          }}>
            RWF {property.price?.toLocaleString()}
          </p>
          
          <div style={{ 
            display: 'flex', 
            gap: '16px',
            fontSize: '13px',
            color: '#6b7280'
          }}>
            <span>{property.bedrooms} bed</span>
            <span>{property.bathrooms} bath</span>
            <span>{property.area} m²</span>
          </div>
        </div>
      </div>

      {showModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowModal(false)}
        >
          <div 
            style={{
              background: '#fff',
              borderRadius: '12px',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={images[currentImageIndex]}
                alt={property.title}
                style={{ width: '100%', height: '400px', objectFit: 'cover' }}
              />
              
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#fff',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 500
                  }}>
                    {currentImageIndex + 1} / {images.length}
                  </div>
                </>
              )}
              
              <button
                onClick={() => setShowModal(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <div style={{ padding: '32px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '24px'
              }}>
                <div>
                  <h2 style={{ 
                    fontSize: '24px', 
                    fontWeight: 600, 
                    color: '#171717',
                    marginBottom: '8px'
                  }}>
                    {property.title}
                  </h2>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {property.location}
                  </p>
                </div>
                <span className="badge">{property.type}</span>
              </div>
              
              <p style={{ 
                fontSize: '28px', 
                fontWeight: 600, 
                color: '#171717',
                marginBottom: '24px'
              }}>
                RWF {property.price?.toLocaleString()}
              </p>
              
              <div style={{ 
                display: 'flex', 
                gap: '32px',
                paddingBottom: '24px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '24px'
              }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
                    Bedrooms
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 500 }}>
                    {property.bedrooms}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
                    Bathrooms
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 500 }}>
                    {property.bathrooms}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
                    Area
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 500 }}>
                    {property.area} m²
                  </div>
                </div>
              </div>
              
              {property.description && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ 
                    fontSize: '14px', 
                    fontWeight: 500,
                    marginBottom: '8px'
                  }}>
                    Description
                  </h3>
                  <p style={{ 
                    fontSize: '14px', 
                    color: '#6b7280',
                    lineHeight: 1.6
                  }}>
                    {property.description}
                  </p>
                </div>
              )}
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => setShowBookingForm(true)}
                  className="btn-primary" 
                  style={{ flex: 1 }}
                >
                  Book Inspection
                </button>
                <button 
                  onClick={() => window.location.href = '#contact'}
                  className="btn-secondary" 
                  style={{ flex: 1 }}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showBookingForm && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 101,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowBookingForm(false)}
        >
          <div 
            className="card"
            style={{
              maxWidth: '500px',
              width: '100%',
              padding: '32px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600 }}>Book Inspection</h3>
              <button onClick={() => setShowBookingForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
              {property.title}
            </p>
            
            <div style={{ background: '#eff6ff', padding: '16px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #dbeafe' }}>
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#1e40af', marginBottom: '8px' }}>Inspection Fee: RWF 4,999</p>
              <p style={{ fontSize: '13px', color: '#1e40af', lineHeight: 1.5 }}>
                We mediate your booking and coordinate with the property owner. Simply come to your scheduled inspection - we handle all the arrangements for you.
              </p>
            </div>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              setSubmitting(true);
              try {
                await addDoc(collection(db, 'bookings'), {
                  customerName: bookingData.name,
                  customerEmail: bookingData.email,
                  customerPhone: bookingData.phone,
                  propertyTitle: property.title,
                  propertyId: property.id,
                  date: bookingData.date,
                  serviceFee: 4999,
                  status: 'pending',
                  createdAt: new Date()
                });
                setBookingData({ name: '', email: '', phone: '', date: '' });
                setShowBookingForm(false);
                setShowModal(false);
              } catch (error) {
                console.error('Error:', error);
              } finally {
                setSubmitting(false);
              }
            }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
              <input
                type="date"
                placeholder="Preferred Date"
                value={bookingData.date}
                onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                className="input"
                required
              />
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Booking'}
                </button>
                <button type="button" onClick={() => setShowBookingForm(false)} className="btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyCard;
