import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { MessageCircle, Phone, Mail } from 'lucide-react';

const Contact = ({ theme }) => {
  const isDark = theme === 'dark';
  const accent = isDark ? '#ec4899' : '#d4af37';

  return (
    <section className="py-5" style={{ backgroundColor: isDark ? '#020617' : '#f8f9fa', color: isDark ? 'white' : '#1a1a1a', transition: '0.5s' }}>
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Get In <span style={{ color: accent }}>Touch</span></h2>
          <p className="opacity-75">Harishma Graphics: Ready to capture your special moments?</p>
        </div>
        <Row className="justify-content-center g-5">
          <Col lg={4} className="d-flex flex-column gap-4 text-start">
            <div className="d-flex align-items-center gap-3">
              <Phone size={24} color={accent} />
              <div><p className="mb-0 small opacity-75">Call Us</p><p className="mb-0 fw-bold">+91 90925 17864</p></div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <Mail size={24} color={accent} />
              <div><p className="mb-0 small opacity-75">Email</p><p className="mb-0 fw-bold">harishmagraphics@gmail.com</p></div>
            </div>
          </Col>
          <Col lg={6}>
            <Form className="p-4 rounded border shadow-sm" style={{ backgroundColor: isDark ? '#000000' : '#ffffff', borderColor: isDark ? '#334155' : '#dee2e6' }}>
              <Form.Group className="mb-3 text-start">
                <Form.Label className="small fw-bold">Name</Form.Label>
                <Form.Control type="text" placeholder="Enter name" className={`shadow-none ${isDark ? 'bg-dark text-white border-secondary' : 'bg-light'}`} />
              </Form.Group>
              <Form.Group className="mb-4 text-start">
                <Form.Label className="small fw-bold">Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Your requirements" className={`shadow-none ${isDark ? 'bg-dark text-white border-secondary' : 'bg-light'}`} />
              </Form.Group>
              <div className="d-grid gap-2">
                <Button style={{ backgroundColor: accent, border: 'none' }} size="lg" className="fw-bold">Send Message</Button>
                <Button variant={isDark ? "outline-success" : "outline-dark"} href="https://wa.me/+919092517864" target="_blank" className="fw-bold d-flex align-items-center justify-content-center gap-2">
                  <MessageCircle size={20} /> Chat on WhatsApp
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
export default Contact;