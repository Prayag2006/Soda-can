import React from 'react';

export const Marquee = ({ 
  text = "THE PEOPLE HAVE SIPPED ⚡ THE PEOPLE HAVE SIPPED ⚡ ", 
  bgColor = "bg-brand-gold", 
  textColor = "text-brand-charcoal" 
}) => {
  
  const marqueeItems = Array(12).fill(text).join("");

  return (
    <div className={`w-full overflow-hidden whitespace-nowrap py-3.5 border-y-4 border-brand-charcoal uppercase font-black text-sm md:text-base tracking-widest select-none ${bgColor} ${textColor}`}>
      <div className="flex animate-marquee">
        <span className="pr-4">{marqueeItems}</span>
        <span>{marqueeItems}</span>
      </div>
    </div>
  );
};

export default Marquee;
