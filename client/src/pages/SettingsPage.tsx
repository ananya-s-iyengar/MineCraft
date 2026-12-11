import React, { useState } from 'react';
import { Settings, Volume2, VolumeX, Eye, Key, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

export const SettingsPage: React.FC = () => {
  const { 
    isAudioMuted, 
    toggleAudioMute, 
    reducedMotion, 
    setReducedMotion, 
    llmApiKey, 
    setLlmApiKey 
  } = useGame();

  const [apiKeyInput, setApiKeyInput] = useState(llmApiKey);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playLevelUp();
    setLlmApiKey(apiKeyInput.trim());
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
          <Settings className="w-3.5 h-3.5" /> SYSTEM TELEMETRY PREFERENCES
        </div>
        <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
          SETTINGS & ACCESSIBILITY
        </h1>
        <p className="text-xs text-slate-400">
          Configure procedural audio synthesis, reduced motion mode, graphics rendering, and custom AI LLM integration keys.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Audio Preferences */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-slate-800 space-y-4">
          <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-cyan-400" />
            <span>Audio & Sound Effects Engine</span>
          </h3>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#050510] border border-white/5">
            <div>
              <div className="font-cyber font-bold text-xs text-white">Procedural Web Audio SFX</div>
              <div className="text-[11px] text-slate-400">Synthesizes retro-futuristic sound effects on interactions</div>
            </div>
            <button
              onClick={() => { sounds.playClick(); toggleAudioMute(); }}
              className={`px-4 py-2 rounded-xl text-xs font-cyber font-bold uppercase transition-all ${
                !isAudioMuted ? 'bg-cyan-400 text-black shadow-glow-cyan' : 'bg-red-950 text-red-400 border border-red-500/40'
              }`}
            >
              {!isAudioMuted ? 'MUTE AUDIO' : 'UNMUTE AUDIO'}
            </button>
          </div>
        </div>

        {/* Accessibility Preferences */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-slate-800 space-y-4">
          <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" />
            <span>Accessibility & Visual Motion</span>
          </h3>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#050510] border border-white/5">
            <div>
              <div className="font-cyber font-bold text-xs text-white">Reduced Motion Mode</div>
              <div className="text-[11px] text-slate-400">Slows down cosmic particle velocity and disables intensive parallax animations</div>
            </div>
            <button
              onClick={() => { sounds.playClick(); setReducedMotion(!reducedMotion); }}
              className={`px-4 py-2 rounded-xl text-xs font-cyber font-bold uppercase transition-all ${
                reducedMotion ? 'bg-purple-500 text-black shadow-glow-purple' : 'bg-slate-900 text-slate-400 border border-slate-700'
              }`}
            >
              {reducedMotion ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>
        </div>

        {/* AI LLM Inference Key */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-xl">
          <div className="space-y-1">
            <h3 className="font-cyber font-bold text-sm text-white uppercase flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" />
              <span>Configurable AI LLM Provider Key (Optional)</span>
            </h3>
            <p className="text-xs text-slate-400">
              MINECRAFT EDU provides rich built-in simulated neural responses by default without requiring an API key. You may also provide your own custom OpenAI / Anthropic / Gemini API key for external streaming tutor inference.
            </p>
          </div>

          <form onSubmit={handleSaveApiKey} className="space-y-3">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="sk-proj-... (Optional OpenAI / Gemini Key)"
              className="w-full bg-[#050510] border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none"
            />

            {savedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500 text-xs font-cyber text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> AI Inference Endpoint Successfully Configured!
              </div>
            )}

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-cyber font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
            >
              Save Key Configuration
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
