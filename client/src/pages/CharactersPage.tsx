import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Cpu, 
  BrainCircuit, 
  TrendingUp, 
  DollarSign, 
  FlaskConical, 
  Sparkles, 
  Award, 
  Check, 
  Zap,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_CHARACTERS } from '../data/mockData';
import { CharacterClass } from '../types';
import { sounds } from '../services/soundService';

export const CharactersPage: React.FC = () => {
  const { user, updateUser } = useGame();
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterClass>(
    MOCK_CHARACTERS.find(c => c.id === user?.characterClass) || MOCK_CHARACTERS[0]
  );

  const handleSelectClass = (char: CharacterClass) => {
    sounds.playClick();
    setSelectedCharacter(char);
  };

  const handleEquipClass = () => {
    sounds.playLevelUp();
    updateUser({ characterClass: selectedCharacter.id });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-cyber font-bold">
          <Sparkles className="w-3.5 h-3.5" /> MINECRAFT EDU CHARACTER MATRIX
        </div>
        <h1 className="text-3xl font-heading font-black text-white tracking-tight uppercase">
          MINECRAFT <span className="text-emerald-400">HEROES</span> & VOXEL CHAMPIONS
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
          Six legendary Minecraft-inspired cyber champions designed to turn your academic discipline into tactical in-game abilities, combat buffs, and unlockable gear.
        </p>
      </div>

      {/* Main Grid: Class Selector Cards & Character Detailed Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: 6 Class Cards */}
        <div className="space-y-3">
          <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase">Select Character Class</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {MOCK_CHARACTERS.map((char) => {
              const isSelected = selectedCharacter.id === char.id;
              const isCurrentEquipped = user?.characterClass === char.id;

              return (
                <button
                  key={char.id}
                  onClick={() => handleSelectClass(char)}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#0E1538] border-purple-400 shadow-glow-purple'
                      : 'bg-[#0B1026]/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={char.avatar}
                    alt={char.name}
                    className="w-12 h-12 rounded-xl object-cover border-2 shrink-0"
                    style={{ borderColor: char.primaryColor }}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-cyber font-bold text-sm text-white truncate">{char.name}</h4>
                      {isCurrentEquipped && (
                        <span className="text-[9px] font-cyber px-2 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-500">
                          EQUIPPED
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-purple-300 truncate font-semibold">
                      {char.specialisation}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Character Hero Card, Lore, Stats & Abilities */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            
            {/* Hero Profile Top */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-white/10">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 shrink-0 shadow-2xl" style={{ borderColor: selectedCharacter.primaryColor }}>
                <img src={selectedCharacter.avatar} alt={selectedCharacter.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-cyber px-2.5 py-0.5 rounded-full border bg-black/60 uppercase font-bold"
                    style={{ color: selectedCharacter.primaryColor, borderColor: selectedCharacter.primaryColor }}
                  >
                    ACADEMIC CHAMPION
                  </span>
                </div>
                <h2 className="text-3xl font-cyber font-black text-white">{selectedCharacter.name}</h2>
                <p className="text-xs font-semibold text-purple-300">{selectedCharacter.specialisation}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedCharacter.description}</p>
              </div>
            </div>

            {/* Lore Dossier */}
            <div className="p-4 rounded-xl bg-[#050510] border border-white/5 space-y-1.5">
              <span className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider">Historical Archives Lore:</span>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{selectedCharacter.lore}"
              </p>
            </div>

            {/* Stats Breakdown */}
            <div>
              <h4 className="font-cyber font-bold text-xs text-slate-200 uppercase mb-3">Core Combat Stats</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#050510] border border-cyan-500/20">
                  <span className="text-slate-400 block text-[10px]">Intellect</span>
                  <span className="font-cyber font-black text-lg text-cyan-400">{selectedCharacter.stats.intellect}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050510] border border-purple-500/20">
                  <span className="text-slate-400 block text-[10px]">Agility</span>
                  <span className="font-cyber font-black text-lg text-purple-400">{selectedCharacter.stats.agility}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050510] border border-emerald-500/20">
                  <span className="text-slate-400 block text-[10px]">Defense</span>
                  <span className="font-cyber font-black text-lg text-emerald-400">{selectedCharacter.stats.defense}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050510] border border-amber-500/20">
                  <span className="text-slate-400 block text-[10px]">Strategy</span>
                  <span className="font-cyber font-black text-lg text-amber-400">{selectedCharacter.stats.strategy}</span>
                </div>
              </div>
            </div>

            {/* In-Game Abilities */}
            <div>
              <h4 className="font-cyber font-bold text-xs text-slate-200 uppercase mb-3">Class Abilities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedCharacter.skills.map((sk) => (
                  <div key={sk.name} className="p-3.5 rounded-xl bg-[#050510] border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-cyber font-bold text-xs text-white">{sk.name}</span>
                      <span className="text-[9px] font-cyber px-2 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-700">
                        {sk.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{sk.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Equip Class Button */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={handleEquipClass}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 hover:from-purple-400 hover:to-cyan-300 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-purple transition-all flex items-center justify-center gap-2"
              >
                <span>Equip {selectedCharacter.name} as Primary Class</span>
                <Check className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
