import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { GalaxyBackground } from './GalaxyBackground';
import { ToastContainer } from './ToastContainer';
import { MobileBottomNav } from '../mobile/MobileBottomNav';
import { useGame } from '../../context/GameContext';

interface AppLayoutProps {
  showSidebar?: boolean;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ showSidebar = true }) => {
  const location = useLocation();

  const isLandingOrAuth = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/onboarding';

  return (
    <div className="min-h-screen flex flex-col bg-[#04050E] text-[#F8FAFC] relative selection:bg-emerald-400 selection:text-black">
      <GalaxyBackground />
      <ToastContainer />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex-1 flex w-full max-w-full">
        {showSidebar && !isLandingOrAuth && (
          <div className="hidden lg:block shrink-0">
            <Sidebar />
          </div>
        )}
        
        <main className="flex-1 min-w-0 flex flex-col relative z-10 overflow-y-auto pb-20 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Gaming Dock (Visible on mobile/tablet screens) */}
      {!isLandingOrAuth && (
        <div className="lg:hidden">
          <MobileBottomNav />
        </div>
      )}

      {/* Desktop Footer */}
      <div className="hidden lg:block">
        <Footer />
      </div>
    </div>
  );
};
