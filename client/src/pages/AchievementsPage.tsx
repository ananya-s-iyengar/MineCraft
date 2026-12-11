import React from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles, CheckCircle, Lock, Trophy, Coins, Zap } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_ACHIEVEMENTS } from '../data/mockData';

export const AchievementsPage: React.FC = () => {
  const { user } = useGame();

  const unlockedCount = user?.unlockedAchievements.length || 0;
  const totalCount = MOCK_ACHIEVEMENTS.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-400 text-xs font-cyber">
            <Award className="w-3.5 h-3.5" /> METAVERSE TROPHY ROOM
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            ACADEMIC ACHIEVEMENTS
          </h1>
          <p className="text-xs text-slate-400">
            {unlockedCount} of {totalCount} Trophies Unlocked ({progressPercent}%)
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-64 space-y-1.5">
          <div className="flex justify-between text-xs font-cyber text-slate-400">
            <span>Overall Completion</span>
            <span className="text-purple-400 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grid of 20 Achievements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MOCK_ACHIEVEMENTS.map((ach) => {
          const isUnlocked = user?.unlockedAchievements.includes(ach.id);

          return (
            <motion.div
              key={ach.id}
              whileHover={{ y: -4 }}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between shadow-xl relative overflow-hidden ${
                isUnlocked
                  ? 'bg-[#0E1538] border-purple-500/60 shadow-glow-purple'
                  : 'bg-[#0B1026]/70 border-slate-800 opacity-60'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                    isUnlocked ? 'bg-purple-950 border-purple-400 text-purple-300' : 'bg-slate-900 border-slate-700 text-slate-500'
                  }`}>
                    <Trophy className="w-6 h-6" />
                  </div>

                  {isUnlocked ? (
                    <span className="text-[10px] font-cyber px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> UNLOCKED
                    </span>
                  ) : (
                    <span className="text-[10px] font-cyber px-2 py-0.5 rounded-full bg-slate-900 text-slate-500 border border-slate-700 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> LOCKED
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-cyber font-bold text-sm text-white">{ach.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug">{ach.description}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 mt-4 flex items-center justify-between text-[10px] font-cyber">
                <span className="text-slate-400">{ach.category}</span>
                <span className="text-amber-300 font-bold">+{ach.rewardCoins} Coins • +{ach.rewardXp} XP</span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
