import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../utils/firebase';
import PropertyCard from '../components/PropertyCard';
import { Search } from 'lucide-react';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterProperties();
  }, [properties, searchTerm, filterType]);

  const fetchProperties = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'properties'));
      const propertiesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProperties(propertiesData);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setProperties([
        {
          id: 1,
          title: 'Modern Downtown Apartment',
          location: 'Kigali City Center',
          price: 450000000,
          type: 'Apartment',
          bedrooms: 2,
          bathrooms: 2,
          area: 120,
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'
        },
        {
          id: 2,
          title: 'Luxury Villa with Garden',
          location: 'Nyarutarama',
          price: 850000000,
          type: 'House',
          bedrooms: 4,
          bathrooms: 3,
          area: 280,
          image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'
        },
        {
          id: 3,
          title: 'Cozy Family Home',
          location: 'Kimihurura',
          price: 320000000,
          type: 'House',
          bedrooms: 3,
          bathrooms: 2,
          area: 180,
          image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
        }
      ]);
    }
    setLoading(false);
  };

  const filterProperties = () => {
    let filtered = properties;

    if (searchTerm) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(property => 
        property.type.toLowerCase() === filterType.toLowerCase()
      );
    }

    setFilteredProperties(filtered);
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#fafafa'
      }}>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>Loading properties...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '140px 0 100px' }}>
      <div className="container">
        <div className="animate-fade-up" style={{ marginBottom: '56px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '48px', 
            fontWeight: 800, 
            color: '#fff',
            marginBottom: '16px',
            letterSpacing: '-1px'
          }}>
            Available Properties
          </h2>
          <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', marginBottom: '40px', fontWeight: 500 }}>
            Discover your dream property
          </p>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr auto',
            gap: '12px',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            <div style={{ position: 'relative' }}>
              <Search 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: '#9ca3af'
                }} 
              />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input"
                style={{ paddingLeft: '44px' }}
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
              style={{ width: '160px' }}
            >
              <option value="all">All Types</option>
              <option value="apartment">Apartments</option>
              <option value="house">Houses</option>
              <option value="villa">Villas</option>
            </select>
          </div>
        </div>

        {filteredProperties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
              No properties found
            </p>
            <button 
              onClick={() => { setSearchTerm(''); setFilterType('all'); }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px'
          }}>
            {filteredProperties.map((property, index) => (
              <div 
                key={property.id} 
                className="animate-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
