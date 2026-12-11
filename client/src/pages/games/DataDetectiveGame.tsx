import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileSearch, 
  RotateCcw, 
  BarChart2, 
  Filter, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Trophy, 
  Table, 
  Sparkles,
  PieChart as PieIcon,
  Search
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  ScatterChart, 
  Scatter, 
  ZAxis 
} from 'recharts';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface TelemetryRow {
  id: number;
  ip: string;
  bytes: number;
  latencyMs: number;
  protocol: 'HTTPS' | 'SSH' | 'FTP' | 'DNS';
  anomalyScore: number;
  isFlagged: boolean;
}

export const DataDetectiveGame: React.FC = () => {
  const { completeGame } = useGame();

  const initialData: TelemetryRow[] = [
    { id: 1, ip: '192.168.1.10', bytes: 1200, latencyMs: 14, protocol: 'HTTPS', anomalyScore: 0.12, isFlagged: false },
    { id: 2, ip: '192.168.1.15', bytes: 4500, latencyMs: 22, protocol: 'HTTPS', anomalyScore: 0.18, isFlagged: false },
    { id: 3, ip: '10.0.0.88', bytes: 980000, latencyMs: 450, protocol: 'FTP', anomalyScore: 0.94, isFlagged: false }, // Malicious Exfiltration
    { id: 4, ip: '192.168.1.20', bytes: 850, latencyMs: 10, protocol: 'DNS', anomalyScore: 0.05, isFlagged: false },
    { id: 5, ip: '172.16.0.4', bytes: 720000, latencyMs: 380, protocol: 'SSH', anomalyScore: 0.89, isFlagged: false }, // Brute Force Exfil
    { id: 6, ip: '192.168.1.33', bytes: 2100, latencyMs: 18, protocol: 'HTTPS', anomalyScore: 0.15, isFlagged: false },
    { id: 7, ip: '10.0.0.12', bytes: 3400, latencyMs: 25, protocol: 'HTTPS', anomalyScore: 0.22, isFlagged: false },
    { id: 8, ip: '192.168.1.99', bytes: 1400000, latencyMs: 620, protocol: 'FTP', anomalyScore: 0.97, isFlagged: false }, // Zero-day C2
  ];

  const [dataset, setDataset] = useState<TelemetryRow[]>(initialData);
  const [filterProtocol, setFilterProtocol] = useState<string>('all');
  const [minAnomalyThreshold, setMinAnomalyThreshold] = useState<number>(0.0);
  const [isVictorious, setIsVictorious] = useState(false);

  const toggleFlag = (id: number) => {
    sounds.playClick();
    setDataset(prev => prev.map(row => row.id === id ? { ...row, isFlagged: !row.isFlagged } : row));
  };

  const handleVerifyEvidence = () => {
    // Correct malicious outliers: id 3, 5, 8
    const flaggedIds = dataset.filter(r => r.isFlagged).map(r => r.id);
    const correctIds = [3, 5, 8];

    const isMatch = flaggedIds.length === correctIds.length && flaggedIds.every(id => correctIds.includes(id));

    if (isMatch) {
      sounds.playLevelUp();
      setIsVictorious(true);
      completeGame('data-detective', 340, 140);
    } else {
      sounds.playError();
      alert("Verification Failed. Look for outliers with severe data exfiltration bytes (> 500,000) and anomaly scores > 0.85!");
    }
  };

  const filteredData = dataset
    .filter(r => filterProtocol === 'all' || r.protocol === filterProtocol)
    .filter(r => r.anomalyScore >= minAnomalyThreshold);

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
            <FileSearch className="w-6 h-6 text-pink-400" />
            <span>DATA DETECTIVE: TELEMETRY INVESTIGATION</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Data Realm • Detect multivariate exfiltration anomalies using statistical filters and visual scatter charts
          </p>
        </div>

        <button
          onClick={() => setDataset(initialData)}
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white self-start sm:self-auto"
          title="Reset Dataset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Grid: Visual Chart & Interactive Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Dataset Grid & Chart */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Scatter Chart Visualizer */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-pink-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-cyber font-bold text-xs text-slate-200 uppercase flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-pink-400" />
                <span>EXFILTRATION SCATTER MATRIX (BYTES vs ANOMALY SCORE)</span>
              </h3>
            </div>

            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredData}>
                  <XAxis dataKey="ip" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B1026', borderColor: '#EC4899', fontSize: '11px' }} />
                  <Bar dataKey="bytes" fill="#EC4899" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Interactive Data Grid */}
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-cyber font-bold text-xs text-slate-200 uppercase flex items-center gap-1.5">
                <Table className="w-4 h-4 text-cyan-400" />
                <span>TELEMETRY PACKET LOGS ({filteredData.length} records)</span>
              </h4>

              {/* Protocol Filter */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Filter Protocol:</span>
                <select
                  value={filterProtocol}
                  onChange={(e) => setFilterProtocol(e.target.value)}
                  className="bg-[#050510] border border-slate-700 rounded px-2 py-1 text-slate-200 focus:outline-none"
                >
                  <option value="all">ALL</option>
                  <option value="HTTPS">HTTPS</option>
                  <option value="FTP">FTP</option>
                  <option value="SSH">SSH</option>
                  <option value="DNS">DNS</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full text-left text-xs font-code">
                <thead className="bg-[#050510] text-pink-400 border-b border-white/10">
                  <tr>
                    <th className="p-2.5">Flag Evidence</th>
                    <th className="p-2.5">Source IP</th>
                    <th className="p-2.5">Bytes</th>
                    <th className="p-2.5">Latency</th>
                    <th className="p-2.5">Protocol</th>
                    <th className="p-2.5">Anomaly Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {filteredData.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => toggleFlag(row.id)}
                      className={`cursor-pointer transition-colors ${row.isFlagged ? 'bg-pink-950/40 text-pink-300' : 'hover:bg-white/5'}`}
                    >
                      <td className="p-2.5">
                        <input
                          type="checkbox"
                          checked={row.isFlagged}
                          onChange={() => {}}
                          className="rounded border-slate-700 text-pink-500 focus:ring-0"
                        />
                      </td>
                      <td className="p-2.5 font-bold">{row.ip}</td>
                      <td className="p-2.5">{row.bytes.toLocaleString()} B</td>
                      <td className="p-2.5">{row.latencyMs} ms</td>
                      <td className="p-2.5">{row.protocol}</td>
                      <td className="p-2.5 font-bold" style={{ color: row.anomalyScore > 0.8 ? '#EC4899' : '#10B981' }}>
                        {(row.anomalyScore * 100).toFixed(0)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Col: Evidence Submission Card */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-pink-500/30 space-y-4">
            <h3 className="font-cyber font-bold text-sm text-white uppercase">INVESTIGATION DOSSIER</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Identify and check all 3 malicious data exfiltration packets in the table. Look for high byte transfers (&gt; 500,000 bytes) paired with abnormal anomaly scores (&gt; 85%).
            </p>

            <div className="p-3 rounded-lg bg-[#050510] border border-white/10 space-y-1 text-xs">
              <div className="text-[10px] font-cyber text-slate-400 uppercase">Current Flags:</div>
              <div className="font-cyber font-bold text-pink-400 text-sm">
                {dataset.filter(r => r.isFlagged).length} / 3 Outliers Identified
              </div>
            </div>

            <button
              onClick={handleVerifyEvidence}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-pink transition-all"
            >
              Submit Forensic Report
            </button>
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
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#1f0b1a] border border-pink-400 shadow-glow-pink text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">CASE RESOLVED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  All 3 cyber exfiltration nodes were isolated using rigorous statistical regression analysis!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-pink-400/40 text-pink-300">
                  +340 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +140 Emeralds 💎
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
                  className="flex-1 py-3 rounded-xl bg-pink-500 hover:bg-pink-400 text-black font-cyber text-xs uppercase font-black"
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
