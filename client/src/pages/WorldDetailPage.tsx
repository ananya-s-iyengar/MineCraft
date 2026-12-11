import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe2, 
  ArrowLeft, 
  BookOpen, 
  Gamepad2, 
  Sparkles, 
  Play, 
  CheckCircle, 
  ShieldCheck, 
  Award,
  ChevronRight,
  Terminal,
  Cpu,
  Layers
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_WORLDS, MOCK_STORY_MISSIONS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const WorldDetailPage: React.FC = () => {
  const { worldId } = useParams<{ worldId: string }>();
  const navigate = useNavigate();
  const { user } = useGame();

  const world = MOCK_WORLDS.find(w => w.id === worldId) || MOCK_WORLDS[0];
  const missions = MOCK_STORY_MISSIONS.filter(m => m.worldId === world.id);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Back button */}
      <div>
        <Link
          to="/worlds"
          onClick={() => sounds.playClick()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-cyber text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Worlds Directory
        </Link>
      </div>

      {/* World Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl">
        <div className="h-64 sm:h-80 w-full relative">
          <img
            src={world.banner}
            alt={world.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-[#050510]/60 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-cyber px-3 py-1 rounded-full border bg-black/80 backdrop-blur font-bold uppercase"
                  style={{ color: world.accentColor, borderColor: world.accentColor }}
                >
                  {world.code}
                </span>
                <span className="text-xs font-cyber text-slate-300">{world.theme}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-cyber font-black text-white uppercase tracking-wider">
                {world.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {world.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/study"
                onClick={() => sounds.playClick()}
                className="px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-xs font-cyber text-slate-200 transition-all"
              >
                Study Syllabus Notes
              </Link>
              <Link
                to="/story"
                onClick={() => sounds.playWarp()}
                className="px-5 py-2.5 rounded-xl font-cyber font-black text-xs uppercase bg-gradient-to-r from-cyan-400 to-purple-600 text-black shadow-glow-cyan hover:scale-105 transition-all"
              >
                Launch Story Campaign
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Playable Games & Subjects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Playable Games Hub */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-cyber font-black text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-cyan-400" />
                <span>SECTOR COMBAT & MINI-GAMES</span>
              </h2>
              <p className="text-xs text-slate-400">
                Play interactive challenges designed to build deep practical mastery in this discipline.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {world.games.map((game) => {
              const isCompleted = user?.completedGames.includes(game.id);
              return (
                <div
                  key={game.id}
                  className="rounded-2xl bg-[#0B1026]/90 border border-slate-800 hover:border-cyan-400/60 p-4 flex flex-col justify-between transition-all group shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="relative h-36 rounded-xl overflow-hidden border border-white/10">
                      <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 right-2 flex items-center gap-1.5">
                        <span className="text-[10px] font-cyber px-2 py-0.5 rounded bg-black/80 text-amber-300 border border-amber-500/40">
                          +{game.rewardCoins} Coins
                        </span>
                        <span className="text-[10px] font-cyber px-2 py-0.5 rounded bg-black/80 text-cyan-300 border border-cyan-500/40">
                          +{game.rewardXp} XP
                        </span>
                      </div>
                      {isCompleted && (
                        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-cyber flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Completed
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-cyber font-bold text-base text-white">{game.title}</h3>
                      <div className="text-[11px] font-semibold text-purple-300">{game.type} • {game.difficulty}</div>
                      <p className="text-xs text-slate-400 mt-1 leading-snug">{game.description}</p>
                    </div>
                  </div>

                  <Link
                    to={game.route}
                    onClick={() => sounds.playWarp()}
                    className="mt-4 w-full py-2.5 rounded-lg font-cyber font-bold text-xs uppercase text-center block bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black shadow-glow-cyan transition-all"
                  >
                    Play {game.title} &rarr;
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Story Missions in Sector */}
          {missions.length > 0 && (
            <div className="space-y-3 pt-4">
              <h3 className="font-cyber font-bold text-lg text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>ACTIVE CAMPAIGN MISSIONS</span>
              </h3>
              <div className="space-y-2">
                {missions.map(m => (
                  <div
                    key={m.id}
                    className="p-4 rounded-xl bg-[#0E1538] border border-purple-500/30 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-[10px] font-cyber text-purple-400 uppercase">CHAPTER {m.chapter}</div>
                      <div className="font-cyber font-bold text-sm text-white">{m.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{m.synopsis}</div>
                    </div>
                    <Link
                      to="/story"
                      onClick={() => sounds.playWarp()}
                      className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-black font-cyber font-bold text-xs uppercase shrink-0 transition-colors shadow-glow-purple"
                    >
                      Begin &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Curriculum Matrix */}
        <div className="space-y-6">
          <div className="bg-[#0B1026]/90 border border-cyan-500/30 rounded-2xl p-5 space-y-4">
            <h3 className="font-cyber font-black text-lg text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>ACADEMIC CURRICULUM</span>
            </h3>

            <div className="space-y-2">
              {world.subjects.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3 rounded-xl bg-[#050510] border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-cyber font-bold text-xs text-slate-200">{sub.name}</span>
                    <span className="text-[10px] font-cyber text-cyan-400 px-1.5 py-0.2 rounded bg-cyan-950/60 border border-cyan-800">
                      {sub.level}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                    <span>{sub.topicsCount} Interactive Topics</span>
                    <Link
                      to="/study"
                      onClick={() => sounds.playClick()}
                      className="text-cyan-400 hover:underline inline-flex items-center gap-0.5"
                    >
                      Study <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
