import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Shield, 
  Cpu, 
  BrainCircuit, 
  TrendingUp, 
  DollarSign, 
  FlaskConical, 
  Bot, 
  Target, 
  Volume2, 
  Zap,
  GraduationCap
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { MOCK_CHARACTERS, MOCK_COMPANIONS } from '../../data/mockData';
import { AcademicStream, CharacterClassId } from '../../types';
import { sounds } from '../../services/soundService';

export const OnboardingPage: React.FC = () => {
  const { user, updateUser, registerUser } = useGame();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedStream, setSelectedStream] = useState<AcademicStream>(user?.stream || 'BTech');
  const [selectedClass, setSelectedClass] = useState<CharacterClassId>(user?.characterClass || 'the-architect');
  const [selectedCompanion, setSelectedCompanion] = useState<string>(user?.companionId || 'kael');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    'Master Core Technical Concepts',
    'Prepare for Campus Placements',
  ]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Novice' | 'Challenger' | 'Grandmaster'>('Challenger');
  const [username, setUsername] = useState(user?.username || 'CadetNexus');

  const streams: { name: AcademicStream; desc: string; icon: any; color: string }[] = [
    { name: 'BTech', desc: 'Engineering & Software Architecture', icon: Cpu, color: '#00E5FF' },
    { name: 'Computer Science', desc: 'Algorithms, Data Structures & Systems', icon: Cpu, color: '#8B5CF6' },
    { name: 'Cybersecurity', desc: 'Digital Forensics & Zero-Trust Defense', icon: Shield, color: '#00E5FF' },
    { name: 'BCA', desc: 'Application Development & Web Systems', icon: Cpu, color: '#2563EB' },
    { name: 'MCA', desc: 'Advanced Computing & Enterprise Systems', icon: Cpu, color: '#8B5CF6' },
    { name: 'Data Science', desc: 'Machine Learning & Predictive Models', icon: BrainCircuit, color: '#EC4899' },
    { name: 'Data Analytics', desc: 'Business Intelligence & SQL Analytics', icon: BrainCircuit, color: '#EC4899' },
    { name: 'Artificial Intelligence', desc: 'Neural Networks & Large Language Models', icon: Zap, color: '#EC4899' },
    { name: 'BCom', desc: 'Accounting, Taxation & Financial Markets', icon: TrendingUp, color: '#10B981' },
    { name: 'Finance', desc: 'Corporate Valuation & Wealth Management', icon: DollarSign, color: '#10B981' },
    { name: 'BBA', desc: 'Marketing, Management & Entrepreneurship', icon: TrendingUp, color: '#FFD700' },
    { name: 'MBA', desc: 'Strategic Leadership & Executive Decision Making', icon: TrendingUp, color: '#FFD700' },
    { name: 'Economics', desc: 'Macroeconomics & Global Monetary Policy', icon: TrendingUp, color: '#10B981' },
    { name: 'BSc', desc: 'Physics, Biochemistry & Environmental Science', icon: FlaskConical, color: '#2563EB' },
    { name: 'Law', desc: 'Constitutional Law & Jurisprudence', icon: Shield, color: '#8B5CF6' },
    { name: 'Humanities', desc: 'International Relations, History & Ethics', icon: GraduationCap, color: '#8B5CF6' },
  ];

  const goalOptions = [
    'Master Core Technical Concepts',
    'Prepare for Campus Placements',
    'Crack University Semester Exams',
    'Build Practical Real-World Projects',
    'Dominate Competitive Multiplayer Arenas',
    'Launch a Scalable Tech Startup',
  ];

  const toggleGoal = (goal: string) => {
    sounds.playClick();
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter(g => g !== goal));
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (step < 4) {
      setStep(step + 1);
    } else {
      sounds.playLevelUp();
      const updatedData = {
        username,
        stream: selectedStream,
        characterClass: selectedClass,
        companionId: selectedCompanion as any,
        learningGoals: selectedGoals,
        difficulty: selectedDifficulty,
        title: `${selectedStream} Pioneer`,
      };

      if (user) {
        updateUser(updatedData);
      } else {
        registerUser(updatedData);
      }
      navigate('/dashboard');
    }
  };

  const handlePrev = () => {
    sounds.playClick();
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleTestVoice = (greeting: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(greeting);
      u.rate = 1.05;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
      
      {/* Progress Steps Header */}
      <div className="mb-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
          <Sparkles className="w-3.5 h-3.5" /> METAVERSE PROTOCOL: STEP {step} OF 4
        </div>
        <h1 className="text-3xl sm:text-4xl font-cyber font-black text-white tracking-wider">
          {step === 1 && 'CHOOSE YOUR ACADEMIC STREAM'}
          {step === 2 && 'SELECT YOUR CHARACTER CLASS'}
          {step === 3 && 'CHOOSE YOUR AI COMPANION'}
          {step === 4 && 'CUSTOMIZE YOUR CADET PROFILE'}
        </h1>
        <div className="flex justify-center gap-2 max-w-xs mx-auto">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-gradient-to-r from-cyan-400 to-purple-500 shadow-glow-cyan' : 'bg-slate-800'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* STEP 1: Academic Stream Selection */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {streams.map(st => {
                const Icon = st.icon;
                const isSelected = selectedStream === st.name;
                return (
                  <button
                    key={st.name}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedStream(st.name);
                    }}
                    className={`p-4 rounded-xl text-left border transition-all relative overflow-hidden group ${
                      isSelected
                        ? 'bg-[#0E1538] border-cyan-400 shadow-glow-cyan scale-[1.02]'
                        : 'bg-[#0B1026]/70 border-slate-800 hover:border-slate-700 hover:bg-[#0D1432]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-lg bg-black/40 border border-white/10" style={{ color: st.color }}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="font-cyber font-bold text-sm text-white mb-1">
                      {st.name}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
                      {st.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STEP 2: Character Class Selection */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_CHARACTERS.map(char => {
                const isSelected = selectedClass === char.id;
                return (
                  <div
                    key={char.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedClass(char.id);
                    }}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all flex flex-col justify-between relative overflow-hidden ${
                      isSelected
                        ? 'bg-[#0E1538] border-purple-400 shadow-glow-purple scale-[1.02]'
                        : 'bg-[#0B1026]/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Character Avatar & Header */}
                    <div className="space-y-3">
                      <div className="relative h-44 rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={char.avatar}
                          alt={char.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent" />
                        <span
                          className="absolute top-2.5 right-2.5 text-[10px] font-cyber px-2.5 py-0.5 rounded-full border bg-black/60 backdrop-blur"
                          style={{ color: char.primaryColor, borderColor: char.primaryColor }}
                        >
                          CLASS
                        </span>
                      </div>

                      <div>
                        <h3 className="font-cyber font-bold text-base text-white">{char.name}</h3>
                        <p className="text-xs text-purple-300 font-semibold">{char.specialisation}</p>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">{char.description}</p>
                      </div>

                      {/* Skills */}
                      <div className="space-y-1 pt-2 border-t border-white/10">
                        <span className="text-[10px] font-cyber text-slate-400 uppercase tracking-wider">Class Abilities:</span>
                        {char.skills.map(sk => (
                          <div key={sk.name} className="flex items-center gap-1.5 text-xs text-slate-300">
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                              {sk.type}
                            </span>
                            <span className="font-semibold text-[11px]">{sk.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`mt-4 w-full py-2 rounded-lg font-cyber text-xs uppercase font-bold transition-all ${
                        isSelected
                          ? 'bg-purple-500 text-black shadow-glow-purple'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? 'Class Selected' : 'Choose Class'}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STEP 3: AI Companion Selection */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_COMPANIONS.map(comp => {
                const isSelected = selectedCompanion === comp.id;
                return (
                  <div
                    key={comp.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedCompanion(comp.id);
                    }}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0E1538] border-cyan-400 shadow-glow-cyan scale-[1.02]'
                        : 'bg-[#0B1026]/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="relative h-44 rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={comp.avatar}
                          alt={comp.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent" />
                        <span
                          className="absolute top-2.5 right-2.5 text-[10px] font-cyber px-2.5 py-0.5 rounded-full border bg-black/60"
                          style={{ color: comp.color, borderColor: comp.color }}
                        >
                          {comp.title}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-cyber font-bold text-base text-white">{comp.name}</h3>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTestVoice(comp.greeting);
                            }}
                            className="p-1.5 rounded-md bg-slate-800 hover:bg-cyan-900/60 text-cyan-400 border border-slate-700"
                            title="Hear Greeting Voice"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-cyan-400 font-semibold">{comp.specialisation}</p>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{comp.bio}</p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 italic">
                        "{comp.greeting}"
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`mt-4 w-full py-2 rounded-lg font-cyber text-xs uppercase font-bold transition-all ${
                        isSelected
                          ? 'bg-cyan-400 text-black shadow-glow-cyan'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? 'Companion Linked' : 'Link Companion'}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STEP 4: Goals, Difficulty & Handle */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <div className="bg-[#0B1026]/90 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <div>
                <label className="block text-xs font-cyber font-semibold text-slate-300 mb-2 uppercase">
                  Cadet Handle / Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#050510] border border-slate-700 focus:border-cyan-400 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-cyber font-semibold text-slate-300 mb-2 uppercase">
                  Select Learning Goals (Multiple)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {goalOptions.map(g => {
                    const has = selectedGoals.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggleGoal(g)}
                        className={`p-2.5 rounded-lg text-left text-xs font-gaming font-semibold border transition-all flex items-center justify-between ${
                          has
                            ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span>{g}</span>
                        {has && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-cyber font-semibold text-slate-300 mb-2 uppercase">
                  Universe Challenge Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Novice', 'Challenger', 'Grandmaster'] as const).map(diff => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setSelectedDifficulty(diff);
                      }}
                      className={`p-3 rounded-lg text-center font-cyber text-xs uppercase font-bold border transition-all ${
                        selectedDifficulty === diff
                          ? 'bg-purple-950/80 border-purple-400 text-purple-300 shadow-glow-purple'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Footer Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between">
        {step > 1 ? (
          <button
            onClick={handlePrev}
            className="px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-2 font-cyber text-xs uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        ) : (
          <div />
        )}

        <button
          onClick={handleNext}
          className="px-7 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-600 hover:from-cyan-300 hover:to-purple-500 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan flex items-center gap-2 transition-all hover:scale-105"
        >
          <span>{step === 4 ? 'Warp to Command Center' : 'Proceed to Next Step'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
