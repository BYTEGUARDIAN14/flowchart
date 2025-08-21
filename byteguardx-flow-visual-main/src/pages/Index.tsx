
import React, { useEffect, useState } from 'react';
import RadialEcosystemDiagram from '../components/RadialEcosystemDiagram';

const Index = () => {
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowNav(true), 1200); // 1.2s landing
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Centered ByteGuardX Logo with animation */}
      <img
        src="/byteguardx-logo.png"
        alt="ByteGuardX Logo"
        className={`transition-all duration-700 ease-in-out z-20
          ${showNav ? 'scale-75 opacity-60 blur-[1px]' : 'scale-100 opacity-100'}
          shadow-[0_0_60px_10px_rgba(0,255,255,0.15)] border-[3px] border-white/15 rounded-2xl bg-white/5`}
        style={{ width: 180, height: 180 }}
      />
      {/* Radial navigation appears after animation */}
      {showNav && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <RadialEcosystemDiagram />
        </div>
      )}
    </div>
  );
};

export default Index;
