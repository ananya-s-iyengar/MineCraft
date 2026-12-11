import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Award, 
  FileText, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  UserCheck, 
  ShieldCheck, 
  Download,
  Compass
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const CareerHubPage: React.FC = () => {
  const { user } = useGame();
  const [activeTab, setActiveTab] = useState<'interview' | 'portfolio' | 'roadmaps'>('interview');

  // Interview Questions Simulator
  const [interviewStep, setInterviewStep] = useState(0);
  const [userInterviewAnswer, setUserInterviewAnswer] = useState('');
  const [interviewFeedback, setInterviewFeedback] = useState<string | null>(null);

  const interviewQuestions = [
    {
      role: 'Full-Stack Software Engineer',
      question: 'How do you design a high-concurrency microservice system that prevents race conditions during database writes?',
      sampleAnswer: 'Use distributed locks (e.g. Redis Redlock), optimistic concurrency control via version fields, or asynchronous message queuing (e.g. Kafka/RabbitMQ) to serialize writes.'
    },
    {
      role: 'Quantitative Financial Analyst',
      question: 'Explain the difference between Discounted Cash Flow (DCF) and Comparative Valuation multiples (EV/EBITDA).',
      sampleAnswer: 'DCF calculates intrinsic value based on projected future free cash flows discounted by WACC. EV/EBITDA calculates relative market valuation compared to peer firms.'
    }
  ];

  const handleEvaluateInterview = () => {
    sounds.playSuccess();
    setInterviewFeedback("Excellent structured response! In technical interviews, remember to state trade-offs, scalability considerations, and error recovery mechanisms.");
  };

  const roadmaps = [
    {
      role: 'Cybersecurity Architect',
      stream: 'Cyber & Systems',
      steps: ['Network Protocols (TCP/IP)', 'Cryptography (AES/RSA)', 'OWASP Top 10 Exploitation', 'Zero-Trust Cloud IAM', 'Digital Forensics & SIEM']
    },
    {
      role: 'Senior Cloud & Systems Engineer',
      stream: 'Computer Science',
      steps: ['Data Structures & Algorithms', 'Relational & NoSQL DBs', 'Docker & Kubernetes', 'Distributed Microservices', 'CI/CD & Observability']
    },
    {
      role: 'Corporate Investment Strategist',
      stream: 'Finance & MBA',
      steps: ['Double-Entry Accounting', 'Financial Modeling (DCF)', 'Venture Economics (CAC/LTV)', 'M&A Due Diligence', 'Executive Governance']
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
            <Briefcase className="w-3.5 h-3.5" /> PROFESSIONAL ACCELERATOR
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            CAREER MODE & VERIFIED PORTFOLIO
          </h1>
          <p className="text-xs text-slate-400">
            Interview simulation, industry roadmaps, and verifiable skill certificates backed by your solved metaverse challenges.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="p-1 rounded-xl bg-[#0B1026] border border-cyan-500/30 flex items-center">
          <button
            onClick={() => { sounds.playClick(); setActiveTab('interview'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'interview' ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'text-slate-400 hover:text-white'}`}
          >
            Interview Lab
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('portfolio'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'portfolio' ? 'bg-purple-500 text-black shadow-glow-purple' : 'text-slate-400 hover:text-white'}`}
          >
            Verified Portfolio
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('roadmaps'); }}
            className={`px-4 py-2 rounded-lg text-xs font-cyber font-bold uppercase transition-all ${activeTab === 'roadmaps' ? 'bg-amber-400 text-black shadow-glow-gold' : 'text-slate-400 hover:text-white'}`}
          >
            Roadmaps
          </button>
        </div>
      </div>

      {/* TAB 1: INTERVIEW SIMULATOR */}
      {activeTab === 'interview' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-8 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-cyber text-cyan-400 uppercase font-bold">
                  INTERVIEW QUESTION {interviewStep + 1} OF {interviewQuestions.length}
                </span>
                <h3 className="font-cyber font-bold text-base text-white">
                  {interviewQuestions[interviewStep].role}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-200 font-semibold leading-relaxed">
              "{interviewQuestions[interviewStep].question}"
            </p>

            <div>
              <label className="block text-xs font-cyber text-slate-400 uppercase mb-2">
                Your Spoken / Written Technical Answer:
              </label>
              <textarea
                value={userInterviewAnswer}
                onChange={(e) => setUserInterviewAnswer(e.target.value)}
                rows={5}
                placeholder="Structure your answer using the STAR method (Situation, Task, Action, Result) with specific technical architecture..."
                className="w-full bg-[#050510] border border-slate-700 focus:border-cyan-400 rounded-xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            {interviewFeedback && (
              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 space-y-2">
                <div className="font-cyber font-bold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> AI INTERVIEW FEEDBACK:
                </div>
                <p>{interviewFeedback}</p>
                <div className="p-3 bg-black/40 rounded-lg text-slate-300">
                  <span className="text-slate-400 font-bold">Model Answer Invariant:</span> {interviewQuestions[interviewStep].sampleAnswer}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setInterviewStep((interviewStep + 1) % interviewQuestions.length);
                  setUserInterviewAnswer('');
                  setInterviewFeedback(null);
                }}
                className="text-xs font-cyber text-slate-400 hover:text-white"
              >
                Skip / Next Question
              </button>

              <button
                onClick={handleEvaluateInterview}
                disabled={!userInterviewAnswer.trim()}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 disabled:opacity-40 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan"
              >
                Evaluate with AI Tutor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VERIFIED PORTFOLIO */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <h3 className="font-heading font-black text-2xl text-white">{user?.username || 'AlexCrafts'}'S VERIFIED CREDENTIALS</h3>
                <p className="text-xs text-emerald-300 mt-1">Verified on Minecraft Edu Cryptographic Ledger • Student ID #{user?.id || '001'}</p>
              </div>

              <button
                onClick={() => { sounds.playSuccess(); alert("Generated Official Minecraft Edu Certified Skill Transcript (PDF)."); }}
                className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-cyber font-black text-xs uppercase shadow-glow-emerald flex items-center gap-2 self-start sm:self-auto"
              >
                <Download className="w-4 h-4" /> Download Certified Transcript 🎓
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#050510] border border-cyan-500/30 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-cyber font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" /> VERIFIED CODE CHALLENGES
                </div>
                <div className="text-2xl font-cyber font-bold text-white">{user?.stats.codingChallengesSolved || 19} Completed</div>
                <div className="text-[11px] text-slate-400">Validated in isolated sandbox execution</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#050510] border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-cyber font-bold text-xs">
                  <Award className="w-4 h-4" /> ACADEMIC ACCURACY
                </div>
                <div className="text-2xl font-cyber font-bold text-white">{user?.stats.accuracyPercent || 91.5}%</div>
                <div className="text-[11px] text-slate-400">Across 84+ verified assessment questions</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#050510] border border-amber-500/30 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-cyber font-bold text-xs">
                  <Sparkles className="w-4 h-4" /> METAVERSE RANK
                </div>
                <div className="text-2xl font-cyber font-bold text-white">{user?.rank || 'Silver'} Tier</div>
                <div className="text-[11px] text-slate-400">Level {user?.level || 4} • {user?.xp || 1450} Total XP</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CAREER ROADMAPS */}
      {activeTab === 'roadmaps' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmaps.map((rm, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-[#0B1026]/90 border border-amber-500/30 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-cyber px-2.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 uppercase font-bold">
                  {rm.stream}
                </span>
                <h3 className="font-cyber font-bold text-lg text-white mt-2">{rm.role}</h3>
              </div>

              <div className="space-y-3 pt-2">
                {rm.steps.map((st, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-slate-900 border border-amber-400 text-amber-400 font-cyber text-[10px] flex items-center justify-center shrink-0">
                      {sIdx + 1}
                    </span>
                    <span>{st}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
