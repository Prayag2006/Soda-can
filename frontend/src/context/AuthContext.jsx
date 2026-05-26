import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    const checkUserSession = async () => {
      const token = localStorage.getItem('goldilocks_token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get('/auth/me');
        setUser(data);
      } catch (err) {
        console.error('Session restore failed:', err.response?.data?.message || err.message);
        localStorage.removeItem('goldilocks_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUserSession();
  }, []);

  
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('goldilocks_token', data.token);
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role
      });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check credentials.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  
  const register = async (name, email, password, role = 'customer') => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      localStorage.setItem('goldilocks_token', data.token);
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role
      });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Try again.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  
  const logout = () => {
    localStorage.removeItem('goldilocks_token');
    setUser(null);
  };

  
  const forgotPassword = async (email) => {
    setError(null);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to request password reset code';
      setError(msg);
      throw new Error(msg);
    }
  };

  
  const resetPassword = async (email, otp, password) => {
    setError(null);
    try {
      const { data } = await api.post('/auth/reset-password', { email, otp, password });
      return data.message;
    } catch (err) {
      const msg = err.response?.data?.message || 'Password update failed';
      setError(msg);
      throw new Error(msg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        isAdmin: user?.role === 'admin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
