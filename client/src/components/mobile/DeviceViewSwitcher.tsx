import React from 'react';
import { Smartphone, Monitor, RotateCw } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../services/soundService';

export const DeviceViewSwitcher: React.FC = () => {
  const { deviceView, setDeviceView, mobileOrientation, toggleOrientation } = useGame();

  return (
    <div className="fixed top-20 right-4 z-40 bg-[#070B1F]/90 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-1 shadow-2xl flex items-center gap-1">
      {/* Mobile Switch */}
      <button
        onClick={() => { sounds.playClick(); setDeviceView('mobile'); }}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-cyber font-semibold uppercase transition-all ${
          deviceView === 'mobile'
            ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-glow-cyan'
            : 'text-slate-400 hover:text-white'
        }`}
        title="Switch to Mobile App View"
      >
        <Smartphone className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Mobile App</span>
      </button>

      {/* Desktop Switch */}
      <button
        onClick={() => { sounds.playClick(); setDeviceView('desktop'); }}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-cyber font-semibold uppercase transition-all ${
          deviceView === 'desktop'
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-black shadow-glow-purple'
            : 'text-slate-400 hover:text-white'
        }`}
        title="Switch to Laptop / PC Desktop View"
      >
        <Monitor className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Laptop / PC</span>
      </button>

      {/* Orientation rotate button (only in mobile view) */}
      {deviceView === 'mobile' && (
        <button
          onClick={toggleOrientation}
          className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
          title={`Rotate Orientation (Current: ${mobileOrientation})`}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
