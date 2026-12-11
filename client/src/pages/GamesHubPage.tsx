import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Terminal, 
  Database, 
  Search, 
  Rocket, 
  FileSearch, 
  ShieldAlert, 
  Cpu, 
  TrendingUp, 
  CheckCircle, 
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const GamesHubPage: React.FC = () => {
  const { user } = useGame();
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const games = [
    {
      id: 'code-combat',
      title: 'Code Combat',
      category: 'Coding',
      world: 'Techverse',
      worldId: 'techverse',
      type: 'Turn-Based RPG',
      difficulty: 'Medium',
      rewardXp: 300,
      rewardCoins: 120,
      icon: Terminal,
      color: '#00E5FF',
      thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
      route: '/games/code-combat',
      description: 'Battle corrupted cyber-bosses by solving algorithmic coding challenges in Python and JavaScript.',
    },
    {
      id: 'sql-escape',
      title: 'SQL Escape Room',
      category: 'Databases',
      world: 'Techverse',
      worldId: 'techverse',
      type: 'Puzzle Room',
      difficulty: 'Medium',
      rewardXp: 280,
      rewardCoins: 110,
      icon: Database,
      color: '#8B5CF6',
      thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80',
      route: '/games/sql-escape',
      description: 'Write precise SQL queries, filter tables, and execute multi-table JOINs to unlock security chambers.',
    },
    {
      id: 'accounting-detective',
      title: 'Accounting Detective',
      category: 'Finance',
      world: 'Trade Empire',
      worldId: 'trade-empire',
      type: 'Forensic Audit',
      difficulty: 'Medium',
      rewardXp: 320,
      rewardCoins: 130,
      icon: Search,
      color: '#10B981',
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80',
      route: '/games/accounting-detective',
      description: 'Investigate fraudulent balance sheets, fix double-entry journal discrepancies, and audit corporate ledgers.',
    },
    {
      id: 'startup-tycoon',
      title: 'Startup Tycoon',
      category: 'Strategy',
      world: 'Executive City',
      worldId: 'executive-city',
      type: 'Business Simulation',
      difficulty: 'Hard',
      rewardXp: 360,
      rewardCoins: 160,
      icon: Rocket,
      color: '#FFD700',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
      route: '/games/startup-tycoon',
      description: 'Found a fictional tech unicorn, manage burn rate, hire talent, launch marketing campaigns, and reach profitability.',
    },
    {
      id: 'data-detective',
      title: 'Data Detective',
      category: 'Analytics',
      world: 'Data Realm',
      worldId: 'data-realm',
      type: 'Analytics Mystery',
      difficulty: 'Hard',
      rewardXp: 340,
      rewardCoins: 140,
      icon: FileSearch,
      color: '#EC4899',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
      route: '/games/data-detective',
      description: 'Analyze telemetry datasets, clean dirty data, detect anomalies, test hypotheses, and solve digital crimes.',
    },
    {
      id: 'cyber-defence',
      title: 'Cyber Defence SOC Simulator',
      category: 'Cybersecurity',
      world: 'Techverse',
      worldId: 'techverse',
      type: 'SOC Simulator',
      difficulty: 'Hard',
      rewardXp: 350,
      rewardCoins: 150,
      icon: ShieldAlert,
      color: '#00E5FF',
      thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
      route: '/games/cyber-defence',
      description: 'Operate the central SOC dashboard, triage real-time SIEM alerts, inspect packet logs, and contain zero-day attacks.',
    },
    {
      id: 'algorithm-arena',
      title: 'Algorithm Arena',
      category: 'Computer Science',
      world: 'Techverse',
      worldId: 'techverse',
      type: 'Visualizer & Battle',
      difficulty: 'Hard',
      rewardXp: 320,
      rewardCoins: 130,
      icon: Cpu,
      color: '#8B5CF6',
      thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
      route: '/games/algorithm-arena',
      description: 'Interactive sorting algorithm visualizer, pathfinding maze solver, and step-by-step Big-O complexity mastery.',
    },
    {
      id: 'marketing-wars',
      title: 'Marketing Wars',
      category: 'Marketing',
      world: 'Executive City',
      worldId: 'executive-city',
      type: 'Strategic Battle',
      difficulty: 'Medium',
      rewardXp: 300,
      rewardCoins: 120,
      icon: TrendingUp,
      color: '#FFD700',
      thumbnail: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&auto=format&fit=crop&q=80',
      route: '/games/marketing-wars',
      description: 'Optimize customer acquisition cost (CAC), allocate multi-channel ad spend, and defeat AI competitors in market share.',
    },
  ];

  const categories = ['all', 'Coding', 'Databases', 'Finance', 'Strategy', 'Analytics', 'Cybersecurity', 'Computer Science', 'Marketing'];

  const filteredGames = filterCategory === 'all'
    ? games
    : games.filter(g => g.category.toLowerCase() === filterCategory.toLowerCase());

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-400 text-xs font-cyber">
            <Gamepad2 className="w-3.5 h-3.5" /> METAVERSE ARCADE PROTOCOL
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            PLAYABLE EDUCATIONAL GAMES
          </h1>
          <p className="text-xs text-slate-400">
            8 fully interactive, browser-native games across technical, financial, and strategic disciplines.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setFilterCategory(cat);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-cyber uppercase tracking-wider font-semibold transition-all shrink-0 ${
              filterCategory === cat
                ? 'bg-cyan-400 text-black shadow-glow-cyan'
                : 'bg-[#0B1026] text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredGames.map((game) => {
          const Icon = game.icon;
          const isCompleted = user?.completedGames.includes(game.id);

          return (
            <motion.div
              key={game.id}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-[#0B1026]/90 border border-slate-800 hover:border-cyan-400/80 p-4 flex flex-col justify-between transition-all group shadow-xl relative overflow-hidden"
            >
              <div className="space-y-3">
                {/* Thumbnail */}
                <div className="relative h-40 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent" />
                  
                  <div className="absolute top-2.5 left-2.5 p-1.5 rounded-lg bg-black/70 backdrop-blur border border-white/10" style={{ color: game.color }}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                    <span className="text-[10px] font-cyber px-2 py-0.5 rounded bg-black/80 text-amber-300 border border-amber-500/40">
                      +{game.rewardCoins}
                    </span>
                    <span className="text-[10px] font-cyber px-2 py-0.5 rounded bg-black/80 text-cyan-300 border border-cyan-500/40">
                      +{game.rewardXp} XP
                    </span>
                  </div>

                  {isCompleted && (
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-[10px] font-cyber flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Mastered
                    </div>
                  )}
                </div>

                {/* Details */}
                <div>
                  <div className="flex items-center justify-between text-[10px] font-cyber text-slate-400 mb-1">
                    <span className="uppercase">{game.world}</span>
                    <span className="text-purple-400 font-semibold">{game.difficulty}</span>
                  </div>
                  <h3 className="font-cyber font-bold text-base text-white group-hover:text-cyan-400 transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug line-clamp-2">
                    {game.description}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 mt-3 border-t border-white/5">
                <Link
                  to={game.route}
                  onClick={() => sounds.playWarp()}
                  className="w-full py-2.5 rounded-lg font-cyber font-bold text-xs uppercase text-center block bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black shadow-glow-cyan transition-all"
                >
                  Launch Simulator &rarr;
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
