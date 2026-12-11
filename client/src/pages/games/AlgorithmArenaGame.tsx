import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  RotateCcw, 
  Play, 
  Pause, 
  ArrowLeft, 
  Trophy, 
  Sparkles, 
  Grid, 
  BarChart, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

export const AlgorithmArenaGame: React.FC = () => {
  const { completeGame } = useGame();

  const [activeTab, setActiveTab] = useState<'sorting' | 'pathfinding'>('sorting');
  
  // Sorting State
  const initialArray = [45, 12, 85, 32, 89, 21, 64, 53, 9, 77, 39, 58];
  const [array, setArray] = useState<number[]>(initialArray);
  const [sortingAlgo, setSortingAlgo] = useState<'bubble' | 'quick'>('bubble');
  const [isSorting, setIsSorting] = useState(false);
  const [comparedIndices, setComparedIndices] = useState<number[]>([]);
  const [swappedIndices, setSwappedIndices] = useState<number[]>([]);

  // Pathfinding Grid State (8x8)
  const [grid, setGrid] = useState<number[][]>(() => {
    const g = Array(8).fill(0).map(() => Array(8).fill(0));
    g[2][2] = 1; g[2][3] = 1; g[2][4] = 1; // Wall obstacles
    g[5][3] = 1; g[5][4] = 1; g[5][5] = 1;
    return g;
  });
  const [pathCells, setPathCells] = useState<[number, number][]>([]);
  const [visitedCells, setVisitedCells] = useState<[number, number][]>([]);

  const [isVictorious, setIsVictorious] = useState(false);

  // Sorting Visualizer Engine
  const runBubbleSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparedIndices([j, j + 1]);
        sounds.playHover();
        await new Promise(r => setTimeout(r, 120));

        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setSwappedIndices([j, j + 1]);
          setArray([...arr]);
          await new Promise(r => setTimeout(r, 120));
        }
        setSwappedIndices([]);
      }
    }

    setComparedIndices([]);
    setIsSorting(false);
    sounds.playLevelUp();
    setIsVictorious(true);
    completeGame('algorithm-arena', 320, 130);
  };

  // BFS Pathfinding Engine
  const runBfsPathfinding = async () => {
    sounds.playClick();
    const start: [number, number] = [0, 0];
    const end: [number, number] = [7, 7];

    const queue: [number, number, [number, number][]][] = [[start[0], start[1], [start]]];
    const visited = new Set<string>();
    visited.add(`${start[0]},${start[1]}`);

    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const visitedList: [number, number][] = [];

    while (queue.length > 0) {
      const [r, c, path] = queue.shift()!;
      visitedList.push([r, c]);
      setVisitedCells([...visitedList]);
      await new Promise(res => setTimeout(res, 35));

      if (r === end[0] && c === end[1]) {
        setPathCells(path);
        sounds.playSuccess();
        setIsVictorious(true);
        completeGame('algorithm-arena', 320, 130);
        return;
      }

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && grid[nr][nc] === 0 && !visited.has(`${nr},${nc}`)) {
          visited.add(`${nr},${nc}`);
          queue.push([nr, nc, [...path, [nr, nc]]]);
        }
      }
    }
  };

  const toggleWall = (r: number, c: number) => {
    if ((r === 0 && c === 0) || (r === 7 && c === 7)) return;
    sounds.playClick();
    setGrid(prev => {
      const next = prev.map(row => [...row]);
      next[r][c] = next[r][c] === 1 ? 0 : 1;
      return next;
    });
  };

  const handleReset = () => {
    sounds.playClick();
    setArray(initialArray);
    setComparedIndices([]);
    setSwappedIndices([]);
    setPathCells([]);
    setVisitedCells([]);
    setIsVictorious(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 relative z-10">
      
      {/* Header */}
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
            <Cpu className="w-6 h-6 text-purple-400" />
            <span>ALGORITHM ARENA: VISUALIZER</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Techverse • Interactive Sorting & Graph Pathfinding Visual Engine
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-[#0B1026] border border-purple-500/30 flex items-center">
            <button
              onClick={() => { sounds.playClick(); setActiveTab('sorting'); }}
              className={`px-3 py-1.5 rounded text-xs font-cyber font-semibold uppercase ${activeTab === 'sorting' ? 'bg-purple-500 text-black' : 'text-slate-400 hover:text-white'}`}
            >
              Sorting
            </button>
            <button
              onClick={() => { sounds.playClick(); setActiveTab('pathfinding'); }}
              className={`px-3 py-1.5 rounded text-xs font-cyber font-semibold uppercase ${activeTab === 'pathfinding' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'}`}
            >
              Pathfinding
            </button>
          </div>
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Reset Visualizer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Visual Arena Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Interactive Canvas/Chart Area */}
        <div className="lg:col-span-2 space-y-4">
          
          {activeTab === 'sorting' ? (
            <div className="p-6 rounded-2xl bg-[#0B1026]/90 border border-purple-500/30 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-cyber font-bold text-base text-white">BUBBLE SORT VISUALIZER</h3>
                  <div className="text-xs text-purple-300">Time Complexity: O(N²) worst/avg • O(1) space</div>
                </div>

                <button
                  onClick={runBubbleSort}
                  disabled={isSorting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 disabled:opacity-40 text-black font-cyber font-bold text-xs uppercase tracking-wider shadow-glow-purple flex items-center gap-2 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>{isSorting ? 'Sorting in Progress...' : 'Run Bubble Sort'}</span>
                </button>
              </div>

              {/* Animated Bars Canvas */}
              <div className="h-64 flex items-end justify-between gap-2 p-4 bg-[#050510] rounded-xl border border-white/10">
                {array.map((val, idx) => {
                  const isCompared = comparedIndices.includes(idx);
                  const isSwapped = swappedIndices.includes(idx);

                  return (
                    <motion.div
                      key={idx}
                      layout
                      className="flex-1 rounded-t flex flex-col items-center justify-end transition-colors relative"
                      style={{
                        height: `${val}%`,
                        backgroundColor: isSwapped
                          ? '#EC4899'
                          : isCompared
                          ? '#00E5FF'
                          : '#8B5CF6'
                      }}
                    >
                      <span className="text-[10px] font-cyber text-black font-bold mb-1">
                        {val}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-cyber font-bold text-base text-white">BREADTH-FIRST SEARCH (BFS) MAZE SOLVER</h3>
                  <div className="text-xs text-cyan-300">Guarantees shortest unweighted path • Click cells to toggle walls</div>
                </div>

                <button
                  onClick={runBfsPathfinding}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-cyber font-bold text-xs uppercase tracking-wider shadow-glow-cyan flex items-center gap-2 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>Find Shortest Path</span>
                </button>
              </div>

              {/* Grid 8x8 */}
              <div className="grid grid-cols-8 gap-1.5 p-4 bg-[#050510] rounded-xl border border-white/10 max-w-md mx-auto aspect-square">
                {grid.map((row, r) =>
                  row.map((cell, c) => {
                    const isStart = r === 0 && c === 0;
                    const isEnd = r === 7 && c === 7;
                    const isWall = cell === 1;
                    const isPath = pathCells.some(([pr, pc]) => pr === r && pc === c);
                    const isVisited = visitedCells.some(([vr, vc]) => vr === r && vc === c);

                    let bgColor = 'bg-slate-900/60 hover:bg-slate-800 border-white/5';
                    if (isStart) bgColor = 'bg-emerald-500 border-emerald-400 text-black font-bold';
                    else if (isEnd) bgColor = 'bg-pink-500 border-pink-400 text-black font-bold';
                    else if (isWall) bgColor = 'bg-slate-700 border-slate-600';
                    else if (isPath) bgColor = 'bg-cyan-400 border-cyan-300 shadow-glow-cyan animate-pulse';
                    else if (isVisited) bgColor = 'bg-cyan-950/60 border-cyan-800';

                    return (
                      <button
                        key={`${r}-${c}`}
                        onClick={() => toggleWall(r, c)}
                        className={`rounded-md border flex items-center justify-center text-[10px] font-cyber transition-colors ${bgColor}`}
                      >
                        {isStart ? 'S' : isEnd ? 'E' : ''}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Col: Complexity & Theory Dossier */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-purple-500/30 space-y-4">
            <h3 className="font-cyber font-bold text-sm text-white uppercase">ALGORITHMIC COMPLEXITY</h3>
            
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-[#050510] border border-white/10 space-y-1">
                <div className="text-[10px] font-cyber text-purple-400 uppercase">Bubble Sort:</div>
                <div className="text-slate-300">Repeatedly swaps adjacent elements if they are in wrong order. Best: O(N) when sorted.</div>
              </div>

              <div className="p-3 rounded-lg bg-[#050510] border border-white/10 space-y-1">
                <div className="text-[10px] font-cyber text-cyan-400 uppercase">BFS Shortest Path:</div>
                <div className="text-slate-300">Explores all neighbor nodes at current depth prior to moving deeper. Optimal for unweighted grids. Time: O(V + E).</div>
              </div>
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
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#0E1538] border border-purple-400 shadow-glow-purple text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">ALGORITHM MASTERED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You visualized and verified the algorithmic invariants with optimal time complexity!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-purple-400/40 text-purple-300">
                  +320 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +130 Emeralds 💎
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
                  className="flex-1 py-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-cyber text-xs uppercase font-black"
                >
                  Command Center
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
