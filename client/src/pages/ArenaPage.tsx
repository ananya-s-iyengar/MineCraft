import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Swords, 
  RotateCcw, 
  Trophy, 
  Timer, 
  Heart, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Sparkles,
  Shield,
  Zap,
  Users
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

interface ArenaQuestion {
  question: string;
  category: string;
  options: string[];
  correctIndex: number;
}

export const ArenaPage: React.FC = () => {
  const { user, addXp, addNexCoins } = useGame();

  const [inMatch, setInMatch] = useState(false);
  const [matchmaking, setMatchmaking] = useState(false);
  const [opponent, setOpponent] = useState<{ name: string; avatar: string; rank: string }>({
    name: "CyberValkyrie",
    avatar: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
    rank: "Silver II"
  });

  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isMatchOver, setIsMatchOver] = useState(false);

  const questions: ArenaQuestion[] = [
    {
      category: "Computer Science",
      question: "What is the worst-case time complexity of QuickSort when poorly pivoted?",
      options: ["O(N log N)", "O(N²)", "O(N)", "O(1)"],
      correctIndex: 1,
    },
    {
      category: "Finance",
      question: "Which accounting ratio measures a company's ability to cover short-term obligations with quick cash equivalents?",
      options: ["Debt-to-Equity Ratio", "Quick Ratio (Acid-Test)", "Gross Margin", "Asset Turnover"],
      correctIndex: 1,
    },
    {
      category: "Data Science",
      question: "In machine learning, what does the 'p-value' indicate in hypothesis testing?",
      options: ["Probability that H₀ is true", "Probability of observing data as extreme as ours assuming H₀ holds", "Accuracy of neural net", "Gradient slope"],
      correctIndex: 1,
    },
    {
      category: "Cybersecurity",
      question: "Which cryptographic attack involves testing all possible combinations of secret keys until a match is found?",
      options: ["Brute Force Attack", "Man-in-the-Middle", "SQL Injection", "Cross-Site Scripting (XSS)"],
      correctIndex: 0,
    },
    {
      category: "Business Strategy",
      question: "What does the marketing acronym 'LTV' stand for?",
      options: ["Lead Time Velocity", "Lifetime Value", "Low Target Valuation", "Liquid Treasury Venture"],
      correctIndex: 1,
    }
  ];

  const startMatchmaking = () => {
    sounds.playWarp();
    setMatchmaking(true);
    setTimeout(() => {
      setMatchmaking(false);
      setInMatch(true);
      setCurrentQIdx(0);
      setPlayerScore(0);
      setOpponentScore(0);
      setTimeLeft(15);
      setSelectedOpt(null);
      setIsMatchOver(false);
    }, 1800);
  };

  // Timer Tick
  useEffect(() => {
    if (!inMatch || isMatchOver) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleNextQuestion();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [inMatch, isMatchOver, currentQIdx]);

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    sounds.playClick();
    setSelectedOpt(idx);

    const isCorrect = idx === questions[currentQIdx].correctIndex;
    if (isCorrect) {
      sounds.playSuccess();
      setPlayerScore(prev => prev + 100 + timeLeft * 5);
    } else {
      sounds.playError();
    }

    // Opponent random logic
    const oppCorrect = Math.random() > 0.35;
    if (oppCorrect) {
      setOpponentScore(prev => prev + 100 + Math.floor(Math.random() * 50));
    }

    setTimeout(() => {
      handleNextQuestion();
    }, 1200);
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setTimeLeft(15);
    if (currentQIdx < questions.length - 1) {
      setCurrentQIdx(prev => prev + 1);
    } else {
      // Match End
      sounds.playLevelUp();
      setIsMatchOver(true);
      if (playerScore >= opponentScore) {
        addXp(250, 'Ranked Arena Victory');
        addNexCoins(100, 'PvP Match Bounty');
      }
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <Swords className="w-3.5 h-3.5" /> ESPORTS RANKED 1v1 SHOWDOWN
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            ACADEMIC ARENA
          </h1>
          <p className="text-xs text-slate-400">
            Real-time knowledge showdowns against other students and high-tier competitive AI bots.
          </p>
        </div>
      </div>

      {!inMatch && !matchmaking ? (
        /* Match Lobby Card */
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-400 flex items-center justify-center shadow-glow-cyan">
            <Swords className="w-10 h-10 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-2xl font-cyber font-black text-white">RANKED MATCH LOBBY</h2>
            <p className="text-xs text-slate-300 mt-1">
              Current Rank: <span className="text-cyan-400 font-bold">{user?.rank || 'Silver'}</span> • 5 Rapid Multi-discipline Questions
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs font-cyber">
            <div className="p-3 rounded-xl bg-[#050510] border border-white/5">
              <span className="text-slate-400 block text-[10px]">PvP Wins</span>
              <span className="text-emerald-400 font-black text-lg">{user?.stats.pvpWins || 7}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#050510] border border-white/5">
              <span className="text-slate-400 block text-[10px]">Win Rate</span>
              <span className="text-cyan-400 font-black text-lg">78%</span>
            </div>
            <div className="p-3 rounded-xl bg-[#050510] border border-white/5">
              <span className="text-slate-400 block text-[10px]">Win Streak</span>
              <span className="text-amber-400 font-black text-lg">3 Streak</span>
            </div>
          </div>

          <button
            onClick={startMatchmaking}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 hover:from-cyan-300 hover:to-purple-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan transition-all hover:scale-105"
          >
            Find Match (Ranked 1v1)
          </button>
        </div>
      ) : matchmaking ? (
        /* Matchmaking Radar */
        <div className="max-w-md mx-auto p-12 rounded-3xl bg-[#0B1026] border border-cyan-400 shadow-glow-cyan text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full border-4 border-cyan-400 border-t-transparent animate-spin" />
          <div>
            <h3 className="text-xl font-cyber font-bold text-white">SEARCHING FOR OPPONENT...</h3>
            <p className="text-xs text-slate-400 mt-1">Matching ELO across galactic sectors</p>
          </div>
        </div>
      ) : (
        /* Active 1v1 Match HUD */
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Verses Battle Bar */}
          <div className="grid grid-cols-2 gap-4">
            {/* Player */}
            <div className="p-4 rounded-2xl bg-[#0B1026] border border-cyan-500/40 shadow-glow-cyan flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
                  alt="Player"
                  className="w-10 h-10 rounded-xl object-cover border border-cyan-400"
                />
                <div>
                  <div className="font-cyber font-bold text-sm text-white">{user?.username || 'You'}</div>
                  <div className="text-[10px] text-cyan-400 font-cyber">{user?.rank || 'Silver'}</div>
                </div>
              </div>
              <div className="font-cyber font-black text-xl text-cyan-400">{playerScore} PTS</div>
            </div>

            {/* Opponent */}
            <div className="p-4 rounded-2xl bg-[#0B1026] border border-purple-500/40 shadow-glow-purple flex items-center justify-between">
              <div className="font-cyber font-black text-xl text-purple-400">{opponentScore} PTS</div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-cyber font-bold text-sm text-white">{opponent.name}</div>
                  <div className="text-[10px] text-purple-400 font-cyber">{opponent.rank}</div>
                </div>
                <img
                  src={opponent.avatar}
                  alt={opponent.name}
                  className="w-10 h-10 rounded-xl object-cover border border-purple-400"
                />
              </div>
            </div>
          </div>

          {/* Question Card */}
          {!isMatchOver ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-cyber text-cyan-400 uppercase font-bold">
                  QUESTION {currentQIdx + 1} OF {questions.length} • {questions[currentQIdx].category}
                </span>

                <div className="flex items-center gap-1.5 font-cyber font-bold text-amber-400 bg-amber-950/40 px-3 py-1 rounded-lg border border-amber-500/40">
                  <Timer className="w-4 h-4 animate-spin-slow" />
                  <span>{timeLeft}s</span>
                </div>
              </div>

              <h3 className="text-xl font-cyber font-bold text-white leading-relaxed">
                {questions[currentQIdx].question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {questions[currentQIdx].options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === questions[currentQIdx].correctIndex;

                  return (
                    <button
                      key={idx}
                      disabled={selectedOpt !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`p-4 rounded-2xl text-left font-semibold text-xs transition-all border ${
                        selectedOpt !== null
                          ? isCorrect
                            ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
                            : isSelected
                            ? 'bg-red-950/80 border-red-400 text-red-300'
                            : 'bg-[#050510] border-white/5 opacity-50'
                          : 'bg-[#050510] border-white/10 hover:border-cyan-400 text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Match Victory / Defeat Screen */
            <div className="p-8 rounded-3xl bg-[#0B1026] border border-cyan-400 shadow-glow-cyan text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">
                  {playerScore >= opponentScore ? 'MATCH VICTORY!' : 'MATCH DEFEATED'}
                </h2>
                <p className="text-xs text-slate-300 mt-2">
                  Final Score: {playerScore} PTS vs {opponentScore} PTS
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-cyan-400/40 text-cyan-300">
                  +{playerScore >= opponentScore ? 250 : 50} XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +{playerScore >= opponentScore ? 100 : 20} Emeralds 💎
                </div>
              </div>

              <button
                onClick={() => setInMatch(false)}
                className="w-full py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-cyber font-bold text-xs uppercase tracking-wider"
              >
                Return to Arena Lobby
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
