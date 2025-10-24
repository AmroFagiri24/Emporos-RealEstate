import React, { useState, useEffect, useCallback } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { Plus, Trash2, LogOut, Home, Calendar, Users, Eye, X, Upload } from 'lucide-react';

const Admin = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hotels, setHotels] = useState([]);
  const [showHotelForm, setShowHotelForm] = useState(false);
  const [hotelImages, setHotelImages] = useState([]);
  const [hotelFormData, setHotelFormData] = useState({
    name: '',
    location: '',
    pricePerNight: '',
    rating: 5,
    amenities: '',
    description: ''
  });
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [images, setImages] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: 'Apartment',
    bedrooms: '',
    bathrooms: '',
    area: '',
    description: '',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: ''
  });

  useEffect(() => {
    fetchProperties();
    fetchBookings();
    fetchHotels();
  }, []);

  const fetchProperties = useCallback(async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'properties'));
      setProperties(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error('Error:', error);
    }
  }, []);

  const fetchBookings = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'bookings'));
      setBookings(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchHotels = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'hotels'));
      setHotels(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error('Error:', error);
    }
  };



  const handleDelete = useCallback(async (id) => {
    try {
      await deleteDoc(doc(db, 'properties', id));
      fetchProperties();
    } catch (error) {
      console.error('Error deleting property:', error);
    }
  }, [fetchProperties]);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const DashboardView = () => (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '32px' }}>Dashboard Overview</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {[
          { icon: Home, label: 'Total Properties', value: properties.length, color: '#3b82f6', bg: '#eff6ff' },
          { icon: Home, label: 'Total Hotels', value: hotels.length, color: '#8b5cf6', bg: '#f5f3ff' },
          { icon: Calendar, label: 'Pending Bookings', value: bookings.filter(b => b.status === 'pending').length, color: '#f59e0b', bg: '#fffbeb' },
          { icon: Users, label: 'Total Bookings', value: bookings.length, color: '#10b981', bg: '#f0fdf4' }
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="card" style={{ padding: '24px', background: bg, border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={24} style={{ color }} />
              </div>
              <div>
                <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>{label}</p>
                <p style={{ fontSize: '28px', fontWeight: 600, color: '#171717' }}>{value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Recent Bookings</h3>
        {bookings.length === 0 ? (
          <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', padding: '40px' }}>No bookings yet</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Property</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map(booking => (
                  <tr key={booking.id}>
                    <td>{booking.customerName}</td>
                    <td>{booking.propertyTitle}</td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>
                      <span className="badge" style={{ background: booking.status === 'pending' ? '#fef3c7' : '#d1fae5', color: booking.status === 'pending' ? '#92400e' : '#065f46' }}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  const renderPropertiesView = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Properties</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Add Property
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '24px' }}>Add New Property</h3>
          <form onSubmit={async (e) => {
            e.preventDefault();
            if (images.length === 0) {
              console.log('Please upload at least one image');
              setIsSubmitting(false);
              return;
            }
            
            setIsSubmitting(true);
            console.log('Starting submission...', formData);
            try {
              const docData = {
                ...formData,
                price: parseInt(formData.price),
                bedrooms: parseInt(formData.bedrooms),
                bathrooms: parseInt(formData.bathrooms),
                area: parseInt(formData.area),
                images: images,
                image: images[0],
                createdAt: new Date()
              };
              console.log('Submitting to Firestore:', docData);
              const docRef = await addDoc(collection(db, 'properties'), docData);
              console.log('Property added with ID:', docRef.id);
              
              setFormData({
                title: '', location: '', price: '', type: 'Apartment',
                bedrooms: '', bathrooms: '', area: '', description: '',
                ownerName: '', ownerPhone: '', ownerEmail: ''
              });
              setImages([]);
              setShowForm(false);
              await fetchProperties();
              console.log('Form closed and properties refreshed');
            } catch (error) {
              console.error('Error adding property:', error);
              alert('Error: ' + error.message);
            } finally {
              setIsSubmitting(false);
            }
          }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <input type="text" placeholder="Property Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="input" required />
            <input type="text" placeholder="Location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="input" required />
            <input type="number" placeholder="Price (RWF)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="input" required />
            <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="input">
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
            </select>
            <input type="number" placeholder="Bedrooms" value={formData.bedrooms} onChange={(e) => setFormData({...formData, bedrooms: e.target.value})} className="input" required />
            <input type="number" placeholder="Bathrooms" value={formData.bathrooms} onChange={(e) => setFormData({...formData, bathrooms: e.target.value})} className="input" required />
            <input type="number" placeholder="Area (m²)" value={formData.area} onChange={(e) => setFormData({...formData, area: e.target.value})} className="input" required />
            
            <div style={{ gridColumn: '1 / -1', borderTop: '1px solid #e5e7eb', paddingTop: '20px', marginTop: '10px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Owner Information</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <input type="text" placeholder="Owner Name" value={formData.ownerName} onChange={(e) => setFormData({...formData, ownerName: e.target.value})} className="input" required />
                <input type="tel" placeholder="Owner Phone" value={formData.ownerPhone} onChange={(e) => setFormData({...formData, ownerPhone: e.target.value})} className="input" required />
                <input type="email" placeholder="Owner Email (Optional)" value={formData.ownerEmail} onChange={(e) => setFormData({...formData, ownerEmail: e.target.value})} className="input" />
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <input type="file" accept="image/*" multiple onChange={(e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                      const canvas = document.createElement('canvas');
                      let width = img.width;
                      let height = img.height;
                      const maxSize = 800;
                      if (width > height && width > maxSize) {
                        height = (height * maxSize) / width;
                        width = maxSize;
                      } else if (height > maxSize) {
                        width = (width * maxSize) / height;
                        height = maxSize;
                      }
                      canvas.width = width;
                      canvas.height = height;
                      const ctx = canvas.getContext('2d');
                      ctx.drawImage(img, 0, 0, width, height);
                      const compressed = canvas.toDataURL('image/jpeg', 0.7);
                      setImages(prev => [...prev, compressed]);
                    };
                    img.src = event.target.result;
                  };
                  reader.readAsDataURL(file);
                });
              }} style={{ display: 'none' }} id="imageUpload" />
              <label htmlFor="imageUpload" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <Upload size={18} /> Choose Images ({images.length})
              </label>
            </div>

            <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="input" style={{ gridColumn: '1 / -1' }} rows="3" />
            
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>
                {isSubmitting ? 'Adding Property...' : 'Add Property'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setImages([]); setFormData({ title: '', location: '', price: '', type: 'Apartment', bedrooms: '', bathrooms: '', area: '', description: '', ownerName: '', ownerPhone: '', ownerEmail: '' }); }} className="btn-secondary" disabled={isSubmitting}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ padding: '24px' }}>
        {properties.length === 0 ? (
          <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', padding: '40px' }}>No properties yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Price</th>
                <th>Type</th>
                <th>Owner</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(property => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.location}</td>
                  <td>RWF {property.price?.toLocaleString()}</td>
                  <td>{property.type}</td>
                  <td>{property.ownerName}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setSelectedProperty(property)} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }}>
                        <Eye size={14} />
                      </button>
                      <button onClick={() => handleDelete(property.id)} className="btn-danger">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedProperty && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setSelectedProperty(null)}>
          <div className="card" style={{ maxWidth: '600px', width: '100%', padding: '32px', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600 }}>{selectedProperty.title}</h3>
              <button onClick={() => setSelectedProperty(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Owner Information</h4>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Name: {selectedProperty.ownerName}</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Phone: {selectedProperty.ownerPhone}</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Email: {selectedProperty.ownerEmail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const BookingsView = () => (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '32px' }}>Inspection Bookings</h2>
      <div className="card" style={{ padding: '24px' }}>
        {bookings.length === 0 ? (
          <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', padding: '40px' }}>No bookings yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Property</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking.id}>
                  <td>{booking.customerName}</td>
                  <td>{booking.customerEmail}</td>
                  <td>{booking.customerPhone}</td>
                  <td>{booking.propertyTitle}</td>
                  <td>{new Date(booking.date).toLocaleDateString()}</td>
                  <td>
                    <span className="badge" style={{ background: booking.status === 'pending' ? '#fef3c7' : booking.status === 'confirmed' ? '#dbeafe' : booking.status === 'completed' ? '#d1fae5' : '#fee2e2', color: booking.status === 'pending' ? '#92400e' : booking.status === 'confirmed' ? '#1e40af' : booking.status === 'completed' ? '#065f46' : '#991b1b' }}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {booking.status === 'pending' && (
                        <button onClick={async () => {
                          await updateDoc(doc(db, 'bookings', booking.id), { status: 'confirmed' });
                          fetchBookings();
                        }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', background: '#3b82f6', color: '#fff' }}>Confirm</button>
                      )}
                      {(booking.status === 'pending' || booking.status === 'confirmed') && (
                        <button onClick={async () => {
                          await updateDoc(doc(db, 'bookings', booking.id), { status: 'completed' });
                          fetchBookings();
                        }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', background: '#10b981', color: '#fff' }}>Complete</button>
                      )}
                      {booking.status !== 'cancelled' && (
                        <button onClick={async () => {
                          await updateDoc(doc(db, 'bookings', booking.id), { status: 'cancelled' });
                          fetchBookings();
                        }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', background: '#f59e0b', color: '#fff' }}>Cancel</button>
                      )}
                      <button onClick={async () => {
                        await deleteDoc(doc(db, 'bookings', booking.id));
                        fetchBookings();
                      }} className="btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', paddingTop: '64px', background: '#fafafa' }}>
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ width: '250px', background: '#fff', borderRight: '1px solid #e5e7eb', padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '24px' }}>Admin Panel</h3>
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'properties', icon: Home, label: 'Properties' },
            { id: 'hotels', icon: Home, label: 'Hotels' },
            { id: 'bookings', icon: Calendar, label: 'Bookings' }
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                width: '100%',
                padding: '12px 16px',
                marginBottom: '8px',
                background: activeTab === id ? '#f3f4f6' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: activeTab === id ? 500 : 400,
                color: activeTab === id ? '#171717' : '#6b7280'
              }}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
          <button onClick={onLogout} style={{ width: '100%', padding: '12px 16px', marginTop: '24px', background: 'transparent', border: '1px solid #e5e7eb', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontSize: '14px', color: '#dc2626' }}>
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div style={{ flex: 1, padding: '40px' }}>
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'properties' && renderPropertiesView()}
          {activeTab === 'hotels' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Hotels</h2>
                <button onClick={() => setShowHotelForm(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Plus size={18} /> Add Hotel
                </button>
              </div>
              {showHotelForm && (
                <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '24px' }}>Add New Hotel</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    if (hotelImages.length === 0) {
                      return;
                    }
                    try {
                      await addDoc(collection(db, 'hotels'), {
                        ...hotelFormData,
                        pricePerNight: parseInt(hotelFormData.pricePerNight),
                        rating: parseInt(hotelFormData.rating),
                        amenities: hotelFormData.amenities.split(',').map(a => a.trim()),
                        images: hotelImages,
                        image: hotelImages[0],
                        createdAt: new Date()
                      });
                      setHotelFormData({ name: '', location: '', pricePerNight: '', rating: 5, amenities: '', description: '' });
                      setHotelImages([]);
                      setShowHotelForm(false);
                      fetchHotels();
                    } catch (error) {
                      console.error('Error adding hotel:', error);
                    }
                  }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    <input type="text" placeholder="Hotel Name" value={hotelFormData.name} onChange={(e) => setHotelFormData(prev => ({...prev, name: e.target.value}))} className="input" required />
                    <input type="text" placeholder="Location" value={hotelFormData.location} onChange={(e) => setHotelFormData(prev => ({...prev, location: e.target.value}))} className="input" required />
                    <input type="number" placeholder="Price per Night (RWF)" value={hotelFormData.pricePerNight} onChange={(e) => setHotelFormData(prev => ({...prev, pricePerNight: e.target.value}))} className="input" required />
                    <select value={hotelFormData.rating} onChange={(e) => setHotelFormData(prev => ({...prev, rating: e.target.value}))} className="input">
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                    </select>
                    <input type="text" placeholder="Amenities (comma separated)" value={hotelFormData.amenities} onChange={(e) => setHotelFormData(prev => ({...prev, amenities: e.target.value}))} className="input" style={{ gridColumn: '1 / -1' }} required />
                    <div style={{ gridColumn: '1 / -1' }}>
                      <input type="file" accept="image/*" multiple onChange={(e) => {
                        const files = Array.from(e.target.files);
                        files.forEach(file => {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const img = new Image();
                            img.onload = () => {
                              const canvas = document.createElement('canvas');
                              let width = img.width;
                              let height = img.height;
                              const maxSize = 800;
                              if (width > height && width > maxSize) {
                                height = (height * maxSize) / width;
                                width = maxSize;
                              } else if (height > maxSize) {
                                width = (width * maxSize) / height;
                                height = maxSize;
                              }
                              canvas.width = width;
                              canvas.height = height;
                              const ctx = canvas.getContext('2d');
                              ctx.drawImage(img, 0, 0, width, height);
                              const compressed = canvas.toDataURL('image/jpeg', 0.7);
                              setHotelImages(prev => [...prev, compressed]);
                            };
                            img.src = event.target.result;
                          };
                          reader.readAsDataURL(file);
                        });
                      }} style={{ display: 'none' }} id="hotelImageUpload" />
                      <label htmlFor="hotelImageUpload" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <Upload size={18} /> Choose Images ({hotelImages.length})
                      </label>
                    </div>
                    <textarea placeholder="Description" value={hotelFormData.description} onChange={(e) => setHotelFormData(prev => ({...prev, description: e.target.value}))} className="input" style={{ gridColumn: '1 / -1' }} rows="3" />
                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px' }}>
                      <button type="submit" className="btn-primary">Add Hotel</button>
                      <button type="button" onClick={() => { setShowHotelForm(false); setHotelImages([]); }} className="btn-secondary">Cancel</button>
                    </div>
                  </form>
                </div>
              )}
              <div className="card" style={{ padding: '24px' }}>
                {hotels.length === 0 ? (
                  <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', padding: '40px' }}>No hotels yet</p>
                ) : (
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Price/Night</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hotels.map(hotel => (
                        <tr key={hotel.id}>
                          <td>{hotel.name}</td>
                          <td>{hotel.location}</td>
                          <td>RWF {hotel.pricePerNight?.toLocaleString()}</td>
                          <td>{hotel.rating} ⭐</td>
                          <td>
                            <button onClick={async () => {
                              await deleteDoc(doc(db, 'hotels', hotel.id));
                              fetchHotels();
                            }} className="btn-danger">
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
          {activeTab === 'bookings' && <BookingsView />}
        </div>
      </div>
    </div>
  );
};

export default Admin;
