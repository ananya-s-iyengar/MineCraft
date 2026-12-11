import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Music, 
  Bot, 
  Coins, 
  Award, 
  User as UserIcon, 
  Menu, 
  X, 
  Compass, 
  Flame, 
  ShieldCheck,
  ChevronDown,
  LogOut,
  Settings,
  GraduationCap
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AICompanionDrawer } from './AICompanionDrawer';
import { sounds } from '../../services/soundService';

export const Navbar: React.FC = () => {
  const { 
    user, 
    logout, 
    isAudioMuted, 
    toggleAudioMute, 
    isBgmPlaying, 
    toggleBgm 
  } = useGame();

  const [isCompanionOpen, setIsCompanionOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Universe', path: '/universe' },
    { name: 'Worlds', path: '/worlds' },
    { name: 'Games', path: '/games' },
    { name: 'Story', path: '/story' },
    { name: 'Study', path: '/study' },
    { name: 'Arena', path: '/arena' },
    { name: 'Market', path: '/marketplace' },
  ];

  const getRankBadgeColor = (rank: string) => {
    switch (rank) {
      case 'Minecraft Legend':
      case 'Edu Overlord':
      case 'Nexora Elite':
        return 'bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 text-black font-black shadow-glow-emerald';
      case 'Mythic': return 'bg-purple-600 text-white font-bold';
      case 'Legend': return 'bg-red-500 text-white';
      case 'Ascendant': return 'bg-emerald-500 text-black font-bold';
      case 'Diamond': return 'bg-cyan-400 text-black font-bold';
      case 'Platinum': return 'bg-teal-400 text-black';
      case 'Gold': return 'bg-amber-400 text-black font-bold';
      case 'Silver': return 'bg-slate-300 text-black';
      case 'Bronze': return 'bg-amber-700 text-white';
      default: return 'bg-slate-600 text-slate-200';
    }
  };

  const xpPercentage = user ? Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100)) : 0;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#050510]/90 backdrop-blur-xl border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link
            to={user ? "/dashboard" : "/"}
            onClick={() => sounds.playClick()}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="relative w-9 h-9 flex items-center justify-center bg-gradient-to-br from-emerald-400 via-cyan-400 to-pink-500 rounded-xl p-0.5 shadow-glow-emerald transition-transform group-hover:scale-105 group-hover:rotate-3">
              <div className="w-full h-full bg-[#060714] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div>
              <div className="font-heading font-black text-lg tracking-tight bg-gradient-to-r from-emerald-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent flex items-center gap-1.5">
                MINECRAFT <span className="px-1.5 py-0.5 text-[9px] font-cyber font-black tracking-wider uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full">EDU</span>
              </div>
              <div className="text-[9px] font-cyber uppercase tracking-wider text-slate-400 -mt-0.5">
                Learn • Build • Slay
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || location.pathname.startsWith(`${link.path}/`);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => sounds.playClick()}
                  className={`px-3 py-1.5 rounded-md text-xs font-gaming font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/40 shadow-glow-cyan'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Player Stats & Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {user ? (
              <>
                {/* Academic Stream Pill */}
                <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0D1432] border border-cyan-500/30 text-xs">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="font-gaming font-semibold text-slate-200">{user.stream}</span>
                </div>

                {/* Level & XP Meter */}
                <div className="hidden sm:flex flex-col gap-0.5 w-28 sm:w-32 bg-[#0D1432] p-1.5 rounded-md border border-purple-500/30">
                  <div className="flex items-center justify-between text-[10px] font-cyber">
                    <span className="text-purple-400 font-bold">LVL {user.level}</span>
                    <span className="text-slate-400">{user.xp}/{user.xpToNextLevel}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500 rounded-full"
                      style={{ width: `${xpPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Coins Badge */}
                <Link
                  to="/marketplace"
                  onClick={() => sounds.playClick()}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/40 hover:border-emerald-400 transition-all shadow-glow-emerald"
                  title="Edu Emeralds Balance"
                >
                  <span className="text-xs">💎</span>
                  <span className="font-cyber font-black text-xs text-emerald-300">{user.nexCoins}</span>
                </Link>

                {/* Streak */}
                <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-[#240c15] border border-pink-500/30 text-xs">
                  <Flame className="w-3.5 h-3.5 text-pink-400" />
                  <span className="font-cyber font-bold text-pink-300 text-[11px]">{user.streakDays}d</span>
                </div>

                {/* AI Companion Summon Button */}
                <button
                  onClick={() => {
                    sounds.playWarp();
                    setIsCompanionOpen(true);
                  }}
                  className="relative p-2 rounded-lg bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-400 hover:border-cyan-300 text-cyan-300 transition-all shadow-glow-cyan"
                  title="Summon AI Companion Tutor"
                >
                  <Bot className="w-4 h-4 animate-bounce" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full ring-2 ring-[#050510]" />
                </button>

                {/* User Dropdown Trigger */}
                <div className="relative">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setIsUserMenuOpen(!isUserMenuOpen);
                    }}
                    className="flex items-center gap-2 p-1 rounded-lg bg-[#0D1432] border border-slate-700 hover:border-cyan-400 transition-all"
                  >
                    <img 
                      src={user.avatar} 
                      alt={user.username} 
                      className="w-7 h-7 rounded-md object-cover" 
                    />
                    <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:block" />
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-56 rounded-lg bg-[#0A102A] border border-cyan-500/30 shadow-2xl p-2 z-50 text-xs space-y-1"
                      onMouseLeave={() => setIsUserMenuOpen(false)}
                    >
                      <div className="p-2 border-b border-white/10">
                        <div className="font-cyber font-bold text-white truncate">{user.username}</div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`text-[10px] px-1.5 py-0.2 rounded font-cyber uppercase ${getRankBadgeColor(user.rank)}`}>
                            {user.rank}
                          </span>
                          <span className="text-[10px] text-slate-400">{user.title}</span>
                        </div>
                      </div>

                      <Link
                        to="/dashboard"
                        onClick={() => { sounds.playClick(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-2 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                      >
                        <UserIcon className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Command Dashboard</span>
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => { sounds.playClick(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-2 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                      >
                        <Award className="w-3.5 h-3.5 text-purple-400" />
                        <span>Profile & Verified Badges</span>
                      </Link>

                      <Link
                        to="/skill-tree"
                        onClick={() => { sounds.playClick(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-2 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Skill Matrix Tree</span>
                      </Link>

                      <Link
                        to="/settings"
                        onClick={() => { sounds.playClick(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-2 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                      >
                        <Settings className="w-3.5 h-3.5 text-slate-400" />
                        <span>Settings & LLM Key</span>
                      </Link>

                      <div className="border-t border-white/10 pt-1">
                        <button
                          onClick={() => { logout(); setIsUserMenuOpen(false); }}
                          className="w-full flex items-center gap-2 p-2 rounded hover:bg-red-950/40 text-red-400 hover:text-red-300"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Exit Metaverse</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  onClick={() => sounds.playClick()}
                  className="px-3 py-1.5 rounded-md text-xs font-cyber text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/onboarding"
                  onClick={() => sounds.playWarp()}
                  className="px-4 py-1.5 rounded-xl text-xs font-cyber font-black bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 text-black hover:opacity-90 transition-all shadow-glow-emerald"
                >
                  Enter Metaverse ⚡
                </Link>
              </div>
            )}

            {/* Audio Toggles */}
            <div className="flex items-center gap-1 border-l border-slate-800 pl-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  toggleAudioMute();
                }}
                className={`p-1.5 rounded-md transition-colors ${isAudioMuted ? 'text-red-400 bg-red-950/30' : 'text-slate-400 hover:text-cyan-400'}`}
                title={isAudioMuted ? 'Unmute Sound' : 'Mute Sound'}
              >
                {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  toggleBgm();
                }}
                className={`p-1.5 rounded-md transition-colors ${isBgmPlaying ? 'text-cyan-400 bg-cyan-950/40 animate-pulse' : 'text-slate-400 hover:text-slate-200'}`}
                title={isBgmPlaying ? 'Stop Ambient Music' : 'Start Ambient BGM'}
              >
                <Music className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                sounds.playClick();
                setIsMobileNavOpen(!isMobileNavOpen);
              }}
              className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileNavOpen && (
          <div className="lg:hidden bg-[#070B1F] border-b border-cyan-500/20 px-4 py-3 space-y-2">
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => {
                    sounds.playClick();
                    setIsMobileNavOpen(false);
                  }}
                  className="p-2 rounded bg-[#0D1432] text-xs font-gaming font-bold text-slate-200 hover:text-cyan-400 border border-slate-800"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                to="/characters"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Characters
              </Link>
              <Link
                to="/companions"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                AI Companions
              </Link>
              <Link
                to="/exams"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Exam Arena
              </Link>
              <Link
                to="/career"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Career Mode
              </Link>
              <Link
                to="/leaderboard"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Leaderboard
              </Link>
              <Link
                to="/guilds"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Guilds
              </Link>
              <Link
                to="/creator-studio"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Creator Studio
              </Link>
              <Link
                to="/analytics"
                onClick={() => setIsMobileNavOpen(false)}
                className="p-2 rounded bg-slate-900/60 text-slate-300"
              >
                Analytics
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* AI Companion Floating Drawer */}
      <AICompanionDrawer
        isOpen={isCompanionOpen}
        onClose={() => setIsCompanionOpen(false)}
      />
    </>
  );
};
