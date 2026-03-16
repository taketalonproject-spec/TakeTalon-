'use client';

import React from 'react';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';

interface SearchViewProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  isDarkMode: boolean;
}

export default function SearchView({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  isDarkMode
}: SearchViewProps) {
  const trends = [
    { tag: '#SocialFi', posts: '12.4k posts', trend: 'up' },
    { tag: '#BurundiTech', posts: '8.1k posts', trend: 'up' },
    { tag: '#TTC', posts: '5.2k posts', trend: 'down' },
    { tag: '#BettingDeals', posts: '3.9k posts', trend: 'up' },
    { tag: '#LudoMaster', posts: '2.1k posts', trend: 'up' },
  ];

  return (
    <div className={`flex-1 flex flex-col ${bgColor} overflow-hidden`}>
      <div className={`px-4 py-4 border-b ${borderColor}`}>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search size={18} className={`${mutedColor} group-focus-within:text-teal transition-colors`} />
          </div>
          <input 
            autoFocus
            type="text" 
            placeholder="Search TakeTalon..." 
            className={`w-full ${isDarkMode ? 'bg-white/[0.05]' : 'bg-black/[0.05]'} border ${borderColor} rounded-2xl py-3.5 pl-12 pr-12 text-sm focus:outline-none focus:border-teal/50 ${isDarkMode ? 'focus:bg-white/[0.08]' : 'focus:bg-black/[0.08]'} transition-all ${textColor}`}
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        <h3 className={`text-xs font-black ${mutedColor} uppercase tracking-widest mb-4`}>Trending Topics</h3>
        <div className="space-y-6">
          {trends.map((item, i) => (
            <div key={i} className="flex items-center justify-between group cursor-pointer">
              <div>
                <p className={`text-sm font-bold ${textColor} group-hover:text-teal transition-colors`}>{item.tag}</p>
                <p className={`text-[11px] ${mutedColor}`}>{item.posts}</p>
              </div>
              {item.trend === 'up' ? <TrendingUp size={16} className="text-emerald-500" /> : <TrendingDown size={16} className="text-red-500" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
