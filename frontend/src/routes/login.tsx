import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

export const Login = () => {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="liquideclass p-8 rounded-2xl w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-2">Rweezy</h1>
        <p className="text-white/60 mb-8">Multi-Service Delivery Platform</p>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-3 px-4 bg-white text-black font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-50"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          {loading ? 'Connecting...' : 'Sign in with Google'}
        </button>

        <div className="mt-6 text-sm text-white/40">
          By signing in, you agree to our Terms and Privacy Policy.
        </div>
      </div>
    </div>
  );
};
