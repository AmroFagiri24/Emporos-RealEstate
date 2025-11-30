import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ currentPage, setCurrentPage }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [logoClickCount, setLogoClickCount] = useState(0);

  const mainNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Properties' },
    { id: 'hotels', label: 'Hotels' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    if (currentPage !== 'admin') {
      const handleScroll = () => {
        const sections = ['home', 'properties', 'hotels', 'about', 'contact'];
        const scrollPosition = window.scrollY + 150;

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              setActiveSection(section);
              break;
            }
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [currentPage]);

  const isActive = (id) => {
    if (currentPage === 'admin') return false;
    return activeSection === id;
  };

  const handleLogoClick = () => {
    const newCount = logoClickCount + 1;
    setLogoClickCount(newCount);
    
    if (newCount === 3) {
      setCurrentPage('admin');
      setLogoClickCount(0);
    } else {
      setCurrentPage('home');
      // Reset counter after 2 seconds if not completed
      setTimeout(() => setLogoClickCount(0), 2000);
    }
  };

  return (
    <header style={{ 
      position: 'fixed', 
      top: '20px', 
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 40px)',
      maxWidth: '1240px',
      zIndex: 50, 
      background: 'rgba(255, 255, 255, 0.95)', 
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '20px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        height: '72px',
        padding: '0 32px'
      }}>
        {/* Logo - Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '0 0 auto' }}>
          <img 
            src="https://emporos-cr.vercel.app/logo.png" 
            alt="Logo" 
            style={{ height: '48px', width: '48px', objectFit: 'contain', cursor: 'pointer' }}
            onClick={handleLogoClick}
          />
          <div style={{ cursor: 'pointer' }} onClick={handleLogoClick}>
            <h1 
              style={{ 
                fontSize: '24px', 
                fontWeight: 900,
                background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #2563eb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.5px',
                marginBottom: '2px',
                display: 'inline-block'
              }}
            >
              Emporos
            </h1>
            <p style={{ fontSize: '11px', color: '#6b7280', fontWeight: 500 }}>
              Properties & Hotels
            </p>
          </div>
        </div>
        
        {/* Main Nav - Center */}
        <nav style={{ display: 'none', gap: '4px', alignItems: 'center', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }} className="md-nav">
          {mainNavItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setCurrentPage(id)}
              onMouseEnter={() => setHoveredItem(id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive(id) ? '#3b82f6' : hoveredItem === id ? '#171717' : '#6b7280',
                background: isActive(id) ? '#eff6ff' : hoveredItem === id ? '#f9fafb' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              {label}
              {isActive(id) && (
                <div style={{
                  position: 'absolute',
                  bottom: '6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '24px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #3b82f6, #2563eb)',
                  borderRadius: '2px'
                }} />
              )}
            </button>
          ))}
        </nav>



        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          style={{
            display: 'block',
            padding: '10px',
            background: mobileMenu ? '#f3f4f6' : 'transparent',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          className="mobile-menu-btn"
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div style={{ 
          padding: '16px 24px', 
          borderTop: '1px solid #e5e7eb',
          background: '#fafafa',
          animation: 'slideDown 0.3s ease-out'
        }} className="mobile-menu">
          {mainNavItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => { setCurrentPage(id); setMobileMenu(false); }}
              style={{
                width: '100%',
                padding: '14px 16px',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: (currentPage === 'admin' && id === 'admin') || isActive(id) ? '#3b82f6' : '#6b7280',
                background: (currentPage === 'admin' && id === 'admin') || isActive(id) ? '#eff6ff' : '#fff',
                border: '1px solid',
                borderColor: (currentPage === 'admin' && id === 'admin') || isActive(id) ? '#3b82f6' : '#e5e7eb',
                borderRadius: '8px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .md-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
