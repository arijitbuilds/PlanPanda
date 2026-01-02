
import React from 'react';
import { useStore } from '../store/useStore';
import { 
  Palette, 
  Shield, 
  Download, 
  Info, 
  ChevronRight, 
  FileText,
  Trash2,
  Share2,
  Edit2
} from 'lucide-react';
import { ThemeType } from '../types';
import BambooDeals from '../components/BambooDeals';

interface SettingsProps {
  onNavigate: (tab: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ onNavigate }) => {
  const { theme, setTheme, setLockStatus, profile, resetApp } = useStore();

  const themes: { id: ThemeType; color: string; label: string }[] = [
    { id: 'PastelBlue', color: 'bg-blue-300', label: 'Blue' },
    { id: 'PandaPink', color: 'bg-pink-300', label: 'Pink' },
    { id: 'ForestGreen', color: 'bg-green-300', label: 'Green' },
    { id: 'DarkMode', color: 'bg-gray-800', label: 'Dark' },
  ];

  const handleExport = () => {
    const data = localStorage.getItem('planpanda-storage');
    const blob = new Blob([data || ''], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `planpanda_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleReset = () => {
    if (confirm("Are you sure? This will delete all your tasks, habits, and XP! 🐼💔")) {
      resetApp();
    }
  };

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      <h2 className="text-2xl font-bold">Settings</h2>

      {/* User Profile - Clickable to edit */}
      <button 
        onClick={() => onNavigate('profile-edit')}
        className="w-full bg-white p-6 rounded-[32px] shadow-sm flex items-center justify-between border border-gray-100 transition-all hover:bg-gray-50 active:scale-98 text-left"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src={profile.avatar_url} alt="Profile" className="w-16 h-16 rounded-full border-4 border-white shadow-lg" />
            <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shadow-md">
              Lv{profile.level}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg">{profile.full_name}</h3>
              <Edit2 size={14} className="text-gray-300" />
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{profile.xp} Experience Points</p>
          </div>
        </div>
        <ChevronRight size={20} className="text-gray-200" />
      </button>

      {/* Theme Picker */}
      <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Palette size={18} className="text-indigo-500" /> App Aesthetic
        </h3>
        <div className="flex justify-between gap-4">
          {themes.map(t => (
            <button 
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`flex flex-col items-center gap-2 transition-all ${theme === t.id ? 'scale-110' : 'opacity-60'}`}
            >
              <div className={`w-12 h-12 rounded-2xl ${t.color} ${theme === t.id ? 'ring-4 ring-offset-2 ring-indigo-500 shadow-xl' : 'shadow-sm'}`} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{t.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Bamboo Deals Sponsored Section */}
      <BambooDeals />

      {/* Local Data Management */}
      <div className="space-y-2">
        <SettingsItem icon={<Shield size={20} className="text-green-500" />} label="Security PIN" onClick={() => setLockStatus(true)} />
        <SettingsItem icon={<Download size={20} className="text-blue-500" />} label="Export Data (JSON)" onClick={handleExport} />
        <SettingsItem icon={<Share2 size={20} className="text-purple-500" />} label="Share PlanPanda" />
        <SettingsItem icon={<Info size={20} className="text-gray-400" />} label="About" onClick={() => onNavigate('about')} />
        <SettingsItem icon={<FileText size={20} className="text-gray-400" />} label="Privacy Policy" onClick={() => onNavigate('privacy')} />
        <SettingsItem icon={<Trash2 size={20} className="text-red-500" />} label="Reset All Data" onClick={handleReset} />
      </div>

      <div className="text-center pt-4">
        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">Local Storage Active • Offline Ready</p>
        <p className="text-[10px] text-gray-400 font-medium mt-1">Made by Arijit Mahata</p>
      </div>
    </div>
  );
};

const SettingsItem = ({ icon, label, onClick }: any) => (
  <button onClick={onClick} className="w-full bg-white px-6 py-4 flex items-center justify-between first:rounded-t-[32px] last:rounded-b-[32px] transition-all hover:bg-gray-50 active:scale-98">
    <div className="flex items-center gap-4">
      {icon}
      <span className="font-bold text-gray-700 text-sm">{label}</span>
    </div>
    <ChevronRight size={18} className="text-gray-300" />
  </button>
);

export default Settings;
