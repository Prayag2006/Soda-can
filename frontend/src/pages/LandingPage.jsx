import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Marquee from '../components/Marquee';
import SwipeGame from '../components/SwipeGame';
import { useCart } from '../context/CartContext';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

export const LandingPage = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [hoveredIngredient, setHoveredIngredient] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (err) {
        console.error('Failed to retrieve seeded products:', err);
      }
    };
    fetchProducts();
  }, []);

  const ingredients = [
    {
      id: 'magnesium',
      name: 'Sodium & Magnesium',
      desc: 'Smooth operators. These critical electrolytes balance hydration, promote nerve signals, and keep muscle fatigue at zero.',
      bgColor: 'bg-brand-blue',
      position: 'top-10 left-4 md:-left-12'
    },
    {
      id: 'prickly',
      name: 'Prickly Pear',
      desc: 'Hydration anchor. Renowned for rich antioxidants, prickly pear acts as a natural shield against morning-after fatigue.',
      bgColor: 'bg-brand-gold',
      position: 'bottom-20 left-6 md:-left-16'
    },
    {
      id: 'inulin',
      name: 'Inulin',
      desc: 'Prebiotic power. Fiber-packed goodness that supports smooth digestion and gut health, keeping blood sugar shifts stable.',
      bgColor: 'bg-brand-mint',
      position: 'top-24 right-4 md:-right-12'
    }
  ];

  return (
    <div className="w-full">
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[80vh] border-b-4 border-brand-charcoal overflow-hidden">
        <div className="lg:col-span-7 bg-brand-blue p-8 md:p-16 flex flex-col justify-between text-brand-cream border-r-0 lg:border-r-4 border-brand-charcoal">
          <div className="font-mono text-sm tracking-wider uppercase opacity-80">
            For the ones who want it all.
          </div>
          
          <div className="my-12 lg:my-auto space-y-6">
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase">
              A COCKTAIL <br />
              THAT FINALLY <br />
              GETS IT.
            </h1>
            <p className="text-sm font-medium opacity-90 max-w-md leading-relaxed">
              Real spirits, functional electrolytes, and prebiotics. No seed oils, no dye overlays, and zero regrets tomorrow morning.
            </p>
          </div>

          <div>
            <a 
              href="#meet-characters"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-brand-cream text-brand-charcoal font-heading font-black text-sm uppercase border-4 border-brand-charcoal hover:bg-brand-coral hover:text-brand-cream transition-all duration-200 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#1E1E22]"
            >
              <span>FIND YOUR FLAVOR</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative bg-brand-charcoal min-h-[350px] lg:min-h-full overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1000&auto=format&fit=crop&q=80" 
            alt="High-energy party crowd" 
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 mix-blend-luminosity"
          />
          
          <div className="absolute inset-0 bg-brand-charcoal/25 flex items-center justify-center p-8">
            <div className="bg-brand-cream p-4 border-4 border-brand-charcoal rounded-sm shadow-xl rotate-[6deg] max-w-[260px] select-none hover:rotate-0 transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&auto=format&fit=crop&q=80" 
                alt="Friends sharing cocktails" 
                className="w-full aspect-[4/3] object-cover border-2 border-brand-charcoal"
              />
              <div className="font-accent text-center text-xs pt-3 text-brand-charcoal font-bold italic">
                Selective socializing.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <Marquee text="⚡ 84 CALORIES ⚡ 2.8G OF SUGAR ⚡ REAL SPIRITS ⚡ NO SYNTHETIC DYES ⚡ OUR JUST-RIGHT BLEND " />
      </section>

      <section id="meet-characters" className="py-20 px-6 md:px-12 bg-brand-cream border-b-4 border-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-brand-coral uppercase">
              Meet the Main Characters
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase leading-none">
              WHO ARE YOU TAKING HOME?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-4 border-brand-charcoal divide-y-4 md:divide-y-0 md:divide-x-4 divide-brand-charcoal rounded-3xl bg-brand-charcoal overflow-hidden shadow-[8px_8px_0px_#1E1E22]">
            
            <div className="bg-brand-cream flex flex-col justify-between p-8 group transition-colors duration-200">
              <div className="bg-brand-gold/10 border-4 border-brand-charcoal p-6 rounded-2xl flex justify-center items-center h-72 relative overflow-hidden group-hover:bg-brand-gold/25 transition-all">
                <img 
                  src="/images/coffee_tini.png" 
                  alt="Coffee Tini Can" 
                  className="h-56 object-contain filter drop-shadow-[5px_5px_0px_rgba(30,30,34,1)] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="text-2xl font-black text-brand-charcoal uppercase leading-none">Coffee Tini</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-80 leading-relaxed min-h-[48px]">
                  Coffee, cinnamon, and a vanilla twist. A smarter espresso martini for people who (sort of) have their life together.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-brand-charcoal border-opacity-20">
                  <span className="font-mono text-sm font-bold text-brand-charcoal">$14.99 / 4X</span>
                  
                  {products.find(p => p.category === 'Coffee-Tini') ? (
                    <Link 
                      to={`/product/${products.find(p => p.category === 'Coffee-Tini')._id}`}
                      className="px-4 py-2 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs uppercase border border-brand-charcoal rounded hover:bg-brand-coral hover:text-white transition-all shadow-[2px_2px_0px_#1E1E22]"
                    >
                      LEARN MORE
                    </Link>
                  ) : (
                    <button 
                      onClick={() => addToCart({ _id: 'coffee_tini_mock', name: 'Coffee-Tini', price: 14.99, imageUrl: 'coffee_tini', stock: 10 }, 1)}
                      className="px-4 py-2 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs uppercase border border-brand-charcoal rounded hover:bg-brand-coral hover:text-white transition-all shadow-[2px_2px_0px_#1E1E22]"
                    >
                      ADD TO CART
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-brand-cream flex flex-col justify-between p-8 group transition-colors duration-200">
              <div className="bg-brand-blue/10 border-4 border-brand-charcoal p-6 rounded-2xl flex justify-center items-center h-72 relative overflow-hidden group-hover:bg-brand-blue/25 transition-all">
                <img 
                  src="/images/blackberry_spritz.png" 
                  alt="Blackberry Spritz Can" 
                  className="h-56 object-contain filter drop-shadow-[5px_5px_0px_rgba(30,30,34,1)] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="text-2xl font-black text-brand-charcoal uppercase leading-none">Blackberry Spritz</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-80 leading-relaxed min-h-[48px]">
                  A smarter spritz. Muted blackberry undertones, fresh herbal finish, and zero regrets tomorrow morning.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-brand-charcoal border-opacity-20">
                  <span className="font-mono text-sm font-bold text-brand-charcoal">$14.99 / 4X</span>
                  
                  {products.find(p => p.category === 'Blackberry Spritz') ? (
                    <Link 
                      to={`/product/${products.find(p => p.category === 'Blackberry Spritz')._id}`}
                      className="px-4 py-2 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs uppercase border border-brand-charcoal rounded hover:bg-brand-coral hover:text-white transition-all shadow-[2px_2px_0px_#1E1E22]"
                    >
                      LEARN MORE
                    </Link>
                  ) : (
                    <button 
                      onClick={() => addToCart({ _id: 'spritz_mock', name: 'Blackberry Spritz', price: 14.99, imageUrl: 'blackberry_spritz', stock: 10 }, 1)}
                      className="px-4 py-2 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs uppercase border border-brand-charcoal rounded hover:bg-brand-coral hover:text-white transition-all shadow-[2px_2px_0px_#1E1E22]"
                    >
                      ADD TO CART
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gray-200 flex flex-col justify-between p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none overflow-hidden z-10">
                <div className="absolute top-10 -right-16 bg-brand-coral text-brand-cream text-center font-heading text-xs font-black py-2.5 w-60 rotate-45 border-y-4 border-brand-charcoal tracking-widest shadow-md">
                  STUCK IN TRAFFIC
                </div>
              </div>

              <div className="bg-gray-300/40 border-4 border-brand-charcoal border-dashed p-6 rounded-2xl flex justify-center items-center h-72 relative">
                <img 
                  src="/images/coming_soon.png" 
                  alt="Mystery Can" 
                  className="h-56 object-contain filter drop-shadow-[5px_5px_0px_rgba(30,30,34,1)] opacity-60 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="mt-8 space-y-4">
                <h3 className="text-2xl font-black text-brand-charcoal uppercase leading-none opacity-50">Mystery Flavor</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-65 leading-relaxed min-h-[48px]">
                  It's giving... suspense. A new flavor is stuck in traffic. Coming soon to a weekend near you.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-brand-charcoal border-opacity-20">
                  <span className="font-mono text-sm font-bold text-brand-charcoal opacity-40">TBD / 4X</span>
                  <button 
                    onClick={() => alert('Sign up to our newsletter below to get first access when this flavor drops!')}
                    className="px-4 py-2 bg-transparent text-brand-charcoal font-heading font-black text-xs uppercase border-2 border-brand-charcoal border-dashed rounded hover:bg-brand-charcoal hover:text-white transition-all"
                  >
                    NOTIFY ME
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-brand-cream border-b-4 border-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-brand-coral uppercase">Three Simple Steps</span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase leading-none">HOW IT WORKS</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-4 border-brand-charcoal p-8 rounded-2xl shadow-[4px_4px_0px_#1E1E22] flex flex-col justify-between h-full hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-brand-gold border-2 border-brand-charcoal flex items-center justify-center font-heading font-black text-xl text-brand-charcoal">01</div>
                <h3 className="text-xl font-black text-brand-charcoal uppercase">CHOOSE YOUR TEAM</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-80 leading-relaxed">
                  Pick from our line-up of clean, functional cocktail profiles. Whether you need espresso energy or bubbly blackberry chill, we got you.
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-brand-charcoal p-8 rounded-2xl shadow-[4px_4px_0px_#1E1E22] flex flex-col justify-between h-full hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-brand-blue border-2 border-brand-charcoal flex items-center justify-center font-heading font-black text-xl text-brand-cream">02</div>
                <h3 className="text-xl font-black text-brand-charcoal uppercase">SHIPPED COLD</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-80 leading-relaxed">
                  We deliver straight to your door in insulated, recyclable packaging, keeping cans chilled and fresh for immediate popping.
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-brand-charcoal p-8 rounded-2xl shadow-[4px_4px_0px_#1E1E22] flex flex-col justify-between h-full hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-brand-coral border-2 border-brand-charcoal flex items-center justify-center font-heading font-black text-xl text-brand-cream">03</div>
                <h3 className="text-xl font-black text-brand-charcoal uppercase">DRINK & GLOW</h3>
                <p className="text-xs font-medium text-brand-charcoal text-opacity-80 leading-relaxed">
                  Pop a can, enjoy premium spirits with gut-supporting prebiotics, and wave goodbye to the dreaded morning-after brain fog.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-[#EFEBE4] border-b-4 border-brand-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          
          <div className="space-y-3">
            <span className="text-xs font-black text-brand-coral uppercase tracking-widest">
              The Just Right Blend For You
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase max-w-2xl mx-auto leading-none">
              EVERY DRINK HAS OUR JUST-RIGHT BLEND
            </h2>
            <p className="text-xs text-brand-charcoal opacity-70 font-semibold max-w-md mx-auto leading-relaxed">
              Hover over or tap the floating badges below to see why our clean ingredient profile gets it.
            </p>
          </div>

          
          <div className="hidden md:flex relative min-h-[400px] items-center justify-center max-w-3xl mx-auto py-8">
            
            <div className="flex space-x-8 z-10 relative items-center">
              <img 
                src="/images/coffee_tini.png" 
                alt="Coffee Tini Can" 
                className="h-64 object-contain filter drop-shadow-[6px_6px_0px_rgba(30,30,34,1)] transform -rotate-6 hover:-rotate-12 transition-transform duration-300"
              />
              <img 
                src="/images/blackberry_spritz.png" 
                alt="Blackberry Spritz Can" 
                className="h-64 object-contain filter drop-shadow-[6px_6px_0px_rgba(30,30,34,1)] transform rotate-6 hover:rotate-12 transition-transform duration-300"
              />
            </div>

            {ingredients.map((ing) => (
              <div 
                key={ing.id}
                className={`absolute ${ing.position} z-20 flex flex-col items-center group`}
                onMouseEnter={() => setHoveredIngredient(ing.id)}
                onMouseLeave={() => setHoveredIngredient(null)}
              >
                <button
                  onClick={() => setHoveredIngredient(hoveredIngredient === ing.id ? null : ing.id)}
                  className={`px-4 py-2 border-2 border-brand-charcoal ${ing.bgColor} text-brand-cream font-heading font-black text-xs md:text-sm uppercase tracking-wide shadow-[3px_3px_0px_#1E1E22] cursor-pointer hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all`}
                >
                  {ing.name}
                </button>
                
                <div 
                  className={`mt-2 w-56 p-3 bg-white border-2 border-brand-charcoal rounded-md shadow-lg text-left text-[10px] text-brand-charcoal leading-relaxed transition-all duration-200 transform ${
                    hoveredIngredient === ing.id 
                      ? 'scale-100 opacity-100 visible' 
                      : 'scale-90 opacity-0 invisible absolute pointer-events-none'
                  }`}
                >
                  <p className="font-bold uppercase mb-1 text-brand-coral">{ing.name}</p>
                  <p className="font-medium text-gray-700">{ing.desc}</p>
                </div>
              </div>
            ))}

          </div>

          {/* Mobile Interactive Accordion Ingredient Layout */}
          <div className="md:hidden flex flex-col items-center space-y-8">
            <div className="flex space-x-6 justify-center items-center">
              <img 
                src="/images/coffee_tini.png" 
                alt="Coffee Tini Can" 
                className="h-44 object-contain filter drop-shadow-[4px_4px_0px_rgba(30,30,34,1)] transform -rotate-3"
              />
              <img 
                src="/images/blackberry_spritz.png" 
                alt="Blackberry Spritz Can" 
                className="h-44 object-contain filter drop-shadow-[4px_4px_0px_rgba(30,30,34,1)] transform rotate-3"
              />
            </div>

            <div className="w-full max-w-sm mx-auto space-y-3 px-2">
              {ingredients.map((ing) => {
                const isSelected = hoveredIngredient === ing.id;
                return (
                  <div 
                    key={ing.id} 
                    className="border-4 border-brand-charcoal rounded-2xl bg-white overflow-hidden shadow-[4px_4px_0px_#1E1E22]"
                  >
                    <button
                      onClick={() => setHoveredIngredient(isSelected ? null : ing.id)}
                      className={`w-full px-4 py-3 flex justify-between items-center text-xs font-black uppercase tracking-wide text-brand-cream ${ing.bgColor}`}
                    >
                      <span>{ing.name}</span>
                      <span className="text-sm font-black">{isSelected ? '−' : '+'}</span>
                    </button>
                    {isSelected && (
                      <div className="p-4 bg-brand-cream border-t-2 border-brand-charcoal text-[11px] font-semibold text-brand-charcoal text-left leading-relaxed">
                        {ing.desc}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      <section id="swipe-section" className="py-24 px-6 md:px-12 bg-[#121214] border-b-4 border-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <SwipeGame products={products} />
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-white border-b-4 border-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-brand-coral uppercase">Real Moments</span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase leading-none">SPOTTED ON FILM</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { title: 'Brooklyn Pre-Game', img: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=500&auto=format&fit=crop&q=80', deg: 'rotate-[-2deg]' },
              { title: 'Rooftop Hour', img: 'https:
              { title: 'Poolside Toast', img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&auto=format&fit=crop&q=80', deg: 'rotate-[-1deg]' },
              { title: 'Run Club Clinks', img: '/images/retro_lifestyle.png', deg: 'rotate-[2deg]' }
            ].map((p, idx) => (
              <div key={idx} className={`bg-brand-cream text-brand-charcoal p-2 sm:p-4 border-4 border-brand-charcoal rounded-sm shadow-lg transform ${p.deg} hover:rotate-0 hover:scale-[1.02] transition-all duration-300`}>
                <div className="border-2 border-brand-charcoal overflow-hidden aspect-square mb-2 sm:mb-3">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="font-accent text-center text-[10px] sm:text-xs font-bold italic text-brand-charcoal">
                  {p.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-brand-cream border-b-4 border-brand-charcoal">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-brand-coral uppercase">Got Questions?</span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase leading-none">WE GOT ANSWERS</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: 'Is Goldilocks vegan and gluten-free?', a: 'Yes! All Goldilocks ready-to-drink formulations are 100% gluten-free, vegan-friendly, and contain zero artificial colors, chemical preservatives, or synthetic sweeteners.' },
              { q: 'What makes the hydration blend functional?', a: 'We inject organic prickly pear juice to safeguard cells, coupled with a precise dose of sodium and magnesium to restore vital salts and minerals. Chicory root inulin supplies prebiotics to feed healthy gut fauna.' },
              { q: 'How is inventory stock managed?', a: 'Our systems track product inventories in real time. If a flavor is marked coming-soon or goes out of stock, checkout transactions will protect inventory and prevent purchases.' },
              { q: 'Do you ship nationwide?', a: 'We express-ship directly to doors across select US states. Enter your shipping address in the Cart Drawer check-out form to verify delivery eligibility.' }
            ].map((faq, idx) => (
              <div key={idx} className="border-4 border-brand-charcoal rounded-xl bg-white overflow-hidden shadow-[3px_3px_0px_#1E1E22]">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left text-xs font-black uppercase text-brand-charcoal tracking-wider bg-white select-none hover:bg-brand-cream/35 transition-colors"
                >
                  <span>{faq.q}</span>
                  {activeFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                <div className={`transition-all duration-200 ease-in-out overflow-hidden ${activeFaq === idx ? 'max-h-40 border-t-2 border-brand-charcoal p-6 bg-brand-cream/20' : 'max-h-0'}`}>
                  <p className="text-xs font-semibold text-gray-700 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 border-b-4 border-brand-charcoal bg-brand-charcoal text-brand-cream overflow-hidden">
        <div className="lg:col-span-6 bg-brand-coral p-8 md:p-16 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-brand-charcoal text-brand-cream">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase leading-[0.9] tracking-tight">
              WE'RE NOT FOR EVERYONE. <br />
              JUST THE ONES WHO <br />
              WANT IT ALL.
            </h2>
            <p className="text-xs font-semibold opacity-90 max-w-sm leading-relaxed">
              Subscribe for hot flavor drops, secret pop-ups, and early-access matches. We promise we won't spam your inbox.
            </p>
          </div>

          <div className="mt-8 md:mt-16">
            <form 
              onSubmit={(e) => { e.preventDefault(); alert('Subscribed! We\'ll keep you matching.'); }} 
              className="flex border-4 border-brand-charcoal rounded-md overflow-hidden bg-brand-cream max-w-md shadow-[4px_4px_0px_#1E1E22]"
            >
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                required
                className="px-4 py-3 bg-brand-cream text-brand-charcoal text-xs font-bold focus:outline-none flex-1 placeholder-gray-500 uppercase"
              />
              <button 
                type="submit" 
                className="px-6 py-3 bg-brand-charcoal text-brand-cream font-heading font-black text-xs uppercase hover:bg-brand-cream hover:text-brand-charcoal transition-colors border-l-2 border-brand-charcoal"
              >
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-full">
          <img 
            src="/images/retro_lifestyle.png" 
            alt="Friends enjoying drinks" 
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-95 opacity-80 mix-blend-luminosity"
          />
        </div>
      </section>

      <section className="bg-brand-cream py-6 flex items-center justify-center font-heading text-xl md:text-2xl font-black text-brand-charcoal select-none tracking-widest">
        SPOTTED ON FILM
      </section>

    </div>
  );
};

export default LandingPage;
