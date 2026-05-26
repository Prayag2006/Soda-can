import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Heart, X, Sparkles, ChevronRight, Check } from 'lucide-react';

export const SwipeGame = ({ products = [] }) => {
  const { addToCart } = useCart();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null); 

  
  const profiles = [
    {
      id: 'coffee_tini',
      name: 'Coffee Tini',
      headline: 'A GOOD DECISION (ISH)',
      accentColor: 'border-brand-gold bg-brand-gold',
      textColor: 'text-brand-gold',
      tags: ['YES', 'THE SMART FRIEND', '9-TO-5', 'THE BIG CITY', 'SELECTIVE SOCIALIZING'],
      prompts: [
        { title: 'My simple pleasure', text: 'INBOX ZERO. 7AM RUN CLUB. COFFEE (OBVIOUSLY).' },
        { title: 'My most irrational fear is', text: 'GOING DECAF, OR SETTLING.' }
      ],
      description: 'Espresso-martini energy, built for functional nights. Double-dates, spreadsheet completion, and late-night museum strolls.'
    },
    {
      id: 'blackberry_spritz',
      name: 'Blackberry Spritz',
      headline: 'THE REFRESHING UPGRADE',
      accentColor: 'border-brand-blue bg-brand-blue',
      textColor: 'text-brand-blue',
      tags: ['YES', 'THE INFLUENCER', 'BRUNCH FIRST', 'ROOFTOP APPROVED', 'EASYGOING'],
      prompts: [
        { title: 'My simple pleasure', text: 'PRE-GAME CHATS THAT GO AN HOUR TOO LONG.' },
        { title: 'My most irrational fear is', text: 'RUNNING OUT OF BUBBLES BEFORE MIDNIGHT.' }
      ],
      description: 'Zesty, bubbly, and light. Loves outdoor gigs, rooftop cocktail clubs, and saying "we should do this more often".'
    },
    {
      id: 'mystery_melon',
      name: 'Coming Soon',
      headline: 'IT\'S GIVING... SUSPENSE',
      accentColor: 'border-brand-coral bg-brand-coral',
      textColor: 'text-brand-coral',
      tags: ['NOPE', 'STUCK IN TRAFFIC', 'MYSTERY GUEST', 'FASHIONABLY LATE'],
      prompts: [
        { title: 'My simple pleasure', text: 'KEEPING EVERYONE GUESSING.' },
        { title: 'My most irrational fear is', text: 'BEING EASY TO PREDICT.' }
      ],
      description: 'A new character is caught in transit. Follow @drinkgoldilocks to vote on what ingredients go in next.'
    }
  ];

  const currentProfile = profiles[currentIndex];

  const handleSwipe = (direction) => {
    setSwipeDir(direction);
    
    
    if (direction === 'right') {
      const matchProduct = products.find(p => 
        p.name.toLowerCase().replace(/[^a-z]/g, '') === currentProfile.id.replace(/[^a-z]/g, '')
      );
      if (matchProduct) {
        addToCart(matchProduct, 1);
      } else {
        
        addToCart({
          _id: currentProfile.id,
          name: currentProfile.name,
          price: 14.99,
          imageUrl: currentProfile.id,
          stock: 100
        }, 1);
      }
    }

    setTimeout(() => {
      setSwipeDir(null);
      setCurrentIndex((prev) => (prev + 1) % profiles.length);
    }, 450);
  };

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-brand-charcoal text-brand-cream p-6 md:p-12 rounded-3xl border-4 border-brand-charcoal relative shadow-[8px_8px_0px_#1E1E22]">
      
      
      <div className="absolute top-4 left-4 text-brand-gold opacity-35 font-mono text-[10px] tracking-widest hidden md:block">
        DRINK MATCHMAKER V1.0
      </div>

      
      <div className="md:col-span-4 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4">
        <div className="inline-flex p-2 rounded bg-brand-coral text-brand-cream w-max text-xs font-black tracking-widest uppercase rotate-2">
          HOT TAKE
        </div>
        <h3 className="text-3xl md:text-5xl font-black leading-none text-brand-cream uppercase tracking-tight">
          WOULD YOU <br />
          <span className="text-brand-coral">SWIPE RIGHT?</span>
        </h3>
        <p className="text-xs text-brand-cream text-opacity-80 font-medium leading-relaxed max-w-xs">
          Get to know our drinks. No awkward small talk required. Swipe right to add it to your cart, or left to find another match.
        </p>
        
        
        <div className="flex justify-center md:justify-start space-x-2 pt-2 w-full">
          {profiles.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-brand-coral' : 'w-2.5 bg-gray-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      
      <div className="md:col-span-4 flex justify-center py-4 relative">
        <div 
          className={`w-full max-w-[320px] bg-brand-cream border-4 border-brand-charcoal text-brand-charcoal rounded-2xl overflow-hidden shadow-[5px_5px_0px_#1E1E22] transition-all duration-300 transform ${
            swipeDir === 'left' ? '-translate-x-48 rotate-[-12deg] opacity-0' :
            swipeDir === 'right' ? 'translate-x-48 rotate-[12deg] opacity-0' : 'translate-x-0 rotate-0'
          }`}
        >
          
          <div className={`p-4 border-b-4 border-brand-charcoal flex justify-between items-center ${currentProfile.accentColor}`}>
            <span className="font-heading font-black text-brand-charcoal text-sm uppercase tracking-wider">
              {currentProfile.name}
            </span>
            <div className="bg-brand-cream p-1 rounded-full border border-brand-charcoal flex items-center justify-center">
              <Sparkles size={14} className="text-brand-coral animate-spin" style={{ animationDuration: '4s' }} />
            </div>
          </div>

          
          <div className="bg-white p-4 h-48 flex flex-col justify-center items-center relative border-b-4 border-brand-charcoal">
            
            <img 
              src={`/images/${currentProfile.id === 'coffee_tini' ? 'coffee_tini' : currentProfile.id === 'blackberry_spritz' ? 'blackberry_spritz' : 'coming_soon'}.png`}
              alt={currentProfile.name}
              className="h-36 object-contain filter drop-shadow-[4px_4px_0px_rgba(30,30,34,1)] transform hover:scale-105 transition-transform duration-300"
            />
            
            
            <div className="absolute right-4 bottom-4 bg-brand-coral border-2 border-brand-charcoal p-1.5 rounded-full text-white rotate-12 shadow-sm">
              <Heart size={14} fill="white" />
            </div>
          </div>

          
          <div className="p-4 bg-brand-cream space-y-3">
            <span className="text-[10px] font-mono tracking-widest block opacity-70 uppercase text-brand-charcoal">
              People would describe me as...
            </span>
            <h4 className="font-heading text-base font-black text-brand-charcoal tracking-tight uppercase leading-none border-b-2 border-brand-charcoal pb-2">
              {currentProfile.headline}
            </h4>

            
            <div className="flex flex-wrap gap-1">
              {currentProfile.tags.map(tag => (
                <span 
                  key={tag} 
                  className="bg-white border border-brand-charcoal text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          
          <div className="grid grid-cols-3 border-t-4 border-brand-charcoal bg-brand-charcoal text-brand-cream">
            <button 
              onClick={() => handleSwipe('left')}
              className="py-3 flex items-center justify-center border-r-2 border-brand-charcoal hover:bg-brand-coral hover:text-white transition-colors"
              title="Swipe Left / Skip"
            >
              <X size={20} />
            </button>
            <button 
              onClick={() => handleSwipe('right')}
              className="py-3 bg-brand-coral text-white flex items-center justify-center border-r-2 border-brand-charcoal hover:opacity-95 transition-opacity"
              title="Swipe Right / Add to Cart"
            >
              <Heart size={20} fill="white" />
            </button>
            <button 
              onClick={() => alert(`Showing details for ${currentProfile.name}. See flavor information below!`)}
              className="py-3 flex items-center justify-center hover:bg-brand-cream hover:text-brand-charcoal transition-colors font-heading text-[9px] font-black tracking-widest uppercase"
            >
              MORE
            </button>
          </div>

        </div>
      </div>

      
      <div className="md:col-span-4 flex flex-col justify-center space-y-4">
        {currentProfile.prompts.map((prompt, pIdx) => (
          <div 
            key={pIdx}
            className="bg-brand-cream text-brand-charcoal p-4 border-4 border-brand-charcoal rounded-xl shadow-[4px_4px_0px_#1E1E22] rotate-[1.5deg] relative"
            style={{ transform: pIdx % 2 === 0 ? 'rotate(-1.5deg)' : 'rotate(1.5deg)' }}
          >
            <span className="text-[8px] font-mono tracking-widest uppercase block opacity-60 mb-1">
              {prompt.title}
            </span>
            <p className="font-heading text-xs font-black uppercase text-brand-charcoal tracking-tight leading-snug">
              {prompt.text}
            </p>
            
            
            <div className="flex items-center space-x-2 mt-4 pt-2 border-t border-brand-charcoal border-opacity-20">
              <div className="h-5 w-5 rounded-full border border-brand-charcoal bg-white flex items-center justify-center overflow-hidden">
                <div className={`h-3 w-3 rounded-full ${currentProfile.accentColor}`} />
              </div>
              <span className="font-accent text-[9px] italic font-semibold tracking-wide text-brand-charcoal opacity-70">
                {currentProfile.name}
              </span>
            </div>
          </div>
        ))}
        
        
        <div className="flex items-center justify-between text-[10px] font-mono uppercase opacity-60 pt-2 px-2">
          <span>← Swipe Left to pass</span>
          <span>Swipe Right to match →</span>
        </div>
      </div>

    </div>
  );
};

export default SwipeGame;
