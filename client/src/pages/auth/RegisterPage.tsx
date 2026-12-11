import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, User, Mail, KeyRound, GraduationCap, ShieldCheck } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AcademicStream } from '../../types';
import { sounds } from '../../services/soundService';

export const RegisterPage: React.FC = () => {
  const { registerUser } = useGame();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stream, setStream] = useState<AcademicStream>('BTech');

  const streams: AcademicStream[] = [
    'BCA', 'MCA', 'BTech', 'Computer Science', 'Cybersecurity',
    'BCom', 'BBA', 'MBA', 'Data Analytics', 'Data Science',
    'Artificial Intelligence', 'Finance', 'Economics', 'BSc', 'Humanities', 'Law'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email) return;
    registerUser({
      username,
      email,
      stream,
      title: 'Master Architect • Cadet',
    });
    navigate('/onboarding');
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12 relative z-10">
      <div className="max-w-lg w-full space-y-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-400 text-xs font-cyber">
            <Sparkles className="w-3.5 h-3.5" /> CADET REGISTRATION
          </div>
          <h1 className="text-3xl font-heading font-black tracking-tight text-white uppercase">
            JOIN MINECRAFT <span className="text-emerald-400">EDU</span>
          </h1>
          <p className="text-xs text-slate-400">
            Create your student identity, pick your class, and unlock your academic superpowers.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0B1026]/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Cadet Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. NeoGalactic"
                  className="w-full bg-[#050510] border border-slate-700 focus:border-purple-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Academic Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-cyan-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full bg-[#050510] border border-slate-700 focus:border-cyan-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Password
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-3 w-4 h-4 text-pink-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#050510] border border-slate-700 focus:border-pink-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cyber font-semibold text-slate-300 mb-1.5 uppercase">
                Academic Discipline / Stream
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3.5 top-3 w-4 h-4 text-emerald-400" />
                <select
                  value={stream}
                  onChange={(e) => setStream(e.target.value as AcademicStream)}
                  className="w-full bg-[#050510] border border-slate-700 focus:border-emerald-400 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                >
                  {streams.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-cyber font-bold text-xs bg-gradient-to-r from-purple-500 to-cyan-400 hover:from-purple-400 hover:to-cyan-300 text-black shadow-glow-purple transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <span>Continue to Avatar Customization</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              onClick={() => sounds.playClick()}
              className="font-cyber font-bold text-purple-400 hover:text-purple-300 underline"
            >
              Log In
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
