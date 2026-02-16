import React, { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { getLoginUrl } from '@/const';

/**
 * Home Page - Main Landing Page (Login Page)
 * 
 * Design Philosophy: Matches the provided image design
 * - Left side: Cabuyao City seal with welcome message
 * - Right side: Login form with username and password
 * - Two-column responsive layout
 * 
 * Color Scheme: Red (#C84C3C) and green (#2D7A3E) from city seal
 * Typography: Poppins for headings, Inter for body
 */
export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setIsLoading(true);

    if (!username || !password) {
      setFormError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // TODO: Integrate with backend authentication
    setTimeout(() => {
      console.log('Login attempt:', { username, password });
      setIsLoading(false);
      // Redirect to OAuth login
      window.location.href = getLoginUrl();
    }, 1000);
  };

  const heroImage = 'https://private-us-east-1.manuscdn.com/sessionFile/IPqyOzi9O9fxQiSkgJiZGG/sandbox/ZCOkWq0MgK7v5oDNC4n0ks-img-1_1770620878000_na1fn_Y2FidXlhby1zZWFsLWhlcm8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvSVBxeU96aTlPOWZ4UWlTa2dKaVpHRy9zYW5kYm94L1pDT2tXcTBNZ0s3djVvRE5DNG4wa3MtaW1nLTFfMTc3MDYyMDg3ODAwMF9uYTFmbl9ZMkZpZFhsaGJ5MXpaV0ZzTFdobGNtOC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MnVYhyAuLnPu-d41QO283LF8wXRLMGxLHPYBetEppi7bm8DGvDP4w2wnfi4OiGaSdmceeE899t-qumesU-B5yvHewHgUEqAzqyXJxgmHA49hN3Z0WK7-o2e3n3znnq0uKOgQvLyZ9ppqp~wqz0fe7ChjQ5b5SYGLQQqQq6HnyC2LZ-ouv9o4M9EQzgnO3ZY2iT9n~UxX6Y7SVKey49FtmR~jOceFPz5QQcBSe3wr7DU5rp0bMTVrXq~Ev~~-nGe70WAGU0Kd0OrLu7ydPE8nKs9AOmPAD8cMqvtmK6HX06ZthGVCVH3U9OvkPunCaml2-pBXipNFczfGtydnIwpjWg__';

  // If user is authenticated, show dashboard
  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-[#F5F3F0]">
        <header className="bg-white border-b border-[#E8E4E0] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#2C3E50]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Cabuyao City Monitoring System
            </h1>
            <Button
              onClick={() => logout()}
              className="bg-[#C84C3C] hover:bg-[#8B3A2B] text-white"
            >
              Logout
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h2 className="text-3xl font-bold text-[#2C3E50] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Welcome, {user.name || 'User'}!
            </h2>
            <p className="text-[#6B7280] mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              You are now logged into the Cabuyao City Monitoring System.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Login page
  return (
    <div className="min-h-screen flex overflow-hidden bg-[#2C3E50]">
      {/* Left Section - Cabuyao Seal & Welcome Message */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{
          backgroundImage: heroImage ? `url(${heroImage})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#C84C3C]/75 to-[#8B3A2B]/60" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full px-8 text-center">
          <div className="max-w-sm">
            {/* Seal Icon */}
            <div className="mb-8 flex justify-center">
              <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white/20 shadow-2xl">
                <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
            </div>

            {/* Welcome Text */}
            <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
              WELCOME
            </h1>
            
            <p className="text-xl text-white/95 drop-shadow-md" style={{ fontFamily: 'Inter, sans-serif' }}>
              Cabuyao City Monitoring System
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 sm:px-8 lg:px-12 py-12 bg-gradient-to-br from-[#2C3E50] to-[#1A1816]">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Sign In
            </h2>
            <p className="text-sm text-[#9CA3AF]" style={{ fontFamily: 'Inter, sans-serif' }}>
              Access your monitoring account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {formError && (
              <div className="p-3 bg-red-50/10 border border-[#C84C3C] rounded-md">
                <p className="text-sm text-[#FF6B6B]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {formError}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <div className="relative">
                <div className="flex items-center border-b-2 border-white/20 focus-within:border-[#C84C3C] transition-colors duration-200 pb-3">
                  <svg className="w-5 h-5 text-[#C84C3C] mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-white placeholder-white/50 text-base"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center border-b-2 border-white/20 focus-within:border-[#C84C3C] transition-colors duration-200 pb-3">
                  <svg className="w-5 h-5 text-[#C84C3C] mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5s-5 2.24-5 5v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                  </svg>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-white placeholder-white/50 text-base"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                onClick={() => window.location.href = getLoginUrl()}
                className="flex-1 bg-transparent border border-white/30 text-white hover:bg-white/10 font-medium py-2.5 rounded-md transition-colors duration-200"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Sign Up
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-[#C84C3C] hover:bg-[#8B3A2B] text-white font-medium py-2.5 rounded-md transition-colors duration-200"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </div>

            {/* OAuth Login */}
            <div className="pt-4">
              <p className="text-center text-sm text-white/70 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Or continue with
              </p>
              <Button
                type="button"
                onClick={() => window.location.href = getLoginUrl()}
                className="w-full bg-white text-[#2C3E50] hover:bg-gray-100 font-medium py-2.5 rounded-md transition-colors duration-200"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Login with Manus
              </Button>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-center pt-2">
              <button
                type="button"
                className="text-sm text-white/70 hover:text-white transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Forgot Password?
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile View - Seal Icon */}
      <div className="lg:hidden absolute top-4 left-4">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/20">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
