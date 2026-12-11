import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Flame, Globe2, GraduationCap, Users2, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const LeaderboardPage: React.FC = () => {
  const { user } = useGame();
  const [tab, setTab] = useState<'global' | 'stream' | 'guilds'>('global');

  const leaderboardUsers = [
    { rank: 1, name: "AetherValkyrie", stream: "Cybersecurity", level: 28, xp: 24500, tier: "Mythic", avatar: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80" },
    { rank: 2, name: "BinaryProphet", stream: "BTech CS", level: 24, xp: 19800, tier: "Legend", avatar: "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80" },
    { rank: 3, name: "WallStreetOracle", stream: "BCom Finance", level: 21, xp: 17200, tier: "Legend", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80" },
    { rank: 4, name: "TensorArchitect", stream: "Data Science", level: 18, xp: 14500, tier: "Ascendant", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80" },
    { rank: 5, name: "QuantumScholar", stream: user?.stream || "BTech", level: user?.level || 4, xp: user?.xp || 1450, tier: user?.rank || "Silver", avatar: user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80", isCurrent: true },
    { rank: 6, name: "CyberRonin99", stream: "Cybersecurity", level: 12, xp: 8900, tier: "Diamond", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-400 text-xs font-cyber">
            <Trophy className="w-3.5 h-3.5" /> METAVERSE HALL OF FAME
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            GALACTIC LEADERBOARD
          </h1>
          <p className="text-xs text-slate-400">
            Top academic champions ranked by verified challenge accuracy, tournament wins, and knowledge mastery.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="p-1 rounded-xl bg-[#0B1026] border border-cyan-500/30 flex items-center">
          <button
            onClick={() => { sounds.playClick(); setTab('global'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${tab === 'global' ? 'bg-amber-400 text-black shadow-glow-gold' : 'text-slate-400 hover:text-white'}`}
          >
            Global Rankings
          </button>
          <button
            onClick={() => { sounds.playClick(); setTab('stream'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${tab === 'stream' ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'text-slate-400 hover:text-white'}`}
          >
            My Stream
          </button>
        </div>
      </div>

      {/* Leaderboard Table Card */}
      <div className="rounded-3xl bg-[#0B1026]/90 border border-amber-500/30 p-6 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#050510] text-amber-400 border-b border-white/10 font-cyber">
              <tr>
                <th className="p-3">Rank</th>
                <th className="p-3">Cadet Name</th>
                <th className="p-3">Academic Stream</th>
                <th className="p-3">Level</th>
                <th className="p-3">Rank Tier</th>
                <th className="p-3 text-right">Total XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leaderboardUsers.map((p) => (
                <tr
                  key={p.rank}
                  className={`transition-colors ${p.isCurrent ? 'bg-cyan-950/40 text-cyan-200 font-bold border-l-4 border-cyan-400' : 'hover:bg-white/5 text-slate-300'}`}
                >
                  <td className="p-3 font-cyber">
                    {p.rank === 1 ? '🥇 #1' : p.rank === 2 ? '🥈 #2' : p.rank === 3 ? '🥉 #3' : `#${p.rank}`}
                  </td>
                  <td className="p-3 flex items-center gap-3">
                    <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-lg object-cover border border-white/10" />
                    <span className="font-cyber font-bold text-white">{p.name} {p.isCurrent && '(You)'}</span>
                  </td>
                  <td className="p-3 text-slate-400">{p.stream}</td>
                  <td className="p-3 font-cyber text-purple-300">LVL {p.level}</td>
                  <td className="p-3">
                    <span className="text-[10px] font-cyber px-2 py-0.5 rounded bg-black/60 border border-white/10 text-cyan-300">
                      {p.tier}
                    </span>
                  </td>
                  <td className="p-3 text-right font-cyber font-bold text-amber-300">
                    {p.xp.toLocaleString()} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
