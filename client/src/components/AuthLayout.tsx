import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
}

/**
 * AuthLayout Component
 * 
 * Design Philosophy: Two-column split layout for authentication pages
 * - Left side: Visual storytelling with Cabuyao seal and welcome message
 * - Right side: Form inputs with clear hierarchy
 * 
 * Color Scheme: Official red (#C84C3C) and green (#2D7A3E) from city seal
 * Typography: Poppins for headings, Inter for body text
 */
export default function AuthLayout({ children, backgroundImage }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* Left Section - Visual Storytelling */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#C84C3C]/80 to-[#8B3A2B]/60" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full px-8 text-center">
          <div className="max-w-sm">
            {/* Seal/Logo placeholder */}
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/20">
                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
            </div>

            {/* Welcome Text */}
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              WELCOME
            </h1>
            
            <p className="text-lg text-white/90 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Cabuyao City Monitoring System
            </p>
            
            <p className="text-sm text-white/80 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Empowering our community through transparent and efficient city management. Access real-time monitoring and reporting tools.
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 sm:px-8 lg:px-12 py-12 bg-[#F5F3F0]">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
