import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  RotateCcw, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  ArrowLeft, 
  HelpCircle, 
  Trophy, 
  DollarSign, 
  Scale, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface Anomaly {
  id: string;
  name: string;
  account: string;
  reportedAmount: number;
  correctAmount: number;
  fraudType: string;
  description: string;
  solutionJournal: string;
  solved: boolean;
}

export const AccountingDetectiveGame: React.FC = () => {
  const { completeGame } = useGame();

  const [anomalies, setAnomalies] = useState<Anomaly[]>([
    {
      id: 'a1',
      name: 'Unearned Revenue Front-loading',
      account: 'Accounts Receivable',
      reportedAmount: 150000,
      correctAmount: 50000,
      fraudType: 'Premature Revenue Recognition',
      description: '$100,000 in unearned service contracts were booked as completed revenue before services were rendered.',
      solutionJournal: 'Debit Revenue $100,000 | Credit Deferred Revenue $100,000',
      solved: false,
    },
    {
      id: 'a2',
      name: 'Unrecorded Short-term Loan',
      account: 'Notes Payable',
      reportedAmount: 20000,
      correctAmount: 120000,
      fraudType: 'Hidden Liability',
      description: '$100,000 emergency bridge loan was kept off the liability ledger to artificially boost liquidity ratios.',
      solutionJournal: 'Debit Cash / Retained Earnings $100,000 | Credit Notes Payable $100,000',
      solved: false,
    },
    {
      id: 'a3',
      name: 'Reversed Depreciation Journal',
      account: 'Accumulated Depreciation',
      reportedAmount: -30000,
      correctAmount: 30000,
      fraudType: 'Contra-Asset Manipulation',
      description: 'Depreciation was credited into Assets instead of debiting Depreciation Expense and crediting Accumulated Depreciation.',
      solutionJournal: 'Debit Depreciation Expense $30,000 | Credit Accumulated Depreciation $30,000',
      solved: false,
    },
    {
      id: 'a4',
      name: 'Phantom Inventory Overvaluation',
      account: 'Inventory',
      reportedAmount: 220000,
      correctAmount: 140000,
      fraudType: 'Asset Overstatement',
      description: 'Obsolescent hardware stock was recorded at original retail price rather than Lower of Cost or Net Realizable Value (LCNRV).',
      solutionJournal: 'Debit Cost of Goods Sold $80,000 | Credit Inventory $80,000',
      solved: false,
    }
  ]);

  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null);
  const [auditScore, setAuditScore] = useState(0);
  const [isVictorious, setIsVictorious] = useState(false);

  const solvedCount = anomalies.filter(a => a.solved).length;

  // Calculate dynamic balance sheet values
  const totalAssets = 450000 - anomalies.filter(a => a.solved && (a.id === 'a1' || a.id === 'a4')).reduce((acc, a) => acc + (a.reportedAmount - a.correctAmount), 0);
  const totalLiabilities = 150000 + (anomalies.find(a => a.id === 'a2')?.solved ? 100000 : 0);
  const totalEquity = totalAssets - totalLiabilities;

  const handleFixAnomaly = (id: string) => {
    sounds.playSuccess();
    setAnomalies(prev => prev.map(a => a.id === id ? { ...a, solved: true } : a));
    setSelectedAnomaly(null);
    const newScore = auditScore + 25;
    setAuditScore(newScore);

    if (solvedCount + 1 === anomalies.length) {
      sounds.playLevelUp();
      setIsVictorious(true);
      completeGame('accounting-detective', 320, 130);
    }
  };

  const handleReset = () => {
    sounds.playClick();
    setAnomalies(prev => prev.map(a => ({ ...a, solved: false })));
    setAuditScore(0);
    setIsVictorious(false);
    setSelectedAnomaly(null);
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
            <Search className="w-6 h-6 text-emerald-400" />
            <span>ACCOUNTING DETECTIVE: FORENSIC AUDIT</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Trade Empire • Uncover cooking of books and restore balance sheet integrity
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-cyber text-xs">
            Audit Clearance: {solvedCount} / {anomalies.length} Resolved
          </div>
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Reset Audit Case"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Financial Equation Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#0B1026] border border-cyan-500/30">
          <div className="text-[10px] font-cyber text-cyan-400 uppercase">Total Assets</div>
          <div className="text-xl font-cyber font-bold text-white mt-1">${totalAssets.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400">Cash, AR, Inventory, Equipment</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0B1026] border border-red-500/30">
          <div className="text-[10px] font-cyber text-red-400 uppercase">Total Liabilities</div>
          <div className="text-xl font-cyber font-bold text-white mt-1">${totalLiabilities.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400">Payables, Notes, Accruals</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0B1026] border border-emerald-500/30">
          <div className="text-[10px] font-cyber text-emerald-400 uppercase">Shareholders' Equity</div>
          <div className="text-xl font-cyber font-bold text-white mt-1">${totalEquity.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400">Assets - Liabilities</div>
        </div>
      </div>

      {/* Main Forensic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Financial Statement Ledger Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-emerald-500/30 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-cyber font-bold text-base text-white">CORRUPT CORP GENERAL BALANCE SHEET</h3>
                <p className="text-xs text-slate-400">Click on suspicious line-items to conduct forensic audit inspection</p>
              </div>
              <span className="text-xs font-cyber text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/40">
                Audited: {Math.round((solvedCount / anomalies.length) * 100)}%
              </span>
            </div>

            <div className="space-y-2">
              {anomalies.map((item) => {
                const isSelected = selectedAnomaly?.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedAnomaly(item);
                    }}
                    className={`w-full p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                      item.solved
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                        : isSelected
                        ? 'bg-[#121B42] border-cyan-400 shadow-glow-cyan'
                        : 'bg-[#050510] border-white/10 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-cyber font-bold text-sm text-white">{item.account}</span>
                        {item.solved ? (
                          <span className="text-[10px] font-cyber px-2 py-0.2 rounded bg-emerald-900/60 text-emerald-300 border border-emerald-500 flex items-center gap-1">
                            <Check className="w-3 h-3" /> AUDITED
                          </span>
                        ) : (
                          <span className="text-[10px] font-cyber px-2 py-0.2 rounded bg-red-950/80 text-red-300 border border-red-500/40 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> SUSPECT
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{item.name} • {item.fraudType}</div>
                    </div>

                    <div className="text-right">
                      <div className="font-cyber font-bold text-sm text-white">
                        ${item.solved ? item.correctAmount.toLocaleString() : item.reportedAmount.toLocaleString()}
                      </div>
                      {!item.solved && (
                        <div className="text-[10px] text-red-400 line-through">
                          Reported: ${item.reportedAmount.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Forensic Evidence Binder & Journal Adjustment */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-emerald-500/30 space-y-4">
            <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>FORENSIC ADJUSTMENT BINDER</span>
            </h3>

            {selectedAnomaly ? (
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-cyber text-cyan-400 font-semibold">{selectedAnomaly.fraudType}</div>
                  <h4 className="font-cyber font-bold text-base text-white">{selectedAnomaly.name}</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {selectedAnomaly.description}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#050510] border border-white/10 space-y-1 text-xs">
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">Correct Adjusting Journal Entry:</div>
                  <div className="font-code text-emerald-300 font-semibold">
                    {selectedAnomaly.solutionJournal}
                  </div>
                </div>

                {!selectedAnomaly.solved ? (
                  <button
                    onClick={() => handleFixAnomaly(selectedAnomaly.id)}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-300 hover:to-cyan-400 text-black font-cyber font-bold text-xs uppercase tracking-wider shadow-glow-emerald transition-all"
                  >
                    Post Journal Correction & Restate Balance
                  </button>
                ) : (
                  <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500 text-center font-cyber text-xs text-emerald-300">
                    ✓ Journal Entry Restated & Balanced
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                Select a ledger item on the left to inspect forensic evidence and post double-entry adjusting journals.
              </div>
            )}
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
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#0E1538] border border-emerald-400 shadow-glow-emerald text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">AUDIT REPORT APPROVED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  All 4 fraudulent manipulations were rectified. Corporate accounting standards GAAP & IFRS have been fully restored!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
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
                  className="flex-1 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-cyber text-xs uppercase font-black"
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
