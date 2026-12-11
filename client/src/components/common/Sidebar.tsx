import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Compass, 
  Globe2, 
  Gamepad2, 
  BookOpen, 
  Swords, 
  ShieldCheck, 
  GraduationCap, 
  Briefcase, 
  Trophy, 
  Users2, 
  ShoppingBag, 
  Sparkles, 
  BarChart3, 
  UserCheck, 
  Settings, 
  ShieldAlert,
  Bot,
  Layers,
  Wand2
} from 'lucide-react';
import { sounds } from '../../services/soundService';

interface SidebarProps {
  collapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed = false }) => {
  const sections = [
    {
      label: 'Main Universe',
      links: [
        { name: 'Command Center', path: '/dashboard', icon: Layers },
        { name: 'Galactic Map', path: '/universe', icon: Compass },
        { name: 'Academic Worlds', path: '/worlds', icon: Globe2 },
        { name: 'Playable Games', path: '/games', icon: Gamepad2 },
        { name: 'Story Campaign', path: '/story', icon: Sparkles },
        { name: 'Ranked 1v1 Arena', path: '/arena', icon: Swords },
      ]
    },
    {
      label: 'Academic Hub',
      links: [
        { name: 'Study Center', path: '/study', icon: BookOpen },
        { name: 'Exam Arena', path: '/exams', icon: GraduationCap },
        { name: 'Skill Matrix', path: '/skill-tree', icon: ShieldCheck },
        { name: 'Career Lab', path: '/career', icon: Briefcase },
        { name: 'AI Companions', path: '/companions', icon: Bot },
      ]
    },
    {
      label: 'Community & Assets',
      links: [
        { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
        { name: 'Guilds & Teams', path: '/guilds', icon: Users2 },
        { name: 'Creator Studio', path: '/creator-studio', icon: Wand2 },
        { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
        { name: 'Learning Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Admin Console', path: '/admin', icon: ShieldAlert },
      ]
    }
  ];

  return (
    <aside className={`bg-[#070B1F]/90 backdrop-blur-lg border-r border-cyan-500/15 flex flex-col shrink-0 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} min-h-[calc(100vh-4rem)] p-3 select-none`}>
      <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar">
        {sections.map((sec, idx) => (
          <div key={idx} className="space-y-1">
            {!collapsed && (
              <div className="px-3 text-[10px] font-cyber font-bold tracking-wider text-cyan-400/60 uppercase">
                {sec.label}
              </div>
            )}
            {sec.links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => sounds.playClick()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-gaming font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-950/80 to-blue-950/80 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`
                  }
                  title={collapsed ? link.name : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>{link.name}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
};
