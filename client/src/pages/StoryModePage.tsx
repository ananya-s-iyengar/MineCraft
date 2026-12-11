import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowLeft, 
  Play, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  ShieldAlert, 
  Zap, 
  ChevronRight,
  Heart,
  MessageSquare
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_STORY_MISSIONS } from '../data/mockData';
import { StoryMission } from '../types';
import { sounds } from '../services/soundService';

export const StoryModePage: React.FC = () => {
  const { user, completeMission } = useGame();
  
  const [selectedMission, setSelectedMission] = useState<StoryMission>(MOCK_STORY_MISSIONS[0]);
  const [inMissionView, setInMissionView] = useState(false);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [missionPhase, setMissionPhase] = useState<'briefing' | 'dialogue' | 'quiz' | 'boss' | 'victory'>('briefing');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizAnswerFeedback, setQuizAnswerFeedback] = useState<string | null>(null);

  const startMission = (mission: StoryMission) => {
    sounds.playWarp();
    setSelectedMission(mission);
    setInMissionView(true);
    setMissionPhase('briefing');
    setDialogueIdx(0);
    setQuizIdx(0);
    setBossHp(mission.bossChallenge?.hp || 100);
    setSelectedOption(null);
    setQuizAnswerFeedback(null);
  };

  const advanceDialogue = () => {
    sounds.playClick();
    if (dialogueIdx < selectedMission.dialogues.length - 1) {
      setDialogueIdx(dialogueIdx + 1);
    } else {
      setMissionPhase('quiz');
    }
  };

  const handleQuizAnswer = (optIdx: number) => {
    if (selectedOption !== null) return;
    sounds.playClick();
    setSelectedOption(optIdx);

    const activeQuiz = selectedMission.quiz ? selectedMission.quiz[quizIdx] : null;
    if (!activeQuiz) return;

    if (optIdx === activeQuiz.correctIndex) {
      sounds.playSuccess();
      setQuizAnswerFeedback(`✓ Correct! ${activeQuiz.explanation}`);
      setTimeout(() => {
        setSelectedOption(null);
        setQuizAnswerFeedback(null);
        if (selectedMission.quiz && quizIdx < selectedMission.quiz.length - 1) {
          setQuizIdx(quizIdx + 1);
        } else if (selectedMission.bossChallenge) {
          setMissionPhase('boss');
        } else {
          finishVictory();
        }
      }, 1800);
    } else {
      sounds.playError();
      setQuizAnswerFeedback(`✗ Incorrect. ${activeQuiz.explanation}`);
      setTimeout(() => {
        setSelectedOption(null);
        setQuizAnswerFeedback(null);
      }, 2500);
    }
  };

  const handleBossAttack = (optIdx: number, questionIdx: number) => {
    if (selectedOption !== null) return;
    sounds.playClick();
    setSelectedOption(optIdx);

    const bq = selectedMission.bossChallenge?.questions[questionIdx];
    if (!bq) return;

    if (optIdx === bq.correctIndex) {
      sounds.playSuccess();
      const newHp = Math.max(0, bossHp - bq.damage);
      setBossHp(newHp);
      setQuizAnswerFeedback(`⚔️ Critical Strike! Inflicted ${bq.damage} damage to the Null entity!`);

      setTimeout(() => {
        setSelectedOption(null);
        setQuizAnswerFeedback(null);
        if (newHp <= 0) {
          finishVictory();
        }
      }, 1500);
    } else {
      sounds.playError();
      setQuizAnswerFeedback(`💥 Counter-attack! Boss deflected the logic attack.`);
      setTimeout(() => {
        setSelectedOption(null);
        setQuizAnswerFeedback(null);
      }, 2000);
    }
  };

  const finishVictory = () => {
    sounds.playLevelUp();
    setMissionPhase('victory');
    completeMission(selectedMission.id, selectedMission.rewardXp, selectedMission.rewardCoins);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-400 text-xs font-cyber">
            <Sparkles className="w-3.5 h-3.5" /> METAVERSE MAIN CAMPAIGN
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            STORY MODE: THE NULL ORDER THREAT
          </h1>
          <p className="text-xs text-slate-400">
            A rogue organization seeks to erase the galaxy's foundational knowledge archives. Complete subject missions to restore the worlds.
          </p>
        </div>
      </div>

      {!inMissionView ? (
        /* Missions Directory Carousel */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_STORY_MISSIONS.map((mission) => {
            const isCompleted = user?.completedMissions.includes(mission.id);

            return (
              <div
                key={mission.id}
                className="rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-purple-400 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-cyber text-purple-400 font-bold uppercase">
                      CHAPTER {mission.chapter}
                    </span>
                    <span className="text-xs font-cyber text-amber-300">
                      +{mission.rewardCoins} Coins • +{mission.rewardXp} XP
                    </span>
                  </div>

                  <h3 className="font-cyber font-bold text-xl text-white group-hover:text-purple-300 transition-colors">
                    {mission.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {mission.synopsis}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <span className="text-[10px] font-cyber text-slate-400 uppercase">Objectives:</span>
                    {mission.objectives.map((obj, i) => (
                      <div key={i} className="text-xs text-slate-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-2">
                  <button
                    onClick={() => startMission(mission)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 hover:from-purple-400 hover:to-cyan-300 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-purple flex items-center justify-center gap-2 transition-all hover:scale-105"
                  >
                    <span>{isCompleted ? 'Replay Mission' : 'Launch Chapter'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Active Mission Experience */
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0B1026]/95 border border-purple-500/40 p-6 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden">
          
          <button
            onClick={() => setInMissionView(false)}
            className="inline-flex items-center gap-1.5 text-xs font-cyber text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Exit to Mission Hub
          </button>

          {/* PHASE 1: Briefing */}
          {missionPhase === 'briefing' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-cyber text-purple-400 uppercase font-bold">MISSION BRIEFING</span>
                <h2 className="text-2xl font-cyber font-black text-white">{selectedMission.title}</h2>
              </div>

              <div className="space-y-3 p-5 rounded-2xl bg-[#050510] border border-white/10">
                {selectedMission.briefing.map((b, i) => (
                  <p key={i} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">&gt;</span>
                    <span>{b}</span>
                  </p>
                ))}
              </div>

              <button
                onClick={() => setMissionPhase('dialogue')}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-purple"
              >
                Engage Dialogue Sequence &rarr;
              </button>
            </div>
          )}

          {/* PHASE 2: Dialogue */}
          {missionPhase === 'dialogue' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0E1538] border border-cyan-500/30">
                <img
                  src={selectedMission.dialogues[dialogueIdx].avatar}
                  alt={selectedMission.dialogues[dialogueIdx].speaker}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-400 shrink-0"
                />
                <div className="space-y-1">
                  <div className="font-cyber font-bold text-sm text-cyan-400">
                    {selectedMission.dialogues[dialogueIdx].speaker}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed italic">
                    "{selectedMission.dialogues[dialogueIdx].text}"
                  </p>
                </div>
              </div>

              <button
                onClick={advanceDialogue}
                className="w-full py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-cyan"
              >
                {dialogueIdx < selectedMission.dialogues.length - 1 ? 'Next Transmission &rarr;' : 'Enter Tactical Quiz Battle &rarr;'}
              </button>
            </div>
          )}

          {/* PHASE 3: Quiz Challenges */}
          {missionPhase === 'quiz' && selectedMission.quiz && (
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-cyber text-cyan-400 uppercase font-bold">
                  KNOWLEDGE GATE {quizIdx + 1} OF {selectedMission.quiz.length}
                </span>
                <h3 className="text-lg font-cyber font-bold text-white">
                  {selectedMission.quiz[quizIdx].question}
                </h3>
              </div>

              <div className="space-y-2.5">
                {selectedMission.quiz[quizIdx].options.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleQuizAnswer(idx)}
                    className={`w-full p-4 rounded-xl text-left border text-xs font-semibold transition-all ${
                      selectedOption === idx
                        ? idx === selectedMission.quiz![quizIdx].correctIndex
                          ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
                          : 'bg-red-950/80 border-red-400 text-red-300'
                        : 'bg-[#050510] border-white/10 hover:border-cyan-400 text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {quizAnswerFeedback && (
                <div className="p-3.5 rounded-xl bg-[#050510] border border-white/10 text-xs text-slate-200 leading-relaxed">
                  {quizAnswerFeedback}
                </div>
              )}
            </div>
          )}

          {/* PHASE 4: Boss Battle */}
          {missionPhase === 'boss' && selectedMission.bossChallenge && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1f0b12] border border-red-500/40">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-8 h-8 text-red-400" />
                  <div>
                    <h3 className="font-cyber font-bold text-sm text-white">{selectedMission.bossChallenge.name}</h3>
                    <div className="text-[10px] font-cyber text-red-400">NULL ORDER SENTINEL BOSS</div>
                  </div>
                </div>
                <div className="font-cyber font-bold text-xs text-red-400">
                  {bossHp} / 100 HP
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-cyber font-bold text-white">
                  {selectedMission.bossChallenge.questions[0].question}
                </h4>
                {selectedMission.bossChallenge.questions[0].codeSnippet && (
                  <pre className="p-3 rounded-lg bg-[#050510] border border-white/10 font-code text-xs text-cyan-300">
                    {selectedMission.bossChallenge.questions[0].codeSnippet}
                  </pre>
                )}
              </div>

              <div className="space-y-2">
                {selectedMission.bossChallenge.questions[0].options.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleBossAttack(idx, 0)}
                    className="w-full p-3.5 rounded-xl text-left bg-[#050510] border border-white/10 hover:border-red-400 text-xs text-slate-200 font-semibold"
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {quizAnswerFeedback && (
                <div className="p-3 rounded-xl bg-[#050510] border border-white/10 text-xs text-slate-200">
                  {quizAnswerFeedback}
                </div>
              )}
            </div>
          )}

          {/* PHASE 5: Victory */}
          {missionPhase === 'victory' && (
            <div className="text-center space-y-6 py-6">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <div>
                <h2 className="text-3xl font-cyber font-black text-white">CHAPTER RESTORED!</h2>
                <p className="text-xs text-slate-300 mt-2">
                  You successfully purged the Null Order disruption and protected the academic knowledge vaults!
                </p>
              </div>

              <div className="flex justify-center gap-4 text-xs font-cyber">
                <div className="p-3 rounded-xl bg-black/50 border border-purple-400/40 text-purple-300">
                  +{selectedMission.rewardXp} XP
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/40 text-emerald-300">
                  +{selectedMission.rewardCoins} Emeralds 💎
                </div>
              </div>

              <button
                onClick={() => setInMissionView(false)}
                className="w-full py-3.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-cyber font-bold text-xs uppercase tracking-wider"
              >
                Return to Campaign Directory
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
