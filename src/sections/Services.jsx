import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Camera, Film, Brush, CheckCircle } from 'lucide-react';

const Services = ({ theme }) => {
  const isDark = theme === 'dark';
  const accent = isDark ? '#ec4899' : '#d4af37';

  const serviceList = [
    { title: "Events", icon: <Camera size={32} color="#fff" />, image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000", items: ["Wedding Events", "Birthday Parties", "Puberty Functions", "Maternity Shoots"] },
    { title: "Video Editing", icon: <Film size={32} color="#fff" />, image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1000", items: ["Cinematic Reels", "Wedding Teasers", "YouTube Vlogs", "Color Grading"] },
    { title: "Graphic Design", icon: <Brush size={32} color="#fff" />, image: "https://images.unsplash.com/photo-1541462608141-ad511a7ee596?q=80&w=1000", items: ["Photo Retouching", "Logo Creation", "Digital Oil Painting", "Album Design"] }
  ];

  return (
    <section id="services" className="py-5" style={{ backgroundColor: isDark ? '#020617' : '#f8f9fa', color: isDark ? 'white' : '#1a1a1a', transition: '0.5s' }}>
      <Container>
        <div className="text-center mb-5">
          <h6 className="text-uppercase tracking-widest mb-2" style={{ color: accent }}>What We Do</h6>
          <h2 className="display-4 fw-bold">Our <span style={{ textShadow: isDark ? `0 0 20px ${accent}` : 'none' }}>Services</span></h2>
        </div>
        <Row className="justify-content-center">
          {serviceList.map((s, i) => (
            <Col lg={4} md={6} key={i} className="mb-4">
              <div className="service-card-modern position-relative overflow-hidden rounded-4 shadow-lg" 
                   style={{ height: '450px', background: `linear-gradient(to bottom, rgba(0,0,0,0.1), ${isDark ? 'rgba(15, 23, 42, 1)' : 'rgba(255, 255, 255, 1)'}), url(${s.image})`, backgroundSize: 'cover' }}>
                <div className="position-absolute top-0 end-0 p-4">
                  <div className="p-3 rounded-circle shadow" style={{ backgroundColor: accent, backdropFilter: 'blur(5px)' }}>{s.icon}</div>
                </div>
                <div className="position-absolute bottom-0 p-4 w-100 content-box">
                  <h3 className="fw-bold mb-3">{s.title}</h3>
                  <div className="list-container" style={{ maxHeight: '0', overflow: 'hidden', transition: 'max-height 0.4s ease' }}>
                    <ul className="list-unstyled mb-0 border-top pt-3 mt-2" style={{ borderColor: isDark ? '#334155' : '#dee2e6' }}>
                      {s.items.map((item, index) => (
                        <li key={index} className="mb-2 d-flex align-items-center gap-2" style={{ color: isDark ? '#e2e8f0' : '#4a5568' }}>
                          <CheckCircle size={16} color={accent} /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`.service-card-modern:hover { transform: translateY(-10px); }.service-card-modern:hover .list-container { max-height: 200px !important; }`}</style>
    </section>
  );
};
export default Services;