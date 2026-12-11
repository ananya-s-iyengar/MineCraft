import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wand2, 
  Sparkles, 
  Plus, 
  CheckCircle, 
  Eye, 
  Code, 
  FileText, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const CreatorStudioPage: React.FC = () => {
  const { addXp, unlockAchievement } = useGame();

  const [contentType, setContentType] = useState<'quiz' | 'coding' | 'case'>('quiz');
  const [title, setTitle] = useState('');
  const [discipline, setDiscipline] = useState('Techverse');
  const [contentBody, setContentBody] = useState('');
  const [isPublished, setIsPublished] = useState(false);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !contentBody) return;
    sounds.playLevelUp();
    setIsPublished(true);
    addXp(200, 'Published Creator Content');
    unlockAchievement('creator-debut');
    setTimeout(() => {
      setIsPublished(false);
      setTitle('');
      setContentBody('');
    }, 3000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-400 text-xs font-cyber">
            <Wand2 className="w-3.5 h-3.5" /> USER GENERATED CONTENT LAB
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            CREATOR STUDIO
          </h1>
          <p className="text-xs text-slate-400">
            Create educational quizzes, coding puzzles, and case studies for the student community.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Creator Form */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 space-y-6 shadow-2xl">
          <form onSubmit={handlePublish} className="space-y-4">
            
            {/* Content Type Picker */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => { sounds.playClick(); setContentType('quiz'); }}
                className={`p-3 rounded-xl border text-xs font-cyber font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  contentType === 'quiz' ? 'bg-purple-500 text-black border-purple-400 shadow-glow-purple' : 'bg-[#050510] border-white/5 text-slate-400'
                }`}
              >
                <HelpCircle className="w-4 h-4" /> Quiz Challenge
              </button>

              <button
                type="button"
                onClick={() => { sounds.playClick(); setContentType('coding'); }}
                className={`p-3 rounded-xl border text-xs font-cyber font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  contentType === 'coding' ? 'bg-cyan-400 text-black border-cyan-300 shadow-glow-cyan' : 'bg-[#050510] border-white/5 text-slate-400'
                }`}
              >
                <Code className="w-4 h-4" /> Code Puzzle
              </button>

              <button
                type="button"
                onClick={() => { sounds.playClick(); setContentType('case'); }}
                className={`p-3 rounded-xl border text-xs font-cyber font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  contentType === 'case' ? 'bg-amber-400 text-black border-amber-300 shadow-glow-gold' : 'bg-[#050510] border-white/5 text-slate-400'
                }`}
              >
                <FileText className="w-4 h-4" /> Case Study
              </button>
            </div>

            <div>
              <label className="block text-xs font-cyber text-slate-300 uppercase mb-1">Challenge Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Master the Two-Pointer Array Invariant in Python"
                className="w-full bg-[#050510] border border-slate-700 focus:border-purple-400 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-cyber text-slate-300 uppercase mb-1">Academic World / Stream</label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full bg-[#050510] border border-slate-700 focus:border-purple-400 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              >
                <option value="Techverse">Techverse (Computer Science & Cyber)</option>
                <option value="Trade Empire">Trade Empire (Commerce & Accounting)</option>
                <option value="Executive City">Executive City (BBA & MBA)</option>
                <option value="Data Realm">Data Realm (AI & Analytics)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-cyber text-slate-300 uppercase mb-1">Challenge Details / Question Formulation</label>
              <textarea
                required
                value={contentBody}
                onChange={(e) => setContentBody(e.target.value)}
                rows={6}
                placeholder="Provide complete instructions, test cases, and academic explanations..."
                className="w-full bg-[#050510] border border-slate-700 focus:border-purple-400 rounded-xl p-4 text-xs text-white focus:outline-none leading-relaxed"
              />
            </div>

            {isPublished && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500 text-xs font-cyber text-emerald-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Challenge Published to Global Creator Moderation Queue! (+200 XP)
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 hover:from-purple-400 hover:to-cyan-300 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-purple flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Challenge for Community Verification</span>
            </button>
          </form>
        </div>

        {/* Live Preview Box */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-slate-800 space-y-4 shadow-xl">
          <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-purple-400" />
            <span>STUDENT PREVIEW HUD</span>
          </h3>

          <div className="p-4 rounded-2xl bg-[#050510] border border-white/5 space-y-2">
            <span className="text-[10px] font-cyber px-2 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-800 uppercase">
              {discipline} • {contentType.toUpperCase()}
            </span>
            <h4 className="font-cyber font-bold text-sm text-white">
              {title || 'Untitled Community Challenge'}
            </h4>
            <p className="text-xs text-slate-400 whitespace-pre-wrap">
              {contentBody || 'Challenge text and options will appear here live...'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
