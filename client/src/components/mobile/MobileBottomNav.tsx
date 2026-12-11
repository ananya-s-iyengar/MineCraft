import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  Gamepad2, 
  Bot, 
  User, 
  Swords, 
  BookOpen, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { sounds } from '../../services/soundService';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Hub', path: '/dashboard', icon: Home },
    { name: 'Universe', path: '/universe', icon: Compass },
    { name: 'Games', path: '/games', icon: Gamepad2, isCenter: true },
    { name: 'AI Tutor', path: '/companions', icon: Bot },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#070B1F]/95 backdrop-blur-2xl border-t border-cyan-500/25 px-2 py-1.5 select-none shadow-[0_-10px_25px_rgba(0,0,0,0.7)]">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(`${item.path}/`));

          if (item.isCenter) {
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => sounds.playWarp()}
                className="relative -top-3 flex flex-col items-center group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 p-0.5 shadow-glow-cyan flex items-center justify-center transition-transform group-active:scale-90">
                  <div className="w-full h-full bg-[#050510] rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-cyan-300 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <span className="text-[9px] font-cyber font-bold text-cyan-300 mt-0.5 uppercase tracking-wider">
                  {item.name}
                </span>
              </NavLink>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => sounds.playClick()}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-cyan-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]' : ''}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-glow-cyan" />
                )}
              </div>
              <span className="text-[9px] font-cyber tracking-wider uppercase">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
