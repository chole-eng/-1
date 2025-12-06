import React from 'react';

const Overlay: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12 z-10">
      
      {/* Header */}
      <header className="flex flex-col items-start space-y-2 animate-fade-in-down">
        <h3 className="text-arix-goldLight text-xs tracking-[0.3em] uppercase font-serif opacity-80">
          Seasonal Collection 2024
        </h3>
        <h1 className="text-4xl md:text-6xl text-white font-display font-bold tracking-wider drop-shadow-lg">
          ARIX <span className="text-arix-gold italic font-serif font-light">Signature</span>
        </h1>
        <div className="h-[1px] w-24 bg-gradient-to-r from-arix-gold to-transparent mt-4"></div>
      </header>

      {/* Center Interaction Hint */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30 text-sm tracking-widest uppercase font-serif pointer-events-none mix-blend-overlay">
        Drag to Explore
      </div>

      {/* Footer / Credits */}
      <footer className="flex flex-col md:flex-row justify-between items-end md:items-center text-right md:text-left">
        <div className="text-white/60 font-serif text-sm">
          <p>Designed for the Extraordinary.</p>
          <p className="text-xs text-arix-goldLight/50 mt-1">Interactive 3D Experience</p>
        </div>
        
        <button className="mt-6 md:mt-0 pointer-events-auto px-8 py-3 border border-arix-gold/30 text-arix-gold hover:bg-arix-gold hover:text-arix-black transition-all duration-500 font-serif tracking-widest text-xs uppercase backdrop-blur-sm">
          View Collection
        </button>
      </footer>
    </div>
  );
};

export default Overlay;