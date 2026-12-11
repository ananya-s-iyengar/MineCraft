import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, Volume2, VolumeX, BookOpen, Shield, MessageSquare, Trash2, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { MOCK_COMPANIONS } from '../../data/mockData';
import { sounds } from '../../services/soundService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AICompanionDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    activeCompanionId,
    setActiveCompanionId,
    companionMessages,
    sendMessageToCompanion,
    clearCompanionChat,
    user
  } = useGame();

  const [input, setInput] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeCompanion = MOCK_COMPANIONS.find(c => c.id === activeCompanionId) || MOCK_COMPANIONS[0];
  const messages = companionMessages[activeCompanionId] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput('');
    setIsTyping(true);

    try {
      await sendMessageToCompanion(activeCompanionId, text);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = activeCompanionId === 'lyra' ? 1.2 : activeCompanionId === 'axel' ? 0.9 : 1.0;
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
      setIsVoiceActive(true);
      utterance.onend = () => setIsVoiceActive(false);
    }
  };

  const handleStopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsVoiceActive(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-[#070B1F] border-l border-cyan-500/30 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-cyan-500/20 bg-[#0B1026]/90 backdrop-blur flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={activeCompanion.avatar}
                    alt={activeCompanion.name}
                    className="w-12 h-12 rounded-full object-cover border-2"
                    style={{ borderColor: activeCompanion.color }}
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0B1026] rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-cyber font-bold text-base text-white">{activeCompanion.name}</h3>
                    <span
                      className="text-[10px] font-cyber px-2 py-0.5 rounded-full border uppercase"
                      style={{ color: activeCompanion.color, borderColor: activeCompanion.color }}
                    >
                      {activeCompanion.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate max-w-[220px]">
                    {activeCompanion.specialisation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => isVoiceActive ? handleStopVoice() : handleSpeak(messages[messages.length - 1]?.text || activeCompanion.greeting)}
                  className={`p-2 rounded-lg border transition-all ${isVoiceActive ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse' : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'}`}
                  title="Toggle Voice Synthesizer"
                >
                  {isVoiceActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => clearCompanionChat(activeCompanionId)}
                  className="p-2 rounded-lg bg-slate-800/60 border border-slate-700 text-slate-400 hover:text-red-400 transition-colors"
                  title="Clear Chat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-slate-800/60 border border-slate-700 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Companion Selector Strip */}
            <div className="px-3 py-2 bg-[#050510] border-b border-white/5 flex gap-2 overflow-x-auto no-scrollbar">
              {MOCK_COMPANIONS.map(comp => (
                <button
                  key={comp.id}
                  onClick={() => {
                    sounds.playClick();
                    setActiveCompanionId(comp.id);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-gaming font-semibold transition-all shrink-0 border ${activeCompanionId === comp.id ? 'bg-cyan-950/60 text-cyan-300 border-cyan-400' : 'bg-slate-900/40 text-slate-400 border-transparent hover:text-slate-200'}`}
                >
                  <img src={comp.avatar} alt={comp.name} className="w-4 h-4 rounded-full object-cover" />
                  <span>{comp.name}</span>
                </button>
              ))}
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scanline">
              {/* Personality Card */}
              <div className="p-3.5 rounded-lg bg-[#0E1538]/80 border border-cyan-500/20 text-xs">
                <div className="flex items-center gap-2 text-cyan-400 font-cyber font-semibold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI ACADEMIC TUTOR PROTOCOL</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{activeCompanion.bio}</p>
                <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                  <span className="text-[10px] text-slate-400">Quick Topics:</span>
                  {activeCompanion.sampleTopics.map((topic, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setInput(`Can you explain ${topic} in detail?`);
                      }}
                      className="text-[10px] px-2 py-0.5 rounded bg-cyan-950/50 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-700/50 transition-colors"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages list */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-end gap-2 max-w-[85%]">
                    {msg.sender === 'companion' && (
                      <img
                        src={activeCompanion.avatar}
                        alt={activeCompanion.name}
                        className="w-6 h-6 rounded-full object-cover shrink-0 mb-1"
                      />
                    )}
                    <div
                      className={`p-3 rounded-xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-glow-cyan'
                          : 'bg-[#121B42] text-slate-200 border border-cyan-500/20 rounded-bl-none shadow-md'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      {msg.sender === 'companion' && (
                        <button
                          onClick={() => handleSpeak(msg.text)}
                          className="mt-2 inline-flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 underline"
                        >
                          <Volume2 className="w-3 h-3" /> Speak
                        </button>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-cyber animate-pulse">
                  <img src={activeCompanion.avatar} alt="typing" className="w-5 h-5 rounded-full object-cover" />
                  <span>{activeCompanion.name} is computing response...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="p-3 bg-[#0B1026] border-t border-cyan-500/20 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={`Ask ${activeCompanion.name} a subject question, code problem, or concept...`}
                className="flex-1 bg-[#050510] border border-cyan-500/30 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 text-black font-bold p-2.5 rounded-lg transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
