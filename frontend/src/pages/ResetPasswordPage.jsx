import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, ArrowRight, CheckCircle, AlertTriangle, Key, Mail } from 'lucide-react';

export const ResetPasswordPage = () => {
  const { token } = useParams();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(token || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email, otp, password);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Verification failed. Please check the code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#F4EFEA] flex items-center justify-center p-6 font-body">
      <div className="w-full max-w-md bg-white border-4 border-brand-charcoal rounded-3xl p-8 shadow-[8px_8px_0px_#1E1E22] transform rotate-[0.5deg]">
        
        <div className="mb-8 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral uppercase font-bold">
            Account Security
          </span>
          <h2 className="text-3xl font-black text-brand-charcoal uppercase leading-none">
            Reset Password
          </h2>
          <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
            Please enter your registered email, verification code, and new password.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-brand-coral p-3 rounded mb-6 text-xs font-bold text-brand-coral flex items-center space-x-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div className="bg-green-50 border-2 border-brand-mint p-4 rounded text-xs font-bold text-brand-charcoal flex items-center space-x-2">
            <CheckCircle size={20} className="text-brand-mint" />
            <div>
              <p className="text-brand-mint uppercase font-black text-sm">Update Successful!</p>
              <p className="opacity-95 text-[11px] leading-relaxed mt-1">
                Your password was updated. Redirecting you to login in 3 seconds...
              </p>
            </div>
          </div>
        ) : (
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
              <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">
                Verification Code (OTP)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <Key size={16} />
                </span>
                <input 
                  type="text" 
                  required 
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456" 
                  className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold tracking-[0.5em] text-center focus:outline-none rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">
                New Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <Lock size={16} />
                </span>
                <input 
                  type="password" 
                  required 
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••" 
                  className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold focus:outline-none rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">
                Confirm New Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <Lock size={16} />
                </span>
                <input 
                  type="password" 
                  required 
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••" 
                  className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold focus:outline-none rounded-md"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full mt-2 py-4 bg-brand-charcoal text-brand-cream font-heading font-black text-xs tracking-widest uppercase border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors rounded-md flex items-center justify-center space-x-2 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55"
            >
              <span>{loading ? 'SAVING...' : 'UPDATE PASSWORD'}</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default ResetPasswordPage;
