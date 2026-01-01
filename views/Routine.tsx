
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
// Fixed: Added missing Star icon import from lucide-react
import { Sun, CloudSun, Moon, Plus, MoreVertical, GripVertical, Star } from 'lucide-react';
import { TimeSection } from '../types';

const Routine: React.FC = () => {
  const { routines, addRoutine } = useStore();
  const [selectedSection, setSelectedSection] = useState<TimeSection>(TimeSection.Morning);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');

  const sections = [
    { id: TimeSection.Morning, icon: <Sun size={20} />, color: 'bg-yellow-400', textColor: 'text-yellow-600' },
    { id: TimeSection.Afternoon, icon: <CloudSun size={20} />, color: 'bg-orange-400', textColor: 'text-orange-600' },
    { id: TimeSection.Evening, icon: <Moon size={20} />, color: 'bg-indigo-400', textColor: 'text-indigo-600' },
  ];

  const handleAdd = () => {
    if (!title) return;
    addRoutine({
      title,
      section: selectedSection,
      repeat_days: [1,2,3,4,5],
      color: sections.find(s => s.id === selectedSection)?.color || 'bg-blue-400'
    });
    setTitle('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Daily Routine</h2>
        <button onClick={() => setIsAdding(true)} className="p-2 bg-indigo-500 text-white rounded-xl shadow-lg">
          <Plus size={24} />
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex bg-white p-1.5 rounded-[24px] shadow-sm">
        {sections.map(s => (
          <button 
            key={s.id}
            onClick={() => setSelectedSection(s.id)}
            className={`flex-1 py-3 px-2 rounded-[18px] flex flex-col items-center gap-1 transition-all ${selectedSection === s.id ? `${s.color} text-white shadow-md` : 'text-gray-400'}`}
          >
            {s.icon}
            <span className="text-[10px] font-bold uppercase">{s.id}</span>
          </button>
        ))}
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-3xl shadow-xl space-y-4 border-2 border-indigo-100 animate-slideDown">
          <input 
            type="text" 
            placeholder={`Add to your ${selectedSection} routine...`}
            className="w-full text-lg font-bold outline-none border-b-2 border-gray-100 pb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-gray-400">Cancel</button>
            <button onClick={handleAdd} className="bg-indigo-500 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg">Add Block</button>
          </div>
        </div>
      )}

      {/* Routine Blocks */}
      <div className="space-y-4">
        {routines.filter(r => r.section === selectedSection).map(routine => (
          <div key={routine.id} className="bg-white p-4 rounded-3xl shadow-sm flex items-center gap-4 transition-transform active:scale-95 group">
            <div className="text-gray-300 opacity-0 group-hover:opacity-100 cursor-grab">
              <GripVertical size={20} />
            </div>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${sections.find(s => s.id === routine.section)?.color}`}>
              {sections.find(s => s.id === routine.section)?.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{routine.title}</h3>
              <div className="flex gap-1 mt-1">
                {['M','T','W','T','F','S','S'].map((d, i) => (
                  <span key={i} className={`text-[8px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full ${routine.repeat_days.includes(i+1) ? 'bg-indigo-100 text-indigo-500' : 'bg-gray-50 text-gray-300'}`}>
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <button className="text-gray-300">
              <MoreVertical size={20} />
            </button>
          </div>
        ))}
        {routines.filter(r => r.section === selectedSection).length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-300 italic">No {selectedSection.toLowerCase()} blocks scheduled.</p>
          </div>
        )}
      </div>

      <div className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-[32px] border-2 border-orange-100">
        <h4 className="font-bold text-orange-800 flex items-center gap-2 mb-2">
          <Star size={16} fill="currentColor" /> Pro Tip
        </h4>
        <p className="text-sm text-orange-700 opacity-80 leading-relaxed">
          Morning routines set the tone for your whole day. Start with a small win like drinking water!
        </p>
      </div>
    </div>
  );
};

export default Routine;
