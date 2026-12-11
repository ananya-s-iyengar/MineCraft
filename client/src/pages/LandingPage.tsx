import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Gamepad2, 
  ShieldCheck, 
  Trophy, 
  Users, 
  Bot, 
  Cpu, 
  Globe2, 
  Play, 
  Flame, 
  GraduationCap, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle,
  Briefcase,
  Layers,
  Zap,
  Volume2,
  Code2,
  Coins,
  Star,
  Terminal,
  Activity,
  TrendingUp,
  Sparkle
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_CHARACTERS, MOCK_COMPANIONS, MOCK_WORLDS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const LandingPage: React.FC = () => {
  const { user, loginDemo } = useGame();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "No cap, how is Minecraft Edu different from boring online video courses?",
      a: "Traditional lectures are cooked — you watch a 2-hour video and retain 5%. Minecraft Edu turns real college syllabi and tech skills into RPG boss battles, SQL database escape rooms, forensic financial audits, and multiplayer cyber defense raids. You earn XP, flex high ranks, stack emeralds, and craft a verified portfolio of solved challenges."
    },
    {
      q: "Is this only for computer science speedrunners?",
      a: "Zero percent! Minecraft Edu has 4 fully fleshed-out academic realms covering Commerce, Accounting, CA & Finance (Trade Empire), BBA, MBA, Product & Venture Strategy (Executive City), Data Science, Machine Learning & Statistics (Data Realm), alongside Computer Science & Cybersecurity (Techverse)."
    },
    {
      q: "How do the AI Companions help without just doing my homework?",
      a: "Our AI Companions (Kael, Lyra, Axel, Seraphina, Riven) have pure mentor energy. They use Socratic questioning to find your knowledge gaps, drop tactical hints, and explain the intuition behind formulas so you actually understand it and slay your exams."
    },
    {
      q: "Are the mini-games actually playable in the browser right now?",
      a: "100% playable! No fake screenshots. You can jump right into Code Combat (Python/JS RPG), SQL Escape Room, Accounting Detective, Startup Tycoon, Data Detective, Cyber Defence SOC, Algorithm Arena, and Marketing Wars in 1 click."
    },
    {
      q: "Is Minecraft Edu free to play?",
      a: "Yes! Minecraft Edu is built with open-source tech and includes an instant 1-click free demonstration mode with zero credit cards, no pay-to-win, and zero paid API keys required."
    }
  ];

  const testimonials = [
    {
      name: "Rohan V.",
      role: "BTech 3rd Year • The Architect",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80",
      quote: "Speedran my entire Data Structures & Algorithms syllabus in 5 days with Code Combat. Kael is the most goated tutor fr.",
      badge: "⚡ 100% DSA Passed",
      color: "border-cyan-500/40 text-cyan-300"
    },
    {
      name: "Ananya K.",
      role: "BCom & CA Aspirant • The Merchant",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      quote: "Accounting Detective made forensic auditing feel like an elite detective game. Slayed my balance sheet midterms with zero stress.",
      badge: "💎 Balance Sheet GOAT",
      color: "border-emerald-500/40 text-emerald-300"
    },
    {
      name: "Marcus L.",
      role: "MBA Finalist • The Sovereign",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      quote: "Startup Tycoon and Axel's unit economics advice helped me crush my venture capital case competition. Big brain energy all day.",
      badge: "🚀 $1M Valuation Sim",
      color: "border-pink-500/40 text-pink-300"
    }
  ];

  return (
    <div className="space-y-24 py-8 relative z-10 overflow-hidden font-sans">
      
      {/* 1. CINEMATIC GEN-Z HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-16 text-center">
        {/* Multi-layered Neon Ambient Aura */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-emerald-500/20 via-cyan-500/25 to-pink-500/20 blur-[150px] pointer-events-none rounded-full" />
        <div className="absolute top-3/4 left-1/4 -translate-x-1/2 w-[450px] h-[300px] bg-purple-600/15 blur-[120px] pointer-events-none rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6 max-w-4xl mx-auto relative"
        >
          {/* Floating Hype Pill Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-400/50 text-emerald-300 text-xs font-cyber tracking-wider uppercase shadow-glow-emerald">
              <span className="animate-ping w-1.5 h-1.5 rounded-full bg-emerald-400" />
              🔥 100% Coded for Gen-Z Achievers
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-400/50 text-cyan-300 text-xs font-cyber tracking-wider uppercase shadow-glow-cyan">
              ⚡ Zero Ls • Only Ws
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-950/60 border border-pink-400/50 text-pink-300 text-xs font-cyber tracking-wider uppercase shadow-glow-pink">
              💎 No Cap Learning
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-white leading-tight uppercase">
            YOUR KNOWLEDGE IS YOUR{' '}
            <span className="text-gradient-hype font-heading">
              MAIN CHARACTER ENERGY.
            </span>
          </h1>

          {/* Tagline */}
          <div className="text-sm sm:text-base font-cyber tracking-widest text-emerald-400 uppercase font-black flex items-center justify-center gap-2">
            <span>LEARN</span>
            <span className="text-slate-600">•</span>
            <span>BUILD</span>
            <span className="text-slate-600">•</span>
            <span>CRAFT</span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-400">SLAY 🔥</span>
          </div>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            No cap, traditional lectures are cooked. Enter <strong className="text-white font-bold">Minecraft Edu</strong> — where studying feels like an esports tournament, exams get speedrun, and big-brain projects unlock legendary verified loot.
          </p>

          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={user ? "/dashboard" : "/onboarding"}
              onClick={() => sounds.playWarp()}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-cyber font-black text-sm uppercase tracking-wider bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 hover:from-emerald-300 hover:via-cyan-300 hover:to-pink-400 text-black shadow-glow-emerald hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5"
            >
              <span>{user ? 'Return to Command Center ⚡' : 'Enter the Metaverse 🚀'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/games"
              onClick={() => sounds.playClick()}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-cyber font-bold text-sm uppercase tracking-wider bg-[#0B1026] hover:bg-[#121B42] text-slate-200 border border-emerald-500/40 hover:border-cyan-400 shadow-glow-cyan hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Gamepad2 className="w-4 h-4 text-emerald-400" />
              <span>Explore 8 Mini-Games</span>
            </Link>
          </div>

          {/* Instant 1-Click Stream Passports */}
          <div className="pt-6 space-y-2">
            <div className="text-[11px] font-cyber text-slate-400 uppercase tracking-wider">
              ⚡ Instant 1-Tap Stream Passport:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { name: 'CS & Tech', stream: 'BTech', icon: '💻', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/30' },
                { name: 'Commerce & CA', stream: 'BCom', icon: '📈', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/30' },
                { name: 'AI & Data Science', stream: 'Data Science', icon: '🧠', color: 'border-pink-500/40 text-pink-300 bg-pink-950/30' },
                { name: 'MBA & Venture', stream: 'MBA', icon: '💼', color: 'border-amber-500/40 text-amber-300 bg-amber-950/30' },
                { name: 'Cybersecurity', stream: 'Cybersecurity', icon: '🛡️', color: 'border-purple-500/40 text-purple-300 bg-purple-950/30' }
              ].map((p) => (
                <button
                  key={p.stream}
                  type="button"
                  onClick={() => loginDemo(p.stream)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-cyber font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 ${p.color}`}
                >
                  <span>{p.icon}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Key metrics ticker */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-emerald-500/30 shadow-glow-emerald">
              <div className="font-heading font-black text-3xl text-emerald-400">99.8%</div>
              <div className="text-xs text-slate-300 font-semibold mt-0.5">Exam Slay Rate ✨</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 shadow-glow-cyan">
              <div className="font-heading font-black text-3xl text-cyan-400">8</div>
              <div className="text-xs text-slate-300 font-semibold mt-0.5">Playable Mini-Games 🎮</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-pink-500/30 shadow-glow-pink">
              <div className="font-heading font-black text-3xl text-pink-400">5</div>
              <div className="text-xs text-slate-300 font-semibold mt-0.5">Socratic AI Mentors 🤖</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-amber-500/30 shadow-glow-gold">
              <div className="font-heading font-black text-3xl text-amber-400">100%</div>
              <div className="text-xs text-slate-300 font-semibold mt-0.5">Free & Open-Source 💎</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. INTERACTIVE ACADEMIC WORLDS PREVIEW */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-cyber text-emerald-400 uppercase tracking-widest font-bold">
            <Globe2 className="w-4 h-4" /> MINECRAFT EDU BIOMES & REALMS
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
            EXPLORE THE ACADEMIC WORLDS
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Each academic realm is loaded with discipline-specific quests, interactive lore, exam simulators, and browser-playable mini-games.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_WORLDS.slice(0, 4).map((world) => (
            <motion.div
              key={world.id}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-emerald-400/80 p-5 flex flex-col justify-between transition-all shadow-xl relative overflow-hidden"
            >
              {/* Image banner */}
              <div className="relative h-44 rounded-2xl overflow-hidden mb-4 border border-white/10">
                <img
                  src={world.banner}
                  alt={world.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent" />
                <span
                  className="absolute top-2.5 left-2.5 text-[10px] font-cyber font-bold px-2.5 py-0.5 rounded-full border bg-black/70 backdrop-blur"
                  style={{ color: world.accentColor, borderColor: world.accentColor }}
                >
                  {world.code}
                </span>
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="font-heading font-black text-xl text-white group-hover:text-emerald-400 transition-colors">
                  {world.name}
                </h3>
                <p className="text-xs text-slate-300 font-semibold">{world.theme}</p>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {world.tagline}
                </p>

                {/* Subjects tags */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {world.subjects.slice(0, 3).map(sub => (
                    <span key={sub.id} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                      {sub.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/5 mt-4">
                <Link
                  to={`/worlds/${world.id}`}
                  onClick={() => sounds.playClick()}
                  className="w-full py-2.5 rounded-xl font-cyber text-xs uppercase font-bold text-center block bg-slate-900 hover:bg-emerald-950 text-emerald-300 border border-emerald-500/30 hover:border-emerald-400 transition-all shadow-glow-emerald"
                >
                  Enter Biome &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PLAYABLE GAMES SHOWCASE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 bg-gradient-to-b from-[#070B1F]/90 to-[#03030A]/95 p-8 sm:p-12 rounded-3xl border border-emerald-500/20 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-cyber text-cyan-400 uppercase tracking-widest font-bold">
              <Gamepad2 className="w-4 h-4" /> BROWSER-NATIVE ARCADE
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
              GENUINELY PLAYABLE MINI-GAMES
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              Zero fluff. Interactive simulations with isolated code execution, live SQL queries, balance sheet forensics, and real-time SIEM alerts.
            </p>
          </div>

          <Link
            to="/games"
            onClick={() => sounds.playClick()}
            className="px-6 py-3 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900 font-cyber text-xs uppercase tracking-wider font-black transition-all shrink-0 self-start md:self-auto shadow-glow-cyan"
          >
            View All 8 Games &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Game 1: Code Combat */}
          <div className="p-6 rounded-3xl bg-[#0B1026] border border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col justify-between group shadow-glow-cyan">
            <div className="space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80"
                  alt="Code Combat"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/80 text-cyan-300 font-cyber font-bold text-[10px] border border-cyan-400">
                  +300 XP • +120 💎
                </span>
              </div>
              <h3 className="font-heading font-black text-xl text-white">Code Combat: RPG Arena</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Turn-based RPG combat where your attacks and defensive shields are powered by solving real Python and JavaScript algorithmic challenges.
              </p>
            </div>
            <Link
              to="/games/code-combat"
              onClick={() => sounds.playWarp()}
              className="mt-5 w-full py-3 rounded-xl font-cyber text-xs uppercase font-black text-center block bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-glow-cyan hover:scale-[1.02] active:scale-95 transition-transform"
            >
              Play Code Combat ⚔️
            </Link>
          </div>

          {/* Game 2: SQL Escape Room */}
          <div className="p-6 rounded-3xl bg-[#0B1026] border border-purple-500/30 hover:border-purple-400 transition-all flex flex-col justify-between group shadow-glow-purple">
            <div className="space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80"
                  alt="SQL Escape"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/80 text-purple-300 font-cyber font-bold text-[10px] border border-purple-400">
                  +280 XP • +110 💎
                </span>
              </div>
              <h3 className="font-heading font-black text-xl text-white">SQL Escape Room</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Trapped in corrupted database archives. Query relational tables, filter records, and join tables to crack open security vault doors.
              </p>
            </div>
            <Link
              to="/games/sql-escape"
              onClick={() => sounds.playWarp()}
              className="mt-5 w-full py-3 rounded-xl font-cyber text-xs uppercase font-black text-center block bg-gradient-to-r from-purple-500 to-pink-500 text-black shadow-glow-purple hover:scale-[1.02] active:scale-95 transition-transform"
            >
              Play SQL Escape 🗝️
            </Link>
          </div>

          {/* Game 3: Cyber Defence SOC */}
          <div className="p-6 rounded-3xl bg-[#0B1026] border border-emerald-500/30 hover:border-emerald-400 transition-all flex flex-col justify-between group shadow-glow-emerald">
            <div className="space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80"
                  alt="Cyber Defence"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/80 text-emerald-300 font-cyber font-bold text-[10px] border border-emerald-400">
                  +350 XP • +150 💎
                </span>
              </div>
              <h3 className="font-heading font-black text-xl text-white">Cyber Defence SOC Simulator</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Operate a fictional Security Operations Center. Triage real-time threat alerts, inspect network packets, and isolate zero-day ransomware.
              </p>
            </div>
            <Link
              to="/games/cyber-defence"
              onClick={() => sounds.playWarp()}
              className="mt-5 w-full py-3 rounded-xl font-cyber text-xs uppercase font-black text-center block bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-500 text-black shadow-glow-emerald hover:scale-[1.02] active:scale-95 transition-transform"
            >
              Play Cyber Defence 🛡️
            </Link>
          </div>
        </div>
      </section>

      {/* 4. AI COMPANION SHOWCASE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-cyber text-pink-400 uppercase tracking-widest font-bold">
            <Bot className="w-4 h-4" /> AI MENTOR COGNITION
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
            CINEMATIC AI COMPANIONS
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Choose an intelligent AI mentor with deep subject specialization, unique personalities, Socratic guidance, and speech synthesis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {MOCK_COMPANIONS.map((comp) => (
            <div
              key={comp.id}
              className="p-5 rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-pink-500/60 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-3 text-center">
                <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border-2 shadow-glow-cyan" style={{ borderColor: comp.color }}>
                  <img src={comp.avatar} alt={comp.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-lg text-white">{comp.name}</h3>
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">{comp.title}</div>
                  <div className="text-xs font-bold mt-1" style={{ color: comp.color }}>{comp.specialisation}</div>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-3 leading-snug">{comp.bio}</p>
              </div>

              <Link
                to="/companions"
                onClick={() => sounds.playClick()}
                className="mt-4 w-full py-2 rounded-xl font-cyber text-[11px] uppercase font-bold text-center block bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-pink-500/40 transition-all"
              >
                Converse 💬
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STUDENT TESTIMONIALS & PROOF */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-cyber text-amber-400 uppercase tracking-widest font-bold">
            <Star className="w-4 h-4 fill-amber-400" /> IMMACULATE VIBE CHECKS
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
            WHAT SPEEDRUNNERS ARE SAYING
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className={`p-6 rounded-3xl bg-[#0B1026]/90 border ${t.color} space-y-4 shadow-xl flex flex-col justify-between`}
            >
              <p className="text-sm text-slate-200 italic leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-white/20" />
                  <div>
                    <div className="font-heading font-black text-sm text-white">{t.name}</div>
                    <div className="text-[11px] text-slate-400">{t.role}</div>
                  </div>
                </div>
                <span className="text-[10px] font-cyber px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-slate-300">
                  {t.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-cyber text-amber-400 uppercase tracking-widest font-bold">
            <HelpCircle className="w-4 h-4" /> KNOWLEDGE BASE
          </div>
          <h2 className="text-3xl font-heading font-black text-white uppercase tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0B1026]/90 border border-slate-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveFaq(isOpen ? null : idx);
                  }}
                  className="w-full p-4 sm:p-5 text-left font-heading font-bold text-sm sm:text-base text-slate-200 hover:text-emerald-400 flex items-center justify-between gap-4 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-emerald-400' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-[#0E1538] via-[#0A102A] to-[#050510] border border-emerald-400/40 shadow-glow-emerald space-y-6 relative overflow-hidden">
          <h2 className="text-3xl sm:text-5xl font-heading font-black text-white uppercase tracking-tight">
            BECOME THE LEGEND OF YOUR CAMPUS 🔥
          </h2>
          <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Stop passively scrolling textbooks. Enter Minecraft Edu, master real-world skills, and build your future with zero Ls.
          </p>
          <div className="pt-2">
            <Link
              to="/onboarding"
              onClick={() => sounds.playWarp()}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-cyber font-black text-sm uppercase tracking-wider bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 hover:from-emerald-300 hover:via-cyan-300 hover:to-pink-400 text-black shadow-glow-emerald hover:scale-105 active:scale-95 transition-all"
            >
              <span>Mint Cadet Avatar — Free Forever ✨</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
