
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { Award, Zap, Target, TrendingUp } from 'lucide-react';
import { useStore } from '../store/useStore';

const Stats: React.FC = () => {
  const { profile, tasks, habits } = useStore();

  const taskData = [
    { name: 'Mon', completed: 4 },
    { name: 'Tue', completed: 7 },
    { name: 'Wed', completed: 5 },
    { name: 'Thu', completed: 8 },
    { name: 'Fri', completed: 6 },
    { name: 'Sat', completed: 2 },
    { name: 'Sun', completed: 3 },
  ];

  const focusData = [
    { time: '8am', focus: 30 },
    { time: '10am', focus: 60 },
    { time: '12pm', focus: 25 },
    { time: '2pm', focus: 90 },
    { time: '4pm', focus: 45 },
    { time: '6pm', focus: 15 },
  ];

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      <h2 className="text-2xl font-bold">Insights</h2>

      {/* High-Level Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-500 p-6 rounded-[32px] text-white space-y-2 shadow-lg">
          <TrendingUp size={24} className="opacity-60" />
          <div className="text-3xl font-black">{profile.xp}</div>
          <div className="text-[10px] font-bold uppercase opacity-80 tracking-widest">Lifetime XP</div>
        </div>
        <div className="bg-pink-400 p-6 rounded-[32px] text-white space-y-2 shadow-lg">
          <Award size={24} className="opacity-60" />
          <div className="text-3xl font-black">{habits.reduce((acc, h) => acc + h.streak, 0)}</div>
          <div className="text-[10px] font-bold uppercase opacity-80 tracking-widest">Total Streaks</div>
        </div>
      </div>

      {/* Task Completion Graph */}
      <section className="bg-white p-6 rounded-[32px] shadow-sm">
        <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Target size={18} className="text-blue-500" /> Tasks This Week
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={taskData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
              <Tooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="completed" radius={[10, 10, 10, 10]} barSize={24}>
                {taskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 3 ? '#6366F1' : '#E0E7FF'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Focus Time Graph */}
      <section className="bg-white p-6 rounded-[32px] shadow-sm">
        <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Zap size={18} className="text-yellow-500" /> Focus Sessions
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={focusData}>
              <defs>
                <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <Tooltip />
              <Area type="monotone" dataKey="focus" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorFocus)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Achievements List */}
      <section>
        <h3 className="font-bold text-gray-800 mb-4">Top Achievements</h3>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-3xl flex items-center gap-4 border-2 border-yellow-100">
            <div className="text-3xl">🥷</div>
            <div>
              <h4 className="font-bold text-sm">Focus Ninja</h4>
              <p className="text-[10px] text-gray-400 font-medium">Completed 10 Focus Sessions in a day</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-3xl flex items-center gap-4 opacity-40">
            <div className="text-3xl">☕</div>
            <div>
              <h4 className="font-bold text-sm">Bamboo Break</h4>
              <p className="text-[10px] text-gray-400 font-medium">Take a break after a 50m focus session</p>
            </div>
            <span className="ml-auto text-[10px] font-bold text-gray-400 uppercase tracking-widest">Locked</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stats;
