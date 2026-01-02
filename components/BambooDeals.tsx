
import React from 'react';
import { ExternalLink, Gift } from 'lucide-react';

const AD_LINK = "https://www.effectivegatecpm.com/fghyksmq8?key=e4d16fcad563ac0ddedd7a14455cc3b4";

const BambooDeals: React.FC = () => {
  return (
    <div className="mt-8 mb-4">
      <a 
        href={AD_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-emerald-100 rounded-[24px] p-4 transition-all active:scale-95 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-sm">
            <Gift size={20} />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-black text-emerald-800 uppercase tracking-wider">Bamboo Deals</h4>
            <p className="text-[10px] text-emerald-600 font-bold opacity-80">Check out today's special offers! 🎋</p>
          </div>
          <ExternalLink size={16} className="text-emerald-300" />
        </div>
      </a>
      <p className="text-[8px] text-center mt-2 text-gray-300 font-bold uppercase tracking-widest">Sponsored Content</p>
    </div>
  );
};

export default BambooDeals;
