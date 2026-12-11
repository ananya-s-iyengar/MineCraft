import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users2, Shield, Flame, Plus, Sparkles, CheckCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const GuildsPage: React.FC = () => {
  const { addXp } = useGame();
  const [joinedGuild, setJoinedGuild] = useState<string | null>("Cyber Syndicate Alpha");

  const guilds = [
    {
      name: "Cyber Syndicate Alpha",
      tagline: "Elite white-hat forensics, cryptographic protocols & bug bounty champions.",
      members: 24,
      xp: 125000,
      badge: "Shield",
      color: "#00E5FF",
    },
    {
      name: "Quantum Quant Fund",
      tagline: "Algorithmic trading models, forensic financial audits & valuation titans.",
      members: 18,
      xp: 98000,
      badge: "TrendingUp",
      color: "#10B981",
    },
    {
      name: "Neural Nexus Guild",
      tagline: "Deep learning models, predictive intelligence & statistical research.",
      members: 31,
      xp: 142000,
      badge: "BrainCircuit",
      color: "#EC4899",
    }
  ];

  const handleJoin = (name: string) => {
    sounds.playLevelUp();
    setJoinedGuild(name);
    addXp(100, `Joined Guild ${name}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <Users2 className="w-3.5 h-3.5" /> ACADEMIC SYNDICATES & GUILDS
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            STUDY GUILDS & MULTIPLAYER TEAMS
          </h1>
          <p className="text-xs text-slate-400">
            Collaborate with students across technical, financial, and strategic disciplines for cross-stream team missions.
          </p>
        </div>

        <button
          onClick={() => { sounds.playClick(); alert("Guild Creation modal initiated."); }}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 text-black font-cyber font-bold text-xs uppercase shadow-glow-cyan flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Study Guild
        </button>
      </div>

      {/* Guilds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guilds.map((g) => {
          const isMember = joinedGuild === g.name;

          return (
            <div
              key={g.name}
              className={`p-6 rounded-3xl border transition-all flex flex-col justify-between shadow-2xl relative overflow-hidden ${
                isMember
                  ? 'bg-[#0E1538] border-cyan-400 shadow-glow-cyan'
                  : 'bg-[#0B1026]/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-black/60 border border-white/10" style={{ color: g.color }}>
                    <Shield className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-cyber text-slate-400 flex items-center gap-1">
                    <Users2 className="w-3.5 h-3.5 text-cyan-400" /> {g.members} Scholars
                  </span>
                </div>

                <div>
                  <h3 className="font-cyber font-bold text-xl text-white">{g.name}</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{g.tagline}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#050510] border border-white/5 flex justify-between text-xs font-cyber">
                  <span className="text-slate-400">Total Guild XP</span>
                  <span className="text-amber-300 font-bold">{g.xp.toLocaleString()} XP</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6">
                {isMember ? (
                  <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 font-cyber font-bold text-xs uppercase text-center flex items-center justify-center gap-1">
                    <CheckCircle className="w-4 h-4" /> ACTIVE GUILD MEMBER
                  </div>
                ) : (
                  <button
                    onClick={() => handleJoin(g.name)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 font-cyber font-bold text-xs uppercase text-center transition-colors"
                  >
                    Join Guild
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
