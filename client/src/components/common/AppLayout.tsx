import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { GalaxyBackground } from './GalaxyBackground';
import { ToastContainer } from './ToastContainer';
import { MobileBottomNav } from '../mobile/MobileBottomNav';
import { MobileHeaderStatusBar } from '../mobile/MobileHeaderStatusBar';
import { DeviceViewSwitcher } from '../mobile/DeviceViewSwitcher';
import { useGame } from '../../context/GameContext';

interface AppLayoutProps {
  showSidebar?: boolean;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ showSidebar = true }) => {
  const { deviceView, mobileOrientation } = useGame();
  const location = useLocation();

  const isLandingOrAuth = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/onboarding';

  return (
    <div className="min-h-screen flex flex-col bg-[#050510] text-[#F8FAFC] relative selection:bg-cyan-400 selection:text-black">
      <GalaxyBackground />
      <DeviceViewSwitcher />
      <ToastContainer />

      {deviceView === 'mobile' ? (
        /* --- MOBILE-FIRST GAMING APP VIEW --- */
        <div className="flex-1 flex flex-col items-center justify-center p-0 sm:py-6 relative z-10">
          
          {/* Smartphone Chassis Shell */}
          <div
            className={`w-full transition-all duration-300 relative flex flex-col bg-[#050510] shadow-[0_0_50px_rgba(0,229,255,0.25)] sm:border-4 sm:border-slate-800 sm:rounded-[42px] overflow-hidden ${
              mobileOrientation === 'landscape'
                ? 'max-w-[880px] h-[100vh] sm:h-[480px]'
                : 'max-w-[430px] h-[100vh] sm:h-[880px]'
            }`}
          >
            {/* Mobile Top Status Bar & Camera Island */}
            <MobileHeaderStatusBar />

            {/* Mobile App Navigation Header */}
            <Navbar />

            {/* Scrollable Mobile App Body */}
            <main className="flex-1 min-w-0 flex flex-col relative z-10 overflow-y-auto pb-20 no-scrollbar">
              <Outlet />
            </main>

            {/* Mobile Bottom Gaming Dock */}
            {!isLandingOrAuth && <MobileBottomNav />}
          </div>

        </div>
      ) : (
        /* --- DESKTOP / LAPTOP FULLSCREEN MODE --- */
        <>
          <Navbar />
          <div className="flex-1 flex w-full">
            {showSidebar && (
              <div className="hidden lg:block shrink-0">
                <Sidebar />
              </div>
            )}
            <main className="flex-1 min-w-0 flex flex-col relative z-10 overflow-y-auto">
              <Outlet />
            </main>
          </div>
          <Footer />
        </>
      )}
    </div>
  );
};
