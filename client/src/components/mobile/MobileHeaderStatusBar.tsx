import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export const MobileHeaderStatusBar: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#050510] text-slate-300 px-6 pt-2 pb-1 flex items-center justify-between text-[11px] font-cyber select-none border-b border-white/5 relative z-30">
      {/* Time */}
      <span className="font-bold text-white tracking-wider">{time || '09:41'}</span>

      {/* Dynamic Island / Notch */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-24 h-4 bg-black rounded-full border border-white/10 flex items-center justify-center gap-2">
        <div className="w-2 h-2 rounded-full bg-cyan-400/80 animate-pulse" />
        <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
      </div>

      {/* Connectivity & Battery */}
      <div className="flex items-center gap-2 text-slate-400">
        <span className="text-[9px] font-cyber text-cyan-400">5G</span>
        <Signal className="w-3.5 h-3.5 text-slate-300" />
        <Wifi className="w-3.5 h-3.5 text-slate-300" />
        <div className="flex items-center gap-0.5">
          <span className="text-[9px] text-emerald-400 font-bold">98%</span>
          <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400" />
        </div>
      </div>
    </div>
  );
};
