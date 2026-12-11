import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Shield, KeyRound, User, ArrowRight, Play, GraduationCap, Cpu, TrendingUp, BrainCircuit } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

export const LoginPage: React.FC = () => {
  const { loginDemo, registerUser } = useGame();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;
    registerUser({
      username,
      title: 'Metaverse Cadet',
    });
    navigate('/dashboard');
  };

  const handleQuickDemo = (stream: string, charClass: string, compId: string) => {
    sounds.playWarp();
    loginDemo(stream);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12 relative z-10">
      <div className="max-w-md w-full space-y-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <Sparkles className="w-3.5 h-3.5" /> SECURE GATEWAY
          </div>
          <h1 className="text-3xl font-heading font-black tracking-tight text-white uppercase">
            ENTER MINECRAFT <span className="text-emerald-400">EDU</span>
          </h1>
          <p className="text-xs text-slate-400">
            Access your academic metaverse terminal, craft your builds, and sync your loot.
          </p>
        </motion.div>

        {/* Login Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0B1026]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Username / Cadet Handle
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-cyan-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. CyberValkyrie"
                  className="w-full bg-[#050510] border border-slate-700 focus:border-cyan-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Access Key / Password
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#050510] border border-slate-700 focus:border-purple-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-cyber font-bold text-xs bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black shadow-glow-cyan transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <span>Initialize Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Mode */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="text-[11px] font-cyber text-slate-400 text-center uppercase tracking-wider mb-3">
              — Instant Demo Passports —
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => handleQuickDemo('BTech', 'the-architect', 'kael')}
                className="p-2.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 text-cyan-300 flex items-center gap-2 transition-all group text-left"
              >
                <Cpu className="w-4 h-4 text-cyan-400 shrink-0 group-hover:rotate-12 transition-transform" />
                <div>
                  <div className="font-cyber font-bold text-[10px]">BTech / CS</div>
                  <div className="text-[9px] text-slate-400">The Architect + Kael</div>
                </div>
              </button>

              <button
                onClick={() => handleQuickDemo('BCom', 'the-merchant', 'axel')}
                className="p-2.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 transition-all group text-left"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 group-hover:rotate-12 transition-transform" />
                <div>
                  <div className="font-cyber font-bold text-[10px]">BCom / Finance</div>
                  <div className="text-[9px] text-slate-400">The Merchant + Axel</div>
                </div>
              </button>

              <button
                onClick={() => handleQuickDemo('Data Science', 'the-oracle', 'lyra')}
                className="p-2.5 rounded-lg bg-pink-950/40 hover:bg-pink-900/60 border border-pink-500/30 text-pink-300 flex items-center gap-2 transition-all group text-left"
              >
                <BrainCircuit className="w-4 h-4 text-pink-400 shrink-0 group-hover:rotate-12 transition-transform" />
                <div>
                  <div className="font-cyber font-bold text-[10px]">Data Science</div>
                  <div className="text-[9px] text-slate-400">The Oracle + Lyra</div>
                </div>
              </button>

              <button
                onClick={() => handleQuickDemo('MBA', 'the-sovereign', 'axel')}
                className="p-2.5 rounded-lg bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/30 text-amber-300 flex items-center gap-2 transition-all group text-left"
              >
                <GraduationCap className="w-4 h-4 text-amber-400 shrink-0 group-hover:rotate-12 transition-transform" />
                <div>
                  <div className="font-cyber font-bold text-[10px]">MBA / Strategy</div>
                  <div className="text-[9px] text-slate-400">The Sovereign + Axel</div>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-slate-400">
            First time in Minecraft Edu?{' '}
            <Link
              to="/onboarding"
              onClick={() => sounds.playClick()}
              className="font-cyber font-bold text-emerald-400 hover:text-emerald-300 underline"
            >
              Begin Onboarding ✨
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
