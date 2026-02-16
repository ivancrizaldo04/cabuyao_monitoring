import React from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';

/**
 * Dashboard Page
 * 
 * Placeholder for the main monitoring dashboard
 * This page will display monitoring data and system information
 */
export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#F5F3F0]">
      {/* Header */}
      <header className="bg-white border-b border-[#E8E4E0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#2C3E50]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Cabuyao City Monitoring System
          </h1>
          <Button
            onClick={() => setLocation('/login')}
            className="bg-[#C84C3C] hover:bg-[#8B3A2B] text-white"
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h2 className="text-3xl font-bold text-[#2C3E50] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Welcome to the Dashboard
          </h2>
          <p className="text-[#6B7280] mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            This is a placeholder for the main monitoring dashboard. Real-time data and monitoring tools will be displayed here.
          </p>
          
          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-gradient-to-br from-[#C84C3C]/10 to-[#C84C3C]/5 rounded-lg border border-[#E8E4E0]">
              <div className="text-3xl font-bold text-[#C84C3C] mb-2">24/7</div>
              <p className="text-[#6B7280]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Real-time Monitoring
              </p>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-[#2D7A3E]/10 to-[#2D7A3E]/5 rounded-lg border border-[#E8E4E0]">
              <div className="text-3xl font-bold text-[#2D7A3E] mb-2">100%</div>
              <p className="text-[#6B7280]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Data Accuracy
              </p>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-[#D4A574]/10 to-[#D4A574]/5 rounded-lg border border-[#E8E4E0]">
              <div className="text-3xl font-bold text-[#D4A574] mb-2">∞</div>
              <p className="text-[#6B7280]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Scalability
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
