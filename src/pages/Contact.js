import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ minHeight: '100vh', padding: '100px 0', background: '#fafafa' }}>
      <div className="container">
        <div className="animate-fade-up" style={{ marginBottom: '64px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: 600, 
            color: '#171717',
            marginBottom: '12px'
          }}>
            Get In Touch
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280' }}>
            Have questions? We'd love to hear from you
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          marginBottom: '64px'
        }}>
          {[
            { 
              icon: Phone, 
              title: 'Phone', 
              info: '+250 0795708704', 
              link: 'tel:+250795708704',
              color: '#3b82f6',
              bg: '#eff6ff'
            },
            { 
              icon: Mail, 
              title: 'Email', 
              info: 'Emporos2025@gmail.com', 
              link: 'mailto:Emporos2025@gmail.com',
              color: '#10b981',
              bg: '#f0fdf4'
            },
            { 
              icon: MapPin, 
              title: 'Address', 
              info: 'Kigali, Rwanda', 
              link: '#',
              color: '#f59e0b',
              bg: '#fffbeb'
            }
          ].map(({ icon: Icon, title, info, link, color, bg }, index) => (
            <a
              key={title}
              href={link}
              className="card animate-scale"
              style={{ 
                padding: '32px',
                textAlign: 'center',
                textDecoration: 'none',
                animationDelay: `${index * 0.1}s`,
                position: 'relative',
                overflow: 'hidden',
                background: '#fff'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: bg,
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }} className="contact-bg" />
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                position: 'relative',
                transition: 'transform 0.3s ease'
              }} className="contact-icon">
                <Icon size={32} style={{ color }} />
              </div>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: 600, 
                color: '#171717',
                marginBottom: '8px',
                position: 'relative'
              }}>
                {title}
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                position: 'relative'
              }}>
                {info}
              </p>
            </a>
          ))}
        </div>

        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="card animate-fade-up" style={{ padding: '48px', background: '#fff' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              marginBottom: '32px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MessageCircle size={24} style={{ color: '#171717' }} />
              </div>
              <h3 style={{ 
                fontSize: '24px', 
                fontWeight: 600, 
                color: '#171717'
              }}>
                Send Us A Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '13px', 
                    fontWeight: 500,
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="input"
                    style={{
                      transform: focusedField === 'name' ? 'scale(1.02)' : 'scale(1)',
                      transition: 'all 0.2s ease'
                    }}
                    required
                  />
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '13px', 
                    fontWeight: 500,
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="input"
                    style={{
                      transform: focusedField === 'email' ? 'scale(1.02)' : 'scale(1)',
                      transition: 'all 0.2s ease'
                    }}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  fontSize: '13px', 
                  fontWeight: 500,
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="input"
                  style={{
                    transform: focusedField === 'phone' ? 'scale(1.02)' : 'scale(1)',
                    transition: 'all 0.2s ease'
                  }}
                  required
                />
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  fontSize: '13px', 
                  fontWeight: 500,
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  className="input"
                  rows="5"
                  style={{
                    transform: focusedField === 'message' ? 'scale(1.02)' : 'scale(1)',
                    transition: 'all 0.2s ease'
                  }}
                  required
                />
              </div>
              
              <button 
                type="submit" 
                className="btn-primary" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '14px'
                }}
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .card:hover .contact-bg {
          opacity: 1;
        }
        .card:hover .contact-icon {
          transform: scale(1.15) rotate(10deg);
        }
      `}</style>
    </div>
  );
};

export default Contact;
