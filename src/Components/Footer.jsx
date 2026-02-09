import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Heart } from 'lucide-react';

const Footer = ({ theme }) => {
  const isDark = theme === 'dark';
  const accent = isDark ? '#ec4899' : '#d4af37'; // Pink vs Gold logic
  
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      backgroundColor: isDark ? '#020617' : '#ffffff', 
      color: isDark ? '#94a3b8' : '#4a5568',
      borderTop: `1px solid ${isDark ? '#1e293b' : '#e2e8f0'}`,
      paddingTop: '60px',
      paddingBottom: '30px',
      transition: 'all 0.5s ease'
    }}>
      <Container>
        <Row className="gy-4">
          {/* Brand Section */}
          <Col lg={4} md={12}>
            <h4 className="fw-bold mb-3" style={{ color: isDark ? '#ffffff' : '#1a1a1a' }}>
              HARISHMA <span style={{ color: accent }}>GRAPHICS</span>
            </h4>
            <p className="small pr-lg-5">
              Professional visual storytelling studio specializing in wedding photography, 
              cinematic editing, and creative graphic design.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="https://www.instagram.com/harishma_graphy/?hl=en" style={{ color: accent }}><Instagram size={20} /></a>
              {/* <a href="/" style={{ color: accent }}><Facebook size={20} /></a> */}
              {/* <a href="/"  style={{ color: accent }}><Youtube size={20} /></a> */}
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={4} md={6} className="text-lg-center">
            <h6 className="fw-bold mb-4" style={{ color: isDark ? '#ffffff' : '#1a1a1a' }}>Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/" className="text-decoration-none" style={{ color: 'inherit' }}>Home</Link></li>
              <li><Link to="/services" className="text-decoration-none" style={{ color: 'inherit' }}>Services</Link></li>
              <li><Link to="/portfolio" className="text-decoration-none" style={{ color: 'inherit' }}>Portfolio</Link></li>
              <li><Link to="/contact" className="text-decoration-none" style={{ color: 'inherit' }}>Contact</Link></li>
            </ul>
          </Col>

          {/* Services Offered */}
          <Col lg={4} md={6}>
            <h6 className="fw-bold mb-4" style={{ color: isDark ? '#ffffff' : '#1a1a1a' }}>Our Expertise</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>Wedding & Event Shoots</li>
              <li>Cinematic Video Editing</li>
              <li>Professional Photo Retouching</li>
              <li>Digital Album Design</li>
            </ul>
          </Col>
        </Row>

        <hr className="my-5" style={{ borderColor: isDark ? '#1e293b' : '#e2e8f0' }} />

        {/* Bottom Bar */}
        <Row className="align-items-center text-center">
          <Col md={12}>
            <p className="small mb-0">
              © {currentYear} Harishma Graphics. Made with <Heart size={14} color={accent} fill={accent} /> in Tirunelveli.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;