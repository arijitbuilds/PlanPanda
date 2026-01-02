
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Flame, Award } from 'lucide-react';
import HabitRing from '../components/HabitRing';
import BambooDeals from '../components/BambooDeals';

const Habits: React.FC = () => {
  const { habits, addHabit, logHabit } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');

  const colors = ['#F472B6', '#60A5FA', '#34D399', '#FBBF24', '#A78BFA'];

  const handleAdd = () => {
    if (!title) return;
    addHabit({
      title,
      target_weekly: 7,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
    setTitle('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Habit Tracker</h2>
        <button onClick={() => setIsAdding(true)} className="p-2 bg-pink-400 text-white rounded-xl shadow-lg">
          <Plus size={24} />
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-3xl shadow-xl space-y-4 border-2 border-pink-100 animate-slideDown">
          <input 
            type="text" 
            placeholder="Name your new habit..."
            className="w-full text-lg font-bold outline-none border-b-2 border-gray-100 pb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-gray-400">Cancel</button>
            <button onClick={handleAdd} className="bg-pink-400 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg">Start Habit</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {habits.map(habit => (
          <div key={habit.id} className="bg-white p-6 rounded-[32px] shadow-sm flex items-center justify-between border-b-4" style={{ borderColor: habit.color + '20' }}>
            <div className="flex items-center gap-4">
              <HabitRing progress={habit.streak / 7} size={64} color={habit.color} />
              <div>
                <h3 className="text-lg font-bold text-gray-800">{habit.title}</h3>
                <div className="flex items-center gap-1 text-orange-500 font-bold text-xs uppercase tracking-tighter">
                  <Flame size={14} fill="currentColor" />
                  {habit.streak} Day Streak
                </div>
              </div>
            </div>
            <button 
              onClick={() => logHabit(habit.id)}
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md active:scale-90 transition-transform"
              style={{ backgroundColor: habit.color }}
            >
              <Plus size={24} strokeWidth={3} />
            </button>
          </div>
        ))}
      </div>

      {/* Achievement Section */}
      <section className="bg-white bg-opacity-40 p-6 rounded-[32px] border-2 border-dashed border-gray-200">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Award size={16} /> Milestones
        </h3>
        <div className="flex flex-wrap gap-4">
          <Badge label="Early Riser" icon="☀️" unlocked />
          <Badge label="7-Day Streak" icon="🔥" unlocked={habits.some(h => h.streak >= 7)} />
          <Badge label="Focus Master" icon="🧘" unlocked={false} />
        </div>
      </section>

      <BambooDeals />
    </div>
  );
};

const Badge = ({ label, icon, unlocked }: any) => (
  <div className={`flex flex-col items-center gap-1 w-20 ${unlocked ? 'opacity-100' : 'opacity-20 grayscale'}`}>
    <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-2xl">
      {icon}
    </div>
    <span className="text-[10px] font-bold text-center leading-tight">{label}</span>
  </div>
);

export default Habits;
