
import React from 'react';
import { useStore } from '../store/useStore';
import PandaMascot from '../components/PandaMascot';
import { ChevronRight, Zap, Star, Clock } from 'lucide-react';
import HabitRing from '../components/HabitRing';
import BambooDeals from '../components/BambooDeals';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { profile, tasks, habits } = useStore();
  const pendingTasks = tasks.filter(t => !t.is_completed);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Panda Mascot Section */}
      <PandaMascot />

      {/* Progress Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-yellow-500">
            <Star size={18} fill="currentColor" />
            <span className="font-bold">Level {profile.level}</span>
          </div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div className="bg-yellow-400 h-full" style={{ width: `${profile.xp % 100}%` }}></div>
          </div>
          <span className="text-[10px] text-gray-400 font-bold uppercase">{profile.xp % 100} / 100 XP</span>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-blue-500">
            <Zap size={18} fill="currentColor" />
            <span className="font-bold">Energy</span>
          </div>
          <p className="text-sm text-gray-500">You're doing great!</p>
        </div>
      </div>

      {/* Today's Tasks Summary */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Today's Tasks</h2>
          <button onClick={() => onNavigate('tasks')} className="text-xs text-blue-500 font-bold flex items-center">
            View All <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          {pendingTasks.slice(0, 3).map(task => (
            <div key={task.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4 transition-transform active:scale-95">
              <div className={`w-2 h-10 rounded-full ${task.priority === 'High' ? 'bg-red-400' : task.priority === 'Medium' ? 'bg-orange-400' : 'bg-green-400'}`}></div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{task.title}</h3>
                <p className="text-xs text-gray-400">{task.priority} Priority</p>
              </div>
            </div>
          ))}
          {pendingTasks.length === 0 && (
            <p className="text-center py-8 text-gray-400 italic">No tasks today! Time to relax? 🎋</p>
          )}
        </div>
      </section>

      {/* Habits Progress */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Active Habits</h2>
          <button onClick={() => onNavigate('habits')} className="text-xs text-pink-500 font-bold flex items-center">
            Details <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {habits.map(habit => (
            <div key={habit.id} className="min-w-[120px] bg-white p-4 rounded-3xl shadow-sm flex flex-col items-center gap-3">
              <HabitRing progress={habit.streak / 7} size={50} color={habit.color} />
              <div className="text-center">
                <h4 className="text-xs font-bold whitespace-nowrap">{habit.title}</h4>
                <p className="text-[10px] text-gray-400">{habit.streak} day streak</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Focus Quick Launch */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-[32px] text-white flex items-center justify-between shadow-xl">
        <div className="space-y-1">
          <h3 className="font-bold text-xl">Ready to Focus?</h3>
          <p className="text-xs opacity-80">Start a 25-minute pomodoro</p>
          <button 
            onClick={() => onNavigate('timer')}
            className="mt-4 bg-white text-indigo-600 px-6 py-2 rounded-2xl text-sm font-bold shadow-lg"
          >
            Start Timer
          </button>
        </div>
        <div className="opacity-20 transform rotate-12">
          <Clock size={80} />
        </div>
      </div>

      {/* Bamboo Deals Sponsored Section */}
      <BambooDeals />
    </div>
  );
};

export default Dashboard;
