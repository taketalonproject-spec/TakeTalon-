'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

interface BettingTicketProps {
  matches: any[];
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  cardBg: string;
}

export default function BettingTicket({ 
  matches, 
  isDarkMode, 
  textColor, 
  borderColor, 
  mutedColor, 
  cardBg 
}: BettingTicketProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className={`${cardBg} border ${borderColor} rounded-2xl overflow-hidden mb-3 shadow-xl`}>
      <div className={`px-4 py-2 bg-linear-to-r from-teal/10 to-violet/10 border-b ${borderColor} flex justify-between items-center`}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          <span className={`text-[9px] font-black ${textColor} uppercase tracking-widest`}>Multi-Bet Slip</span>
        </div>
        <span className={`text-[9px] font-bold ${mutedColor}`}>{matches.length} Events</span>
      </div>
      <div className={`divide-y ${borderColor}/20`}>
        {matches.map((m) => (
          <div key={m.id} className="p-2.5 hover:bg-white/[0.01] transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className={`w-5 h-5 rounded-md ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'} p-0.5 flex items-center justify-center border ${borderColor}/50 shrink-0 relative`}>
                    <Image src={m.homeLogo} alt="" fill className="object-contain p-0.5" referrerPolicy="no-referrer" />
                  </div>
                  <span className={`text-[10px] font-bold truncate ${textColor}`}>{m.home}</span>
                </div>
                <span className={`text-[8px] font-bold ${mutedColor} italic shrink-0`}>vs</span>
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className={`w-5 h-5 rounded-md ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'} p-0.5 flex items-center justify-center border ${borderColor}/50 shrink-0 relative`}>
                    <Image src={m.awayLogo} alt="" fill className="object-contain p-0.5" referrerPolicy="no-referrer" />
                  </div>
                  <span className={`text-[10px] font-bold truncate ${textColor}`}>{m.away}</span>
                </div>
              </div>
              <button 
                onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                className={`p-1 rounded-lg transition-all ${expanded === m.id ? 'text-teal rotate-180' : `${mutedColor} hover:${textColor}`}`}
              >
                <ChevronDown size={12} />
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-1">
              {[
                { label: '1', val: m.odds?.['1'] || '2.10' },
                { label: 'X', val: m.odds?.['X'] || '3.40' },
                { label: '2', val: m.odds?.['2'] || '2.85' }
              ].map((odd) => (
                <div key={odd.label} className={`${isDarkMode ? 'bg-white/[0.02]' : 'bg-gray-50'} border ${borderColor}/30 rounded-lg py-1.5 px-0.5 flex flex-col items-center active:bg-teal/10 transition-all cursor-pointer`}>
                  <span className={`text-[7px] ${mutedColor} uppercase font-black mb-0.5`}>{odd.label}</span>
                  <span className={`text-[10px] font-black ${textColor}`}>{odd.val}×</span>
                </div>
              ))}
            </div>

            <AnimatePresence>
              {expanded === m.id && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 grid grid-cols-2 gap-1.5">
                    {[
                      { label: 'Double Chance 1X', val: '1.35' },
                      { label: 'Both Teams Score', val: '1.70' },
                      { label: 'Over 2.5 Goals', val: '1.85' },
                      { label: 'Corners Over 9.5', val: '2.10' }
                    ].map((opt, i) => (
                      <div key={i} className={`${isDarkMode ? 'bg-white/[0.01]' : 'bg-gray-50/50'} p-2 rounded-lg border ${borderColor}/20 flex justify-between items-center`}>
                        <p className={`text-[8px] ${mutedColor} font-bold uppercase`}>{opt.label}</p>
                        <p className="text-[9px] font-black text-teal">{opt.val}×</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className={`p-2.5 ${isDarkMode ? 'bg-white/[0.01]' : 'bg-gray-50'} border-t ${borderColor}`}>
        <div className="flex justify-between items-center mb-2">
          <span className={`text-[9px] font-bold ${mutedColor} uppercase tracking-wider`}>Total Odds</span>
          <span className="text-xs font-black text-teal">42.85×</span>
        </div>
        <button className="w-full py-2.5 bg-teal text-black font-black rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-teal/10">
          Unlock & Participate
        </button>
      </div>
    </div>
  );
}
