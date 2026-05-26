import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full bg-brand-charcoal text-brand-cream border-t-4 border-brand-charcoal px-6 md:px-12 py-16 font-body">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        
        <div className="space-y-4">
          <h3 className="text-3xl font-black tracking-tighter text-brand-gold select-none">
            GOLDILOCKS
          </h3>
          <p className="text-[10px] uppercase font-bold tracking-widest text-brand-cream text-opacity-50">
            A cocktail that finally gets it.
          </p>
        </div>

        
        <div className="flex flex-col space-y-3 font-heading text-xs font-bold uppercase">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral opacity-60">CATALOG</span>
          <a href="#meet-characters" className="hover:text-brand-gold transition-colors">Buy Online</a>
          <a href="#swipe-section" className="hover:text-brand-gold transition-colors">Match Maker</a>
          <a href="#meet-characters" className="hover:text-brand-gold transition-colors">Store Finder</a>
        </div>

        
        <div className="flex flex-col space-y-3 font-heading text-xs font-bold uppercase">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral opacity-60">RESOURCES</span>
          <a href="#about" className="hover:text-brand-gold transition-colors">Our Ingredients</a>
          <a href="#about" className="hover:text-brand-gold transition-colors">Gut Health & Hydration</a>
          <a href="#about" className="hover:text-brand-gold transition-colors">F.A.Q.</a>
        </div>

        
        <div className="flex flex-col space-y-3 font-heading text-xs font-bold uppercase">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral opacity-60">SOCIALS</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors">TikTok</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors">Twitter / X</a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase text-gray-500 gap-4">
        <span>© {new Date().getFullYear()} Goldilocks Canned Cocktails. All Rights Reserved.</span>
        <div className="flex space-x-6">
          <a href="#terms" className="hover:text-brand-cream">Terms of Use</a>
          <a href="#privacy" className="hover:text-brand-cream">Privacy Policy</a>
          <span className="text-brand-coral font-bold font-heading">Must be 21+ to enter. Please drink responsibly.</span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
