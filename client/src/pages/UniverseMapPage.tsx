import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Globe2, 
  ArrowRight, 
  ShieldAlert, 
  Gamepad2, 
  Compass, 
  Lock, 
  ExternalLink,
  Layers,
  Zap,
  Info
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_WORLDS } from '../data/mockData';
import { AcademicWorld } from '../types';
import { sounds } from '../services/soundService';

export const UniverseMapPage: React.FC = () => {
  const { user } = useGame();
  const navigate = useNavigate();
  const [selectedWorld, setSelectedWorld] = useState<AcademicWorld>(MOCK_WORLDS[0]);

  // Planet nodes coordinates on galactic canvas
  const planetPositions: Record<string, { x: number; y: number; size: number }> = {
    techverse: { x: 28, y: 35, size: 90 },
    'trade-empire': { x: 72, y: 30, size: 85 },
    'executive-city': { x: 38, y: 72, size: 80 },
    'data-realm': { x: 68, y: 70, size: 85 },
    biosphere: { x: 15, y: 55, size: 65 },
    sovereign: { x: 85, y: 52, size: 65 },
  };

  const handleSelect = (world: AcademicWorld) => {
    sounds.playClick();
    setSelectedWorld(world);
  };

  const handleWarp = (worldId: string) => {
    sounds.playWarp();
    navigate(`/worlds/${worldId}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 relative z-10">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <Compass className="w-3.5 h-3.5" /> GALACTIC NAVIGATION SYSTEM
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            INTERACTIVE UNIVERSE MAP
          </h1>
          <p className="text-xs text-slate-400">
            Select an academic sector to scan subject disciplines, initialize games, and complete story missions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/worlds"
            onClick={() => sounds.playClick()}
            className="px-4 py-2 rounded-lg bg-[#0B1026] hover:bg-[#121B42] text-xs font-cyber text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 transition-all"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>List View</span>
          </Link>
        </div>
      </div>

      {/* Main Galactic Map & Sector HUD View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Interactive Map Canvas */}
        <div className="lg:col-span-2 relative min-h-[500px] sm:min-h-[560px] rounded-3xl bg-[#030614]/90 border border-cyan-500/30 overflow-hidden shadow-2xl p-4 flex items-center justify-center">
          
          {/* Cybernetic grid & orbital rings */}
          <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
          
          {/* Central Cosmic Nexus Core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-cyan-500/20 animate-spin-slow pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-purple-500/15 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-cyan-500/10 pointer-events-none" />

          {/* Central Nexus Label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 border border-cyan-400 mx-auto flex items-center justify-center animate-pulse">
              <div className="w-3 h-3 bg-cyan-400 rounded-full" />
            </div>
            <span className="text-[10px] font-cyber text-cyan-400/80 tracking-widest block mt-1">
              NEXUS CORE
            </span>
          </div>

          {/* Planetary Nodes */}
          {MOCK_WORLDS.map((world) => {
            const pos = planetPositions[world.id] || { x: 50, y: 50, size: 70 };
            const isSelected = selectedWorld.id === world.id;
            const isUpcoming = world.status === 'upcoming';

            return (
              <motion.button
                key={world.id}
                onClick={() => handleSelect(world)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  top: `${pos.y}%`,
                  left: `${pos.x}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className={`absolute p-1 rounded-full transition-all group flex flex-col items-center ${
                  isSelected
                    ? 'ring-4 ring-cyan-400 shadow-glow-cyan z-20'
                    : 'hover:ring-2 hover:ring-white/40 z-10'
                }`}
              >
                {/* Planet Sphere */}
                <div
                  className="rounded-full overflow-hidden border-2 relative flex items-center justify-center shadow-2xl transition-transform"
                  style={{
                    width: `${pos.size}px`,
                    height: `${pos.size}px`,
                    borderColor: world.accentColor,
                  }}
                >
                  <img
                    src={world.banner}
                    alt={world.name}
                    className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110"
                  />
                  <div
                    className="absolute inset-0 mix-blend-overlay opacity-60"
                    style={{ backgroundColor: world.accentColor }}
                  />

                  {isUpcoming && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px]">
                      <Lock className="w-5 h-5 text-slate-400" />
                    </div>
                  )}
                </div>

                {/* Name Label */}
                <div
                  className={`mt-1.5 px-2.5 py-0.5 rounded-md font-cyber font-bold text-[10px] tracking-wider uppercase border transition-all ${
                    isSelected
                      ? 'bg-black text-white border-cyan-400 shadow-glow-cyan'
                      : 'bg-black/70 text-slate-300 border-slate-800 group-hover:border-slate-500'
                  }`}
                >
                  {world.name}
                </div>
              </motion.button>
            );
          })}

          {/* Compass Rose */}
          <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-black/60 border border-white/10 text-[10px] font-cyber text-slate-400">
            RADAR: ONLINE • SECTORS 6/6
          </div>
        </div>

        {/* Right Col: Selected Sector HUD Panel */}
        <div className="bg-[#0B1026]/90 border border-cyan-500/30 rounded-3xl p-6 flex flex-col justify-between shadow-2xl">
          
          <div className="space-y-4">
            {/* World Header */}
            <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={selectedWorld.banner}
                alt={selectedWorld.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span
                  className="text-[10px] font-cyber px-2.5 py-0.5 rounded-full border bg-black/70 backdrop-blur font-bold uppercase"
                  style={{ color: selectedWorld.accentColor, borderColor: selectedWorld.accentColor }}
                >
                  {selectedWorld.code}
                </span>
                <span className={`text-[10px] font-cyber px-2 py-0.5 rounded-full ${selectedWorld.status === 'active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-slate-900 text-slate-400 border border-slate-700'}`}>
                  {selectedWorld.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-cyber font-black text-white">{selectedWorld.name}</h2>
              <div className="text-xs font-semibold text-cyan-400">{selectedWorld.theme}</div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {selectedWorld.tagline}
              </p>
            </div>

            {/* Target Streams */}
            <div>
              <span className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider block mb-1.5">
                Target Academic Streams:
              </span>
              <div className="flex flex-wrap gap-1">
                {selectedWorld.targetStreams.map(st => (
                  <span key={st} className="text-[10px] font-cyber px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">
                    {st}
                  </span>
                ))}
              </div>
            </div>

            {/* Subjects Overview */}
            <div>
              <span className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider block mb-1.5">
                Featured Curriculum ({selectedWorld.subjects.length} Subjects):
              </span>
              <div className="space-y-1">
                {selectedWorld.subjects.slice(0, 3).map(sub => (
                  <div key={sub.id} className="p-2 rounded-lg bg-[#050510] border border-white/5 flex items-center justify-between text-xs">
                    <span className="text-slate-200">{sub.name}</span>
                    <span className="text-[10px] text-slate-400">{sub.topicsCount} Topics</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Playable Games in World */}
            <div>
              <span className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider block mb-1.5">
                Playable Games ({selectedWorld.games.length}):
              </span>
              <div className="grid grid-cols-2 gap-2">
                {selectedWorld.games.map(g => (
                  <Link
                    key={g.id}
                    to={g.route}
                    onClick={() => sounds.playClick()}
                    className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-cyan-300 transition-colors truncate"
                  >
                    🎮 {g.title}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Action Button */}
          <div className="pt-6 border-t border-white/10 mt-6">
            {selectedWorld.status === 'active' ? (
              <button
                onClick={() => handleWarp(selectedWorld.id)}
                className="w-full py-3.5 rounded-xl font-cyber font-black text-xs uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-purple-600 hover:from-cyan-300 hover:to-purple-500 text-black shadow-glow-cyan flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <span>Warp to {selectedWorld.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled
                className="w-full py-3 rounded-xl font-cyber text-xs uppercase font-bold bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
              >
                Sector In Construction (Phase 4)
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
