import React, { useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, isAllowedUser } from '../firebase';
import { FabricLogo } from './brand/FabricLogo';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const { user } = await signInWithPopup(auth, googleProvider);
      if (!isAllowedUser(user)) {
        await signOut(auth);
        setError(`${user.email} isn't allowed to sign in to this app.`);
        return;
      }
      // onAuthStateChanged in App.jsx will pick up the new user
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') setError('Sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: '#000911', color: '#FFFFFF' }}>
      {/* Wave artwork from the Fabric template's title slide */}
      <img
        src="/brand/wave-green.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right"
      />

      <main className="relative z-10 flex-1 flex items-center px-8 sm:px-16 lg:px-24">
        <div className="max-w-xl w-full">
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight mb-4">Onboarding Companion</h1>
          <p className="text-lg mb-10" style={{ color: '#CCCCCC' }}>
            Your guide to the first weeks: milestones, resources and the people to know.
          </p>

          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="inline-flex items-center justify-center gap-3 font-medium py-3.5 px-6 rounded-xl transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed min-w-[260px]"
            style={{ background: '#005FFF', color: '#FFFFFF', boxShadow: '0 8px 24px rgba(0,95,255,0.35)' }}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                  <img src="https://www.google.com/favicon.ico" alt="" className="w-4 h-4" />
                </span>
                <span>Sign in with Google</span>
              </>
            )}
          </button>

          {error && <p className="mt-4 text-sm" style={{ color: '#FF5A33' }}>{error}</p>}
        </div>
      </main>

      <footer className="relative z-10 flex items-end justify-between px-8 sm:px-16 lg:px-24 pb-10">
        <p className="text-xs" style={{ color: '#9E9E9E' }}>Fabric Group {new Date().getFullYear()} • Private and confidential</p>
        <FabricLogo height={32} onDark />
      </footer>
    </div>
  );
}
