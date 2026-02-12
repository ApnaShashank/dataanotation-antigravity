import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NicheGrid from './components/NicheGrid';
import Process from './components/Process';
import QualityWorkforce from './components/QualityWorkforce';
import PricingPilot from './components/PricingPilot';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-surface text-slate-800 antialiased">
      <Navbar />
      <Hero />
      <NicheGrid />
      <Process />
      <QualityWorkforce />
      <PricingPilot />
      <Footer />
    </div>
  );
}

export default App;
