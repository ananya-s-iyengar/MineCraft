import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Award, Zap, Coins, Info, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export const ToastContainer: React.FC = () => {
  const { notifications, dismissNotification } = useGame();

  const getIcon = (type: string) => {
    switch (type) {
      case 'level':
        return <Award className="w-5 h-5 text-yellow-400 animate-bounce" />;
      case 'xp':
        return <Zap className="w-5 h-5 text-cyan-400" />;
      case 'coin':
        return <Coins className="w-5 h-5 text-amber-400" />;
      case 'achievement':
        return <Sparkles className="w-5 h-5 text-purple-400 animate-spin-slow" />;
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'level':
        return 'border-yellow-500/80 shadow-glow-gold';
      case 'xp':
        return 'border-cyan-500/80 shadow-glow-cyan';
      case 'coin':
        return 'border-amber-500/80 shadow-glow-gold';
      case 'achievement':
        return 'border-purple-500/80 shadow-glow-purple';
      default:
        return 'border-blue-500/60 shadow-lg';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {notifications.map(n => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-auto bg-[#0D1432]/95 backdrop-blur-xl border ${getBorderColor(n.type)} p-3.5 rounded-lg flex items-start gap-3 shadow-2xl relative overflow-hidden`}
          >
            <div className="p-2 bg-[#050510]/80 rounded-md border border-white/10 shrink-0">
              {getIcon(n.type)}
            </div>
            <div className="flex-1 pr-4">
              <div className="font-cyber font-bold text-xs uppercase tracking-wider text-slate-200">
                {n.title}
              </div>
              <div className="text-xs text-slate-300 mt-0.5 leading-snug">
                {n.message}
              </div>
            </div>
            <button
              onClick={() => dismissNotification(n.id)}
              className="text-slate-400 hover:text-white p-1 rounded-sm transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
