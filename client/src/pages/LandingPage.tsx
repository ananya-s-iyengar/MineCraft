import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_CHARACTERS, MOCK_WORLDS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const LandingPage: React.FC = () => {
  const { user, loginDemo } = useGame();
  const navigate = useNavigate();
  const [selectedHeroIdx, setSelectedHeroIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'play' | 'heroes' | 'arcade' | 'worlds'>('play');
  const [splashText, setSplashText] = useState('Now with 8 Playable Games!');
  const [hotbarSlot, setHotbarSlot] = useState(0);

  const splashes = [
    "Learn. Build. Craft. Slay!",
    "100% Browser Playable!",
    "No Boring Lectures!",
    "Slay Your Exams with Zero Ls!",
    "Redstone Logic Certified!",
    "Collect All Emeralds!",
    "5 Socratic AI Mentors Online!",
    "Big Brain Energy Only!"
  ];

  useEffect(() => {
    const randomSplash = splashes[Math.floor(Math.random() * splashes.length)];
    setSplashText(randomSplash);
  }, []);

  const selectedHero = MOCK_CHARACTERS[selectedHeroIdx];

  const quickHotbar = [
    { slot: 1, icon: '⚔️', label: 'Code Combat', route: '/games/code-combat' },
    { slot: 2, icon: '🗝️', label: 'SQL Escape', route: '/games/sql-escape' },
    { slot: 3, icon: '🛡️', label: 'Cyber SOC', route: '/games/cyber-defence' },
    { slot: 4, icon: '📈', label: 'Startup Tycoon', route: '/games/startup-tycoon' },
    { slot: 5, icon: '🔍', label: 'Accounting', route: '/games/accounting-detective' },
    { slot: 6, icon: '🧠', label: 'AI Mentors', route: '/companions' },
    { slot: 7, icon: '🗺️', label: 'Realms', route: '/universe' },
    { slot: 8, icon: '🏆', label: '1v1 Arena', route: '/arena' },
    { slot: 9, icon: '💎', label: 'Market', route: '/marketplace' },
  ];

  const featuredGames = [
    {
      id: 'code-combat',
      title: 'CODE COMBAT',
      type: 'RPG BOSS BATTLE',
      icon: '⚔️',
      color: 'from-emerald-500 to-teal-600',
      border: 'border-emerald-400',
      reward: '+300 XP • +120 💎',
      route: '/games/code-combat',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
      desc: 'Strike bosses by solving real Python & JS coding puzzles.'
    },
    {
      id: 'sql-escape',
      title: 'SQL ESCAPE ROOM',
      type: 'SECURITY VAULT',
      icon: '🗝️',
      color: 'from-purple-500 to-pink-600',
      border: 'border-purple-400',
      reward: '+280 XP • +110 💎',
      route: '/games/sql-escape',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80',
      desc: 'Crack open security vaults with live relational SQL queries.'
    },
    {
      id: 'cyber-defence',
      title: 'CYBER DEFENCE SOC',
      type: 'THREAT RADAR',
      icon: '🛡️',
      color: 'from-cyan-500 to-blue-600',
      border: 'border-cyan-400',
      reward: '+350 XP • +150 💎',
      route: '/games/cyber-defence',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
      desc: 'Triage live malware intrusions and configure firewalls.'
    },
    {
      id: 'startup-tycoon',
      title: 'STARTUP TYCOON',
      type: 'BUSINESS SIM',
      icon: '🚀',
      color: 'from-amber-500 to-orange-600',
      border: 'border-amber-400',
      reward: '+360 XP • +160 💎',
      route: '/games/startup-tycoon',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
      desc: 'Build a $1M tech unicorn, hire engineers, and win market share.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10 font-sans select-none">
      
      {/* 1. TOP IN-GAME HUD BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#070B1F]/90 border border-emerald-500/30 backdrop-blur-xl shadow-2xl">
        
        {/* Left: Hearts & Hunger */}
        <div className="flex items-center gap-4">
          {/* Health Hearts */}
          <div className="flex items-center gap-1" title="Player Health (100/100)">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-red-500 text-sm animate-pulse">❤️</span>
            ))}
          </div>

          {/* Stamina / Mana */}
          <div className="flex items-center gap-1" title="Mana / Energy (100%)">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-cyan-400 text-xs">⚡</span>
            ))}
          </div>
        </div>

        {/* Center: XP Level Orb & Telemetry */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-300 font-cyber font-black text-xs shadow-glow-emerald flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LVL {user?.level || 64}</span>
          </div>
          <div className="text-[10px] font-cyber text-slate-400 hidden sm:block">
            PING: 14ms • 60 FPS • SERVER ONLINE
          </div>
        </div>

        {/* Right: Emeralds & Quick Profile */}
        <div className="flex items-center gap-3">
          <Link
            to="/marketplace"
            onClick={() => sounds.playClick()}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-cyber font-black text-xs hover:scale-105 transition-all shadow-glow-emerald"
          >
            <span>💎</span>
            <span>{user?.nexCoins || 2450}</span>
          </Link>

          <button
            onClick={() => {
              sounds.playClick();
              loginDemo('BTech');
            }}
            className="px-3 py-1 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-cyber font-black text-xs uppercase shadow-glow-cyan active:scale-95 transition-all"
          >
            {user ? 'Profile ⚡' : 'Guest Pass 🎮'}
          </button>
        </div>
      </div>

      {/* 2. MAIN GAME TITLE SCREEN & LOGO */}
      <div className="text-center space-y-4 pt-2 relative">
        
        {/* Giant Minecraft Style Voxel Logo */}
        <div className="relative inline-block">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-heading font-black tracking-tighter uppercase drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]"
          >
            <span className="bg-gradient-to-b from-[#A7F3D0] via-[#10B981] to-[#047857] bg-clip-text text-transparent">
              MINECRAFT
            </span>
            {' '}
            <span className="bg-gradient-to-b from-[#67E8F9] via-[#00F0FF] to-[#0284C7] bg-clip-text text-transparent">
              EDU
            </span>
          </motion.div>

          {/* Minecraft Yellow Animated Splash Text */}
          <motion.div
            initial={{ rotate: -12, scale: 0.8 }}
            animate={{ rotate: -8, scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute -bottom-4 right-0 sm:right-6 bg-gradient-to-r from-amber-300 to-yellow-400 text-black px-3 py-1 rounded-lg font-cyber font-black text-xs sm:text-sm tracking-wide uppercase shadow-[0_4px_15px_rgba(255,215,0,0.6)] border-2 border-black"
          >
            {splashText}
          </motion.div>
        </div>

        {/* Game Mode Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {[
            { id: 'play', label: '▶ START GAME', icon: '🎮' },
            { id: 'arcade', label: '⚔️ ARCADE (8 GAMES)', icon: '🕹️' },
            { id: 'heroes', label: '🛡️ HERO MATRIX', icon: '🧙' },
            { id: 'worlds', label: '🗺️ REALMS', icon: '🌐' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2.5 rounded-2xl font-cyber font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 border active:scale-95 ${
                activeTab === tab.id
                  ? 'bg-emerald-500 text-black border-emerald-400 shadow-glow-emerald scale-105'
                  : 'bg-[#0B1026]/80 text-slate-300 border-white/10 hover:border-emerald-500/40 hover:text-white'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE GAMEPLAY CENTER DISPLAY */}
      <div className="flex-1">
        
        {/* TAB 1: MAIN GAME MENU BUTTONS */}
        {activeTab === 'play' && (
          <div className="max-w-2xl mx-auto space-y-3.5">
            {[
              {
                title: 'SINGLEPLAYER: STORY QUESTS',
                subtitle: 'Neutralize the Null Order across subject biomes',
                route: '/story',
                icon: '📜',
                color: 'hover:border-purple-400 hover:bg-purple-950/40'
              },
              {
                title: 'RANKED 1V1 ACADEMIC ARENA',
                subtitle: 'Challenge speedrunners in live subject duels',
                route: '/arena',
                icon: '⚔️',
                color: 'hover:border-red-400 hover:bg-red-950/40'
              },
              {
                title: 'PLAYABLE MINI-GAMES (8 MODES)',
                subtitle: 'Code Combat, SQL Escape, Cyber Defence SOC, Tycoon',
                route: '/games',
                icon: '🎮',
                color: 'hover:border-emerald-400 hover:bg-emerald-950/40'
              },
              {
                title: 'ACADEMIC BIOMES & UNIVERSE MAP',
                subtitle: 'Techverse, Trade Empire, Executive City, Data Realm',
                route: '/universe',
                icon: '🗺️',
                color: 'hover:border-cyan-400 hover:bg-cyan-950/40'
              },
              {
                title: 'AI COMPANIONS & TUTOR SANCTUARY',
                subtitle: 'Socratic dialogue with Kael, Lyra, Axel, Seraphina & Riven',
                route: '/companions',
                icon: '🤖',
                color: 'hover:border-pink-400 hover:bg-pink-950/40'
              }
            ].map((btn, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  sounds.playWarp();
                  navigate(btn.route);
                }}
                className={`w-full p-4 sm:p-5 rounded-2xl bg-[#0B1026]/90 border border-slate-800 text-left transition-all shadow-xl flex items-center justify-between group ${btn.color}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl sm:text-3xl p-2 rounded-xl bg-black/40 border border-white/5 group-hover:scale-110 transition-transform">
                    {btn.icon}
                  </span>
                  <div>
                    <h3 className="font-heading font-black text-base sm:text-lg text-white group-hover:text-emerald-400 transition-colors">
                      {btn.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {btn.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-cyber font-bold text-slate-300 group-hover:bg-emerald-400 group-hover:text-black group-hover:border-emerald-400 transition-all flex items-center gap-1">
                  <span>PLAY</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* TAB 2: ARCADE CARTRIDGES */}
        {activeTab === 'arcade' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredGames.map((game) => (
              <motion.div
                key={game.id}
                whileHover={{ y: -6 }}
                className={`rounded-3xl bg-[#0B1026]/90 border ${game.border} p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden group`}
              >
                <div className="space-y-3">
                  <div className="relative h-36 rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <span className="absolute top-2.5 left-2.5 text-lg p-1.5 rounded-lg bg-black/70 backdrop-blur">
                      {game.icon}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/80 text-emerald-300 font-cyber font-bold text-[10px] border border-emerald-400">
                      {game.reward}
                    </span>
                  </div>

                  <div>
                    <div className="text-[10px] font-cyber text-slate-400 uppercase font-bold tracking-wider">{game.type}</div>
                    <h3 className="font-heading font-black text-lg text-white group-hover:text-emerald-400 transition-colors">{game.title}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{game.desc}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sounds.playWarp();
                    navigate(game.route);
                  }}
                  className={`mt-4 w-full py-3 rounded-xl font-cyber text-xs uppercase font-black text-black bg-gradient-to-r ${game.color} hover:opacity-95 shadow-lg active:scale-95 transition-all flex items-center justify-center gap-1.5`}
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>START GAME</span>
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {/* TAB 3: HERO ROSTER SELECTOR */}
        {activeTab === 'heroes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            
            {/* Left: Hero Select Buttons */}
            <div className="space-y-2">
              <div className="text-xs font-cyber text-slate-400 uppercase font-bold">Select Your Champion:</div>
              {MOCK_CHARACTERS.map((hero, idx) => (
                <button
                  key={hero.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedHeroIdx(idx);
                  }}
                  className={`w-full p-3 rounded-2xl text-left border transition-all flex items-center gap-3 ${
                    selectedHeroIdx === idx
                      ? 'bg-emerald-950/80 border-emerald-400 shadow-glow-emerald'
                      : 'bg-[#0B1026]/70 border-white/5 hover:border-white/20'
                  }`}
                >
                  <img src={hero.avatar} alt={hero.name} className="w-10 h-10 rounded-xl object-cover border" style={{ borderColor: hero.primaryColor }} />
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-black text-sm text-white truncate">{hero.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{hero.specialisation}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Center: Selected Hero Spotlight Card */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0B1026]/95 border border-emerald-500/40 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row gap-6 items-center">
              <div className="relative w-44 h-56 rounded-2xl overflow-hidden border-2 shadow-2xl shrink-0" style={{ borderColor: selectedHero.primaryColor }}>
                <img src={selectedHero.avatar} alt={selectedHero.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-cyber px-2 py-0.5 rounded bg-black/80 font-bold" style={{ color: selectedHero.primaryColor }}>
                  CLASS: {selectedHero.id.toUpperCase()}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                <div>
                  <h3 className="font-heading font-black text-2xl text-white">{selectedHero.name}</h3>
                  <div className="text-xs font-bold" style={{ color: selectedHero.primaryColor }}>{selectedHero.specialisation}</div>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedHero.lore}</p>
                </div>

                {/* Abilities */}
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <div className="text-[10px] font-cyber text-slate-400 uppercase font-bold">Special Abilities:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {selectedHero.skills.map((s, i) => (
                      <div key={i} className="p-2 rounded-xl bg-black/40 border border-white/5 text-[11px]">
                        <span className="font-bold text-emerald-400 block truncate">{s.name}</span>
                        <span className="text-[9px] text-slate-400">{s.type}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    onClick={() => {
                      sounds.playLevelUp();
                      navigate('/characters');
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-cyber font-black text-xs uppercase shadow-glow-emerald text-center"
                  >
                    Equip Hero 🛡️
                  </button>
                  <button
                    onClick={() => {
                      sounds.playWarp();
                      navigate('/skill-tree');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-cyber text-slate-200 hover:text-white text-center"
                  >
                    Skill Matrix Tree
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: REALMS / BIOMES */}
        {activeTab === 'worlds' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_WORLDS.slice(0, 4).map((world) => (
              <motion.div
                key={world.id}
                whileHover={{ scale: 1.03 }}
                onClick={() => {
                  sounds.playWarp();
                  navigate(`/worlds/${world.id}`);
                }}
                className="p-5 rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-emerald-400 transition-all cursor-pointer shadow-xl relative overflow-hidden group"
              >
                <div className="relative h-32 rounded-2xl overflow-hidden mb-3 border border-white/10">
                  <img src={world.banner} alt={world.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 text-[10px] font-cyber px-2 py-0.5 rounded-full bg-black/70 font-bold" style={{ color: world.accentColor }}>
                    {world.code}
                  </span>
                </div>
                <h3 className="font-heading font-black text-lg text-white group-hover:text-emerald-400 transition-colors">{world.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{world.tagline}</p>
                <div className="mt-3 text-[11px] font-cyber font-bold text-emerald-400 flex items-center gap-1">
                  <span>ENTER REALM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* 4. FLOATING MINECRAFT INVENTORY HOTBAR DOCK */}
      <div className="pt-4 flex flex-col items-center justify-center gap-2">
        <div className="text-[10px] font-cyber text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <span>🎒 INVENTORY HOTBAR</span>
          <span className="text-slate-600">•</span>
          <span className="text-emerald-400 font-bold">CLICK SLOT TO EQUIP & PLAY</span>
        </div>

        {/* Pixel Hotbar Frame */}
        <div className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2 rounded-2xl bg-[#0B1026]/95 border-2 border-slate-700 shadow-[0_0_35px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-x-auto max-w-full no-scrollbar">
          {quickHotbar.map((slot, idx) => (
            <button
              key={slot.slot}
              onClick={() => {
                sounds.playClick();
                setHotbarSlot(idx);
                navigate(slot.route);
              }}
              className={`w-11 h-11 sm:w-13 sm:h-13 rounded-xl flex flex-col items-center justify-center border-2 transition-all relative group shrink-0 ${
                hotbarSlot === idx
                  ? 'bg-emerald-950/80 border-emerald-400 shadow-glow-emerald scale-110 -translate-y-1'
                  : 'bg-[#050510] border-slate-800 hover:border-slate-600 hover:bg-slate-900'
              }`}
              title={slot.label}
            >
              <span className="text-base sm:text-xl group-hover:scale-125 transition-transform">{slot.icon}</span>
              <span className="absolute -top-2 -left-1 text-[8px] font-cyber font-bold text-slate-400 bg-black/80 px-1 rounded">
                {slot.slot}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
