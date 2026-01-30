import { useState, useEffect } from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import CaseStudies from './sections/CaseStudies';
import Recognition from './sections/Recognition';
import Testimonials from './sections/Testimonials';
import Careers from './sections/Careers';
import Footer from './sections/Footer';
import CookieBanner from './sections/CookieBanner';
import './App.css'; // Import the custom animations

function App() {
  // Simple state to handle cookie banner visibility
  const [cookieConsent, setCookieConsent] = useState<string | null>(
    localStorage.getItem('cookieConsent')
  );

  const handleAcceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setCookieConsent('accepted');
  };

  const handleRejectCookies = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setCookieConsent('rejected');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        
        <div id="services">
          <Stats />
        </div>
        
        <div id="case-studies">
          <CaseStudies />
        </div>
        
        <div id="recognition">
          <Recognition />
        </div>
        
        <div id="testimonials">
          <Testimonials />
        </div>
        
        <div id="careers">
          <Careers />
        </div>
      </main>

      <Footer />

      {/* Show Cookie Banner if no consent has been given yet */}
      {!cookieConsent && (
        <CookieBanner 
          onAccept={handleAcceptCookies} 
          onReject={handleRejectCookies} 
        />
      )}
    </div>
  );
}

export default App;