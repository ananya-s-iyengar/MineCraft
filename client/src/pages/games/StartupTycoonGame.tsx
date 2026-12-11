import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, 
  RotateCcw, 
  TrendingUp, 
  Users, 
  DollarSign, 
  ArrowLeft, 
  Trophy, 
  Zap, 
  AlertCircle,
  Building,
  CheckCircle,
  Award,
  Sparkles
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface StartupState {
  month: number;
  cash: number;
  monthlyRevenue: number;
  monthlyBurn: number;
  users: number;
  valuation: number;
  engineers: number;
  marketers: number;
  productQuality: number;
  eventsLog: string[];
}

export const StartupTycoonGame: React.FC = () => {
  const { completeGame } = useGame();

  const [state, setState] = useState<StartupState>({
    month: 1,
    cash: 150000,
    monthlyRevenue: 2500,
    monthlyBurn: 12000,
    users: 450,
    valuation: 250000,
    engineers: 2,
    marketers: 1,
    productQuality: 50,
    eventsLog: ["Startup Founded! Seed Capital: $150,000. Goal: Reach $1M valuation before Month 12."]
  });

  const [isGameOver, setIsGameOver] = useState(false);
  const [isVictorious, setIsVictorious] = useState(false);

  // Actions
  const hireEngineer = () => {
    if (state.cash < 15000) {
      sounds.playError();
      return;
    }
    sounds.playClick();
    setState(prev => ({
      ...prev,
      cash: prev.cash - 15000,
      monthlyBurn: prev.monthlyBurn + 6000,
      engineers: prev.engineers + 1,
      productQuality: prev.productQuality + 15,
      eventsLog: [`Hired a Senior Full-Stack Engineer! Product velocity increased.`, ...prev.eventsLog.slice(0, 6)]
    }));
  };

  const hireMarketer = () => {
    if (state.cash < 12000) {
      sounds.playError();
      return;
    }
    sounds.playClick();
    setState(prev => ({
      ...prev,
      cash: prev.cash - 12000,
      monthlyBurn: prev.monthlyBurn + 5000,
      marketers: prev.marketers + 1,
      eventsLog: [`Hired a Growth Marketing Specialist! User acquisition rate boosted.`, ...prev.eventsLog.slice(0, 6)]
    }));
  };

  const runAdCampaign = () => {
    if (state.cash < 10000) {
      sounds.playError();
      return;
    }
    sounds.playClick();
    const newUsers = Math.floor(800 + state.marketers * 600);
    const newRev = Math.floor(newUsers * 4.5);
    setState(prev => ({
      ...prev,
      cash: prev.cash - 10000,
      users: prev.users + newUsers,
      monthlyRevenue: prev.monthlyRevenue + newRev,
      eventsLog: [`Ran Viral Growth Campaign! Acquired ${newUsers} new paying users.`, ...prev.eventsLog.slice(0, 6)]
    }));
  };

  const advanceMonth = () => {
    sounds.playClick();
    const netCashFlow = state.monthlyRevenue - state.monthlyBurn;
    const newCash = state.cash + netCashFlow;
    const nextMonth = state.month + 1;
    const userGrowth = Math.floor(state.users * (0.15 + state.marketers * 0.08));
    const nextUsers = state.users + userGrowth;
    const nextRev = Math.floor(state.monthlyRevenue + userGrowth * 3.8);
    const nextValuation = Math.floor(nextRev * 32 + nextUsers * 120 + state.productQuality * 2000);

    // Random business event
    let eventNotice = `Month ${nextMonth} Financials: Revenue $${nextRev.toLocaleString()} | Burn $${state.monthlyBurn.toLocaleString()}`;
    const rand = Math.random();
    let bonusCash = 0;

    if (rand > 0.75) {
      bonusCash = 75000;
      eventNotice = `🎉 Angel Syndicate Investment! An angel investor backed your vision with +$75,000 cash.`;
      sounds.playSuccess();
    } else if (rand < 0.2) {
      eventNotice = `⚠️ Server Infrastructure Spike! Scaled AWS clusters, incurring $5,000 unexpected maintenance.`;
    }

    const finalCash = newCash + bonusCash;

    if (finalCash <= 0) {
      sounds.playError();
      setIsGameOver(true);
    } else if (nextValuation >= 1000000 || nextMonth > 12) {
      if (nextValuation >= 1000000) {
        sounds.playLevelUp();
        setIsVictorious(true);
        completeGame('startup-tycoon', 360, 160);
      } else {
        sounds.playError();
        setIsGameOver(true);
      }
    }

    setState(prev => ({
      ...prev,
      month: nextMonth,
      cash: finalCash,
      users: nextUsers,
      monthlyRevenue: nextRev,
      valuation: nextValuation,
      eventsLog: [eventNotice, ...prev.eventsLog.slice(0, 6)]
    }));
  };

  const handleReset = () => {
    sounds.playClick();
    setState({
      month: 1,
      cash: 150000,
      monthlyRevenue: 2500,
      monthlyBurn: 12000,
      users: 450,
      valuation: 250000,
      engineers: 2,
      marketers: 1,
      productQuality: 50,
      eventsLog: ["Startup Founded! Seed Capital: $150,000. Goal: Reach $1M valuation before Month 12."]
    });
    setIsGameOver(false);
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
            <Rocket className="w-6 h-6 text-amber-400" />
            <span>STARTUP TYCOON: UNICORN LAB</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Executive City • Month {state.month} of 12 • Reach $1,000,000 Company Valuation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Restart Startup"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Financial Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0B1026] border border-amber-500/30">
          <div className="text-[10px] font-cyber text-amber-400 uppercase">Valuation Target</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">
            ${state.valuation.toLocaleString()}
          </div>
          <div className="text-[10px] text-amber-300 font-cyber">Goal: $1,000,000</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-cyan-500/30">
          <div className="text-[10px] font-cyber text-cyan-400 uppercase">Cash In Bank</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">
            ${state.cash.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400">Burn: -${state.monthlyBurn.toLocaleString()}/mo</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-emerald-500/30">
          <div className="text-[10px] font-cyber text-emerald-400 uppercase">Monthly Revenue</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">
            ${state.monthlyRevenue.toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-300">Net: ${(state.monthlyRevenue - state.monthlyBurn).toLocaleString()}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-purple-500/30">
          <div className="text-[10px] font-cyber text-purple-400 uppercase">Active Users</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">
            {state.users.toLocaleString()}
          </div>
          <div className="text-[10px] text-purple-300">{state.engineers} Devs • {state.marketers} Growth</div>
        </div>
      </div>

      {/* Main Grid: Management Decisions & Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Executive Decision Actions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-amber-500/30 space-y-4">
            <h3 className="font-cyber font-bold text-base text-white flex items-center gap-2">
              <Building className="w-4 h-4 text-amber-400" />
              <span>MONTHLY EXECUTIVE ACTIONS</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={hireEngineer}
                disabled={state.cash < 15000}
                className="p-4 rounded-xl bg-[#050510] border border-cyan-500/30 hover:border-cyan-400 disabled:opacity-40 text-left transition-all group"
              >
                <div className="font-cyber font-bold text-xs text-cyan-300">Hire Senior Engineer</div>
                <div className="text-[10px] text-slate-400 mt-1">Cost: $15k • +$6k/mo Burn</div>
                <div className="text-[10px] text-cyan-400 mt-2 font-semibold">+15 Product Quality</div>
              </button>

              <button
                onClick={hireMarketer}
                disabled={state.cash < 12000}
                className="p-4 rounded-xl bg-[#050510] border border-purple-500/30 hover:border-purple-400 disabled:opacity-40 text-left transition-all group"
              >
                <div className="font-cyber font-bold text-xs text-purple-300">Hire Growth Marketer</div>
                <div className="text-[10px] text-slate-400 mt-1">Cost: $12k • +$5k/mo Burn</div>
                <div className="text-[10px] text-purple-400 mt-2 font-semibold">+8% Viral Acquisition</div>
              </button>

              <button
                onClick={runAdCampaign}
                disabled={state.cash < 10000}
                className="p-4 rounded-xl bg-[#050510] border border-emerald-500/30 hover:border-emerald-400 disabled:opacity-40 text-left transition-all group"
              >
                <div className="font-cyber font-bold text-xs text-emerald-300">Run Growth Campaign</div>
                <div className="text-[10px] text-slate-400 mt-1">Cost: $10,000 ad spend</div>
                <div className="text-[10px] text-emerald-400 mt-2 font-semibold">Immediate User Surge</div>
              </button>
            </div>

            {/* Advance Month Button */}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={advanceMonth}
                disabled={isGameOver || isVictorious}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-gold transition-all flex items-center justify-center gap-2"
              >
                <span>Advance to Month {state.month + 1} & Calculate Financials</span>
                <TrendingUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Events Telemetry Log */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <h4 className="font-cyber font-bold text-xs text-slate-300 uppercase">Boardroom Event Feed</h4>
            <div className="space-y-2 text-xs">
              {state.eventsLog.map((ev, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-[#050510] border border-white/5 text-slate-300 text-[11px] leading-relaxed">
                  {ev}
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
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#141208] border border-amber-400 shadow-glow-gold text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">UNICORN VALUATION REACHED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  Your startup surpassed $1,000,000 in enterprise valuation with sustainable unit economics!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-amber-400/40 text-amber-300">
                  +360 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +160 Emeralds 💎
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
                  className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-cyber text-xs uppercase font-black"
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
                <h2 className="text-3xl font-cyber font-black text-white">RUNWAY DEPLETED</h2>
                <p className="text-xs text-slate-300 mt-2">
                  Your cash balance reached $0 or you ran out of months. Rebalance burn rate vs CAC in the next round!
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-black font-cyber text-xs uppercase font-black transition-all"
              >
                Incorporate New Startup
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
