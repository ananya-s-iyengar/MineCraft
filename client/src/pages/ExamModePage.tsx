import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  RotateCcw, 
  Play, 
  Trophy, 
  CheckCircle, 
  AlertCircle, 
  Timer, 
  Sparkles, 
  BookOpen, 
  FileText,
  ChevronRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sounds } from '../services/soundService';

interface ExamQuestion {
  id: string;
  question: string;
  subject: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ExamModePage: React.FC = () => {
  const { addXp, addNexCoins, user } = useGame();

  const [selectedSemester, setSelectedSemester] = useState('Semester 4');
  const [inExam, setInExam] = useState(false);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const examQuestions: ExamQuestion[] = [
    {
      id: 'eq-1',
      subject: 'Database Systems',
      question: 'Which Normal Form guarantees the removal of all partial functional dependencies?',
      options: ['First Normal Form (1NF)', 'Second Normal Form (2NF)', 'Third Normal Form (3NF)', 'Boyce-Codd Normal Form (BCNF)'],
      correctIndex: 1,
      explanation: '2NF requires the table to be in 1NF and all non-key attributes to be fully functionally dependent on the primary key, eliminating partial dependencies.'
    },
    {
      id: 'eq-2',
      subject: 'Operating Systems',
      question: 'Which condition is NOT required for a Deadlock to occur?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption allowed by OS', 'Circular Wait'],
      correctIndex: 2,
      explanation: 'No Preemption is the requirement for deadlock. If preemption is allowed, deadlocks can be broken.'
    },
    {
      id: 'eq-3',
      subject: 'Computer Networks',
      question: 'At which OSI layer does the Address Resolution Protocol (ARP) primarily operate?',
      options: ['Application Layer', 'Transport Layer', 'Data Link Layer (Layer 2) / Network Interface', 'Session Layer'],
      correctIndex: 2,
      explanation: 'ARP translates IP addresses (Layer 3) to physical MAC addresses (Layer 2), operating at the Data Link / Network Interface level.'
    },
    {
      id: 'eq-4',
      subject: 'Software Engineering',
      question: 'In Agile Scrum methodologies, what is the primary purpose of a Daily Standup meeting?',
      options: ['Conduct complete code review', 'Synchronize daily sprint progress and identify blockers', 'Negotiate quarterly compensation', 'Write user acceptance criteria'],
      correctIndex: 1,
      explanation: 'Daily Standups are short (15 min) syncs to discuss what was done yesterday, what is planned today, and any blocking obstacles.'
    },
    {
      id: 'eq-5',
      subject: 'Computer Architecture',
      question: 'What is the primary benefit of Instruction Pipelining in modern CPU microarchitectures?',
      options: ['Decreases clock frequency', 'Increases instruction execution throughput by overlapping stages', 'Eliminates all cache misses', 'Increases thermal throttling'],
      correctIndex: 1,
      explanation: 'Pipelining overlaps fetch, decode, execute, and writeback stages across multiple instructions, maximizing processor throughput.'
    }
  ];

  const handleStartExam = () => {
    sounds.playWarp();
    setInExam(true);
    setCurrentQIdx(0);
    setUserAnswers({});
    setIsSubmitted(false);
  };

  const selectAnswer = (optIdx: number) => {
    sounds.playClick();
    setUserAnswers(prev => ({ ...prev, [currentQIdx]: optIdx }));
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentQIdx < examQuestions.length - 1) {
      setCurrentQIdx(currentQIdx + 1);
    }
  };

  const handlePrev = () => {
    sounds.playClick();
    if (currentQIdx > 0) {
      setCurrentQIdx(currentQIdx - 1);
    }
  };

  const handleSubmitExam = () => {
    sounds.playLevelUp();
    setIsSubmitted(true);

    let score = 0;
    examQuestions.forEach((q, i) => {
      if (userAnswers[i] === q.correctIndex) {
        score += 1;
      }
    });

    const percent = Math.round((score / examQuestions.length) * 100);
    if (percent >= 60) {
      addXp(400, `Passed ${selectedSemester} Mock Exam (${percent}%)`);
      addNexCoins(150, 'University Exam Bounty');
    }
  };

  const calculateScore = () => {
    let score = 0;
    examQuestions.forEach((q, i) => {
      if (userAnswers[i] === q.correctIndex) score += 1;
    });
    return score;
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-cyber">
            <GraduationCap className="w-3.5 h-3.5" /> UNIVERSITY EXAMINATION ARENA
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            SEMESTER MOCK EXAMS & EVALUATION
          </h1>
          <p className="text-xs text-slate-400">
            Simulate real university examination papers, test your subject mastery, and receive personalized revision diagnostics.
          </p>
        </div>
      </div>

      {!inExam ? (
        /* Exam Selector Dashboard */
        <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#0B1026]/90 border border-emerald-500/30 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-emerald-950/60 border border-emerald-400 flex items-center justify-center shadow-glow-emerald">
            <GraduationCap className="w-10 h-10 text-emerald-400" />
          </div>

          <div>
            <h2 className="text-2xl font-cyber font-black text-white">SELECT UNIVERSITY SYLLABUS</h2>
            <p className="text-xs text-slate-300 mt-1">
              Currently testing: <span className="text-emerald-400 font-bold">{user?.stream || 'BTech / CS'}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-cyber">
            {['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'].map((sem) => (
              <button
                key={sem}
                onClick={() => { sounds.playClick(); setSelectedSemester(sem); }}
                className={`p-3 rounded-xl border transition-all ${
                  selectedSemester === sem
                    ? 'bg-emerald-500 text-black font-bold border-emerald-400 shadow-glow-emerald'
                    : 'bg-[#050510] text-slate-300 border-white/5 hover:border-slate-700'
                }`}
              >
                {sem}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#050510] border border-white/10 text-xs text-slate-300 text-left space-y-2">
            <div className="font-cyber font-bold text-emerald-400 uppercase">Mock Exam Specifications:</div>
            <ul className="space-y-1 list-disc pl-4 text-slate-400">
              <li>5 High-Yield Comprehensive Semester Questions</li>
              <li>Instant Detailed Explanations for all answers</li>
              <li>Awards +400 XP and +150 Edu Emeralds 💎 for passing grades (&gt;= 60%)</li>
            </ul>
          </div>

          <button
            onClick={handleStartExam}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-300 hover:to-cyan-400 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-emerald transition-all hover:scale-105"
          >
            Launch {selectedSemester} Mock Examination
          </button>
        </div>
      ) : !isSubmitted ? (
        /* Active Exam Paper Experience */
        <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#0B1026]/95 border border-emerald-500/40 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-cyber text-emerald-400 uppercase font-bold">
              {selectedSemester} QUESTION {currentQIdx + 1} OF {examQuestions.length} • {examQuestions[currentQIdx].subject}
            </span>
            <span className="text-xs font-cyber text-slate-400">
              Answered: {Object.keys(userAnswers).length} / {examQuestions.length}
            </span>
          </div>

          <h3 className="text-xl font-cyber font-bold text-white leading-relaxed">
            {examQuestions[currentQIdx].question}
          </h3>

          <div className="space-y-3">
            {examQuestions[currentQIdx].options.map((opt, idx) => {
              const isSelected = userAnswers[currentQIdx] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => selectAnswer(idx)}
                  className={`w-full p-4 rounded-2xl text-left border text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-glow-emerald'
                      : 'bg-[#050510] border-white/10 hover:border-slate-600 text-slate-200'
                  }`}
                >
                  <span className="inline-block w-6 font-cyber text-slate-400">({String.fromCharCode(65 + idx)})</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation & Submit */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              onClick={handlePrev}
              disabled={currentQIdx === 0}
              className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 font-cyber text-xs uppercase"
            >
              Previous
            </button>

            {currentQIdx < examQuestions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-cyber font-bold text-xs uppercase shadow-glow-emerald"
              >
                Next Question &rarr;
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-black font-cyber font-black text-xs uppercase shadow-glow-emerald"
              >
                Submit Examination Paper
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Evaluation Results Card */
        <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#0B1026] border border-emerald-400 shadow-glow-emerald space-y-6 text-center">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
          <div>
            <h2 className="text-3xl font-cyber font-black text-white">EXAMINATION RESULTS</h2>
            <div className="text-2xl font-cyber font-bold text-emerald-400 mt-2">
              Score: {calculateScore()} / {examQuestions.length} ({Math.round((calculateScore() / examQuestions.length) * 100)}%)
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="space-y-3 text-left">
            <h4 className="font-cyber font-bold text-xs text-slate-300 uppercase">Answer Review & Concepts:</h4>
            {examQuestions.map((q, idx) => {
              const userAns = userAnswers[idx];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div key={q.id} className="p-4 rounded-xl bg-[#050510] border border-white/5 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-cyber font-bold text-white">{q.subject}</span>
                    <span className={isCorrect ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                      {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>
                  <p className="text-slate-300">{q.question}</p>
                  <p className="text-emerald-300 text-[11px] font-semibold">{q.explanation}</p>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setInExam(false)}
            className="w-full py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-cyber font-bold text-xs uppercase tracking-wider"
          >
            Return to Exam Arena
          </button>
        </div>
      )}

    </div>
  );
};
