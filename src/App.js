import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Components
import NavigationBar from './Components/Navbar'; 
import Footer from './Components/Footer'; // Fixed import

// Sections/Pages
import Home from './sections/Home';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import Contact from './sections/Contact';

function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    // Full page background change aaga document body style update panrom
    document.body.style.backgroundColor = newTheme === 'dark' ? '#020617' : '#ffffff';
  };

  return (
    <Router>
      <div className={`App ${theme}-mode`} style={{ transition: 'all 0.5s ease' }}>
        {/* Navbar remains visible on all pages */}
        <NavigationBar theme={theme} toggleTheme={toggleTheme} /> 
        
        <Routes>
          <Route path="/" element={<Home theme={theme} />} />
          <Route path="/services" element={<Services theme={theme} />} />
          <Route path="/portfolio" element={<Portfolio theme={theme} />} />
          <Route path="/contact" element={<Contact theme={theme} />} />
        </Routes>

        {/* Footer remains visible on all pages (outside Routes) */}
        <Footer theme={theme} /> 
      </div>
    </Router>
  );
}

export default App;