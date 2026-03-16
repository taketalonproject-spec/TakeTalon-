'use client';

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ChevronUp, ChevronDown } from 'lucide-react';

interface TrendingCardProps {
  data: any;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  cardBg: string;
}

export default function TrendingCard({ 
  data, 
  textColor, 
  borderColor, 
  mutedColor, 
  cardBg 
}: TrendingCardProps) {
  return (
    <div className={`${cardBg} border ${borderColor} rounded-2xl p-4 mb-3 shadow-xl overflow-hidden relative group`}>
      <div className="absolute top-0 right-0 w-40 h-40 bg-orange/10 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-orange/20 transition-colors duration-500" />
      
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-orange/10 flex items-center justify-center text-orange border border-orange/20 shadow-inner">
            <TrendingUp size={22} />
          </div>
          <div>
            <h4 className={`text-[15px] font-black tracking-tight ${textColor}`}>{data.symbol}</h4>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse shadow-[0_0_8px_#22C55E]" />
              <p className={`text-[9px] ${mutedColor} uppercase font-black tracking-widest`}>Market Live</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-[14px] font-black ${textColor} leading-none mb-1`}>${data.price || '1.0842'}</p>
          <div className={`flex items-center justify-end gap-1 ${data.isUp ? 'text-success' : 'text-error'}`}>
            {data.isUp ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            <span className="text-[11px] font-black">{data.isUp ? '+' : '-'}{data.change}%</span>
          </div>
        </div>
      </div>

      <div className="h-24 flex items-end gap-1.5 mb-5 px-1 relative">
        <div className="absolute inset-0 bg-linear-to-t from-orange/5 to-transparent opacity-30" />
        {data.trend.map((val: number, i: number) => (
          <motion.div 
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${val}%` }}
            transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
            className={`flex-1 rounded-t-[3px] relative group/bar ${data.isUp ? 'bg-success/30' : 'bg-error/30'}`}
          >
            <div className={`absolute top-0 left-0 right-0 h-[2px] ${data.isUp ? 'bg-success' : 'bg-error'} shadow-[0_0_10px_currentColor] opacity-50`} />
          </motion.div>
        ))}
      </div>

      <div className={`flex items-center justify-between pt-4 border-t ${borderColor}/40 relative z-10`}>
        <div className="flex gap-5">
          <div>
            <p className={`text-[8px] ${mutedColor} uppercase font-black tracking-widest mb-1`}>Vol (24h)</p>
            <p className={`text-[11px] font-black ${textColor}`}>1.2M TTC</p>
          </div>
          <div>
            <p className={`text-[8px] ${mutedColor} uppercase font-black tracking-widest mb-1`}>Sentiment</p>
            <p className="text-[11px] font-black text-teal">Bullish</p>
          </div>
        </div>
        <button className="px-6 py-2.5 bg-orange text-black font-black rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-orange/20 hover:brightness-110">
          Analyze
        </button>
      </div>
    </div>
  );
}
