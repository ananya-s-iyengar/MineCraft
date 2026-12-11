import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  RotateCcw, 
  ShieldCheck, 
  AlertTriangle, 
  ArrowLeft, 
  Trophy, 
  Activity, 
  CheckCircle, 
  Lock, 
  Terminal, 
  Radio, 
  Flame,
  Zap,
  Check
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

interface SecurityAlert {
  id: string;
  threatName: string;
  sourceIp: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  vector: string;
  payloadSample: string;
  recommendedAction: string;
  mitigated: boolean;
}

export const CyberDefenceGame: React.FC = () => {
  const { completeGame } = useGame();

  const [alerts, setAlerts] = useState<SecurityAlert[]>([
    {
      id: 'sec-1',
      threatName: 'Distributed SYN Flood DDoS',
      sourceIp: '198.51.100.42',
      severity: 'CRITICAL',
      vector: 'Layer 4 TCP Handshake Flooding',
      payloadSample: 'TCP SYN packets > 45,000 req/sec to Gateway 443',
      recommendedAction: 'Enable SYN Cookies & Rate Limiting Firewall Rule',
      mitigated: false,
    },
    {
      id: 'sec-2',
      threatName: 'Blind SQL Injection Payload',
      sourceIp: '203.0.113.88',
      severity: 'HIGH',
      vector: 'Web Application Gateway (/api/v1/user)',
      payloadSample: "admin' UNION SELECT password, email FROM users WHERE '1'='1",
      recommendedAction: 'Deploy WAF Parameterized Query Filter',
      mitigated: false,
    },
    {
      id: 'sec-3',
      threatName: 'Spear-Phishing Malicious Payload',
      sourceIp: '192.0.2.14',
      severity: 'HIGH',
      vector: 'Corporate Exchange Mail Server',
      payloadSample: 'Urgent_Q3_Bonus_Invoice.pdf.exe [SHA256: e3b0c4429...]',
      recommendedAction: 'Quarantine Email & Revoke Domain SPF/DKIM Token',
      mitigated: false,
    },
    {
      id: 'sec-4',
      threatName: 'SSH Credential Stuffing',
      sourceIp: '185.220.101.5',
      severity: 'MEDIUM',
      vector: 'Port 22 Bastion Host',
      payloadSample: 'Failed password for root from 185.220.101.5 port 54101 (200 attempts/min)',
      recommendedAction: 'Ban IP via Fail2Ban & Enforce Hardware Key MFA',
      mitigated: false,
    }
  ]);

  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(alerts[0]);
  const [isVictorious, setIsVictorious] = useState(false);

  const mitigatedCount = alerts.filter(a => a.mitigated).length;
  const securityHealth = Math.round((mitigatedCount / alerts.length) * 100);

  const handleMitigate = (id: string) => {
    sounds.playSuccess();
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, mitigated: true } : a));
    
    if (mitigatedCount + 1 === alerts.length) {
      sounds.playLevelUp();
      setIsVictorious(true);
      completeGame('cyber-defence', 350, 150);
    }
  };

  const handleReset = () => {
    sounds.playClick();
    setAlerts(prev => prev.map(a => ({ ...a, mitigated: false })));
    setIsVictorious(false);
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
            <ShieldAlert className="w-6 h-6 text-cyan-400" />
            <span>CYBER DEFENCE: CENTRAL SOC DASHBOARD</span>
          </h1>
          <p className="text-xs text-slate-400">
            Sector Techverse • Real-Time SIEM Threat Response & Zero-Trust Containment Matrix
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

      {/* Main SOC Telemetry Status Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0B1026] border border-cyan-500/30">
          <div className="text-[10px] font-cyber text-cyan-400 uppercase">Network Integrity</div>
          <div className="text-2xl font-cyber font-bold text-white mt-1">{securityHealth}%</div>
          <div className="text-[10px] text-slate-400">{mitigatedCount} / {alerts.length} Incidents Isolated</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-red-500/30">
          <div className="text-[10px] font-cyber text-red-400 uppercase">Active Alerts</div>
          <div className="text-2xl font-cyber font-bold text-red-400 mt-1">{alerts.length - mitigatedCount}</div>
          <div className="text-[10px] text-red-300">Requires SOC Triage</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-purple-500/30">
          <div className="text-[10px] font-cyber text-purple-400 uppercase">Firewall Status</div>
          <div className="text-2xl font-cyber font-bold text-purple-300 mt-1">ACTIVE</div>
          <div className="text-[10px] text-slate-400">Zero-Trust Rules Engaged</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1026] border border-emerald-500/30">
          <div className="text-[10px] font-cyber text-emerald-400 uppercase">IDS / IPS Sensor</div>
          <div className="text-2xl font-cyber font-bold text-emerald-400 mt-1">ARMED</div>
          <div className="text-[10px] text-emerald-300">Packet Ingestion: 100k/s</div>
        </div>
      </div>

      {/* Main SOC Operations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Real-Time SIEM Alerts Stream */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-cyber font-bold text-sm text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>INCOMING SIEM THREAT STREAM</span>
              </h3>
              <span className="text-[11px] font-cyber text-cyan-400">
                LIVE TELEMETRY
              </span>
            </div>

            <div className="space-y-3">
              {alerts.map((alert) => {
                const isSelected = selectedAlert?.id === alert.id;
                return (
                  <button
                    key={alert.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedAlert(alert);
                    }}
                    className={`w-full p-4 rounded-xl text-left border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      alert.mitigated
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                        : isSelected
                        ? 'bg-[#121B42] border-cyan-400 shadow-glow-cyan'
                        : 'bg-[#050510] border-white/10 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-cyber px-2 py-0.5 rounded font-bold uppercase ${
                          alert.severity === 'CRITICAL' ? 'bg-red-950 text-red-400 border border-red-500/40' : 'bg-amber-950 text-amber-400 border border-amber-500/40'
                        }`}>
                          {alert.severity}
                        </span>
                        <span className="font-cyber font-bold text-sm text-white">{alert.threatName}</span>
                      </div>
                      <div className="text-xs text-slate-400">{alert.vector} • IP: {alert.sourceIp}</div>
                    </div>

                    <div className="shrink-0">
                      {alert.mitigated ? (
                        <span className="text-xs font-cyber px-3 py-1 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-500 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> CONTAINED
                        </span>
                      ) : (
                        <span className="text-xs font-cyber px-3 py-1 rounded-full bg-red-950 text-red-400 border border-red-500 flex items-center gap-1 animate-pulse">
                          <AlertTriangle className="w-3.5 h-3.5" /> TRIAGE NOW
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Incident Response Panel */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4">
            <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>INCIDENT CONTAINMENT CONSOLE</span>
            </h3>

            {selectedAlert ? (
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">Target Payload Sample:</div>
                  <pre className="p-3 mt-1.5 rounded-lg bg-[#050510] border border-white/10 font-code text-xs text-red-300 overflow-x-auto">
                    {selectedAlert.payloadSample}
                  </pre>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">Recommended Countermeasure:</div>
                  <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200">
                    🛡️ {selectedAlert.recommendedAction}
                  </div>
                </div>

                {!selectedAlert.mitigated ? (
                  <button
                    onClick={() => handleMitigate(selectedAlert.id)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
                  >
                    Execute Containment Protocol
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500 text-center font-cyber text-xs text-emerald-300">
                    ✓ Threat Fully Neutralized & Logged
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                Select an active SIEM alert to deploy mitigation protocols.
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
            <div className="max-w-md w-full p-8 rounded-3xl bg-[#0E1538] border border-cyan-400 shadow-glow-cyan text-center space-y-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">ALL THREATS CONTAINED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You successfully triaged and neutralized all 4 live cyber attacks with 100% network uptime!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-cyan-400/40 text-cyan-300">
                  +350 XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +150 Emeralds 💎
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

    </div>
  );
};
