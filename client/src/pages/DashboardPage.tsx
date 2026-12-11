import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Gamepad2, 
  BookOpen, 
  Swords, 
  Flame, 
  Coins, 
  Award, 
  Bot, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle, 
  Play, 
  ShieldCheck, 
  Globe2,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_WORLDS, MOCK_ACHIEVEMENTS, MOCK_COMPANIONS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const DashboardPage: React.FC = () => {
  const { user } = useGame();

  const xpPercent = user ? Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100)) : 0;
  const companion = MOCK_COMPANIONS.find(c => c.id === user?.companionId) || MOCK_COMPANIONS[0];

  const dailyQuests = [
    { id: 'q1', title: 'Solve 1 Code Combat RPG Challenge', reward: '+150 XP • +50 Coins', progress: 1, total: 1, completed: true },
    { id: 'q2', title: 'Audit 1 Suspect Balance Sheet in Trade Empire', reward: '+180 XP • +60 Coins', progress: 1, total: 1, completed: true },
    { id: 'q3', title: 'Win 1 Match in the Ranked Academic Arena', reward: '+200 XP • +80 Coins', progress: 0, total: 1, completed: false },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* 1. PLAYER HERO COMMAND PROFILE CARD */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#0E1538] via-[#121B42] to-[#070B1F] border border-cyan-500/30 p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Avatar & Identifiers */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
                alt={user?.username}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-cyan-400 shadow-glow-cyan"
              />
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-cyan-400 text-black font-cyber font-extrabold text-[10px]">
                LVL {user?.level || 4}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-heading font-black text-white">{user?.username || 'AlexCrafts'}</h1>
                <span className="text-[10px] font-cyber font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-glow-emerald">
                  {user?.rank || 'Gold'}
                </span>
              </div>
              <p className="text-xs text-emerald-300 font-semibold">{user?.title || 'Master Architect • Speedrunner'} • {user?.stream || 'BTech'}</p>
              
              {/* Streak & Coins */}
              <div className="flex items-center gap-4 pt-1 text-xs">
                <span className="flex items-center gap-1 text-pink-400 font-cyber font-bold">
                  <Flame className="w-3.5 h-3.5 fill-pink-400" /> {user?.streakDays || 5} Day Streak 🔥
                </span>
                <span className="flex items-center gap-1 text-emerald-300 font-cyber font-bold">
                  <span className="text-xs">💎</span> {user?.nexCoins || 1250} Edu Emeralds
                </span>
              </div>
            </div>
          </div>

          {/* Level Progress Meter & Quick Actions */}
          <div className="space-y-3 min-w-[280px]">
            <div className="flex items-center justify-between text-xs font-cyber">
              <span className="text-slate-300 font-bold">XP PROGRESSION</span>
              <span className="text-cyan-400">{user?.xp || 1450} / {user?.xpToNextLevel || 2000} XP ({xpPercent}%)</span>
            </div>

            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-500 rounded-full shadow-glow-cyan"
                style={{ width: `${xpPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Link
                to="/games/code-combat"
                onClick={() => sounds.playWarp()}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-cyber font-bold text-xs uppercase text-center shadow-glow-cyan transition-all"
              >
                Continue Learning &rarr;
              </Link>
              <Link
                to="/study"
                onClick={() => sounds.playClick()}
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-cyber text-slate-200 hover:border-cyan-400 transition-all"
              >
                Study Centre
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* 2. STATS & DAILY MISSIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Daily Quests & Sector Quick Launcher */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Daily Quests Card */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-cyber font-bold text-sm text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>DAILY ACADEMIC MISSIONS</span>
              </h3>
              <span className="text-[10px] font-cyber text-slate-400">Resets in 14h 22m</span>
            </div>

            <div className="space-y-2.5">
              {dailyQuests.map((q) => (
                <div
                  key={q.id}
                  className="p-3.5 rounded-xl bg-[#050510] border border-white/5 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="font-cyber font-bold text-xs text-slate-200 flex items-center gap-2">
                      {q.completed ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-600 inline-block shrink-0" />
                      )}
                      <span>{q.title}</span>
                    </div>
                    <div className="text-[10px] text-amber-300 font-cyber pl-6">{q.reward}</div>
                  </div>

                  <span className={`text-[10px] font-cyber px-2.5 py-0.5 rounded-full ${q.completed ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-slate-900 text-slate-400 border border-slate-700'}`}>
                    {q.completed ? 'COMPLETED' : `${q.progress}/${q.total}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Worlds Launch Strip */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-cyber font-bold text-sm text-white flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-purple-400" />
                <span>ACADEMIC SECTOR ACCESS</span>
              </h3>
              <Link to="/worlds" className="text-xs text-cyan-400 hover:underline">View All</Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MOCK_WORLDS.slice(0, 4).map((world) => (
                <Link
                  key={world.id}
                  to={`/worlds/${world.id}`}
                  onClick={() => sounds.playClick()}
                  className="p-3 rounded-xl bg-[#050510] border border-white/5 hover:border-cyan-400 transition-all text-center group"
                >
                  <div className="font-cyber font-bold text-xs text-white group-hover:text-cyan-400">{world.name}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{world.subjects.length} Subjects</div>
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: AI Companion & Quick Arena */}
        <div className="space-y-6">
          
          {/* AI Companion Active Status */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <img
                src={companion.avatar}
                alt={companion.name}
                className="w-12 h-12 rounded-full object-cover border-2"
                style={{ borderColor: companion.color }}
              />
              <div>
                <h4 className="font-cyber font-bold text-sm text-white">{companion.name}</h4>
                <div className="text-xs font-semibold" style={{ color: companion.color }}>{companion.specialisation}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#050510] border border-white/5 text-xs text-slate-300 italic leading-relaxed">
              "{companion.greeting}"
            </div>

            <Link
              to="/companions"
              onClick={() => sounds.playClick()}
              className="w-full py-2.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 font-cyber font-bold text-xs uppercase text-center block transition-colors"
            >
              Open AI Study Sanctuary &rarr;
            </Link>
          </div>

          {/* Quick Ranked Match Trigger */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 to-blue-950/60 border border-purple-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-cyber font-bold text-sm text-white flex items-center gap-2">
                <Swords className="w-4 h-4 text-purple-400" />
                <span>RANKED ARENA</span>
              </h4>
              <span className="text-[10px] font-cyber text-purple-300">SEASON 1</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Test your subject knowledge in real-time 1v1 rapid-fire academic battles.
            </p>
            <Link
              to="/arena"
              onClick={() => sounds.playWarp()}
              className="w-full py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-cyber font-bold text-xs uppercase text-center block shadow-glow-purple transition-all"
            >
              Enter Ranked Queue
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};
