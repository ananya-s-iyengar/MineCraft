import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Play, 
  RotateCcw, 
  Shield, 
  Zap, 
  Heart, 
  Swords, 
  Trophy, 
  ArrowLeft, 
  Sparkles, 
  AlertCircle,
  HelpCircle,
  Flame,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Code2
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface Challenge {
  id: string;
  stage: number;
  bossName: string;
  bossAvatar: string;
  bossHp: number;
  title: string;
  instructions: string;
  starterCodeJs: string;
  starterCodePy: string;
  solutionHint: string;
  quickSnippets: string[];
  testCases: { input: any; expected: any; label: string }[];
  validator: (code: string) => { passed: boolean; output: string };
}

export const CodeCombatGame: React.FC = () => {
  const { user, completeGame } = useGame();
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [language, setLanguage] = useState<'javascript' | 'python'>('javascript');
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(100);
  const [isExecuting, setIsExecuting] = useState(false);
  const [outputConsole, setOutputConsole] = useState<string>('Ready for combat. Write your algorithm and cast your attack protocol.');
  const [combatLog, setCombatLog] = useState<string[]>(['⚔️ A hostile Null-Worm has locked down the mainframe server!']);
  const [isVictorious, setIsVictorious] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [attackAnimation, setAttackAnimation] = useState<'player' | 'boss' | null>(null);

  const challenges: Challenge[] = [
    {
      id: 'c1',
      stage: 1,
      bossName: 'Null-Worm Infiltrator',
      bossAvatar: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'Protocol 1 — Memory String Reversal',
      instructions: 'The Null-Worm is corrupting memory packets by reversing string payloads. Implement `solve(str)` that reverses the given string to neutralize the packet injection.',
      starterCodeJs: `function solve(str) {\n  // Return the reversed string\n  \n}`,
      starterCodePy: `def solve(s: str) -> str:\n    # Return the reversed string\n    pass`,
      solutionHint: 'In JavaScript: str.split("").reverse().join(""). In Python: s[::-1].',
      quickSnippets: [
        'return str.split("").reverse().join("");',
        'return s[::-1]',
        'str.length',
        'let reversed = ""'
      ],
      testCases: [
        { input: "craft", expected: "tfarc", label: "solve('craft')" },
        { input: "cyber", expected: "rebyc", label: "solve('cyber')" },
      ],
      validator: (code: string) => {
        try {
          if (!code || code.includes('pass') && !code.includes('return') || code.trim().length < 20) {
            return { passed: false, output: '❌ Error: Incomplete solution. Write logic to return the reversed string.' };
          }
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: '❌ Error: solve function is not defined.' };
          const res1 = fn("craft");
          const res2 = fn("cyber");
          if (res1 === "tfarc" && res2 === "rebyc") {
            return { passed: true, output: `✅ All Test Cases Passed!\n• solve('craft') => 'tfarc'\n• solve('cyber') => 'rebyc'` };
          }
          return { passed: false, output: `❌ Test Failed: Received '${res1}', Expected 'tfarc'` };
        } catch (err: any) {
          return { passed: false, output: `❌ Syntax/Runtime Error: ${err.message}` };
        }
      }
    },
    {
      id: 'c2',
      stage: 2,
      bossName: 'Redstone Overclock Golem',
      bossAvatar: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'Protocol 2 — Even Register Sum Accumulator',
      instructions: 'The Golem is overloading bus registers with odd integers. Implement `solve(arr)` to filter ONLY even numbers from the array and return their sum.',
      starterCodeJs: `function solve(arr) {\n  // Filter even numbers and return their sum\n  \n}`,
      starterCodePy: `def solve(arr: list[int]) -> int:\n    # Sum of even integers in arr\n    pass`,
      solutionHint: 'Filter using modulo (n % 2 === 0) and accumulate using reduce or sum().',
      quickSnippets: [
        'return arr.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);',
        'return sum(x for x in arr if x % 2 == 0)',
        'if (n % 2 === 0)',
        'let total = 0;'
      ],
      testCases: [
        { input: [1, 2, 3, 4, 5, 6], expected: 12, label: "solve([1,2,3,4,5,6])" },
        { input: [10, 15, 20], expected: 30, label: "solve([10,15,20])" },
      ],
      validator: (code: string) => {
        try {
          if (!code || code.includes('pass') && !code.includes('return') || code.trim().length < 20) {
            return { passed: false, output: '❌ Error: Incomplete solution. Write logic to filter and sum even integers.' };
          }
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: '❌ Error: solve function is not defined.' };
          const r1 = fn([1, 2, 3, 4, 5, 6]);
          const r2 = fn([10, 15, 20]);
          if (r1 === 12 && r2 === 30) {
            return { passed: true, output: `✅ All Test Cases Passed!\n• solve([1,2,3,4,5,6]) => 12\n• solve([10,15,20]) => 30` };
          }
          return { passed: false, output: `❌ Test Failed: Received ${r1}, Expected 12` };
        } catch (err: any) {
          return { passed: false, output: `❌ Syntax/Runtime Error: ${err.message}` };
        }
      }
    },
    {
      id: 'c3',
      stage: 3,
      bossName: 'Ender Daemon: Core Nexus Prime',
      bossAvatar: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'Protocol 3 — Target Two-Sum Hash Invariant',
      instructions: 'The Ender Core requires two memory address indices whose values add up to `target`. Implement `solve(nums, target)` to return the 0-based index pair `[i, j]`.',
      starterCodeJs: `function solve(nums, target) {\n  // Return indices [i, j] such that nums[i] + nums[j] == target\n  \n}`,
      starterCodePy: `def solve(nums: list[int], target: int) -> list[int]:\n    # Return [i, j] of elements summing to target\n    pass`,
      solutionHint: 'Use a Hash Map object / dictionary to store complement indices in O(N) time.',
      quickSnippets: [
        'const map = {}; for (let i = 0; i < nums.length; i++) { const d = target - nums[i]; if (d in map) return [map[d], i]; map[nums[i]] = i; } return [];',
        'seen = {}; for i, n in enumerate(nums): if target - n in seen: return [seen[target - n], i]; seen[n] = i',
        'for (let i = 0; i < nums.length; i++)',
        'return [i, j];'
      ],
      testCases: [
        { input: "nums=[2,7,11,15], target=9", expected: "[0,1]", label: "solve([2,7,11,15], 9)" },
        { input: "nums=[3,2,4], target=6", expected: "[1,2]", label: "solve([3,2,4], 6)" },
      ],
      validator: (code: string) => {
        try {
          if (!code || code.includes('pass') && !code.includes('return') || code.trim().length < 25) {
            return { passed: false, output: '❌ Error: Incomplete solution. Write logic to find index pairs.' };
          }
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: '❌ Error: solve function is not defined.' };
          const r1 = fn([2, 7, 11, 15], 9);
          const r2 = fn([3, 2, 4], 6);
          const ok1 = Array.isArray(r1) && r1[0] === 0 && r1[1] === 1;
          const ok2 = Array.isArray(r2) && r2[0] === 1 && r2[1] === 2;
          if (ok1 && ok2) {
            return { passed: true, output: `✅ Target Sum Confirmed!\n• [2,7,11,15], target=9 => [0,1]\n• [3,2,4], target=6 => [1,2]` };
          }
          return { passed: false, output: `❌ Test Failed: Received ${JSON.stringify(r1)}, Expected [0,1]` };
        } catch (err: any) {
          return { passed: false, output: `❌ Syntax/Runtime Error: ${err.message}` };
        }
      }
    }
  ];

  const currentChallenge = challenges[currentStageIdx];
  const [code, setCode] = useState(currentChallenge.starterCodeJs);

  const handleLanguageChange = (lang: 'javascript' | 'python') => {
    sounds.playClick();
    setLanguage(lang);
    if (lang === 'python') {
      setCode(currentChallenge.starterCodePy);
    } else {
      setCode(currentChallenge.starterCodeJs);
    }
  };

  const handleCastSpell = (spellType: 'attack' | 'heal' | 'hint') => {
    sounds.playClick();

    if (spellType === 'heal') {
      const healed = Math.min(100, playerHp + 25);
      setPlayerHp(healed);
      sounds.playSuccess();
      setCombatLog(prev => [`🛡️ REDSTONE SHIELD ACTIVATED: Restored +25 HP! Current HP: ${healed}/100`, ...prev.slice(0, 5)]);
      return;
    }

    if (spellType === 'hint') {
      setShowHint(true);
      sounds.playClick();
      setCombatLog(prev => [`💡 TACTICAL HINT DEPLOYED: ${currentChallenge.solutionHint}`, ...prev.slice(0, 5)]);
      return;
    }

    // Attack Spell (Execute Code Solution)
    setIsExecuting(true);
    setOutputConsole("Compiling and executing test suite in isolated sandbox...");

    setTimeout(() => {
      setIsExecuting(false);
      const result = currentChallenge.validator(code);
      setOutputConsole(result.output);

      if (result.passed) {
        // SUCCESS: Inflict damage on Boss
        sounds.playSuccess();
        setAttackAnimation('player');
        const damage = 50;
        const newBossHp = Math.max(0, bossHp - damage);
        setBossHp(newBossHp);
        setCombatLog(prev => [
          `⚔️ CRITICAL STRIKE! Your verified algorithm inflicted ${damage} damage on ${currentChallenge.bossName}!`,
          ...prev.slice(0, 5)
        ]);

        if (newBossHp <= 0) {
          // Advance only if boss is defeated
          if (currentStageIdx < challenges.length - 1) {
            sounds.playLevelUp();
            setTimeout(() => {
              const nextIdx = currentStageIdx + 1;
              setCurrentStageIdx(nextIdx);
              setBossHp(100);
              setCode(language === 'python' ? challenges[nextIdx].starterCodePy : challenges[nextIdx].starterCodeJs);
              setShowHint(false);
              setCombatLog(prev => [
                `⚡ BOSS DEFEATED! Advancing to Stage ${nextIdx + 1}: ${challenges[nextIdx].bossName}!`,
                ...prev
              ]);
            }, 1200);
          } else {
            // Whole game completed
            sounds.playLevelUp();
            setIsVictorious(true);
            completeGame('code-combat', 300, 120);
          }
        }
      } else {
        // FAILURE: Strictly block advancement and deal counter-attack damage to player
        sounds.playError();
        setAttackAnimation('boss');
        const counterDamage = 25;
        const newPlayerHp = Math.max(0, playerHp - counterDamage);
        setPlayerHp(newPlayerHp);
        setCombatLog(prev => [
          `💥 ERROR COUNTER-ATTACK! The boss exploited your logic bug. You took ${counterDamage} damage! Fix your code to proceed.`,
          ...prev.slice(0, 5)
        ]);

        if (newPlayerHp <= 0) {
          setIsGameOver(true);
        }
      }

      setTimeout(() => setAttackAnimation(null), 800);
    }, 400);
  };

  const handleResetGame = () => {
    sounds.playClick();
    setPlayerHp(100);
    setBossHp(100);
    setIsGameOver(false);
    setIsVictorious(false);
    setCurrentStageIdx(0);
    setCode(challenges[0].starterCodeJs);
    setShowHint(false);
    setCombatLog(['⚔️ Simulation reset. Re-engaging combat protocol.']);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 relative z-10 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/games"
            onClick={() => sounds.playClick()}
            className="inline-flex items-center gap-1.5 text-xs font-cyber text-slate-400 hover:text-emerald-400 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Arcade Hub
          </Link>
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-white flex items-center gap-2">
            <Swords className="w-6 h-6 text-emerald-400 animate-bounce" />
            <span>CODE COMBAT: RPG ARENA</span>
          </h1>
          <p className="text-xs text-slate-400">
            Stage {currentChallenge.stage} of {challenges.length} • {currentChallenge.title}
          </p>
        </div>

        {/* Stage Progress Indicators */}
        <div className="flex items-center gap-2">
          {challenges.map((c, idx) => (
            <div
              key={c.id}
              className={`px-3 py-1.5 rounded-xl text-xs font-cyber font-bold uppercase transition-all flex items-center gap-1.5 border ${
                currentStageIdx === idx
                  ? 'bg-emerald-500 text-black border-emerald-400 shadow-glow-emerald scale-105'
                  : currentStageIdx > idx
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-900 text-slate-600 border-slate-800'
              }`}
            >
              <span>Stage {c.stage}</span>
              {currentStageIdx > idx ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : null}
            </div>
          ))}
        </div>
      </div>

      {/* Battle Arena Visual Screen */}
      <div className="rounded-3xl bg-[#070B1F]/90 border border-emerald-500/30 p-6 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Player Combatant Card */}
          <div className={`p-4 rounded-2xl bg-[#050510] border transition-all duration-300 ${
            attackAnimation === 'player' ? 'border-emerald-400 scale-105 shadow-glow-emerald' : 'border-slate-800'
          }`}>
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
                  alt="Player"
                  className="w-16 h-16 rounded-xl object-cover border-2 border-emerald-400 shadow-glow-emerald"
                />
                <span className="absolute -bottom-2 -right-2 px-2 py-0.2 rounded-full bg-emerald-400 text-black font-cyber font-extrabold text-[9px]">
                  LVL {user?.level || 5}
                </span>
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-sm text-white">{user?.username || 'AlexCrafts'}</span>
                  <span className="font-cyber font-bold text-xs text-emerald-400">{playerHp}/100 HP</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300 rounded-full"
                    style={{ width: `${playerHp}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Boss Combatant Card */}
          <div className={`p-4 rounded-2xl bg-[#050510] border transition-all duration-300 ${
            attackAnimation === 'boss' ? 'border-red-500 scale-105 shadow-[0_0_25px_rgba(239,68,68,0.5)]' : 'border-slate-800'
          }`}>
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={currentChallenge.bossAvatar}
                  alt={currentChallenge.bossName}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-red-500"
                />
                <span className="absolute -bottom-2 -right-2 px-2 py-0.2 rounded-full bg-red-500 text-white font-cyber font-extrabold text-[9px]">
                  BOSS
                </span>
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-sm text-red-400">{currentChallenge.bossName}</span>
                  <span className="font-cyber font-bold text-xs text-red-400">{bossHp}/100 HP</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-amber-500 transition-all duration-300 rounded-full"
                    style={{ width: `${bossHp}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Combat Action Buttons & Spells */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCastSpell('heal')}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 font-cyber font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <Heart className="w-3.5 h-3.5 fill-emerald-400" /> +25 HP Shield
            </button>
            <button
              onClick={() => handleCastSpell('hint')}
              className="px-3.5 py-1.5 rounded-xl bg-amber-950/60 hover:bg-amber-900/80 border border-amber-500/40 text-amber-300 font-cyber font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Socratic Hint
            </button>
          </div>

          <div className="text-[11px] font-cyber text-slate-400">
            Pass all test cases to inflict 50 damage & advance stage.
          </div>
        </div>
      </div>

      {/* Main Grid: Code Editor on Left, Instructions/Console on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Code Editor (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-3xl bg-[#070B1F] border border-emerald-500/30 overflow-hidden shadow-2xl">
            
            {/* Editor Toolbar */}
            <div className="px-4 py-3 bg-[#0B1026] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-code text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5" /> solution.{language === 'python' ? 'py' : 'js'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleLanguageChange('javascript')}
                  className={`px-3 py-1 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${
                    language === 'javascript' ? 'bg-emerald-400 text-black shadow-glow-emerald' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  JavaScript
                </button>
                <button
                  onClick={() => handleLanguageChange('python')}
                  className={`px-3 py-1 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${
                    language === 'python' ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Python
                </button>
              </div>
            </div>

            {/* Hint Banner */}
            {showHint && (
              <div className="p-3 bg-amber-950/60 border-b border-amber-500/40 text-xs text-amber-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>💡 {currentChallenge.solutionHint}</span>
              </div>
            )}

            {/* Code Input */}
            <div className="p-4 bg-[#04050E]">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={7}
                spellCheck={false}
                className="w-full bg-transparent font-code text-xs sm:text-sm text-emerald-300 focus:outline-none resize-none leading-relaxed"
                placeholder="Write your solution here..."
              />

              {/* Mobile Quick Code Snippets Toolbar */}
              <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <span className="text-[9px] font-cyber text-slate-500 uppercase tracking-widest flex-shrink-0">
                  Touch Shortcuts:
                </span>
                {currentChallenge.quickSnippets.map((snippet, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setCode(prev => `${prev}\n  ${snippet}`);
                    }}
                    className="flex-shrink-0 px-2.5 py-1 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 font-code text-[11px] active:scale-95 transition-all"
                  >
                    + {snippet}
                  </button>
                ))}
              </div>
            </div>

            {/* Execution Trigger Bar */}
            <div className="p-4 bg-[#0B1026] border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] font-cyber text-slate-400">
                Sandboxed Client Evaluation Engine
              </span>
              <button
                onClick={() => handleCastSpell('attack')}
                disabled={isExecuting}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-500 hover:opacity-90 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-emerald flex items-center gap-2 active:scale-95 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isExecuting ? 'Running Tests...' : 'Execute Attack Protocol ⚔️'}</span>
              </button>
            </div>
          </div>

          {/* Test Case Evaluation Console */}
          <div className="p-4 rounded-3xl bg-[#0B1026]/90 border border-slate-800 space-y-2">
            <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Sandbox Test Suite Console</span>
            </h3>
            <pre className="p-3 rounded-2xl bg-[#04050E] text-xs font-code text-cyan-300 whitespace-pre-wrap leading-relaxed border border-white/5 min-h-[60px]">
              {outputConsole}
            </pre>
          </div>
        </div>

        {/* Right Column: Mission Briefing & Combat Log */}
        <div className="space-y-4">
          
          {/* Challenge Mission Briefing */}
          <div className="p-5 rounded-3xl bg-[#0B1026]/90 border border-emerald-500/30 space-y-3">
            <h3 className="font-heading font-black text-base text-white">MISSION OBJECTIVE</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{currentChallenge.instructions}</p>
            
            <div className="p-3 rounded-2xl bg-[#04050E] border border-white/10 space-y-1.5">
              <div className="text-[10px] font-cyber text-slate-400 uppercase">Test Suite Requirements:</div>
              {currentChallenge.testCases.map((tc, idx) => (
                <div key={idx} className="text-xs font-code text-emerald-400 flex items-center justify-between">
                  <span>{tc.label}</span>
                  <span className="text-slate-400">→ {JSON.stringify(tc.expected)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Combat Log */}
          <div className="p-5 rounded-3xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase">Live Combat Telemetry</h3>
            <div className="space-y-2 text-xs">
              {combatLog.map((log, idx) => (
                <div key={idx} className="p-2 rounded-xl bg-[#04050E] border border-white/5 text-slate-300 font-sans leading-snug">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Victory Modal */}
      <AnimatePresence>
        {isVictorious && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#0B1026] border border-emerald-400 shadow-glow-emerald text-center space-y-6">
              <Trophy className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-heading font-black text-white">VICTORY ACHIEVED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You conquered all algorithm stages, defeated the Ender Daemon, and restored the mainframe server!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-2xl bg-black/50 border border-emerald-400/40 text-emerald-300 font-bold">
                  +300 XP
                </div>
                <div className="p-3 rounded-2xl bg-black/50 border border-emerald-400/40 text-emerald-300 font-bold">
                  +120 Emeralds 💎
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleResetGame}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-cyber text-xs uppercase font-bold text-slate-200"
                >
                  Replay Arena
                </button>
                <Link
                  to="/dashboard"
                  onClick={() => sounds.playWarp()}
                  className="flex-1 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-cyber text-xs uppercase font-black shadow-glow-emerald text-center"
                >
                  Dashboard ⚡
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Modal */}
      <AnimatePresence>
        {isGameOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#1A0A0E] border border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)] text-center space-y-6">
              <XCircle className="w-16 h-16 text-red-500 mx-auto animate-pulse" />
              <div>
                <h2 className="text-3xl font-heading font-black text-white">SYSTEM DEFEATED</h2>
                <p className="text-xs text-slate-300 mt-2">
                  Your HP reached 0 from logic errors. Regroup, inspect the hints, and re-engage the battle!
                </p>
              </div>

              <button
                onClick={handleResetGame}
                className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-cyber text-xs uppercase font-black shadow-lg"
              >
                Respawn & Try Again 🔄
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
