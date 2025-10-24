import React from 'react';
import { Target, Eye, Award, Users, Shield, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div style={{ minHeight: '100vh', padding: '100px 0', background: '#fff' }}>
      <div className="container">
        <div className="animate-fade-up" style={{ marginBottom: '64px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: 600, 
            color: '#171717',
            marginBottom: '12px'
          }}>
            About Us
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Your trusted partner in finding the perfect property in Rwanda
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          marginBottom: '80px'
        }}>
          {[
            { 
              icon: Target, 
              title: 'Our Mission', 
              desc: 'To provide exceptional real estate services by connecting people with their dream properties through innovative technology and personalized service.',
              gradient: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)'
            },
            { 
              icon: Eye, 
              title: 'Our Vision', 
              desc: 'To become Rwanda\'s leading real estate platform, recognized for excellence, innovation, and customer satisfaction.',
              gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
            }
          ].map(({ icon: Icon, title, desc, gradient }, index) => (
            <div 
              key={title} 
              className="card animate-scale"
              style={{ 
                padding: '40px',
                background: gradient,
                border: 'none',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
              }}>
                <Icon size={28} style={{ color: '#171717' }} />
              </div>
              <h3 style={{ 
                fontSize: '22px', 
                fontWeight: 600, 
                color: '#171717',
                marginBottom: '12px'
              }}>
                {title}
              </h3>
              <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: 1.7 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="animate-fade-up" style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h3 style={{ 
            fontSize: '28px', 
            fontWeight: 600, 
            color: '#171717',
            marginBottom: '12px'
          }}>
            Our Core Values
          </h3>
          <p style={{ fontSize: '16px', color: '#6b7280' }}>
            What drives us every day
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {[
            { 
              icon: Award, 
              title: 'Excellence', 
              desc: 'We deliver outstanding service in everything we do',
              color: '#3b82f6'
            },
            { 
              icon: Users, 
              title: 'Customer First', 
              desc: 'Your satisfaction is our top priority',
              color: '#10b981'
            },
            { 
              icon: Shield, 
              title: 'Integrity', 
              desc: 'We operate with honesty and transparency',
              color: '#f59e0b'
            },
            { 
              icon: TrendingUp, 
              title: 'Innovation', 
              desc: 'Constantly improving our services',
              color: '#8b5cf6'
            }
          ].map(({ icon: Icon, title, desc, color }, index) => (
            <div 
              key={title} 
              className="card animate-scale"
              style={{ 
                padding: '32px',
                textAlign: 'center',
                animationDelay: `${index * 0.1}s`,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: color,
                transition: 'height 0.3s ease'
              }} className="value-accent" />
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: `${color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                transition: 'transform 0.3s ease'
              }} className="value-icon">
                <Icon size={28} style={{ color }} />
              </div>
              <h4 style={{ 
                fontSize: '18px', 
                fontWeight: 600, 
                color: '#171717',
                marginBottom: '8px'
              }}>
                {title}
              </h4>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .card:hover .value-accent {
          height: 8px;
        }
        .card:hover .value-icon {
          transform: scale(1.1) rotate(5deg);
        }
      `}</style>
    </div>
  );
};

export default About;
