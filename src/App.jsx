// ─────────────────────────────────────────────
//  App.jsx — Root Component
//  Composes all sections of the landing page
// ─────────────────────────────────────────────

import React from 'react';

// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// Global styles
import './styles/global.css';
import './styles/animations.css';

// Components
import Loader         from './components/Loader';
import CircuitCanvas  from './components/CircuitCanvas';
import Navbar         from './components/Navbar';
import Hero           from './components/Hero';
import StatsStrip     from './components/StatsStrip';
import Services       from './components/Services';
import WhyUs          from './components/WhyUs';
import Training       from './components/Training';
import CallToAction   from './components/CallToAction';
import Footer         from './components/Footer';

function App() {
  return (
    <>
      {/* Loading screen */}
      <Loader />

      {/* Animated circuit particle background */}
      <CircuitCanvas />

      {/* Fixed navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <StatsStrip />
        <Services />
        <WhyUs />
        <Training />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}

export default App;
