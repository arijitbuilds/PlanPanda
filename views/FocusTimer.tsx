
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';

const FocusTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'Work' | 'Break'>('Work');
  const { addXP } = useStore();
  // Fixed: Replaced NodeJS.Timeout with any for browser-based React environments
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      // Fixed: Using window.setInterval to ensure browser-compatible typing
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    } else {
      if (timerRef.current) window.clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleComplete = () => {
    setIsActive(false);
    if (mode === 'Work') {
      addXP(50);
      setMode('Break');
      setTimeLeft(5 * 60);
      alert('Panda is happy! Work session complete. Take a bamboo break! 🎋');
    } else {
      setMode('Work');
      setTimeLeft(25 * 60);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (mode === 'Work' ? 25 * 60 : 5 * 60));

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-12 animate-fadeIn">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black tracking-tight">{mode === 'Work' ? 'Focus Time' : 'Relax Time'}</h2>
        <p className="text-sm opacity-60 font-medium">Keep it up, you're doing amazing! 🐼</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="128" cy="128" r="110" fill="transparent" stroke="#E2E8F0" strokeWidth="12" />
          <circle 
            cx="128" 
            cy="128" 
            r="110" 
            fill="transparent" 
            stroke={mode === 'Work' ? '#6366F1' : '#10B981'} 
            strokeWidth="12" 
            strokeDasharray={2 * Math.PI * 110}
            strokeDashoffset={2 * Math.PI * 110 * progress}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        
        <div className="text-center z-10">
          <span className="text-6xl font-black tabular-nums">{formatTime(timeLeft)}</span>
          <div className="flex items-center justify-center gap-1 mt-2 font-bold text-xs uppercase opacity-40">
            {mode === 'Work' ? <Zap size={14} /> : <Coffee size={14} />}
            {mode}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => { setTimeLeft(mode === 'Work' ? 25 * 60 : 5 * 60); setIsActive(false); }}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all text-gray-400"
        >
          <RotateCcw size={24} />
        </button>
        <button 
          onClick={() => setIsActive(!isActive)}
          className={`w-24 h-24 rounded-[40px] flex items-center justify-center shadow-xl transform active:scale-95 transition-all ${isActive ? 'bg-orange-400 text-white' : 'bg-indigo-600 text-white'}`}
        >
          {isActive ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-2" />}
        </button>
        <div className="w-14" /> {/* Spacer for symmetry */}
      </div>

      <div className="flex gap-4">
        <div className="bg-white px-6 py-4 rounded-3xl shadow-sm text-center">
          <div className="text-xs font-bold text-gray-400 uppercase">Daily Goal</div>
          <div className="text-xl font-bold">4/8</div>
        </div>
        <div className="bg-white px-6 py-4 rounded-3xl shadow-sm text-center">
          <div className="text-xs font-bold text-gray-400 uppercase">Today's XP</div>
          <div className="text-xl font-bold text-indigo-600">+120</div>
        </div>
      </div>
    </div>
  );
};

export default FocusTimer;
