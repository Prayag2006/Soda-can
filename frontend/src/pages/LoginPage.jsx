import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Lock, Mail, AlertTriangle } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(redirectPath);
    } catch (err) {
      setError(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#F4EFEA] flex items-center justify-center p-6 font-body">
      <div className="w-full max-w-md bg-white border-4 border-brand-charcoal rounded-3xl p-8 shadow-[8px_8px_0px_#1E1E22] transform rotate-[-0.5deg]">
        
        
        <div className="text-center mb-8 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral uppercase font-bold">
            WELCOME BACK
          </span>
          <h2 className="text-3xl font-black text-brand-charcoal uppercase leading-none">
            LOG IN TO SIP
          </h2>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-brand-coral p-3 rounded mb-6 text-xs font-bold text-brand-coral flex items-center space-x-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Mail size={16} />
              </span>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR.NAME@EMAIL.COM" 
                className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold focus:outline-none rounded-md"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-[10px] font-black uppercase text-brand-charcoal">
                Password
              </label>
              <Link 
                to="/forgot-password" 
                className="text-[9px] font-black uppercase text-brand-coral hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Lock size={16} />
              </span>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••" 
                className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold focus:outline-none rounded-md"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 py-4 bg-brand-charcoal text-brand-cream font-heading font-black text-xs tracking-widest uppercase border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors rounded-md flex items-center justify-center space-x-2 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55"
          >
            <span>{loading ? 'AUTHENTICATING...' : 'ENTER'}</span>
            <ArrowRight size={14} />
          </button>

        </form>

        
        <div className="mt-8 pt-6 border-t border-brand-charcoal border-opacity-10 text-center">
          <p className="text-[11px] font-semibold text-brand-charcoal opacity-70">
            Don't have a profile yet?{' '}
            <Link 
              to="/register" 
              className="text-brand-coral font-black hover:underline uppercase"
            >
              Sign Up Now
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};
export default LoginPage;
