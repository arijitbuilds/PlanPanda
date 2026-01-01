
import React, { useState } from 'react';
import { 
  Home, 
  CheckSquare, 
  RefreshCw, 
  Timer, 
  Settings as SettingsIcon,
  Clock,
  Lock,
  BarChart2
} from 'lucide-react';
import { useStore } from './store/useStore';
import Dashboard from './views/Dashboard';
import Tasks from './views/Tasks';
import Habits from './views/Habits';
import Routine from './views/Routine';
import FocusTimer from './views/FocusTimer';
import Stats from './views/Stats';
import Settings from './views/Settings';
import About from './views/About';
import Privacy from './views/Privacy';
import ProfileEdit from './views/ProfileEdit';

const PANDA_IMAGE_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7YGRfRXE7nhRZq0pyy-5GLoUqfG3VsHvUNMP03nL2-fy-XZp1vczcfCi4sfTVBkIaVVpRMyPXsYZ96-cEp0yBPG3j9e1y_d6XVmrkz3GunDS96Oso9-rf0nSNoc1xgEflKpjxKCye6m9nrNQuiI7XhzFqaOveNJJExrkPMPiUFj-UOBZ9J3k4cB_vi72u/s1024/ChatGPT%20Image%20Jan%201,%202026,%2009_59_32%20AM.png";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { theme, isLocked, setLockStatus } = useStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard onNavigate={setActiveTab} />;
      case 'tasks': return <Tasks />;
      case 'habits': return <Habits />;
      case 'routine': return <Routine />;
      case 'timer': return <FocusTimer />;
      case 'stats': return <Stats />;
      case 'settings': return <Settings onNavigate={setActiveTab} />;
      case 'about': return <About onBack={() => setActiveTab('settings')} />;
      case 'privacy': return <Privacy onBack={() => setActiveTab('settings')} />;
      case 'profile-edit': return <ProfileEdit onBack={() => setActiveTab('settings')} />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  const themeColors = {
    PastelBlue: 'bg-blue-50 text-blue-900',
    PandaPink: 'bg-pink-50 text-pink-900',
    ForestGreen: 'bg-green-50 text-green-900',
    DarkMode: 'bg-gray-950 text-white'
  };

  const accentColors = {
    PastelBlue: 'bg-blue-500',
    PandaPink: 'bg-pink-400',
    ForestGreen: 'bg-green-600',
    DarkMode: 'bg-indigo-600'
  };

  if (isLocked) {
    return (
      <div className={`fixed inset-0 flex flex-col items-center justify-center z-[100] ${themeColors[theme]}`}>
        <div className="animate-float mb-8">
          <img 
            src={PANDA_IMAGE_URL} 
            className="w-40 h-40 opacity-50 grayscale rounded-full border-4 border-white/20 object-cover" 
            alt="Panda Sleeping"
          />
        </div>
        <h1 className="text-3xl font-black mb-8 tracking-tighter">Panda is Sleeping</h1>
        <div className="grid grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <button 
              key={num} 
              onClick={() => num === 1 && setLockStatus(false)}
              className="w-16 h-16 rounded-full border-2 border-current flex items-center justify-center text-xl font-bold active:bg-white active:bg-opacity-20 transition-all"
            >
              {num}
            </button>
          ))}
        </div>
        <p className="mt-12 text-xs opacity-40 font-bold uppercase tracking-widest">Tap '1' to wake panda up</p>
      </div>
    );
  }

  return (
    <div className={`h-screen max-w-md mx-auto relative flex flex-col shadow-2xl overflow-hidden ${themeColors[theme]}`}>
      {/* Header */}
      {['home', 'tasks', 'habits', 'routine', 'timer', 'stats', 'settings'].includes(activeTab) && (
        <header className="px-6 pt-8 pb-4 flex justify-between items-center z-10">
          <div>
            <h1 className="text-2xl font-black flex items-center gap-2 tracking-tighter">
              <span className="text-3xl animate-bounce">🐼</span> PlanPanda
            </h1>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('stats')} 
              className={`p-2 rounded-2xl transition-all active:scale-90 ${activeTab === 'stats' ? `${accentColors[theme]} text-white shadow-lg` : 'bg-white bg-opacity-30'}`}
            >
              <BarChart2 size={20} />
            </button>
            <button 
              onClick={() => setActiveTab('settings')} 
              className={`p-2 rounded-2xl transition-all active:scale-90 ${activeTab === 'settings' ? `${accentColors[theme]} text-white shadow-lg` : 'bg-white bg-opacity-30'}`}
            >
              <SettingsIcon size={20} />
            </button>
          </div>
        </header>
      )}

      {/* Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 relative">
        <div key={activeTab} className="animate-fadeIn">
          {renderContent()}
        </div>
      </main>

      {/* Floating Bottom Nav */}
      <nav className="absolute bottom-6 left-6 right-6 h-18 bg-white/90 backdrop-blur-xl px-4 flex justify-between items-center rounded-[32px] shadow-2xl border border-white/50 z-50">
        <NavButton active={activeTab === 'home'} icon={<Home size={22} />} onClick={() => setActiveTab('home')} label="Home" accent={accentColors[theme]} />
        <NavButton active={activeTab === 'tasks'} icon={<CheckSquare size={22} />} onClick={() => setActiveTab('tasks')} label="Tasks" accent={accentColors[theme]} />
        
        <div className="relative -mt-12">
          <button 
            className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transform active:scale-90 transition-all ${accentColors[theme]}`}
            onClick={() => setActiveTab('timer')}
          >
            <Timer size={28} />
          </button>
        </div>

        <NavButton active={activeTab === 'habits'} icon={<RefreshCw size={22} />} onClick={() => setActiveTab('habits')} label="Habits" accent={accentColors[theme]} />
        <NavButton active={activeTab === 'routine'} icon={<Clock size={22} />} onClick={() => setActiveTab('routine')} label="Routine" accent={accentColors[theme]} />
      </nav>
    </div>
  );
};

const NavButton = ({ active, icon, onClick, label, accent }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 flex-1 py-2 transition-all ${active ? 'opacity-100' : 'opacity-30 hover:opacity-50'}`}>
    <div className={`${active ? `${accent} p-1.5 rounded-xl text-white shadow-md` : ''}`}>{icon}</div>
    <span className="text-[9px] font-black uppercase tracking-tighter">{active ? label : ''}</span>
  </button>
);

export default App;
