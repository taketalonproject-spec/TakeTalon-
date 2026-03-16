'use client';

import React from 'react';
import { Wallet as WalletIcon } from 'lucide-react';

interface InvestingCardProps {
  data: any;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  cardBg: string;
}

export default function InvestingCard({ 
  data, 
  isDarkMode, 
  textColor, 
  borderColor, 
  mutedColor, 
  cardBg 
}: InvestingCardProps) {
  return (
    <div className={`${cardBg} border ${borderColor} rounded-2xl p-4 mb-3 shadow-lg`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal border border-teal/20">
            <WalletIcon size={20} />
          </div>
          <div>
            <h4 className={`text-sm font-black tracking-tight ${textColor}`}>{data.platform}</h4>
            <p className={`text-[9px] ${mutedColor} uppercase font-bold tracking-wider`}>Fixed Investment</p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-[9px] ${mutedColor} uppercase font-bold mb-0.5`}>ROI</p>
          <p className="text-sm font-black text-success">+{data.roi}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`${isDarkMode ? 'bg-white/[0.02]' : 'bg-gray-50'} p-3 rounded-xl border ${borderColor}/50`}>
          <p className={`text-[9px] ${mutedColor} uppercase font-bold mb-1`}>Profit per TTC</p>
          <p className="text-xs font-black text-teal">{data.payout}</p>
        </div>
        <div className={`${isDarkMode ? 'bg-white/[0.02]' : 'bg-gray-50'} p-3 rounded-xl border ${borderColor}/50`}>
          <p className={`text-[9px] ${mutedColor} uppercase font-bold mb-1`}>Duration</p>
          <p className={`text-xs font-black ${textColor}`}>{data.duration}</p>
        </div>
      </div>

      <div className={`flex items-center justify-between pt-3 border-t ${borderColor}/50`}>
        <div>
          <p className={`text-[9px] ${mutedColor} uppercase font-bold mb-0.5`}>Your Investment</p>
          <p className={`text-sm font-black ${textColor}`}>{data.invested}</p>
        </div>
        <button className="px-5 py-2.5 bg-teal text-black font-black rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-teal/10">
          Add Funds
        </button>
      </div>
    </div>
  );
}
