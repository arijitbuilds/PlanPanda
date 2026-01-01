
import React from 'react';
import { ArrowLeft, Github, Instagram, Globe, Share2, Star } from 'lucide-react';

const PANDA_IMAGE_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7YGRfRXE7nhRZq0pyy-5GLoUqfG3VsHvUNMP03nL2-fy-XZp1vczcfCi4sfTVBkIaVVpRMyPXsYZ96-cEp0yBPG3j9e1y_d6XVmrkz3GunDS96Oso9-rf0nSNoc1xgEflKpjxKCye6m9nrNQuiI7XhzFqaOveNJJExrkPMPiUFj-UOBZ9J3k4cB_vi72u/s1024/ChatGPT%20Image%20Jan%201,%202026,%2009_59_32%20AM.png";

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white -mx-4 -mt-8 px-6 pt-8 pb-20 animate-fadeIn">
      <button onClick={onBack} className="p-2 -ml-2 mb-6">
        <ArrowLeft size={24} />
      </button>

      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-40 h-40 bg-blue-50 rounded-[40px] flex items-center justify-center shadow-xl mb-4 p-2 overflow-hidden border-4 border-white animate-float">
           <img 
            src={PANDA_IMAGE_URL} 
            alt="PlanPanda Logo" 
            className="w-full h-full object-cover rounded-[32px]"
            onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/panda/200')}
          />
        </div>
        
        <div>
          <h1 className="text-3xl font-black tracking-tight">PlanPanda</h1>
          <p className="text-indigo-600 font-bold uppercase text-[10px] tracking-[0.3em]">By AJ Future Industries</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-[32px] text-sm text-gray-600 leading-relaxed max-w-xs border border-gray-100">
          <p className="mb-4">
            Created by <strong>ARIJIT MAHATA</strong>.
          </p>
          <p>
            PlanPanda is your ultimate adorable productivity partner. Master your routines, build lasting habits, and focus better with our bamboo-powered AI assistant.
          </p>
        </div>

        <div className="w-full space-y-3 px-4">
          <a 
            href="https://arijitmahata.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-indigo-600 text-white p-4 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-lg transition-transform active:scale-95"
          >
            <Globe size={18} /> Official Website
          </a>
          <button className="w-full bg-white border-2 border-indigo-50 text-indigo-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-transform active:scale-95">
            <Star size={18} /> Rate App
          </button>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: 'PlanPanda', text: 'Check out this cute productivity app!', url: window.location.href });
              }
            }}
            className="w-full bg-gray-100 text-gray-800 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-transform active:scale-95"
          >
            <Share2 size={18} /> Share with Friends
          </button>
        </div>

        <div className="flex gap-6 pt-6">
          <a 
            href="https://www.instagram.com/itz__arijit___lover/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-4 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 text-white rounded-[24px] shadow-lg active:scale-90 transition-transform"
          >
            <Instagram size={24} />
          </a>
          <a 
            href="https://github.com/arijitmahata" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-4 bg-gray-900 text-white rounded-[24px] shadow-lg active:scale-90 transition-transform"
          >
            <Github size={24} />
          </a>
        </div>

        <div className="pt-8">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Version 1.0.0</p>
          <p className="text-[10px] text-gray-300 font-medium mt-1">© 2024 AJ Future Industries</p>
        </div>
      </div>
    </div>
  );
};

export default About;
