import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Send, 
  Heart, 
  BookOpen, 
  Award, 
  Trash2, 
  MessageSquare,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_COMPANIONS } from '../data/mockData';
import { sounds } from '../services/soundService';

export const CompanionsPage: React.FC = () => {
  const { 
    activeCompanionId, 
    setActiveCompanionId, 
    companionMessages, 
    sendMessageToCompanion, 
    clearCompanionChat 
  } = useGame();

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  const selectedCompanion = MOCK_COMPANIONS.find(c => c.id === activeCompanionId) || MOCK_COMPANIONS[0];
  const messages = companionMessages[activeCompanionId] || [];

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;
    const txt = input.trim();
    setInput('');
    setIsTyping(true);

    try {
      await sendMessageToCompanion(activeCompanionId, txt);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.pitch = activeCompanionId === 'lyra' ? 1.2 : activeCompanionId === 'axel' ? 0.9 : 1.0;
      u.rate = 1.05;
      window.speechSynthesis.speak(u);
      setIsVoiceActive(true);
      u.onend = () => setIsVoiceActive(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 relative z-10">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/60 border border-pink-500/40 text-pink-400 text-xs font-cyber">
          <Bot className="w-3.5 h-3.5" /> AI MENTOR MATRIX
        </div>
        <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase">
          AI COMPANIONS & TUTOR SANCTUARY
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
          Interact with specialized AI mentors built to guide your thinking step-by-step with Socratic questioning, voice guidance, and discipline-specific knowledge.
        </p>
      </div>

      {/* Main Grid: Companions Selector & Active Chat Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: 5 Companions Cards */}
        <div className="space-y-3">
          <h3 className="font-cyber font-bold text-xs text-slate-300 uppercase">Available AI Mentors</h3>
          <div className="space-y-2.5">
            {MOCK_COMPANIONS.map((comp) => {
              const isSelected = activeCompanionId === comp.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => {
                    sounds.playClick();
                    setActiveCompanionId(comp.id);
                  }}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#0E1538] border-cyan-400 shadow-glow-cyan'
                      : 'bg-[#0B1026]/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={comp.avatar}
                      alt={comp.name}
                      className="w-12 h-12 rounded-full object-cover border-2"
                      style={{ borderColor: comp.color }}
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#050510] rounded-full" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-cyber font-bold text-sm text-white truncate">{comp.name}</h4>
                      <span className="text-[10px] font-cyber text-slate-400 flex items-center gap-0.5">
                        <Heart className="w-3 h-3 text-pink-400 fill-pink-400" /> LVL {comp.affinityLevel}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold truncate" style={{ color: comp.color }}>
                      {comp.specialisation}
                    </div>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{comp.personality}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Interactive Full-Scale AI Chat Terminal */}
        <div className="lg:col-span-2 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 shadow-2xl flex flex-col h-[650px] overflow-hidden">
          
          {/* Terminal Header */}
          <div className="p-4 bg-[#070B1F] border-b border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selectedCompanion.avatar}
                alt={selectedCompanion.name}
                className="w-10 h-10 rounded-full object-cover border-2"
                style={{ borderColor: selectedCompanion.color }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-cyber font-bold text-base text-white">{selectedCompanion.name}</h3>
                  <span
                    className="text-[10px] font-cyber px-2 py-0.2 rounded-full border uppercase"
                    style={{ color: selectedCompanion.color, borderColor: selectedCompanion.color }}
                  >
                    {selectedCompanion.title}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{selectedCompanion.voiceStyle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSpeak(messages[messages.length - 1]?.text || selectedCompanion.greeting)}
                className={`p-2 rounded-lg border transition-all ${isVoiceActive ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'}`}
                title="Voice Synthesizer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => clearCompanionChat(activeCompanionId)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                title="Clear Chat History"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scanline">
            {/* Bio Card */}
            <div className="p-4 rounded-xl bg-[#050510] border border-cyan-500/20 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-cyber font-bold">
                <Sparkles className="w-4 h-4" />
                <span>AI Socratic Tutoring Protocol Active</span>
              </div>
              <p>{selectedCompanion.bio}</p>
              
              <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] text-slate-400">Suggested Topics:</span>
                {selectedCompanion.sampleTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(`Explain ${topic} with a step-by-step practical example.`)}
                    className="text-[10px] px-2.5 py-1 rounded bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-700/40 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Message bubbles */}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-end gap-2 max-w-[85%]">
                  {m.sender === 'companion' && (
                    <img
                      src={selectedCompanion.avatar}
                      alt={selectedCompanion.name}
                      className="w-6 h-6 rounded-full object-cover shrink-0 mb-1"
                    />
                  )}
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-glow-cyan'
                        : 'bg-[#121B42] text-slate-200 border border-cyan-500/20 rounded-bl-none shadow-md'
                    }`}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>
                    {m.sender === 'companion' && (
                      <button
                        onClick={() => handleSpeak(m.text)}
                        className="mt-2 inline-flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 underline"
                      >
                        <Volume2 className="w-3 h-3" /> Speak
                      </button>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-1">{m.timestamp}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-cyber animate-pulse">
                <img src={selectedCompanion.avatar} alt="typing" className="w-5 h-5 rounded-full object-cover" />
                <span>{selectedCompanion.name} is synthesizing explanation...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="p-3 bg-[#070B1F] border-t border-cyan-500/20 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${selectedCompanion.name} a concept question, debugging issue, or exam query...`}
              className="flex-1 bg-[#050510] border border-cyan-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 disabled:opacity-40 text-black font-cyber font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-glow-cyan flex items-center gap-1.5"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
