import React, { useEffect, useState } from 'react';
import { Building2, Users, TrendingUp, Shield, ArrowRight } from 'lucide-react';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProperties = () => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const propertyImages = [
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=300&h=200&fit=crop'
  ];

  return (
    <div style={{ minHeight: '100vh', paddingTop: '120px' }}>
      <section style={{ 
        position: 'relative',
        padding: '140px 0 120px',
        overflow: 'hidden'
      }}>
        {/* Animated Background Grid */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          padding: '16px',
          transform: `translateY(${scrollY * 0.3}px)`,
          opacity: 0.15
        }}>
          {[...propertyImages, ...propertyImages].map((img, i) => (
            <div key={i} style={{
              borderRadius: '12px',
              overflow: 'hidden',
              height: '200px',
              animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`
            }}>
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>

        {/* Floating Shapes */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float 6s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 8s ease-in-out infinite reverse'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '800px', textAlign: 'center', margin: '0 auto' }} className="animate-fade-up">
            <div style={{
              display: 'inline-block',
              padding: '8px 20px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: '50px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              marginBottom: '32px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#fff',
              letterSpacing: '1px'
            }}>
              PREMIUM REAL ESTATE
            </div>
            <h1 style={{ 
              fontSize: '72px', 
              fontWeight: 900, 
              color: '#fff',
              marginBottom: '28px',
              lineHeight: 1.1,
              textShadow: '0 4px 30px rgba(0,0,0,0.2)',
              letterSpacing: '-2px'
            }}>
              Find Your Dream<br/>
              <span style={{
                background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Property</span>
            </h1>
            <p style={{ 
              fontSize: '22px', 
              color: 'rgba(255,255,255,0.95)',
              marginBottom: '48px',
              lineHeight: 1.7,
              fontWeight: 500
            }}>
              Emporos properties and hotels - Your gateway to premium real estate in Rwanda
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                onClick={scrollToProperties}
                className="btn-primary"
                style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '17px', padding: '18px 40px' }}
              >
                Browse Properties
                <ArrowRight size={20} />
              </button>
              <button
                onClick={scrollToContact}
                className="btn-secondary"
                style={{ fontSize: '17px', padding: '18px 40px' }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="animate-fade-up" style={{ marginBottom: '64px', textAlign: 'center' }}>
            <h2 style={{ 
              fontSize: '48px', 
              fontWeight: 800, 
              color: '#fff',
              marginBottom: '16px',
              letterSpacing: '-1px'
            }}>
              Why Choose Us
            </h2>
            <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
              We provide the best real estate services in Rwanda
            </p>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px'
          }}>
            {[
              { icon: Building2, title: 'Quality Properties', desc: 'Curated selection of premium properties' },
              { icon: Users, title: 'Expert Agents', desc: 'Professional and experienced team' },
              { icon: TrendingUp, title: 'Best Prices', desc: 'Competitive market rates' },
              { icon: Shield, title: 'Secure Deals', desc: 'Safe and transparent transactions' }
            ].map(({ icon: Icon, title, desc }, index) => (
              <div 
                key={title} 
                className="card animate-scale" 
                style={{ 
                  padding: '40px',
                  animationDelay: `${index * 0.1}s`,
                  textAlign: 'center'
                }}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  margin: '0 auto 24px',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)'
                }}>
                  <Icon size={28} style={{ color: '#fff' }} />
                </div>
                <h3 style={{ 
                  fontSize: '22px', 
                  fontWeight: 700, 
                  color: '#1a1a2e',
                  marginBottom: '12px'
                }}>
                  {title}
                </h3>
                <p style={{ fontSize: '15px', color: '#6b7280', lineHeight: 1.7 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
