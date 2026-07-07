import React from 'react';

const GlowBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full bg-[#0B1020] overflow-hidden">
      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-75"></div>

      {/* Floating Glowing Spheres */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-blue-600/10 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute top-[40%] right-[10%] w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[130px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute -top-[10%] left-[40%] w-[500px] h-[500px] rounded-full bg-indigo-900/20 blur-[160px]"></div>

      {/* Floating Sparkles/Particles effect (Simulated via divs with varying animation delays) */}
      <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-30 animate-ping" style={{ animationDuration: '3s' }}></div>
      <div className="absolute top-1/2 left-2/3 w-1 h-1 rounded-full bg-purple-400 opacity-40 animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
      <div className="absolute top-3/4 left-1/4 w-2 h-2 rounded-full bg-blue-400 opacity-20 animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-cyan-300 opacity-30 animate-pulse" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-1/4 right-1/3 w-1 h-1 rounded-full bg-purple-300 opacity-50 animate-pulse" style={{ animationDuration: '4s', animationDelay: '1.5s' }}></div>
      <div className="absolute top-10 right-10 w-2 h-2 rounded-full bg-blue-500 opacity-25 animate-pulse" style={{ animationDuration: '7s' }}></div>
    </div>
  );
};

export default GlowBackground;
