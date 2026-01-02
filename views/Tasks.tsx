
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, CheckCircle2, Circle, Trash2, Mic, Sparkles, CheckSquare } from 'lucide-react';
import { Priority } from '../types';
import { getRoutineSuggestions } from '../services/gemini';
import BambooDeals from '../components/BambooDeals';

const Tasks: React.FC = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>(Priority.Medium);
  const [aiLoading, setAiLoading] = useState(false);

  const handleAddTask = () => {
    if (!newTitle.trim()) return;
    addTask({
      title: newTitle,
      priority: newPriority,
    });
    setNewTitle('');
    setIsAdding(false);
  };

  const suggestTasks = async () => {
    setAiLoading(true);
    const suggestions = await getRoutineSuggestions("Suggest 3 tasks for a productive student's afternoon");
    if (suggestions) {
      suggestions.afternoon.forEach((title: string) => {
        addTask({ title, priority: Priority.Medium });
      });
    }
    setAiLoading(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">My Tasks</h2>
        <div className="flex gap-2">
           <button 
            onClick={suggestTasks}
            disabled={aiLoading}
            className={`p-2 rounded-xl bg-purple-100 text-purple-600 transition-all ${aiLoading ? 'animate-pulse' : ''}`}
          >
            <Sparkles size={20} />
          </button>
          <button onClick={() => setIsAdding(true)} className="p-2 bg-blue-500 text-white rounded-xl shadow-lg">
            <Plus size={24} />
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-3xl shadow-xl space-y-4 border-2 border-blue-100 animate-slideDown">
          <input 
            type="text" 
            placeholder="What needs to be done?"
            className="w-full text-lg font-bold outline-none border-b-2 border-gray-100 pb-2"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
          />
          <div className="flex gap-2">
            {(Object.keys(Priority) as Array<keyof typeof Priority>).map(p => (
              <button 
                key={p}
                onClick={() => setNewPriority(Priority[p])}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${newPriority === Priority[p] ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-500'}`}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-gray-400">Cancel</button>
            <button onClick={handleAddTask} className="bg-blue-500 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg">Save Task</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {tasks.sort((a, b) => Number(a.is_completed) - Number(b.is_completed)).map(task => (
          <div key={task.id} className={`bg-white p-5 rounded-3xl shadow-sm flex items-center gap-4 group transition-all ${task.is_completed ? 'opacity-60 grayscale' : ''}`}>
            <button onClick={() => toggleTask(task.id)} className="text-blue-500">
              {task.is_completed ? <CheckCircle2 size={26} fill="currentColor" className="text-green-500" /> : <Circle size={26} />}
            </button>
            <div className="flex-1">
              <h3 className={`font-bold text-gray-800 ${task.is_completed ? 'line-through opacity-50' : ''}`}>{task.title}</h3>
              <div className="flex gap-2 mt-1">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${task.priority === 'High' ? 'bg-red-100 text-red-500' : task.priority === 'Medium' ? 'bg-orange-100 text-orange-500' : 'bg-green-100 text-green-500'}`}>
                  {task.priority}
                </span>
              </div>
            </div>
            <button onClick={() => deleteTask(task.id)} className="text-gray-300 hover:text-red-400 transition-colors">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-300">
            <CheckSquare size={64} className="mb-4 opacity-20" />
            <p className="font-bold">No tasks yet</p>
            <p className="text-xs">Add one above or use AI suggestions!</p>
          </div>
        )}
      </div>

      <BambooDeals />
      
      {/* Voice Input Button FAB style */}
      <button className="fixed bottom-28 right-6 w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center text-blue-500 border-2 border-blue-50 animate-bounce transition-all hover:scale-110 active:scale-90">
        <Mic size={24} />
      </button>
    </div>
  );
};

export default Tasks;
