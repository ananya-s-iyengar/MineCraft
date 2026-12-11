import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe2, ArrowRight, Lock, BookOpen, Gamepad2, Shield, Sparkles } from 'lucide-react';
import { MOCK_WORLDS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const WorldsPage: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
          <Globe2 className="w-3.5 h-3.5" /> ACADEMIC SECTORS DIRECTORY
        </div>
        <h1 className="text-3xl font-heading font-black text-white tracking-tight uppercase">
          ACADEMIC BIOMES & REALMS OF MINECRAFT <span className="text-emerald-400">EDU</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
          Explore the specialized academic biomes across the metaverse. Each realm offers college curricula, interactive coding sandboxes, business simulations, and story campaigns.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WORLDS.map((world) => {
          const isUpcoming = world.status === 'upcoming';
          return (
            <motion.div
              key={world.id}
              whileHover={{ y: -6 }}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-all shadow-xl relative overflow-hidden ${
                isUpcoming
                  ? 'bg-[#070B1F]/60 border-slate-800 opacity-80'
                  : 'bg-[#0B1026]/90 border-slate-800 hover:border-cyan-400/80'
              }`}
            >
              <div>
                {/* Banner */}
                <div className="relative h-44 rounded-xl overflow-hidden mb-4 border border-white/10">
                  <img
                    src={world.banner}
                    alt={world.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className="text-[10px] font-cyber px-2.5 py-0.5 rounded-full border bg-black/70 backdrop-blur font-bold uppercase"
                      style={{ color: world.accentColor, borderColor: world.accentColor }}
                    >
                      {world.code}
                    </span>
                    <span className={`text-[10px] font-cyber px-2 py-0.5 rounded-full ${world.status === 'active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-slate-900 text-slate-400 border border-slate-700'}`}>
                      {world.status.toUpperCase()}
                    </span>
                  </div>

                  {isUpcoming && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center gap-2 text-slate-300 font-cyber text-xs">
                      <Lock className="w-4 h-4" /> Expansion World (Phase 4)
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-cyber font-black text-white">{world.name}</h2>
                  <div className="text-xs font-semibold text-cyan-400">{world.theme}</div>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{world.tagline}</p>
                </div>

                {/* Target Streams */}
                <div className="mt-3">
                  <div className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider mb-1">
                    Target Streams:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {world.targetStreams.map(st => (
                      <span key={st} className="text-[10px] px-2 py-0.5 rounded bg-[#050510] text-slate-300 border border-white/5">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{world.subjects.length} Subjects</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Gamepad2 className="w-3.5 h-3.5 text-purple-400" />
                    <span>{world.games.length} Playable Games</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 mt-4 border-t border-white/5">
                {world.status === 'active' ? (
                  <Link
                    to={`/worlds/${world.id}`}
                    onClick={() => sounds.playWarp()}
                    className="w-full py-2.5 rounded-lg font-cyber text-xs uppercase font-bold text-center block bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black shadow-glow-cyan transition-all"
                  >
                    Warp to Sector &rarr;
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full py-2 rounded-lg font-cyber text-xs uppercase font-bold text-center block bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                  >
                    Under Construction
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
