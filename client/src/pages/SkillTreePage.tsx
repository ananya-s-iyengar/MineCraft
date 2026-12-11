import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Lock, 
  Check, 
  Sparkles, 
  ArrowRight, 
  Cpu, 
  Database, 
  Shield, 
  TrendingUp, 
  DollarSign, 
  Target, 
  BarChart2, 
  BrainCircuit,
  Award
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_SKILL_NODES } from '../data/mockData';
import { SkillNode } from '../types';
import { sounds } from '../services/soundService';

export const SkillTreePage: React.FC = () => {
  const { user, addXp } = useGame();
  const [selectedStream, setSelectedStream] = useState('Techverse');
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [nodes, setNodes] = useState<SkillNode[]>(MOCK_SKILL_NODES);

  const streams = ['Techverse', 'Trade Empire', 'Executive City', 'Data Realm'];

  const filteredNodes = nodes.filter(n => n.stream === selectedStream);

  const handleUnlockNode = (nodeId: string) => {
    sounds.playLevelUp();
    setNodes(prev => prev.map(n => n.id === nodeId ? { ...n, unlocked: true, mastered: true } : n));
    addXp(150, 'Mastered Skill Matrix Node');
    if (selectedNode?.id === nodeId) {
      setSelectedNode(prev => prev ? { ...prev, unlocked: true, mastered: true } : null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <ShieldCheck className="w-3.5 h-3.5" /> METAVERSE SKILL MATRIX
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            INTERACTIVE SKILL TREES
          </h1>
          <p className="text-xs text-slate-400">
            Progress through discipline prerequisite skill trees, unlocking specialized capabilities and verifiable mastery badges.
          </p>
        </div>

        {/* Stream Selector */}
        <div className="p-1 rounded-xl bg-[#0B1026] border border-cyan-500/30 flex items-center overflow-x-auto no-scrollbar">
          {streams.map((s) => (
            <button
              key={s}
              onClick={() => { sounds.playClick(); setSelectedStream(s); setSelectedNode(null); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-cyber font-bold uppercase transition-all shrink-0 ${
                selectedStream === s
                  ? 'bg-cyan-400 text-black shadow-glow-cyan'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Skill Nodes Matrix & Node Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Visual Node Map */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 min-h-[500px] shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-cyber text-cyan-400 uppercase font-bold">
                {selectedStream} DISCIPLINE TREE
              </span>
              <span className="text-xs font-cyber text-slate-400">
                {filteredNodes.filter(n => n.mastered).length} / {filteredNodes.length} Nodes Mastered
              </span>
            </div>

            {/* Tree Nodes Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;

                return (
                  <button
                    key={node.id}
                    onClick={() => { sounds.playClick(); setSelectedNode(node); }}
                    className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden group flex flex-col justify-between ${
                      node.mastered
                        ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                        : node.unlocked
                        ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-300 shadow-glow-cyan'
                        : 'bg-[#050510] border-slate-800 text-slate-500 opacity-60'
                    } ${isSelected ? 'ring-2 ring-white scale-105' : ''}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-cyber px-2 py-0.2 rounded bg-black/60 border border-white/10 uppercase">
                          LVL {node.level}
                        </span>
                        {node.mastered ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : node.unlocked ? (
                          <Sparkles className="w-4 h-4 text-cyan-400" />
                        ) : (
                          <Lock className="w-4 h-4 text-slate-500" />
                        )}
                      </div>

                      <h4 className="font-cyber font-bold text-sm text-white">{node.name}</h4>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{node.description}</p>
                    </div>

                    <div className="pt-3 border-t border-white/5 mt-3 text-[10px] font-cyber flex justify-between">
                      <span className="text-slate-400">{node.category}</span>
                      <span className="text-cyan-400">{node.requiredXp} XP</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Node Detailed Information */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-2xl">
            <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>SKILL NODE DOSSIER</span>
            </h3>

            {selectedNode ? (
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-cyber text-cyan-400 uppercase font-bold">{selectedNode.category}</div>
                  <h4 className="font-cyber font-black text-xl text-white mt-1">{selectedNode.name}</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#050510] border border-white/10 space-y-1 text-xs">
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">Prerequisites:</div>
                  <div className="text-slate-300">
                    {selectedNode.prerequisites.length > 0 ? selectedNode.prerequisites.join(', ') : 'None (Foundational Node)'}
                  </div>
                </div>

                {!selectedNode.mastered ? (
                  <button
                    onClick={() => handleUnlockNode(selectedNode.id)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 hover:from-cyan-300 hover:to-purple-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan"
                  >
                    Unlock & Master Node (+150 XP)
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500 text-center font-cyber text-xs text-emerald-300">
                    ✓ Node Mastered & Synchronized
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                Click on any node in the matrix to inspect requirements, syllabus topics, and unlock capabilities.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
