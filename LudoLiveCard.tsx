'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Zap } from 'lucide-react';
import Image from 'next/image';

interface LudoLiveCardProps {
  data: any;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  cardBg: string;
}

export default function LudoLiveCard({ 
  data, 
  isDarkMode, 
  textColor, 
  borderColor, 
  mutedColor, 
  cardBg 
}: LudoLiveCardProps) {
  return (
    <div className={`${cardBg} border ${borderColor} rounded-2xl p-4 mb-3 shadow-xl overflow-hidden relative group`}>
      <div className="absolute top-0 right-0 p-3 z-20">
        <div className="flex items-center gap-1.5 bg-red/10 text-red text-[9px] font-black px-2.5 py-1 rounded-full border border-red/20 uppercase tracking-widest animate-pulse backdrop-blur-md">
          <div className="w-1 h-1 rounded-full bg-red" />
          Live
        </div>
      </div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-11 h-11 rounded-2xl bg-violet/10 flex items-center justify-center text-violet border border-violet/20 shadow-inner">
          <Gamepad2 size={22} />
        </div>
        <div>
          <h4 className={`text-[15px] font-black tracking-tight ${textColor}`}>{data.game}</h4>
          <p className={`text-[9px] ${mutedColor} uppercase font-black tracking-widest`}>Table #{data.tableId || '882'}</p>
        </div>
      </div>

      <div className="space-y-4 mb-6 relative z-10">
        {data.players.map((p: any, i: number) => (
          <div key={i} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${p.color} shadow-[0_0_8px_currentColor]`} />
                <span className={`text-[11px] font-black ${textColor}`}>{p.name}</span>
              </div>
              <span className={`text-[10px] font-black ${mutedColor}`}>{p.pos}</span>
            </div>
            <div className={`h-2 ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'} rounded-full overflow-hidden border ${borderColor}/30 p-[1px]`}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: p.pos }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className={`h-full ${p.color} rounded-full relative`} 
              >
                <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/20 blur-[2px]" />
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      <div className={`flex items-center justify-between pt-4 border-t ${borderColor}/40 relative z-10`}>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-7 h-7 rounded-full border-2 ${isDarkMode ? 'border-bg' : 'border-white'} ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} flex items-center justify-center text-[9px] font-black text-muted overflow-hidden`}>
                <Image src={`https://picsum.photos/seed/user${i}/40`} alt="" width={28} height={28} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
          <p className={`text-[10px] ${mutedColor} font-black uppercase tracking-wider ml-1`}>
            <span className={textColor}>24</span> Watching
          </p>
        </div>
        <button className="px-6 py-3 bg-violet text-white font-black rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-violet/30 flex items-center gap-2 hover:brightness-110">
          <Zap size={12} fill="currentColor" />
          Join Table
        </button>
      </div>
    </div>
  );
}
