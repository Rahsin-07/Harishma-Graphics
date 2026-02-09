import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react'; // Icons for toggle

const NavigationBar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  
  return (
    <Navbar 
      expand="lg" 
      sticky="top" 
      className="py-3 shadow transition-all"
      style={{ 
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        borderBottom: `1px solid ${isDark ? 'rgba(236, 72, 153, 0.2)' : 'rgba(212, 175, 55, 0.2)'}`
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold" style={{ color: isDark ? 'white' : '#1a1a1a' }}>
          HARISHMA <span style={{ color: isDark ? '#ec4899' : '#d4af37' }}>GRAPHICS</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" style={{ color: isDark ? 'white' : '#1a1a1a' }} className="px-3">Home</Nav.Link>
            <Nav.Link as={Link} to="/services" style={{ color: isDark ? 'white' : '#1a1a1a' }} className="px-3">Services</Nav.Link>
            <Nav.Link as={Link} to="/portfolio" style={{ color: isDark ? 'white' : '#1a1a1a' }} className="px-3">Portfolio</Nav.Link>
            <Nav.Link as={Link} to="/contact" style={{ color: isDark ? '#ec4899' : '#d4af37' }} className="px-3 fw-bold">Contact</Nav.Link>
            
            {/* Theme Toggle Button */}
            <Button 
              variant="link" 
              onClick={toggleTheme} 
              className="ms-lg-3 p-2 rounded-circle border-0 shadow-none"
              style={{ color: isDark ? '#ec4899' : '#d4af37' }}
            >
              {isDark ? <Sun size={24} /> : <Moon size={24} />}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;