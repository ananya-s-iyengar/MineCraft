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
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  HelpCircle, 
  Sparkles,
  Trophy,
  Cpu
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
  starterCodePy: string;
  starterCodeJs: string;
  solutionHint: string;
  testCases: { input: any; expected: any; label: string }[];
  validator: (userJsCode: string) => { passed: boolean; output: string; details?: string };
}

export const CodeCombatGame: React.FC = () => {
  const { completeGame, user } = useGame();
  
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [language, setLanguage] = useState<'javascript' | 'python'>('javascript');
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(100);
  const [combatLog, setCombatLog] = useState<string[]>([
    "Battle Initialized! The Null Corruptor stands before you. Write clean code to strike!"
  ]);
  const [outputConsole, setOutputConsole] = useState<string>('Ready for execution.');
  const [isExecuting, setIsExecuting] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isVictorious, setIsVictorious] = useState(false);
  const [attackAnimation, setAttackAnimation] = useState<'player' | 'boss' | null>(null);

  const challenges: Challenge[] = [
    {
      id: 'c1',
      stage: 1,
      bossName: 'Byte-Worm Corruptor',
      bossAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'String Reversal Protocol',
      instructions: 'The worm is encrypting packets by reversing memory arrays. Implement a function `solve(str)` that reverses the given string to reflect the attack.',
      starterCodeJs: `function solve(str) {\n  // Write your code to reverse the string\n  return str.split('').reverse().join('');\n}`,
      starterCodePy: `def solve(s: str) -> str:\n    # Return reversed string\n    return s[::-1]`,
      solutionHint: 'In JavaScript: str.split("").reverse().join(""). In Python: s[::-1].',
      testCases: [
        { input: "craft", expected: "tfarc", label: "solve('craft')" },
        { input: "cyber", expected: "rebyc", label: "solve('cyber')" },
      ],
      validator: (code: string) => {
        try {
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: 'Error: solve is not a function.' };
          const res1 = fn("craft");
          const res2 = fn("cyber");
          if (res1 === "tfarc" && res2 === "rebyc") {
            return { passed: true, output: `Test Cases Passed!\nsolve('craft') => 'tfarc'\nsolve('cyber') => 'rebyc'` };
          }
          return { passed: false, output: `Test Failed. Received: ${res1}, Expected: 'tfarc'` };
        } catch (err: any) {
          return { passed: false, output: `Syntax/Runtime Error: ${err.message}` };
        }
      }
    },
    {
      id: 'c2',
      stage: 2,
      bossName: 'Null-Golem Overclocker',
      bossAvatar: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'Even Filter & Accumulator',
      instructions: 'The golem is overloading core registers with odd integers. Implement `solve(arr)` to filter only even numbers and return their sum.',
      starterCodeJs: `function solve(arr) {\n  // Filter even numbers and return their sum\n  return arr.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);\n}`,
      starterCodePy: `def solve(arr: list[int]) -> int:\n    # Sum of even integers\n    return sum(x for x in arr if x % 2 == 0)`,
      solutionHint: 'Use modulo operator (n % 2 === 0) with a reduce or sum comprehension.',
      testCases: [
        { input: [1, 2, 3, 4, 5, 6], expected: 12, label: "solve([1,2,3,4,5,6])" },
        { input: [10, 15, 20], expected: 30, label: "solve([10,15,20])" },
      ],
      validator: (code: string) => {
        try {
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: 'Error: solve is not a function.' };
          const r1 = fn([1, 2, 3, 4, 5, 6]);
          const r2 = fn([10, 15, 20]);
          if (r1 === 12 && r2 === 30) {
            return { passed: true, output: `Test Cases Passed!\n[1,2,3,4,5,6] => 12\n[10,15,20] => 30` };
          }
          return { passed: false, output: `Test Failed. Received: ${r1}, Expected: 12` };
        } catch (err: any) {
          return { passed: false, output: `Syntax/Runtime Error: ${err.message}` };
        }
      }
    },
    {
      id: 'c3',
      stage: 3,
      bossName: 'Quantum Daemon: Nexus Prime',
      bossAvatar: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
      bossHp: 100,
      title: 'Target Two-Sum Invariant',
      instructions: 'The Prime Daemon requires two memory address indices that add up to `target`. Implement `solve(nums, target)` to return the 0-based indices `[i, j]`.',
      starterCodeJs: `function solve(nums, target) {\n  // Return indices [i, j] such that nums[i] + nums[j] == target\n  const map = {};\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (diff in map) return [map[diff], i];\n    map[nums[i]] = i;\n  }\n  return [];\n}`,
      starterCodePy: `def solve(nums: list[int], target: int) -> list[int]:\n    # Return [i, j] of elements summing to target\n    seen = {}\n    for i, num in enumerate(nums):\n        if target - num in seen:\n            return [seen[target - num], i]\n        seen[num] = i\n    return []`,
      solutionHint: 'Use a Hash Map with O(N) time complexity to store complements.',
      testCases: [
        { input: "nums=[2,7,11,15], target=9", expected: "[0,1]", label: "solve([2,7,11,15], 9)" },
        { input: "nums=[3,2,4], target=6", expected: "[1,2]", label: "solve([3,2,4], 6)" },
      ],
      validator: (code: string) => {
        try {
          const fn = new Function(`${code}; return solve;`)();
          if (typeof fn !== 'function') return { passed: false, output: 'Error: solve is not a function.' };
          const r1 = fn([2, 7, 11, 15], 9);
          const r2 = fn([3, 2, 4], 6);
          const ok1 = Array.isArray(r1) && r1[0] === 0 && r1[1] === 1;
          const ok2 = Array.isArray(r2) && r2[0] === 1 && r2[1] === 2;
          if (ok1 && ok2) {
            return { passed: true, output: `Target Sum Confirmed!\n[2,7,11,15], 9 => [0,1]\n[3,2,4], 6 => [1,2]` };
          }
          return { passed: false, output: `Test Failed. Received: ${JSON.stringify(r1)}, Expected: [0,1]` };
        } catch (err: any) {
          return { passed: false, output: `Syntax/Runtime Error: ${err.message}` };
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

  const handleExecute = () => {
    sounds.playClick();
    setIsExecuting(true);
    setOutputConsole("Compiling and executing isolated test suites...");

    setTimeout(() => {
      setIsExecuting(false);
      const result = currentChallenge.validator(code);
      setOutputConsole(result.output);

      if (result.passed) {
        sounds.playSuccess();
        setAttackAnimation('player');
        const newBossHp = Math.max(0, bossHp - 50);
        setBossHp(newBossHp);
        setCombatLog(prev => [
          `⚔️ CRITICAL STRIKE! Your solution was verified. Inflicted 50 damage on ${currentChallenge.bossName}.`,
          ...prev.slice(0, 5)
        ]);

        if (newBossHp <= 0) {
          // Stage cleared
          if (currentStageIdx < challenges.length - 1) {
            sounds.playLevelUp();
            setTimeout(() => {
              const nextIdx = currentStageIdx + 1;
              setCurrentStageIdx(nextIdx);
              setBossHp(100);
              setCode(language === 'python' ? challenges[nextIdx].starterCodePy : challenges[nextIdx].starterCodeJs);
              setCombatLog(prev => [
                `⚡ BOSS DEFEATED! Advancing to Stage ${nextIdx + 1}: ${challenges[nextIdx].bossName}!`,
                ...prev
              ]);
            }, 1000);
          } else {
            // Whole game won
            sounds.playLevelUp();
            setIsVictorious(true);
            completeGame('code-combat', 300, 120);
          }
        }
      } else {
        sounds.playError();
        setAttackAnimation('boss');
        const newPlayerHp = Math.max(0, playerHp - 25);
        setPlayerHp(newPlayerHp);
        setCombatLog(prev => [
          `💥 ERROR COUNTER-ATTACK! The boss exploited your logic bug. You took 25 damage.`,
          ...prev.slice(0, 5)
        ]);

        if (newPlayerHp <= 0) {
          setIsGameOver(true);
        }
      }

      setTimeout(() => setAttackAnimation(null), 800);
    }, 450);
  };

  const handleReset = () => {
    sounds.playClick();
    setPlayerHp(100);
    setBossHp(100);
    setIsGameOver(false);
    setIsVictorious(false);
    setCurrentStageIdx(0);
    setCode(challenges[0].starterCodeJs);
    setCombatLog(["Simulation reset. Re-engaging combat protocol."]);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 relative z-10">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/games"
            onClick={() => sounds.playClick()}
            className="inline-flex items-center gap-1.5 text-xs font-cyber text-slate-400 hover:text-cyan-400 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Arcade
          </Link>
          <h1 className="text-2xl sm:text-3xl font-cyber font-black text-white flex items-center gap-2">
            <Terminal className="w-6 h-6 text-cyan-400" />
            <span>CODE COMBAT: RPG ARENA</span>
          </h1>
          <p className="text-xs text-slate-400">
            Stage {currentChallenge.stage} of {challenges.length} • {currentChallenge.title}
          </p>
        </div>

        {/* Language selector & reset */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-[#0B1026] border border-cyan-500/30 flex items-center">
            <button
              onClick={() => handleLanguageChange('javascript')}
              className={`px-3 py-1 rounded text-xs font-cyber font-semibold uppercase ${language === 'javascript' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'}`}
            >
              JavaScript
            </button>
            <button
              onClick={() => handleLanguageChange('python')}
              className={`px-3 py-1 rounded text-xs font-cyber font-semibold uppercase ${language === 'python' ? 'bg-purple-500 text-black' : 'text-slate-400 hover:text-white'}`}
            >
              Python
            </button>
          </div>
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Restart Battle"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Battle Visual Arena HUD */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Player HUD */}
        <div className={`p-4 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/40 shadow-xl transition-all ${attackAnimation === 'player' ? 'ring-4 ring-cyan-400 shadow-glow-cyan scale-[1.02]' : ''}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
                alt="Player"
                className="w-12 h-12 rounded-xl object-cover border-2 border-cyan-400"
              />
              <div>
                <div className="font-cyber font-bold text-sm text-white">{user?.username || 'Cadet'}</div>
                <div className="text-[10px] font-cyber text-cyan-400">CLASS: {user?.characterClass || 'Architect'}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-cyber font-bold text-xs text-cyan-300 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                <span>{playerHp} / 100 HP</span>
              </div>
            </div>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${playerHp}%` }}
            />
          </div>
        </div>

        {/* Boss HUD */}
        <div className={`p-4 rounded-2xl bg-[#0B1026]/90 border border-red-500/40 shadow-xl transition-all ${attackAnimation === 'boss' ? 'ring-4 ring-red-400 shadow-glow-pink scale-[1.02]' : ''}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <img
                src={currentChallenge.bossAvatar}
                alt="Boss"
                className="w-12 h-12 rounded-xl object-cover border-2 border-red-500"
              />
              <div>
                <div className="font-cyber font-bold text-sm text-white">{currentChallenge.bossName}</div>
                <div className="text-[10px] font-cyber text-red-400">STAGE {currentChallenge.stage} BOSS</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-cyber font-bold text-xs text-red-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                <span>{bossHp} / 100 HP</span>
              </div>
            </div>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-red-500 to-amber-500 transition-all duration-300"
              style={{ width: `${bossHp}%` }}
            />
          </div>
        </div>

      </div>

      {/* Main Workspace: Code Editor & Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Code Editor */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl bg-[#070B1F] border border-cyan-500/30 overflow-hidden shadow-2xl">
            {/* Editor Top Bar */}
            <div className="px-4 py-2.5 bg-[#0B1026] border-b border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                <span className="font-code text-slate-300 ml-2">combat_solution.{language === 'javascript' ? 'js' : 'py'}</span>
              </div>

              <button
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-cyber text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Hide Hint' : 'AI Tactical Hint'}
              </button>
            </div>

            {/* Hint Box */}
            {showHint && (
              <div className="p-3 bg-amber-950/40 border-b border-amber-500/30 text-xs text-amber-200">
                💡 Tactical Hint: {currentChallenge.solutionHint}
              </div>
            )}

            {/* Mobile Touch Quick Keypad Bar */}
            <div className="px-3 py-2 bg-[#080d24] border-b border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
              {(language === 'python'
                ? ['return', 'def', 'if', 'else', 'in', '[::-1]', 'sum()', '==', ':', '[]', '{}', '()']
                : ['return', 'function', 'filter', 'reduce', 'map', '=>', '===', ';', '[]', '{}', '()']
              ).map((token) => (
                <button
                  key={token}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setCode(prev => prev + (token.endsWith('()') ? token.slice(0, -1) : ' ' + token));
                  }}
                  className="px-2 py-1 rounded-md bg-[#0D1432] hover:bg-cyan-950 text-cyan-300 border border-cyan-800/40 text-[11px] font-code font-semibold shrink-0 active:scale-95 transition-all"
                >
                  {token}
                </button>
              ))}
            </div>

            {/* Editor Area */}
            <div className="p-4 bg-[#050510]">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={8}
                spellCheck={false}
                className="w-full bg-transparent font-code text-xs text-cyan-300 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Editor Action Bottom Bar */}
            <div className="p-3 bg-[#0B1026] border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-cyber text-slate-400">
                Client Sandbox Execution • Safe Isolated VM
              </span>

              <button
                onClick={handleExecute}
                disabled={isExecuting || isGameOver || isVictorious}
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 disabled:opacity-40 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan flex items-center gap-2 transition-all hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isExecuting ? 'Casting Spell...' : 'Execute Combat Code'}</span>
              </button>
            </div>
          </div>

          {/* Console Output */}
          <div className="p-4 rounded-xl bg-[#050510] border border-slate-800 font-code text-xs space-y-1">
            <div className="text-[10px] font-cyber text-slate-500 uppercase tracking-wider mb-1">
              Terminal Execution Output:
            </div>
            <pre className="text-slate-300 whitespace-pre-wrap">{outputConsole}</pre>
          </div>
        </div>

        {/* Right Col: Mission Instructions & Combat Logs */}
        <div className="space-y-4">
          
          {/* Instructions Card */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-3">
            <h3 className="font-cyber font-black text-base text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>CHALLENGE OBJECTIVE</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentChallenge.instructions}
            </p>

            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <span className="text-[10px] font-cyber text-slate-400 uppercase">Test Verification Cases:</span>
              {currentChallenge.testCases.map((tc, idx) => (
                <div key={idx} className="p-2 rounded bg-[#050510] border border-white/5 font-code text-[11px] text-slate-300 flex justify-between">
                  <span>{tc.label}</span>
                  <span className="text-cyan-400">&rarr; {JSON.stringify(tc.expected)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Combat Log */}
          <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-2">
            <h4 className="font-cyber font-bold text-xs text-slate-300 uppercase">Live Battle Telemetry</h4>
            <div className="space-y-1 text-xs">
              {combatLog.map((log, i) => (
                <div key={i} className="text-slate-400 text-[11px] leading-tight">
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
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#0E1538] border border-cyan-400 shadow-glow-cyan text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">VICTORY ACHIEVED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You conquered all 3 stages of Code Combat and purged the Null Order virus!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-cyan-400/40 text-cyan-300">
                  +300 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +120 Emeralds 💎
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  to="/games"
                  onClick={() => sounds.playClick()}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-cyber text-xs uppercase font-bold text-slate-200"
                >
                  Arcade Hub
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => sounds.playWarp()}
                  className="flex-1 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-cyber text-xs uppercase font-black"
                >
                  Command Center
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
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#1f0b12] border border-red-500 shadow-glow-pink text-center space-y-6">
              <AlertCircle className="w-16 h-16 text-red-400 mx-auto animate-pulse" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">SYSTEM CORRUPTED</h2>
                <p className="text-xs text-slate-300 mt-2">
                  Your HP dropped to 0. Revise the algorithmic logic and re-engage the battle!
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-black font-cyber text-xs uppercase font-black transition-all"
              >
                Reboot System & Retry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
