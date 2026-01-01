
import React, { useState, useEffect } from 'react';
import { getMotivationMessage } from '../services/gemini';

const PANDA_IMAGE_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7YGRfRXE7nhRZq0pyy-5GLoUqfG3VsHvUNMP03nL2-fy-XZp1vczcfCi4sfTVBkIaVVpRMyPXsYZ96-cEp0yBPG3j9e1y_d6XVmrkz3GunDS96Oso9-rf0nSNoc1xgEflKpjxKCye6m9nrNQuiI7XhzFqaOveNJJExrkPMPiUFj-UOBZ9J3k4cB_vi72u/s1024/ChatGPT%20Image%20Jan%201,%202026,%2009_59_32%20AM.png";

const PandaMascot: React.FC = () => {
  const [message, setMessage] = useState("Hi! I'm your PlanPanda. Tap me! 🐼");
  const [isWaving, setIsWaving] = useState(false);

  const handlePandaClick = async () => {
    setIsWaving(true);
    const msg = await getMotivationMessage("User wants a quick high-five");
    if (msg) setMessage(msg);
    setTimeout(() => setIsWaving(false), 1000);
  };

  useEffect(() => {
    const timer = setTimeout(async () => {
      const msg = await getMotivationMessage("Greeting the user for the first time today");
      if (msg) setMessage(msg);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 mb-2">
      <div 
        className={`relative cursor-pointer transition-all duration-500 ease-in-out transform ${isWaving ? 'scale-125 rotate-6' : 'hover:scale-105'} animate-float`}
        onClick={handlePandaClick}
      >
        <div className="w-28 h-28 bg-white/40 rounded-full blur-2xl absolute -z-10 animate-pulse"></div>
        <img 
          src={PANDA_IMAGE_URL} 
          alt="Panda" 
          className="w-32 h-32 drop-shadow-2xl rounded-full object-cover border-4 border-white"
          onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/panda/200')}
        />
        
        {/* Speech Bubble */}
        <div className="absolute -top-14 -right-12 bg-white rounded-3xl p-3 shadow-xl border-2 border-pink-100 min-w-[140px] max-w-[180px] animate-fadeIn z-20">
          <p className="text-[11px] font-bold text-gray-700 leading-tight">
            {message}
          </p>
          {/* Bubble Tail */}
          <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-b-2 border-r-2 border-pink-100 rotate-45"></div>
        </div>
      </div>
    </div>
  );
};

export default PandaMascot;
