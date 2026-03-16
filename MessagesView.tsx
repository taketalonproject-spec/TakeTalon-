'use client';

import React, { useState } from 'react';
import { Search, Plus, BadgeCheck, MoreHorizontal, Trash2, BellOff, Archive, VolumeX } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from 'next/navigation';

interface MessagesViewProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  isDarkMode: boolean;
  cardBg: string;
  onViewUser?: (user: any) => void;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  mockUsers: any[];
}

export default function MessagesView({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  isDarkMode,
  cardBg,
  onViewUser,
  onScroll,
  mockUsers
}: MessagesViewProps) {
  const [showMenuId, setShowMenuId] = useState<string | null>(null);
  const router = useRouter();

  const menuOptions = [
    { icon: VolumeX, label: 'Mute notifications', color: 'text-text' },
    { icon: Archive, label: 'Archive conversation', color: 'text-text' },
    { icon: Trash2, label: 'Delete conversation', color: 'text-red-500' },
  ];

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-32 ${bgColor}`} onScroll={onScroll}>
      {/* Search Bar - Sticky */}
      <div className={`sticky top-0 z-20 ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md px-4 py-4 border-b ${borderColor}/50`}>
        <div className={`relative flex items-center ${isDarkMode ? 'bg-white/[0.05]' : 'bg-black/[0.05]'} rounded-full px-4 py-3 border ${borderColor}`}>
          <Search size={18} className={mutedColor} />
          <input 
            type="text" 
            placeholder="Ask HINGA.ai or Search" 
            className={`flex-1 bg-transparent border-none outline-none px-3 text-[15px] ${textColor} placeholder:${mutedColor}`}
          />
          <div className="flex items-center gap-3">
            <div className={`w-[1px] h-4 ${borderColor}`} />
            <div className="flex gap-0.5">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-[2px] ${i === 2 ? 'h-4' : 'h-2'} bg-muted rounded-full`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Online Users / Notes */}
      <div className={`py-4 px-4 flex gap-6 overflow-x-auto no-scrollbar`}>
        {/* Create Note */}
        <div className="flex flex-col items-center gap-2 min-w-[70px]">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent">
              <Image src="https://i.pravatar.cc/150?u=me" alt="Me" width={64} height={64} className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className={`absolute -top-6 left-1/2 -translate-x-1/2 ${isDarkMode ? 'bg-white text-black' : 'bg-gray-100 text-black'} px-3 py-1.5 rounded-2xl text-[11px] font-medium shadow-lg whitespace-nowrap`}>
              Post a note
              <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 ${isDarkMode ? 'bg-white' : 'bg-gray-100'} rotate-45`} />
            </div>
            <div className={`absolute bottom-0 right-0 bg-teal rounded-full p-1 border-2 ${isDarkMode ? 'border-[#0A0A0A]' : 'border-white'}`}>
              <Plus size={12} className="text-black" />
            </div>
          </div>
          <span className={`text-[12px] ${textColor} font-medium`}>Create note</span>
        </div>

        {mockUsers.filter(u => u.online && u.id !== 'u1').slice(0, 5).map((user, i) => (
          <div key={i} className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent">
                <Image src={user.avatar} alt={user.name} width={64} height={64} className="object-cover" referrerPolicy="no-referrer" />
              </div>
              {user.note && (
                <div className={`absolute -top-6 left-1/2 -translate-x-1/2 ${isDarkMode ? 'bg-white text-black' : 'bg-gray-100 text-black'} px-3 py-1.5 rounded-2xl text-[11px] font-medium shadow-lg whitespace-nowrap`}>
                  {user.note}
                  <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 ${isDarkMode ? 'bg-white' : 'bg-gray-100'} rotate-45`} />
                </div>
              )}
              <div className={`absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 ${isDarkMode ? 'border-[#0A0A0A]' : 'border-white'}`} />
            </div>
            <span className={`text-[12px] ${textColor} font-medium`}>{user.name}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col mt-4">
        {mockUsers.filter(u => u.lastMsg || u.id === 'u1').map((m) => (
          <div 
            key={m.id} 
            onClick={() => {
              if (onViewUser) {
                onViewUser(m);
              } else {
                router.push(`/messages/${m.id}`);
              }
            }}
            className={`px-6 py-4 flex gap-4 items-center ${isDarkMode ? 'hover:bg-white/[0.02]' : 'hover:bg-black/[0.02]'} transition-colors cursor-pointer relative`}
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-border/30">
                <Image src={m.avatar} alt={m.name} width={64} height={64} className="object-cover" referrerPolicy="no-referrer" />
              </div>
              {m.online && (
                <div className={`absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 ${isDarkMode ? 'border-[#0A0A0A]' : 'border-white'}`} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 mb-0.5">
                <h4 className={`text-[16px] font-bold ${textColor} truncate`}>{m.name}</h4>
                {m.verified && <BadgeCheck size={14} className="text-teal" fill="currentColor" fillOpacity={0.2} />}
              </div>
              <p className={`text-[14px] ${m.id === 'u1' || m.id === 'u2' ? textColor : mutedColor} truncate leading-snug`}>
                {m.lastMsg || 'Wanna get food?'} · {m.id === 'u1' ? '9:41 AM' : m.id === 'u6' ? '8:50 AM' : 'Fri'}
              </p>
            </div>

            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenuId(showMenuId === m.id ? null : m.id);
                }}
                className={`p-2 ${mutedColor} hover:${textColor} transition-colors`}
              >
                <MoreHorizontal size={20} />
              </button>

              <AnimatePresence>
                {showMenuId === m.id && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={(e) => {
                      e.stopPropagation();
                      setShowMenuId(null);
                    }} />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className={`absolute right-0 top-10 w-56 rounded-2xl shadow-2xl z-50 overflow-hidden border ${borderColor} ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'}`}
                    >
                      {menuOptions.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowMenuId(null);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-semibold hover:bg-teal/10 transition-colors ${option.color}`}
                        >
                          <option.icon size={18} strokeWidth={2} />
                          {option.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
