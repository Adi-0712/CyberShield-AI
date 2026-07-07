import React from 'react';
import Navbar from './components/Navbar';
import GlowBackground from './components/GlowBackground';
import LandingPage from './pages/LandingPage';
import CyberAssistant from './components/CyberAssistant';

function App() {
  return (
    <div className="relative min-h-screen bg-cyber-bg text-white selection:bg-cyan-500/30 selection:text-white">
      {/* Visual background components */}
      <GlowBackground />

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Core Landing Page Presentation */}
      <main>
        <LandingPage />
      </main>

      {/* Floating Cyber Security Assistant */}
      <CyberAssistant />
    </div>
  );
}

export default App;
