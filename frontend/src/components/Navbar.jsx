import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, LogOut, Menu, X, Shield } from 'lucide-react';

export const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount, setIsCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-brand-cream border-b-4 border-brand-charcoal px-4 sm:px-6 md:px-12 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        
        <Link to="/" className="flex items-center space-x-2 sm:space-x-3.5 text-2xl sm:text-3xl font-black tracking-tighter text-brand-charcoal select-none">
          <img src="/logo.svg" alt="Goldilocks Logo" className="h-8 w-8 sm:h-9 sm:w-9 object-contain" />
          <span>GOLDILOCKS</span>
        </Link>

        
        <div className="hidden md:flex items-center space-x-8 font-heading text-sm font-bold">
          <Link to="/" className="hover:text-brand-coral transition-colors">PRODUCTS</Link>
          <a href="#meet-characters" className="hover:text-brand-coral transition-colors">BUY ONLINE</a>
          <a href="#about" className="hover:text-brand-coral transition-colors">OUR STORY</a>
          <a href="#swipe-section" className="hover:text-brand-coral transition-colors">MATCH MAKER</a>
        </div>

        
        <div className="hidden md:flex items-center space-x-6">
          {user ? (
            <div className="flex items-center space-x-4">
              {isAdmin && (
                <Link 
                  to="/admin" 
                  className="flex items-center space-x-1 px-3 py-1.5 bg-brand-charcoal text-brand-cream text-xs font-bold rounded uppercase hover:bg-brand-coral transition-colors"
                >
                  <Shield size={14} />
                  <span>Admin</span>
                </Link>
              )}
              <span className="text-xs font-bold text-brand-charcoal uppercase bg-brand-cream border border-brand-charcoal px-2.5 py-1 rounded">
                Hey, {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout}
                className="text-brand-charcoal hover:text-brand-coral transition-colors"
                title="Log Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="text-brand-charcoal hover:text-brand-coral flex items-center space-x-1 font-heading text-sm font-bold transition-colors"
            >
              <User size={18} />
              <span>LOG IN</span>
            </Link>
          )}

          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-brand-charcoal text-brand-cream rounded-full hover:bg-brand-coral hover:text-brand-cream transition-all duration-250 flex items-center justify-center border-2 border-brand-charcoal hover:scale-105"
            aria-label="Open Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-coral text-brand-cream text-[10px] font-black h-5 w-5 rounded-full border-2 border-brand-cream flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        
        <div className="md:hidden flex items-center space-x-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 bg-brand-charcoal text-brand-cream rounded-full border border-brand-charcoal"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-coral text-brand-cream text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-brand-charcoal focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

      </div>

      
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t-2 border-brand-charcoal flex flex-col space-y-4 font-heading text-lg font-black text-brand-charcoal">
          <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-brand-coral py-1">PRODUCTS</Link>
          <a href="#meet-characters" onClick={() => setIsOpen(false)} className="hover:text-brand-coral py-1">BUY ONLINE</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-brand-coral py-1">OUR STORY</a>
          <a href="#swipe-section" onClick={() => setIsOpen(false)} className="hover:text-brand-coral py-1">MATCH MAKER</a>
          
          <hr className="border-brand-charcoal border-t-2" />
          
          {user ? (
            <div className="flex flex-col space-y-3">
              {isAdmin && (
                <Link 
                  to="/admin" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-1 py-2.5 bg-brand-charcoal text-brand-cream rounded font-bold text-center"
                >
                  <Shield size={16} />
                  <span>ADMIN DASHBOARD</span>
                </Link>
              )}
              <div className="text-sm font-bold text-center uppercase bg-brand-cream border-2 border-brand-charcoal py-2 rounded">
                Hey, {user.name}
              </div>
              <button 
                onClick={() => { handleLogout(); setIsOpen(false); }}
                className="w-full py-2 bg-brand-coral text-brand-cream rounded font-bold flex items-center justify-center space-x-2"
              >
                <LogOut size={16} />
                <span>LOG OUT</span>
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              onClick={() => setIsOpen(false)}
              className="w-full py-3 bg-brand-charcoal text-brand-cream rounded font-bold text-center flex items-center justify-center space-x-2"
            >
              <User size={18} />
              <span>LOG IN / REGISTER</span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
