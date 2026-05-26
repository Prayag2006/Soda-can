import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Mail, CheckCircle, AlertTriangle, Key, Lock } from 'lucide-react';

export const ForgotPasswordPage = () => {
  const { forgotPassword, resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [developerOtp, setDeveloperOtp] = useState('');
  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await forgotPassword(email);
      if (response && response.otp) {
        setDeveloperOtp(response.otp);
      }
      setStep(2);
    } catch (err) {
      setError(err.message || 'Failed to dispatch reset verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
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
      <div className="w-full max-w-md bg-white border-4 border-brand-charcoal rounded-3xl p-8 shadow-[8px_8px_0px_#1E1E22] transform rotate-[-0.5deg]">
        
        <Link 
          to="/login" 
          className="inline-flex items-center space-x-1.5 text-[9px] font-black uppercase text-brand-charcoal hover:text-brand-coral mb-6"
        >
          <ArrowLeft size={12} />
          <span>Back to Log In</span>
        </Link>

        <div className="mb-8 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-brand-coral uppercase font-bold">
            Account Recovery
          </span>
          <h2 className="text-3xl font-black text-brand-charcoal uppercase leading-none">
            Reset Password
          </h2>
          <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
            {step === 1 
              ? "Enter your email address to request a secure 6-digit verification code."
              : "Enter the verification code sent to your email and your new password."
            }
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-brand-coral p-3 rounded mb-6 text-xs font-bold text-brand-coral flex items-center space-x-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div className="space-y-4">
            <div className="bg-green-50 border-2 border-brand-mint p-4 rounded text-xs font-bold text-brand-charcoal space-y-2">
              <div className="flex items-center space-x-2 text-brand-mint text-sm">
                <CheckCircle size={20} />
                <span>Password Reset Successful</span>
              </div>
              <p className="leading-relaxed opacity-90 text-[11px]">
                Your password has been successfully updated. Redirecting you to login...
              </p>
            </div>
          </div>
        ) : step === 1 ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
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

            <button 
              type="submit" 
              disabled={loading}
              className="w-full mt-2 py-4 bg-brand-charcoal text-brand-cream font-heading font-black text-xs tracking-widest uppercase border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors rounded-md flex items-center justify-center space-x-2 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55"
            >
              <span>{loading ? 'GENERATING CODE...' : 'GET VERIFICATION CODE'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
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
                  placeholder="••••••••" 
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
                  placeholder="••••••••" 
                  className="w-full bg-brand-cream border-2 border-brand-charcoal p-3 pl-10 text-xs font-bold focus:outline-none rounded-md"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full mt-4 py-4 bg-brand-charcoal text-brand-cream font-heading font-black text-xs tracking-widest uppercase border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors rounded-md flex items-center justify-center space-x-2 shadow-[4px_4px_0px_#1E1E22] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55"
            >
              <span>{loading ? 'RESETTING...' : 'RESET PASSWORD'}</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

export default ForgotPasswordPage;
