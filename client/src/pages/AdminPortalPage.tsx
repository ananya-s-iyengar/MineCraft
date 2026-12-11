import React, { useState } from 'react';
import { ShieldAlert, Users, Database, FileText, CheckCircle, Search, Trash2, Plus, Sparkles } from 'lucide-react';
import { sounds } from '../services/soundService';

export const AdminPortalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'questions' | 'moderation'>('questions');

  const [questions, setQuestions] = useState([
    { id: 1, world: "Techverse", subject: "Python", text: "What is the time complexity of dictionary lookup in Python on average?", ans: "O(1)" },
    { id: 2, world: "Trade Empire", subject: "Corporate Finance", text: "What is WACC (Weighted Average Cost of Capital) used for in DCF models?", ans: "Discount rate for future cash flows" },
    { id: 3, world: "Data Realm", subject: "Machine Learning", text: "What does ROC-AUC measure in binary classifiers?", ans: "Trade-off between True Positive Rate and False Positive Rate" },
    { id: 4, world: "Executive City", subject: "Strategy", text: "What constitutes the Five Forces framework by Michael Porter?", ans: "Supplier power, Buyer power, Competitive rivalry, Threat of substitution, Threat of new entry" }
  ]);

  const handleDeleteQuestion = (id: number) => {
    sounds.playClick();
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-red-400 text-xs font-cyber">
            <ShieldAlert className="w-3.5 h-3.5" /> ROOT METAVERSE ADMIN CONSOLE
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            ACADEMIC CONTENT & PLATFORM MANAGEMENT
          </h1>
          <p className="text-xs text-slate-400">
            Administrative terminal for managing question banks, student enrollments, content moderation, and sector telemetry.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="p-1 rounded-xl bg-[#0B1026] border border-cyan-500/30 flex items-center">
          <button
            onClick={() => { sounds.playClick(); setActiveTab('questions'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'questions' ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'text-slate-400 hover:text-white'}`}
          >
            Question Bank
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('users'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'users' ? 'bg-purple-500 text-black shadow-glow-purple' : 'text-slate-400 hover:text-white'}`}
          >
            User Accounts
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('moderation'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'moderation' ? 'bg-amber-400 text-black shadow-glow-gold' : 'text-slate-400 hover:text-white'}`}
          >
            Moderation Queue
          </button>
        </div>
      </div>

      {/* Main Admin View */}
      {activeTab === 'questions' && (
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>ACTIVE QUESTION BANK ({questions.length} Questions)</span>
            </h3>

            <button
              onClick={() => { sounds.playSuccess(); alert("Question addition modal initialized."); }}
              className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-cyber font-bold text-xs uppercase shadow-glow-cyan flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add New Question
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#050510] text-cyan-400 border-b border-white/10 font-cyber">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">World</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Question Prompt</th>
                  <th className="p-3">Correct Answer</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {questions.map((q) => (
                  <tr key={q.id} className="hover:bg-white/5">
                    <td className="p-3 font-cyber text-slate-500">#{q.id}</td>
                    <td className="p-3 font-cyber text-cyan-300">{q.world}</td>
                    <td className="p-3 text-purple-300">{q.subject}</td>
                    <td className="p-3">{q.text}</td>
                    <td className="p-3 text-emerald-400 font-semibold">{q.ans}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="p-1.5 rounded-lg bg-red-950/40 text-red-400 hover:bg-red-900 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 space-y-4 shadow-2xl">
          <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span>STUDENT CADET DIRECTORY (1,420 Enrolled)</span>
          </h3>
          <p className="text-xs text-slate-400">
            All user profiles are authenticated with secure JWT session cookies and role-based permissions.
          </p>
        </div>
      )}

      {activeTab === 'moderation' && (
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-amber-500/30 space-y-4 shadow-2xl">
          <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>COMMUNITY CONTENT MODERATION QUEUE (0 Pending)</span>
          </h3>
          <p className="text-xs text-slate-400">
            No community questions currently require review. All submissions are automatically checked against academic safety guidelines.
          </p>
        </div>
      )}

    </div>
  );
};
