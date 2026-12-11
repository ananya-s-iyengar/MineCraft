import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  RotateCcw, 
  DollarSign, 
  Users, 
  Target, 
  ArrowLeft, 
  Trophy, 
  Zap, 
  AlertCircle,
  BarChart2,
  Sparkles
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface Channel {
  id: string;
  name: string;
  allocated: number;
  expectedCac: number;
  expectedLtv: number;
  description: string;
}

export const MarketingWarsGame: React.FC = () => {
  const { completeGame } = useGame();

  const [round, setRound] = useState(1);
  const [totalBudget, setTotalBudget] = useState(25000);
  const [channels, setChannels] = useState<Channel[]>([
    { id: 'search', name: 'Google Search Ads', allocated: 10000, expectedCac: 45, expectedLtv: 160, description: 'High-intent search keyword bidding targeting decision makers.' },
    { id: 'viral', name: 'Short-Form Viral Video', allocated: 5000, expectedCac: 20, expectedLtv: 75, description: 'TikTok & Reels content creators with high virality potential.' },
    { id: 'b2b', name: 'LinkedIn B2B Account Campaigns', allocated: 7000, expectedCac: 120, expectedLtv: 450, description: 'Sponsored executive InMail and retargeting high-LTV enterprise buyers.' },
    { id: 'seo', name: 'SEO & Technical Content', allocated: 3000, expectedCac: 15, expectedLtv: 120, description: 'Compounding organic traffic with high domain authority backlinking.' },
  ]);

  const [playerScore, setPlayerScore] = useState(0);
  const [competitorScore, setCompetitorScore] = useState(0);
  const [roundHistory, setRoundHistory] = useState<any[]>([]);
  const [isVictorious, setIsVictorious] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const totalAllocated = channels.reduce((sum, ch) => sum + ch.allocated, 0);

  const handleSliderChange = (id: string, val: number) => {
    setChannels(prev => prev.map(ch => ch.id === id ? { ...ch, allocated: val } : ch));
  };

  const handleLaunchCampaign = () => {
    sounds.playClick();
    if (totalAllocated > totalBudget) {
      sounds.playError();
      alert("Budget limit exceeded! Total allocation must not exceed $" + totalBudget.toLocaleString());
      return;
    }

    // Compute player outcome
    let totalCustomers = 0;
    let totalRevenue = 0;

    channels.forEach(ch => {
      if (ch.allocated > 0) {
        const cust = Math.floor(ch.allocated / ch.expectedCac);
        const rev = Math.floor(cust * ch.expectedLtv);
        totalCustomers += cust;
        totalRevenue += rev;
      }
    });

    const playerRoas = totalAllocated > 0 ? (totalRevenue / totalAllocated).toFixed(2) : "0.00";
    
    // Competitor outcome
    const compRevenue = Math.floor(totalBudget * (2.4 + Math.random() * 0.8));
    const compWon = totalRevenue >= compRevenue;

    const newPlayerScore = playerScore + (compWon ? 1 : 0);
    const newCompScore = competitorScore + (compWon ? 0 : 1);
    setPlayerScore(newPlayerScore);
    setCompetitorScore(newCompScore);

    const historyEntry = {
      round,
      playerRev: totalRevenue,
      compRev: compRevenue,
      roas: playerRoas,
      customers: totalCustomers,
      winner: compWon ? 'Player' : 'Competitor'
    };
    setRoundHistory(prev => [historyEntry, ...prev]);

    if (round < 3) {
      sounds.playSuccess();
      setRound(round + 1);
    } else {
      if (newPlayerScore >= 2) {
        sounds.playLevelUp();
        setIsVictorious(true);
        completeGame('marketing-wars', 300, 120);
      } else {
        sounds.playError();
        setIsGameOver(true);
      }
    }
  };

  const handleReset = () => {
    sounds.playClick();
    setRound(1);
    setPlayerScore(0);
    setCompetitorScore(0);
    setRoundHistory([]);
    setIsVictorious(false);
    setIsGameOver(false);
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
            <TrendingUp className="w-6 h-6 text-amber-400" />
            <span>MARKETING WARS: CAC vs ROAS BATTLE</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Executive City • Round {round} of 3 • Allocate Budget to Out-scale Competitor AI
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white self-start sm:self-auto"
          title="Restart Simulation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Battle Score Board */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0B1026] border border-amber-500/30">
          <div className="text-[10px] font-cyber text-amber-400 uppercase">Available Campaign Budget</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">${totalBudget.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400">Allocated: ${totalAllocated.toLocaleString()}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-cyan-500/30">
          <div className="text-[10px] font-cyber text-cyan-400 uppercase">Your Round Wins</div>
          <div className="text-2xl font-cyber font-bold text-cyan-400 mt-1">{playerScore} / 3</div>
          <div className="text-[10px] text-slate-400">Target: Win at least 2</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-red-500/30">
          <div className="text-[10px] font-cyber text-red-400 uppercase">Competitor AI Wins</div>
          <div className="text-2xl font-cyber font-bold text-red-400 mt-1">{competitorScore} / 3</div>
          <div className="text-[10px] text-red-300">Rival Corporate Syndicate</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-emerald-500/30">
          <div className="text-[10px] font-cyber text-emerald-400 uppercase">Remaining Budget</div>
          <div className="text-2xl font-cyber font-bold text-emerald-400 mt-1">
            ${Math.max(0, totalBudget - totalAllocated).toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-300">Ready to deploy</div>
        </div>
      </div>

      {/* Main Grid: Channels & Battle Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Multi-Channel Budget Allocation */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-amber-500/30 space-y-4 shadow-xl">
            <h3 className="font-cyber font-bold text-base text-white">ADVERTISING CHANNEL ALLOCATOR</h3>

            <div className="space-y-4">
              {channels.map((ch) => (
                <div key={ch.id} className="p-4 rounded-xl bg-[#050510] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-cyber font-bold text-sm text-white">{ch.name}</div>
                      <div className="text-[11px] text-slate-400">Est. CAC: ${ch.expectedCac} • LTV: ${ch.expectedLtv}</div>
                    </div>
                    <div className="font-cyber font-bold text-base text-amber-400">
                      ${ch.allocated.toLocaleString()}
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max={totalBudget}
                    step="500"
                    value={ch.allocated}
                    onChange={(e) => handleSliderChange(ch.id, Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <p className="text-[11px] text-slate-400">{ch.description}</p>
                </div>
              ))}
            </div>

            {/* Launch Campaign CTA */}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={handleLaunchCampaign}
                disabled={totalAllocated > totalBudget || isGameOver || isVictorious}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-gold transition-all flex items-center justify-center gap-2"
              >
                <span>Launch Round {round} Marketing War</span>
                <TrendingUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Round History & Competitor Comparison */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <h4 className="font-cyber font-bold text-xs text-slate-300 uppercase">Campaign Battle Feed</h4>
            <div className="space-y-2 text-xs">
              {roundHistory.length > 0 ? (
                roundHistory.map((h, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#050510] border border-white/5 space-y-1">
                    <div className="flex justify-between font-cyber font-bold text-[11px]">
                      <span className="text-slate-300">Round {h.round}</span>
                      <span className={h.winner === 'Player' ? 'text-emerald-400' : 'text-red-400'}>
                        {h.winner === 'Player' ? '✓ You Won' : '✗ Rival Won'}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Revenue: ${h.playerRev.toLocaleString()} vs Rival ${h.compRev.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-amber-300 font-semibold">
                      ROAS: {h.roas}x • {h.customers} New Customers
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  Deploy ad budgets on the left to see live performance telemetry against competitor AI.
                </div>
              )}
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
                <h2 className="text-3xl font-cyber font-black text-white">MARKET DOMINANCE!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You conquered the marketing war with superior ROAS and CAC unit economics!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-amber-400/40 text-amber-300">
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
                  className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-cyber text-xs uppercase font-black"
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
