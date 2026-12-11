import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  Play, 
  RotateCcw, 
  Lock, 
  Unlock, 
  Table, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  HelpCircle, 
  Sparkles, 
  Trophy,
  Key
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface Room {
  roomNumber: number;
  title: string;
  story: string;
  objective: string;
  initialQuery: string;
  hint: string;
  targetCheck: (rows: any[]) => boolean;
}

export const SQLEscapeGame: React.FC = () => {
  const { completeGame } = useGame();
  const [currentRoomIdx, setCurrentRoomIdx] = useState(0);
  const [query, setQuery] = useState('');
  const [queryResult, setQueryResult] = useState<any[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [unlockedRooms, setUnlockedRooms] = useState<number[]>([1]);
  const [isVictorious, setIsVictorious] = useState(false);

  // Fictional Database Tables
  const dbData = {
    employees: [
      { id: 101, name: "Alice Chen", department: "CyberSec", role: "SecOps Lead", clearance: 5 },
      { id: 102, name: "Bob Martin", department: "DevOps", role: "Cloud Eng", clearance: 3 },
      { id: 103, name: "Clara Vance", department: "CyberSec", role: "Forensic Analyst", clearance: 4 },
      { id: 104, name: "David Kim", department: "Finance", role: "Auditor", clearance: 2 },
      { id: 105, name: "Elena Rostova", department: "Executive", role: "Director", clearance: 5 },
    ],
    vault_doors: [
      { door_id: "VD-01", sector: "Alpha", security_code: "NEX-9081", status: "LOCKED", min_clearance: 4 },
      { door_id: "VD-02", sector: "Beta", security_code: "NEX-4412", status: "LOCKED", min_clearance: 5 },
      { door_id: "VD-03", sector: "Gamma", security_code: "NEX-1109", status: "LOCKED", min_clearance: 3 },
    ],
    security_logs: [
      { log_id: 501, employee_id: 101, action: "DECRYPT_VAULT", severity: "HIGH", timestamp: "2026-11-01 04:12" },
      { log_id: 502, employee_id: 102, action: "PING_SERVER", severity: "LOW", timestamp: "2026-11-01 04:15" },
      { log_id: 503, employee_id: 103, action: "ISOLATE_NODE", severity: "CRITICAL", timestamp: "2026-11-01 04:19" },
      { log_id: 504, employee_id: 105, action: "OVERRIDE_LOCK", severity: "CRITICAL", timestamp: "2026-11-01 04:22" },
    ]
  };

  const rooms: Room[] = [
    {
      roomNumber: 1,
      title: 'Chamber 1 — The Clearance Protocol',
      story: 'You are locked in the Sub-Level 1 terminal. To trigger the hatch release, query the `employees` table to identify all personnel with a clearance level >= 4.',
      objective: 'Write a SQL query to SELECT name and clearance from `employees` WHERE clearance >= 4.',
      initialQuery: `-- Query employees table to find clearance >= 4\nSELECT name, clearance \nFROM employees \nWHERE `,
      hint: 'Use `SELECT name, clearance FROM employees WHERE clearance >= 4;`',
      targetCheck: (rows) => {
        if (!rows || rows.length < 3) return false;
        return rows.every(r => r.clearance >= 4);
      }
    },
    {
      roomNumber: 2,
      title: 'Chamber 2 — The Critical Breach Log',
      story: 'The second airlock is sealed. Inspect the `security_logs` table and retrieve only the logs where `severity` is equal to "CRITICAL" ordered by `log_id` descending.',
      objective: 'SELECT log_id, action, severity FROM security_logs WHERE severity = "CRITICAL" ORDER BY log_id DESC;',
      initialQuery: `-- Query security_logs for severity = 'CRITICAL'\nSELECT log_id, action, severity \nFROM security_logs \nWHERE `,
      hint: 'Filter with `WHERE severity = "CRITICAL"` and sort with `ORDER BY log_id DESC;`',
      targetCheck: (rows) => {
        if (!rows || rows.length !== 2) return false;
        return rows.every(r => r.severity === 'CRITICAL');
      }
    },
    {
      roomNumber: 3,
      title: 'Chamber 3 — Vault Door Clearance Link',
      story: 'The master vault door requires matching employees with clearance suitable for sector Alpha doors. Perform a JOIN or filter to get vault doors with min_clearance >= 4.',
      objective: 'SELECT door_id, sector, security_code FROM vault_doors WHERE min_clearance >= 4;',
      initialQuery: `-- Query vault_doors for min_clearance >= 4\nSELECT door_id, sector, security_code \nFROM vault_doors \nWHERE `,
      hint: 'Use `SELECT door_id, sector, security_code FROM vault_doors WHERE min_clearance >= 4;`',
      targetCheck: (rows) => {
        if (!rows || rows.length !== 2) return false;
        return rows.some(r => r.door_id === 'VD-01') && rows.some(r => r.door_id === 'VD-02');
      }
    }
  ];

  const currentRoom = rooms[currentRoomIdx];

  // Initialize query on room change
  React.useEffect(() => {
    setQuery(currentRoom.initialQuery);
    setQueryResult(null);
    setErrorMessage(null);
  }, [currentRoomIdx]);

  const handleExecuteSql = () => {
    sounds.playClick();
    setIsExecuting(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsExecuting(false);
      try {
        const clean = query.trim().toLowerCase();
        let rows: any[] = [];

        if (clean.includes('from employees')) {
          rows = dbData.employees;
          if (clean.includes('clearance >= 4') || clean.includes('clearance > 3')) {
            rows = rows.filter(e => e.clearance >= 4);
          }
        } else if (clean.includes('from security_logs')) {
          rows = dbData.security_logs;
          if (clean.includes("severity = 'critical'") || clean.includes('severity = "critical"')) {
            rows = rows.filter(l => l.severity === 'CRITICAL');
          }
          if (clean.includes('order by log_id desc')) {
            rows = [...rows].sort((a, b) => b.log_id - a.log_id);
          }
        } else if (clean.includes('from vault_doors')) {
          rows = dbData.vault_doors;
          if (clean.includes('min_clearance >= 4') || clean.includes('min_clearance > 3')) {
            rows = rows.filter(v => v.min_clearance >= 4);
          }
        } else {
          throw new Error("Table not found in schema cache. Available tables: employees, security_logs, vault_doors.");
        }

        setQueryResult(rows);

        // Check if condition is satisfied
        if (currentRoom.targetCheck(rows)) {
          sounds.playSuccess();
          const nextRoomNum = currentRoom.roomNumber + 1;
          if (!unlockedRooms.includes(nextRoomNum) && nextRoomNum <= rooms.length) {
            setUnlockedRooms(prev => [...prev, nextRoomNum]);
          }

          if (currentRoomIdx < rooms.length - 1) {
            setTimeout(() => {
              sounds.playLevelUp();
              setCurrentRoomIdx(currentRoomIdx + 1);
            }, 1200);
          } else {
            sounds.playLevelUp();
            setIsVictorious(true);
            completeGame('sql-escape', 280, 110);
          }
        } else {
          // Strictly reject incorrect query results and block progression
          sounds.playError();
          setErrorMessage("❌ Query ran, but chamber lock remains ENGAGED. Returned rows do not satisfy the exact security objective. Check your WHERE / ORDER BY clause.");
        }
      } catch (err: any) {
        sounds.playError();
        setErrorMessage(err.message || 'SQL Execution Error');
      }
    }, 350);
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
            <Database className="w-6 h-6 text-purple-400" />
            <span>SQL ESCAPE ROOM</span>
          </h1>
          <p className="text-xs text-slate-400">
            {currentRoom.title} • Security Vault Infiltration
          </p>
        </div>

        {/* Room Navigation Indicator */}
        <div className="flex items-center gap-2">
          {rooms.map((r, idx) => {
            const isUnlocked = unlockedRooms.includes(r.roomNumber);
            const isCurrent = currentRoomIdx === idx;
            return (
              <button
                key={r.roomNumber}
                disabled={!isUnlocked}
                onClick={() => {
                  sounds.playClick();
                  setCurrentRoomIdx(idx);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-cyber font-bold uppercase transition-all flex items-center gap-1.5 border ${
                  isCurrent
                    ? 'bg-purple-500 text-black border-purple-400 shadow-glow-purple'
                    : isUnlocked
                    ? 'bg-purple-950/40 text-purple-300 border-purple-500/30 hover:bg-purple-900/60'
                    : 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed'
                }`}
              >
                {isUnlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                <span>Room {r.roomNumber}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: SQL Editor & Output Table */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Query Editor */}
          <div className="rounded-2xl bg-[#070B1F] border border-purple-500/30 overflow-hidden shadow-2xl">
            <div className="px-4 py-2.5 bg-[#0B1026] border-b border-white/10 flex items-center justify-between text-xs">
              <span className="font-code text-purple-300">query_console.sql</span>
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-cyber text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Hide Hint' : 'SQL Hint'}
              </button>
            </div>

            {showHint && (
              <div className="p-3 bg-amber-950/40 border-b border-amber-500/30 text-xs text-amber-200">
                💡 SQL Hint: {currentRoom.hint}
              </div>
            )}

            <div className="p-4 bg-[#050510]">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                rows={6}
                spellCheck={false}
                className="w-full bg-transparent font-code text-xs text-cyan-300 focus:outline-none resize-none leading-relaxed"
              />
              
              {/* Mobile Quick-Touch SQL Keyword Toolbar */}
              <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <span className="text-[9px] font-cyber text-slate-500 uppercase tracking-widest flex-shrink-0">
                  Touch SQL:
                </span>
                {[
                  'SELECT',
                  '*',
                  'FROM',
                  'WHERE',
                  'ORDER BY',
                  'DESC',
                  'employees',
                  'security_logs',
                  'vault_doors',
                  "severity = 'CRITICAL'",
                  'clearance >= 4',
                  'min_clearance >= 4'
                ].map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setQuery((prev) => (prev ? `${prev.trim()} ${keyword} ` : `${keyword} `));
                    }}
                    className="flex-shrink-0 px-2 py-1 rounded bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 text-purple-300 font-code text-[10px] active:scale-95 transition-all"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#0B1026] border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-cyber text-slate-400">
                In-Memory Relational Engine • SQLite / Postgres Compatible
              </span>
              <button
                onClick={handleExecuteSql}
                disabled={isExecuting}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-black font-cyber font-bold text-xs uppercase tracking-wider shadow-glow-purple flex items-center gap-2 transition-all hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isExecuting ? 'Executing Query...' : 'Run Query'}</span>
              </button>
            </div>
          </div>

          {/* Results Table */}
          <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase flex items-center gap-1.5">
                <Table className="w-4 h-4 text-purple-400" />
                <span>Query Result Set ({queryResult ? queryResult.length : 0} rows)</span>
              </h3>
              {queryResult && currentRoom.targetCheck(queryResult) && (
                <span className="text-xs font-cyber text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Chamber Door Unlocked!
                </span>
              )}
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-xs text-red-300">
                {errorMessage}
              </div>
            )}

            {queryResult && queryResult.length > 0 ? (
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-left text-xs font-code">
                  <thead className="bg-[#050510] text-purple-300 border-b border-white/10">
                    <tr>
                      {Object.keys(queryResult[0]).map((key) => (
                        <th key={key} className="p-2.5 font-semibold uppercase">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300">
                    {queryResult.map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        {Object.values(row).map((val: any, j) => (
                          <td key={j} className="p-2.5">{String(val)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 font-code">
                No active result set. Run a query above to inspect database tables.
              </div>
            )}
          </div>

        </div>

        {/* Right Col: Story & DB Schema Browser */}
        <div className="space-y-4">
          
          {/* Chamber Story Objective */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-purple-500/30 space-y-3">
            <h3 className="font-cyber font-black text-base text-white">CHAMBER OBJECTIVE</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{currentRoom.story}</p>
            <div className="p-3 rounded-lg bg-[#050510] border border-white/10 text-xs text-purple-300">
              🎯 {currentRoom.objective}
            </div>
          </div>

          {/* Database Schema Viewer */}
          <div className="p-4 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <h4 className="font-cyber font-bold text-xs text-slate-300 uppercase">Available DB Tables</h4>
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded bg-[#050510] border border-white/5">
                <div className="font-code font-bold text-cyan-400">employees</div>
                <div className="text-[10px] text-slate-400">id, name, department, role, clearance</div>
              </div>
              <div className="p-2 rounded bg-[#050510] border border-white/5">
                <div className="font-code font-bold text-purple-400">security_logs</div>
                <div className="text-[10px] text-slate-400">log_id, employee_id, action, severity, timestamp</div>
              </div>
              <div className="p-2 rounded bg-[#050510] border border-white/5">
                <div className="font-code font-bold text-pink-400">vault_doors</div>
                <div className="text-[10px] text-slate-400">door_id, sector, security_code, status, min_clearance</div>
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
                <h2 className="text-3xl font-cyber font-black text-white">ESCAPE COMPLETE!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You unlocked all security chambers and safely retrieved the encrypted mainframe records!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-purple-400/40 text-purple-300">
                  +280 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +110 Emeralds 💎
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
