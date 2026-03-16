'use client';

import React from 'react';
import { Menu, Search, Bell, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onOpenMenu: () => void;
  isDarkMode: boolean;
  isVisible: boolean;
  onSearch: () => void;
  onNotifications: () => void;
  onProfile: () => void;
}

export default function Header({ 
  onOpenMenu, 
  isDarkMode, 
  isVisible,
  onSearch,
  onNotifications,
  onProfile
}: HeaderProps) {
  const router = useRouter();

  return (
    <div className={`sticky top-0 z-40 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className={`px-4 py-3 flex items-center justify-between ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md border-b ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenMenu}
            className={`p-2 rounded-xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${isDarkMode ? 'text-white' : 'text-black'}`}
          >
            <Menu size={20} />
          </button>
          <h1 className="font-display font-black text-teal italic tracking-widest text-lg">TAKETALON</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={onSearch}
            className={`p-2 rounded-xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${isDarkMode ? 'text-white/60' : 'text-black/60'}`}
          >
            <Search size={20} />
          </button>
          <button 
            onClick={onNotifications}
            className={`p-2 rounded-xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${isDarkMode ? 'text-white/60' : 'text-black/60'} relative`}
          >
            <Bell size={20} />
            <div className="absolute top-2 right-2 w-2 h-2 bg-teal rounded-full border-2 border-bg" />
          </button>
          <button 
            onClick={onProfile}
            className="w-10 h-10 rounded-xl border-2 border-teal/30 flex items-center justify-center bg-teal/10 text-teal font-black text-sm ml-1"
          >
            A
          </button>
        </div>
      </div>
    </div>
  );
}
