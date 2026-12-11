import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Terminal, BookOpen, Heart, Cpu, Globe2 } from 'lucide-react';
import { sounds } from '../../services/soundService';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#03030A] border-t border-cyan-500/20 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-auto z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand / Lore */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-md p-0.5 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-black" />
            </div>
            <span className="font-heading font-black text-base text-white tracking-tight flex items-center gap-1.5">
              MINECRAFT <span className="px-1.5 py-0.2 text-[9px] font-cyber uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">EDU</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            The ultimate AI-powered educational gaming metaverse. Speedrun your degree, build big-brain projects, and conquer your exams with zero Ls.
          </p>
          <div className="text-[11px] font-cyber text-emerald-400 font-bold">
            Learn • Build • Craft • Slay 🔥
          </div>
        </div>

        {/* Academic Worlds */}
        <div className="space-y-2">
          <div className="font-cyber font-bold text-xs text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-cyan-400" /> Academic Worlds
          </div>
          <ul className="text-xs space-y-1.5">
            <li><Link to="/worlds/techverse" onClick={() => sounds.playClick()} className="hover:text-cyan-400 transition-colors">Techverse (CS & Cyber)</Link></li>
            <li><Link to="/worlds/trade-empire" onClick={() => sounds.playClick()} className="hover:text-cyan-400 transition-colors">Trade Empire (Finance & Commerce)</Link></li>
            <li><Link to="/worlds/executive-city" onClick={() => sounds.playClick()} className="hover:text-cyan-400 transition-colors">Executive City (BBA & MBA)</Link></li>
            <li><Link to="/worlds/data-realm" onClick={() => sounds.playClick()} className="hover:text-cyan-400 transition-colors">Data Realm (AI & Analytics)</Link></li>
            <li><Link to="/worlds" onClick={() => sounds.playClick()} className="text-slate-500 hover:text-slate-400">Biosphere & Sovereign (Upcoming)</Link></li>
          </ul>
        </div>

        {/* Playable Games */}
        <div className="space-y-2">
          <div className="font-cyber font-bold text-xs text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-purple-400" /> Playable Mini-Games
          </div>
          <ul className="text-xs space-y-1.5">
            <li><Link to="/games/code-combat" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">Code Combat (Python/JS RPG)</Link></li>
            <li><Link to="/games/sql-escape" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">SQL Escape Room</Link></li>
            <li><Link to="/games/accounting-detective" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">Accounting Detective</Link></li>
            <li><Link to="/games/startup-tycoon" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">Startup Tycoon</Link></li>
            <li><Link to="/games/cyber-defence" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">Cyber Defence SOC Simulator</Link></li>
            <li><Link to="/games/algorithm-arena" onClick={() => sounds.playClick()} className="hover:text-purple-400 transition-colors">Algorithm Arena</Link></li>
          </ul>
        </div>

        {/* Security & System */}
        <div className="space-y-2">
          <div className="font-cyber font-bold text-xs text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" /> Platform Security
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            All code challenges, queries, and cybersecurity scenarios run in safe simulated client sandboxes. 100% free & open-source architecture.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-cyber text-emerald-400">Mainframe Status: Normal</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} MINECRAFT EDU METAVERSE. All rights reserved • Built for Gen-Z Builders.
        </div>
        <div className="flex items-center gap-4">
          <Link to="/universe" className="hover:text-slate-300">Galactic Map</Link>
          <Link to="/creator-studio" className="hover:text-slate-300">Creator Studio</Link>
          <Link to="/settings" className="hover:text-slate-300">System Preferences</Link>
          <Link to="/admin" className="hover:text-slate-300">Admin</Link>
        </div>
      </div>
    </footer>
  );
};
