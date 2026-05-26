import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { Star, ChevronDown, ChevronUp, ShoppingBag, Plus, Minus, ArrowLeft, Coffee, Wine, RefreshCw } from 'lucide-react';

export const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [nutritionOpen, setNutritionOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error('Failed to retrieve product details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="animate-spin text-brand-coral">
          <RefreshCw size={36} />
        </div>
        <p className="font-heading font-black text-brand-charcoal uppercase tracking-wider text-sm">RECONSTRUCTING COCKTAIL...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="font-heading font-black text-brand-coral uppercase text-2xl">FLAVOR ARCHIVE NOT FOUND</h2>
        <Link to="/" className="px-6 py-2 bg-brand-charcoal text-brand-cream font-heading font-bold uppercase rounded border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isCoffee = product.category?.toLowerCase().includes('coffee') || false;
  const isComing = product.category?.toLowerCase().includes('soon') || false;
  
  let flavorBg = 'bg-brand-blue';
  let flavorBadgeColor = 'bg-brand-mint text-brand-cream';
  if (isCoffee) {
    flavorBg = 'bg-brand-gold';
    flavorBadgeColor = 'bg-brand-charcoal text-brand-cream';
  } else if (isComing) {
    flavorBg = 'bg-gray-400';
  }

  const reviews = [
    {
      name: 'Andrea C.',
      rating: 5,
      flavor: 'Blackberry Spritz',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      text: 'Shocked by how good this is. Super crisp, not fake-sweet, and just the right amount of bubbles. It tastes like something that should cost $20 at a trendy rooftop bar.'
    },
    {
      name: 'Richard W.',
      rating: 5,
      flavor: 'Coffee-Tini',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      text: 'It drinks like a $18 cocktail straight out of my fridge! Real espresso taste, a little vanilla-cinnamon, and none of that sugar overload nonsense. I can finally skip the espresso-machine clean-up.'
    },
    {
      name: 'Rebecca J.',
      rating: 4,
      flavor: 'Blackberry Spritz',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80',
      text: 'I\'ve been looking for a daytime drink that\'s perfect for golf or casual park hangs. Most spritzes I\'ve tried are too sweet or feel artificial. Goldilocks hits completely different.'
    }
  ];

  const polaroids = [
    {
      title: 'Work Happy Hour',
      description: 'Your 5pm go-to. Work clothes still on. Defriending that colleague who said "synergy".',
      img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=500&auto=format&fit=crop&q=80'
    },
    {
      title: 'Pre-Game',
      description: 'Friends, loud music, and your favorite cocktail in a can. You\'re not late. You\'re vibes.',
      img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&auto=format&fit=crop&q=80'
    },
    {
      title: 'Party Time',
      description: 'You\'re out, and you brought the drink that actually tastes good. Amateur photography welcome.',
      img: '/images/retro_lifestyle.png'
    }
  ];

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <Link to="/" className="inline-flex items-center space-x-2 font-heading font-black text-xs uppercase text-brand-charcoal hover:text-brand-coral transition-colors">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 border-y-4 border-brand-charcoal bg-brand-cream overflow-hidden">
        <div className={`p-8 md:p-16 ${flavorBg} border-b-4 lg:border-b-0 lg:border-r-4 border-brand-charcoal flex justify-center items-center relative min-h-[400px] lg:min-h-[600px]`}>
          <div className="absolute top-4 left-4 inline-flex items-center space-x-2 px-3 py-1 bg-brand-cream border-2 border-brand-charcoal text-xs font-black uppercase tracking-wider rounded rotate-[-2deg]">
            {isCoffee ? <Coffee size={12} /> : <Wine size={12} />}
            <span>{product.name} Profile</span>
          </div>

          <img 
            src={`/images/${isCoffee ? 'coffee_tini' : 'blackberry_spritz'}.png`}
            alt={product.name}
            className="w-64 max-w-full object-contain filter drop-shadow-[8px_8px_0px_rgba(30,30,34,1)] transform hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-8 md:p-16 flex flex-col justify-between bg-brand-cream">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold uppercase text-brand-coral bg-brand-cream border border-brand-coral px-2.5 py-0.5 rounded">
                READY-TO-DRINK
              </span>
              <span className="text-xs font-mono font-bold text-gray-500">
                {product.stock > 0 ? '✓ IN STOCK' : '⚠️ OUT OF STOCK'}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-brand-charcoal uppercase leading-none tracking-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-500">
                {Array(5).fill("").map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs font-bold text-brand-charcoal opacity-75">(4.9/5 from 240 reviews)</span>
            </div>

            <p className="text-xs font-semibold text-brand-charcoal opacity-85 leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          <div className="my-8 pt-6 border-t border-brand-charcoal border-opacity-20 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest uppercase opacity-60">PRICE (4-PACK)</span>
              <span className="text-3xl font-mono font-black text-brand-coral">${product.price}</span>
            </div>

            {product.stock > 0 && (
              <div className="flex items-center space-x-4">
                <span className="text-xs font-black uppercase text-brand-charcoal">Quantity:</span>
                <div className="flex items-center space-x-3 bg-white border-2 border-brand-charcoal rounded p-1 shadow-[2px_2px_0px_#1E1E22]">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-1 hover:bg-brand-cream rounded transition-all"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-xs font-black">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-1 hover:bg-brand-cream rounded transition-all"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2 mb-8">
            <div className="border-2 border-brand-charcoal bg-white rounded overflow-hidden">
              <button 
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full px-4 py-3 bg-brand-charcoal text-brand-cream flex justify-between items-center text-xs font-black uppercase tracking-wider"
              >
                <span>DETAILS & BENEFITS</span>
                {detailsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {detailsOpen && (
                <div className="p-4 text-[11px] leading-relaxed text-gray-700 space-y-2 font-medium bg-brand-cream/30">
                  <p><strong>Ingredients:</strong> {product.ingredients.join(', ')}</p>
                  <p>Each formulation features organic prickly pear juice to combat dehydration, sodium and magnesium to support cellular repair, and inulin prebiotics to feed healthy gut microbes.</p>
                </div>
              )}
            </div>

            <div className="border-2 border-brand-charcoal bg-white rounded overflow-hidden">
              <button 
                onClick={() => setNutritionOpen(!nutritionOpen)}
                className="w-full px-4 py-3 bg-brand-charcoal text-brand-cream flex justify-between items-center text-xs font-black uppercase tracking-wider"
              >
                <span>NUTRITION SPECS</span>
                {nutritionOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {nutritionOpen && (
                <div className="p-4 bg-brand-cream/30">
                  <table className="w-full text-left font-mono text-[10px] text-brand-charcoal">
                    <tbody>
                      <tr className="border-b border-brand-charcoal border-opacity-10 py-1.5 block">
                        <td className="w-1/2 font-bold uppercase">ABV (Alcohol by Volume)</td>
                        <td className="text-right text-brand-coral font-bold">{product.nutrition.abv}</td>
                      </tr>
                      <tr className="border-b border-brand-charcoal border-opacity-10 py-1.5 block">
                        <td className="w-1/2 font-bold uppercase">Calories (Per Can)</td>
                        <td className="text-right text-brand-coral font-bold">{product.nutrition.calories} kcal</td>
                      </tr>
                      <tr className="border-b border-brand-charcoal border-opacity-10 py-1.5 block">
                        <td className="w-1/2 font-bold uppercase">Sugars</td>
                        <td className="text-right text-brand-coral font-bold">{product.nutrition.sugar}</td>
                      </tr>
                      <tr className="py-1.5 block">
                        <td className="w-1/2 font-bold uppercase">Artificial Dyes / Preservatives</td>
                        <td className="text-right text-brand-mint font-bold uppercase">0% (None)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => {
                if (product.stock > 0) {
                  addToCart(product, quantity);
                } else {
                  alert('Sorry! Out of stock.');
                }
              }}
              disabled={product.stock <= 0}
              className="flex-1 py-4 bg-brand-charcoal text-brand-cream font-heading font-black text-xs tracking-widest uppercase border-4 border-brand-charcoal rounded hover:bg-brand-coral hover:border-brand-coral transition-colors flex items-center justify-center space-x-2 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-50"
            >
              <ShoppingBag size={16} />
              <span>BUY 4-PACK (${(product.price).toFixed(2)})</span>
            </button>
            
            <button 
              onClick={() => alert(`Finding nearby retail stores stock for ${product.name}...`)}
              className="py-4 px-6 bg-transparent text-brand-charcoal font-heading font-black text-xs tracking-widest uppercase border-4 border-brand-charcoal rounded hover:bg-brand-charcoal hover:text-brand-cream transition-colors flex items-center justify-center"
            >
              <span>FIND NEAR ME</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-white border-b-4 border-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-brand-charcoal uppercase text-center mb-12">
            WHAT THE PEOPLE ARE SIPPING
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, index) => (
              <div 
                key={index}
                className="bg-brand-cream border-4 border-brand-charcoal p-6 rounded-2xl flex flex-col justify-between shadow-[4px_4px_0px_#1E1E22]"
              >
                <div>
                  <div className="flex text-yellow-500 mb-4">
                    {Array(rev.rating).fill("").map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[11px] font-semibold text-brand-charcoal leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-brand-charcoal border-opacity-10">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name} 
                    className="h-8 w-8 rounded-full border border-brand-charcoal object-cover"
                  />
                  <div>
                    <h5 className="font-heading font-bold text-xs text-brand-charcoal uppercase leading-none">{rev.name}</h5>
                    <span className="text-[8px] font-mono uppercase text-gray-500">Verified buyer ({rev.flavor})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-brand-charcoal text-brand-cream">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-black text-brand-coral uppercase tracking-widest">
              From First Sip to Final Scene
            </span>
            <h2 className="text-4xl font-black text-brand-cream uppercase leading-none">
              MOMENTS CAPTURED IN TRANSIT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {polaroids.map((p, index) => (
              <div 
                key={index}
                className="bg-brand-cream text-brand-charcoal p-5 border-4 border-brand-charcoal rounded-sm shadow-xl transform rotate-[-1deg]"
                style={{ transform: index % 2 === 0 ? 'rotate(-2deg)' : 'rotate(2deg)' }}
              >
                <div className="border-2 border-brand-charcoal overflow-hidden aspect-[4/3] relative mb-4">
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-heading font-black text-sm uppercase text-brand-charcoal leading-none">
                    {p.title}
                  </h4>
                  <p className="text-[10px] font-medium text-gray-700 leading-normal">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
