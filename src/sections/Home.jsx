import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Sparkles, ArrowRight, Camera, Users, Award, Zap, Star, ShieldCheck, Clock, Monitor, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

const Home = ({ theme }) => {
  const isDark = theme === 'dark';
  const styles = {
    bg: isDark ? '#020617' : '#ffffff',
    text: isDark ? '#f8fafc' : '#1a1a1a', // Increased brightness for dark mode text
    subText: isDark ? '#94a3b8' : '#475569',
    accent: isDark ? '#ec4899' : '#d4af37',
    secondary: isDark ? '#f472b6' : '#b8860b',
    blob: isDark ? 'rgba(236, 72, 153, 0.15)' : 'rgba(212, 175, 55, 0.15)',
    cardBg: isDark ? 'rgba(15, 23, 42, 0.6)' : '#f8f9fa',
    border: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
  };

  const stats = [
    { icon: <Camera size={24} />, value: "500+", label: "Projects Done" },
    { icon: <Users size={24} />, value: "300+", label: "Happy Clients" },
    { icon: <Award size={24} />, value: "10+", label: "Awards Won" },
    { icon: <Zap size={24} />, value: "24/7", label: "Support" },
  ];

  const process = [
    { step: "01", icon: <Camera />, title: "The Shoot", desc: "Capturing raw emotions with high-end equipment." },
    { step: "02", icon: <Monitor />, title: "Editing", desc: "Cinematic grading and professional retouching." },
    { step: "03", icon: <ImageIcon />, title: "Delivery", desc: "High-quality digital and physical album exports." }
  ];

  const reviews = [
    { name: "Suresh Kumar", comment: "Best wedding photography in Tirunelveli! The output was cinematic.", star: 5 },
    { name: "Anitha", comment: "The photo retouching work is professional and natural. Highly recommend!", star: 5 }
  ];

  return (
    <div className="home-wrapper" style={{ backgroundColor: styles.bg, color: styles.text, transition: '0.5s', overflowX: 'hidden' }}>
      
      {/* --- HERO & STATS SECTION --- */}
      <section className="home-hero-section" style={{ 
        minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', padding: '120px 0'
      }}>
        <div className="gradient-blob" style={{
          position: 'absolute', top: '5%', left: '-5%', width: '400px', height: '400px',
          background: styles.blob, filter: 'blur(120px)', borderRadius: '50%', zIndex: 0
        }}></div>

        <Container style={{ zIndex: 1 }}>
          <Row className="align-items-center g-5">
            <Col lg={7} className="text-start">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4" 
                   style={{ border: `1px solid ${styles.accent}`, background: `${styles.accent}1a` }}>
                <Sparkles size={16} color={styles.accent} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', color: styles.accent, fontWeight: 'bold' }}>
                  Top Rated Studio in Tirunelveli
                </span>
              </div>
              <h1 className="display-1 fw-extrabold mb-4" style={{ lineHeight: '1.1' }}>
                Transforming <span className="text-gradient">Moments</span> <br />
                Into Timeless <span className="text-gradient">Art</span>.
              </h1>
              <p className="lead mb-5" style={{ maxWidth: '650px', fontSize: '1.2rem', color: styles.subText }}>
                At Harishma Graphics, we weave stories. From grand weddings to cinematic commercial edits, we bring professional excellence to every frame.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-5">
                <Button className="px-5 py-3 rounded-pill fw-bold border-0 shadow-lg" style={{ backgroundColor: styles.accent, color: isDark ? 'white' : 'black' }}>
                  Explore Work <ArrowRight size={20} className="ms-2" />
                </Button>
                <Button variant={isDark ? "outline-light" : "outline-dark"} className="px-5 py-3 rounded-pill fw-bold" style={{ borderWidth: '2px' }}>Book a Shoot</Button>
              </div>
            </Col>

            <Col lg={5}>
              <Row className="g-3">
                {stats.map((stat, idx) => (
                  <Col xs={6} key={idx}>
                    <div className="p-4 rounded-4 text-center stat-card" style={{ 
                      background: styles.cardBg, border: `1px solid ${styles.border}`, backdropFilter: 'blur(10px)'
                    }}>
                      <div className="mb-2" style={{ color: styles.accent }}>{stat.icon}</div>
                      <h2 className="fw-bold mb-0" style={{ color: styles.text }}>{stat.value}</h2>
                      <p className="small mb-0 text-uppercase tracking-wider" style={{ color: styles.subText, fontSize: '0.7rem' }}>{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- OUR PROCESS SECTION (NEW) --- */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col lg={8} className="mx-auto">
            <h2 className="fw-bold display-5 mb-3">Our Working <span style={{ color: styles.accent }}>Process</span></h2>
            <p style={{ color: styles.subText }}>How we turn your vision into reality step-by-step.</p>
          </Col>
        </Row>
        <Row className="g-4">
          {process.map((item, i) => (
            <Col md={4} key={i}>
              <div className="text-center p-4">
                <div className="display-4 fw-bold mb-3 opacity-10" style={{ color: styles.accent }}>{item.step}</div>
                <div className="mb-3 mx-auto d-flex align-items-center justify-content-center rounded-circle" 
                     style={{ width: '80px', height: '80px', backgroundColor: `${styles.accent}20`, color: styles.accent }}>
                  {item.icon}
                </div>
                <h4 className="fw-bold">{item.title}</h4>
                <p style={{ color: styles.subText }}>{item.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* --- WHY CHOOSE US SECTION --- */}
      <Container className="py-5 mt-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold display-5">Why <span style={{ color: styles.accent }}>Harishma Graphics?</span></h2>
            <p style={{ color: styles.subText }}>Unmatched commitment to quality and creativity.</p>
          </Col>
        </Row>
        <Row className="g-4">
          {[
            { icon: <ShieldCheck size={40} />, title: "Quality Gear", desc: "Using latest Sony/Canon high-end gear for crystal clear output." },
            { icon: <Clock size={40} />, title: "On-Time Delivery", desc: "We respect your time. Get your edited photos & albums promptly." },
            { icon: <Star size={40} />, title: "Expert Retouching", desc: "Natural and luxury skin retouching that stands out." }
          ].map((item, i) => (
            <Col md={4} key={i}>
              <div className="p-5 rounded-4 text-center h-100 shadow-sm" style={{ background: styles.cardBg, border: `1px solid ${styles.border}` }}>
                <div className="mb-3" style={{ color: styles.accent }}>{item.icon}</div>
                <h5 className="fw-bold">{item.title}</h5>
                <p className="small" style={{ color: styles.subText }}>{item.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="py-5 mt-5" style={{ background: isDark ? 'rgba(255,255,255,0.02)' : '#fcfcfc' }}>
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold display-5">Client <span style={{ color: styles.accent }}>Voices</span></h2>
            </Col>
          </Row>
          <Row className="justify-content-center">
            {reviews.map((rev, i) => (
              <Col md={5} key={i} className="mb-4">
                <Card className="border-0 shadow-sm p-4 h-100" style={{ backgroundColor: isDark ? '#0f172a' : 'white', color: styles.text, border: `1px solid ${styles.border}` }}>
                  <Card.Body>
                    <div className="mb-3">
                      {[...Array(rev.star)].map((_, s) => <Star key={s} size={16} fill={styles.accent} color={styles.accent} />)}
                    </div>
                    <p className="fst-italic lh-lg" style={{ color: isDark ? '#cbd5e1' : '#475569' }}>"{rev.comment}"</p>
                    <h6 className="fw-bold mt-4 mb-0" style={{ color: styles.accent }}>— {rev.name}</h6>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- FINAL CALL TO ACTION (NEW) --- */}
      <Container className="py-5 my-5 text-center">
        <div className="p-5 rounded-5 shadow-lg" style={{ background: `linear-gradient(135deg, ${styles.accent}20, transparent)`, border: `1px solid ${styles.accent}40` }}>
          <h2 className="display-4 fw-bold mb-4">Ready to Capture Your <span style={{ color: styles.accent }}>Story?</span></h2>
          <p className="mb-5 mx-auto opacity-75" style={{ maxWidth: '600px' }}>Join 300+ happy clients in Tirunelveli and get the best visual experience today.</p>
          <Button size="lg" className="px-5 py-3 rounded-pill fw-bold border-0 shadow" style={{ backgroundColor: styles.accent, color: isDark ? 'white' : 'black' }}>
            Get Started Now
          </Button>
        </div>
      </Container>

      <style>{`
        .text-gradient { 
          background: linear-gradient(90deg, ${styles.accent}, ${styles.secondary}); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
          font-weight: 900; 
        }
        .home-hero-section { 
          background-image: linear-gradient(${isDark ? 'rgba(2, 6, 23, 0.85)' : 'rgba(255, 255, 255, 0.92)'}, ${isDark ? 'rgba(2, 6, 23, 0.85)' : 'rgba(255, 255, 255, 0.92)'}), 
          url("https://images.unsplash.com/photo-1492691523567-603e5595739a?q=80&w=2070"); 
          background-attachment: fixed; background-size: cover; background-position: center; 
        }
        .stat-card { transition: all 0.3s ease; }
        .stat-card:hover { transform: translateY(-5px); border-color: ${styles.accent} !important; }
      `}</style>
    </div>
  );
};

export default Home;