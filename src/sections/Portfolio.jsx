import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Portfolio({ theme }) {
  const isDark = theme === 'dark';
  const accent = isDark ? '#ec4899' : '#d4af37';
  const workImages = [
    "https://images.unsplash.com/photo-1554080353-a576cf803bda?q=80&w=1000",
    "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=1000",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000",
    "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1000",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1000"
  ];

  return (
    <section className="py-5" style={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', transition: '0.5s' }}>
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold" style={{ color: isDark ? 'white' : '#1a1a1a' }}>
            Creative <span style={{ color: accent }}>Portfolio</span>
          </h2>
          <p style={{ color: isDark ? '#94a3b8' : '#4a5568' }}>A glimpse into our visual storytelling.</p>
        </div>
        <Row className="g-4">
          {workImages.map((url, index) => (
            <Col md={4} key={index}>
              <div className="overflow-hidden rounded shadow-lg" style={{ height: '350px', cursor: 'pointer', border: `2px solid ${isDark ? 'transparent' : '#f1f1f1'}` }}>
                <img src={url} alt="Work" className="w-100 h-100 img-fluid" style={{ objectFit: 'cover', transition: '0.5s' }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}