import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Shield, Coins, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_ACHIEVEMENTS } from '../data/mockData';

export const ProfilePage: React.FC = () => {
  const { user } = useGame();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-8 relative z-10">
      
      {/* Profile Card */}
      <div className="p-8 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-white/10 text-center sm:text-left">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
            alt={user?.username}
            className="w-28 h-28 rounded-3xl object-cover border-2 border-cyan-400 shadow-glow-cyan"
          />

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-3xl font-cyber font-black text-white">{user?.username}</h1>
              <span className="text-[10px] font-cyber px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                {user?.rank}
              </span>
            </div>
            <p className="text-xs text-purple-300 font-semibold">{user?.title} • {user?.stream}</p>
            <p className="text-xs text-slate-400">Class: {user?.characterClass} • Companion: {user?.companionId}</p>

            <div className="flex items-center justify-center sm:justify-start gap-4 pt-2 text-xs font-cyber">
              <span className="text-amber-300">💰 {user?.nexCoins} Coins</span>
              <span className="text-pink-400">🔥 {user?.streakDays} Days Streak</span>
              <span className="text-cyan-400">⭐ Level {user?.level}</span>
            </div>
          </div>
        </div>

        {/* Unlocked Badges */}
        <div className="pt-6 space-y-4">
          <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>UNLOCKED TROPHIES & BADGES ({user?.unlockedAchievements.length || 0})</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {MOCK_ACHIEVEMENTS.filter(a => user?.unlockedAchievements.includes(a.id)).map(a => (
              <div key={a.id} className="p-3.5 rounded-2xl bg-[#050510] border border-cyan-500/20 text-xs text-slate-300 space-y-1">
                <div className="font-cyber font-bold text-cyan-300">{a.title}</div>
                <div className="text-[10px] text-slate-400">{a.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
