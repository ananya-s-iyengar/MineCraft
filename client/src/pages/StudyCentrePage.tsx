import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Clock, 
  Layers, 
  Search, 
  CheckCircle, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  Bookmark, 
  Flame,
  ChevronRight,
  ChevronLeft,
  Volume2
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

interface Flashcard {
  id: string;
  subject: string;
  question: string;
  answer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const StudyCentrePage: React.FC = () => {
  const { addXp } = useGame();

  const [activeTab, setActiveTab] = useState<'notes' | 'flashcards' | 'pomodoro'>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Flashcards state
  const flashcards: Flashcard[] = [
    {
      id: 'fc-1',
      subject: 'Data Structures',
      question: 'What is the time complexity of searching an element in an unindexed Balanced Binary Search Tree (AVL)?',
      answer: 'O(log N) in both average and worst case because AVL trees maintain height balance factor <= 1.',
      difficulty: 'Medium'
    },
    {
      id: 'fc-2',
      subject: 'Corporate Accounting',
      question: 'What is the fundamental accounting equation?',
      answer: 'Assets = Liabilities + Shareholders\' Equity. Every double-entry transaction maintains this equilibrium.',
      difficulty: 'Easy'
    },
    {
      id: 'fc-3',
      subject: 'Cybersecurity',
      question: 'What is the primary difference between Symmetric and Asymmetric Encryption?',
      answer: 'Symmetric encryption uses the SAME single secret key for both encryption and decryption (e.g. AES). Asymmetric uses a public key to encrypt and a private key to decrypt (e.g. RSA).',
      difficulty: 'Medium'
    },
    {
      id: 'fc-4',
      subject: 'Data Science',
      question: 'What is Multicollinearity and how does it affect regression models?',
      answer: 'Multicollinearity occurs when two or more independent predictor variables are highly linearly correlated, causing high standard errors and unstable coefficient estimates.',
      difficulty: 'Hard'
    },
    {
      id: 'fc-5',
      subject: 'Business Strategy',
      question: 'Define Customer Acquisition Cost (CAC) and Lifetime Value (LTV) ideal ratio.',
      answer: 'Ideal LTV:CAC ratio is at least 3:1. If it is 1:1, the company loses money on sales and marketing overhead.',
      difficulty: 'Easy'
    }
  ];

  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Pomodoro Timer State
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [isPomoRunning, setIsPomoRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState<'work' | 'break'>('work');

  useEffect(() => {
    let interval: any = null;
    if (isPomoRunning && pomoSeconds > 0) {
      interval = setInterval(() => {
        setPomoSeconds(prev => prev - 1);
      }, 1000);
    } else if (pomoSeconds === 0) {
      sounds.playLevelUp();
      if (pomoMode === 'work') {
        addXp(100, 'Completed 25m Focus Session');
        setPomoMode('break');
        setPomoSeconds(5 * 60);
      } else {
        setPomoMode('work');
        setPomoSeconds(25 * 60);
      }
      setIsPomoRunning(false);
    }
    return () => clearInterval(interval);
  }, [isPomoRunning, pomoSeconds, pomoMode]);

  const togglePomo = () => {
    sounds.playClick();
    setIsPomoRunning(!isPomoRunning);
  };

  const resetPomo = () => {
    sounds.playClick();
    setIsPomoRunning(false);
    setPomoSeconds(pomoMode === 'work' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNextCard = () => {
    sounds.playClick();
    setIsFlipped(false);
    setCurrentCardIdx((currentCardIdx + 1) % flashcards.length);
  };

  const handlePrevCard = () => {
    sounds.playClick();
    setIsFlipped(false);
    setCurrentCardIdx((currentCardIdx - 1 + flashcards.length) % flashcards.length);
  };

  // Study Notes Database
  const notes = [
    {
      title: "Data Structures & Big-O Master Notes",
      stream: "Computer Science",
      tags: ["Arrays", "Trees", "Graphs", "Complexity"],
      summary: "Comprehensive guide to algorithm asymptotic analysis, amortized complexity, and hash table collision resolution."
    },
    {
      title: "Corporate Accounting & Balance Sheet Mechanics",
      stream: "Commerce & Finance",
      tags: ["Debit/Credit", "GAAP", "Depreciation", "LCNRV"],
      summary: "Double-entry rules, adjusting journal entries, accruals, prepayments, and cash flow statement reconciliation."
    },
    {
      title: "Machine Learning & Statistical Invariant Theory",
      stream: "Data Science",
      tags: ["Regression", "P-Value", "Regularization", "Neural Networks"],
      summary: "Bias-variance tradeoff, L1 Lasso vs L2 Ridge regularization, loss functions, and evaluation metrics."
    },
    {
      title: "Venture Capital & Unit Economics Playbook",
      stream: "Management & MBA",
      tags: ["CAC", "LTV", "Runway", "Valuation Multiples"],
      summary: "Foundational startup finance, calculating customer acquisition payback, burn rate, and term sheet mechanics."
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <BookOpen className="w-3.5 h-3.5" /> ACADEMIC SANCTUARY
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            STUDY CENTRE & WORKSPACE
          </h1>
          <p className="text-xs text-slate-400">
            Chapter notes, flashcards, and Pomodoro focus timers designed for deep academic mastery.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="p-1 rounded-xl bg-[#0B1026] border border-cyan-500/30 flex items-center">
          <button
            onClick={() => { sounds.playClick(); setActiveTab('notes'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'notes' ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'text-slate-400 hover:text-white'}`}
          >
            Syllabus Notes
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('flashcards'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'flashcards' ? 'bg-purple-500 text-black shadow-glow-purple' : 'text-slate-400 hover:text-white'}`}
          >
            Flashcards
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('pomodoro'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'pomodoro' ? 'bg-pink-500 text-black shadow-glow-pink' : 'text-slate-400 hover:text-white'}`}
          >
            Focus Timer
          </button>
        </div>
      </div>

      {/* TAB 1: SYLLABUS NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-cyan-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across all subject chapters, code templates, formulas, and notes..."
              className="w-full bg-[#0B1026] border border-cyan-500/30 rounded-2xl pl-12 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {notes
              .filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.summary.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((note, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-cyan-400/60 transition-all flex flex-col justify-between shadow-xl group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-cyber px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase">
                        {note.stream}
                      </span>
                      <Bookmark className="w-4 h-4 text-slate-500 hover:text-cyan-400 cursor-pointer" />
                    </div>

                    <h3 className="font-cyber font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{note.summary}</p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {note.tags.map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-[#050510] text-slate-400 border border-white/5">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => { sounds.playSuccess(); alert(`Opened full interactive study notes for ${note.title}`); }}
                    className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 text-xs font-cyber font-bold uppercase transition-colors text-center"
                  >
                    Read Chapter Dossier &rarr;
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-cyber text-purple-400 uppercase font-bold">
              SPACED REPETITION DECK: CARD {currentCardIdx + 1} OF {flashcards.length}
            </span>
            <div className="text-xs text-slate-400">{flashcards[currentCardIdx].subject}</div>
          </div>

          {/* Flashcard 3D Card */}
          <div
            onClick={() => { sounds.playClick(); setIsFlipped(!isFlipped); }}
            className="cursor-pointer min-h-[300px] p-8 rounded-3xl bg-[#0B1026] border border-purple-500/40 shadow-glow-purple flex flex-col justify-between text-center relative overflow-hidden transition-all hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-cyber text-[10px] px-2.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 uppercase">
                {flashcards[currentCardIdx].difficulty}
              </span>
              <span className="text-[11px] text-purple-400">Click card to reveal answer</span>
            </div>

            <div className="my-auto py-6">
              {!isFlipped ? (
                <div className="text-xl sm:text-2xl font-cyber font-bold text-white leading-relaxed">
                  {flashcards[currentCardIdx].question}
                </div>
              ) : (
                <div className="text-base sm:text-lg text-cyan-300 leading-relaxed font-semibold">
                  {flashcards[currentCardIdx].answer}
                </div>
              )}
            </div>

            <div className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
              {!isFlipped ? '— TAP TO FLIP —' : '— ANSWER REVEALED —'}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrevCard}
              className="px-5 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-cyber text-xs uppercase flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Card
            </button>

            <button
              onClick={handleNextCard}
              className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-cyber font-bold text-xs uppercase shadow-glow-purple flex items-center gap-1.5"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: POMODORO FOCUS TIMER */}
      {activeTab === 'pomodoro' && (
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-[#0B1026]/90 border border-pink-500/30 text-center space-y-6 shadow-2xl">
          <div className="space-y-1">
            <span className="text-xs font-cyber text-pink-400 uppercase font-bold">
              {pomoMode === 'work' ? 'FOCUS INTERVAL (25 MIN)' : 'SHORT BREAK INTERVAL (5 MIN)'}
            </span>
            <div className="text-xs text-slate-400">Deep study mode rewards +100 XP upon completion</div>
          </div>

          {/* Big Digital Clock */}
          <div className="p-8 rounded-full border-4 border-pink-500/40 w-64 h-64 mx-auto flex flex-col items-center justify-center shadow-glow-pink bg-[#050510]">
            <Clock className="w-6 h-6 text-pink-400 mb-2 animate-spin-slow" />
            <div className="text-5xl font-cyber font-black text-white tracking-widest">
              {formatTime(pomoSeconds)}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center gap-3">
            <button
              onClick={togglePomo}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-pink flex items-center gap-2"
            >
              {isPomoRunning ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
              <span>{isPomoRunning ? 'Pause Timer' : 'Start Focus Session'}</span>
            </button>
            <button
              onClick={resetPomo}
              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
