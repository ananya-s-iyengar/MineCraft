import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Clock, CheckCircle2, TrendingUp, Award, Zap, BookOpen } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';
import { useGame } from '../context/GameContext';

export const AnalyticsPage: React.FC = () => {
  const { user } = useGame();

  const weeklyStudyData = [
    { day: 'Mon', minutes: 45, accuracy: 92 },
    { day: 'Tue', minutes: 60, accuracy: 88 },
    { day: 'Wed', minutes: 30, accuracy: 95 },
    { day: 'Thu', minutes: 75, accuracy: 91 },
    { day: 'Fri', minutes: 90, accuracy: 94 },
    { day: 'Sat', minutes: 120, accuracy: 89 },
    { day: 'Sun', minutes: 80, accuracy: 96 },
  ];

  const subjectProficiency = [
    { subject: 'Data Structures', score: 94 },
    { subject: 'Accounting', score: 86 },
    { subject: 'Cyber Defense', score: 91 },
    { subject: 'Machine Learning', score: 82 },
    { subject: 'Business Strategy', score: 89 },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 text-xs font-cyber">
          <BarChart3 className="w-3.5 h-3.5" /> LEARNING TELEMETRY ANALYTICS
        </div>
        <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
          PERSONAL LEARNING METRICS
        </h1>
        <p className="text-xs text-slate-400">
          Track verified study hours, cognitive retention accuracy, and career readiness scores across all disciplines.
        </p>
      </div>

      {/* Top 4 Key Metric Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#0B1026] border border-cyan-500/30">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-cyber">
            <Clock className="w-4 h-4" /> TOTAL STUDY TIME
          </div>
          <div className="text-3xl font-cyber font-black text-white mt-2">
            {Math.floor((user?.stats.totalStudyMinutes || 380) / 60)}h {(user?.stats.totalStudyMinutes || 380) % 60}m
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Across interactive sessions</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0B1026] border border-emerald-500/30">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-cyber">
            <CheckCircle2 className="w-4 h-4" /> VERIFIED ACCURACY
          </div>
          <div className="text-3xl font-cyber font-black text-white mt-2">
            {user?.stats.accuracyPercent || 91.5}%
          </div>
          <div className="text-[10px] text-emerald-300 mt-1">Top 5% across stream</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0B1026] border border-purple-500/30">
          <div className="flex items-center gap-2 text-purple-400 text-xs font-cyber">
            <Zap className="w-4 h-4" /> CODE CHALLENGES
          </div>
          <div className="text-3xl font-cyber font-black text-white mt-2">
            {user?.stats.codingChallengesSolved || 19}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Sandbox verified solutions</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0B1026] border border-amber-500/30">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-cyber">
            <Award className="w-4 h-4" /> CAREER READINESS
          </div>
          <div className="text-3xl font-cyber font-black text-white mt-2">
            88 / 100
          </div>
          <div className="text-[10px] text-amber-300 mt-1">Interview benchmark index</div>
        </div>
      </div>

      {/* Recharts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Weekly Study Focus Time */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-cyan-500/30 space-y-4 shadow-xl">
          <h3 className="font-cyber font-bold text-sm text-white uppercase">WEEKLY STUDY MINUTES</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStudyData}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1026', borderColor: '#00E5FF', fontSize: '12px' }} />
                <Bar dataKey="minutes" fill="#00E5FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Subject Mastery Breakdown */}
        <div className="p-6 rounded-3xl bg-[#0B1026]/90 border border-purple-500/30 space-y-4 shadow-xl">
          <h3 className="font-cyber font-bold text-sm text-white uppercase">DISCIPLINE MASTERY INDEX (%)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectProficiency} layout="vertical">
                <XAxis type="number" stroke="#64748B" fontSize={11} domain={[0, 100]} />
                <YAxis dataKey="subject" type="category" stroke="#64748B" fontSize={10} width={110} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1026', borderColor: '#8B5CF6', fontSize: '12px' }} />
                <Bar dataKey="score" fill="#8B5CF6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
