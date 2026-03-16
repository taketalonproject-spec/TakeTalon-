'use client';

import React, { useState } from 'react';
import { Heart, Unlock, Repeat2, MessageSquare, Users, MoreHorizontal, Trash2, BellOff, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationsViewProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  isDarkMode: boolean;
  onViewUser: (user: any) => void;
  onScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  mockUsers: any[];
}

export default function NotificationsView({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  isDarkMode,
  onViewUser,
  onScroll,
  mockUsers
}: NotificationsViewProps) {
  const [showMenuId, setShowMenuId] = useState<string | null>(null);

  const notifications = [
    { id: '1', type: 'like', user: mockUsers[7], content: 'liked your post', time: '2m' },
    { id: '2', type: 'unlock', user: mockUsers[8], content: 'unlocked your profile', time: '15m' },
    { id: '3', type: 'repost', user: mockUsers[9], content: 'reposted your deal', time: '1h' },
    { id: '4', type: 'mention', user: mockUsers[6], content: 'mentioned you in a thread', time: '3h' },
    { id: '5', type: 'unlock', user: mockUsers[4], content: 'started unlocking you', time: '5h' },
    { id: '6', type: 'like', user: mockUsers[1], content: 'liked your deal', time: '6h' },
    { id: '7', type: 'unlock', user: mockUsers[2], content: 'unlocked your profile', time: '12h' },
    { id: '8', type: 'repost', user: mockUsers[3], content: 'reposted your post', time: '1d' },
  ];

  const menuOptions = [
    { icon: Trash2, label: 'Delete notification', color: 'text-red-500' },
    { icon: BellOff, label: 'Mute notifications like this', color: 'text-text' },
    { icon: EyeOff, label: 'See less of this', color: 'text-text' },
  ];

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-32 ${bgColor}`} onScroll={onScroll}>
      <div className="flex flex-col">
        <div className={`px-6 py-4 flex items-center justify-between border-b ${borderColor}/50`}>
          <h2 className={`text-lg font-bold ${textColor}`}>Activity</h2>
          <button className="text-teal text-xs font-bold">Mark all as read</button>
        </div>
        {notifications.map((n) => (
          <div 
            key={n.id} 
            onClick={() => onViewUser(n.user)}
            className={`px-6 py-5 border-b ${borderColor} flex gap-4 items-center ${isDarkMode ? 'hover:bg-white/[0.02]' : 'hover:bg-black/[0.02]'} transition-colors cursor-pointer relative ${n.id === '1' ? (isDarkMode ? 'bg-teal/5' : 'bg-teal/[0.03]') : ''}`}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-border/30">
                <Image src={n.user.avatar} alt={n.user.name} width={48} height={48} className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 ${isDarkMode ? 'border-[#0A0A0A]' : 'border-white'} flex items-center justify-center ${
                n.type === 'like' ? 'bg-red-500' :
                n.type === 'unlock' ? 'bg-teal-500' :
                n.type === 'repost' ? 'bg-violet-500' :
                'bg-blue-500'
              } text-white shadow-sm`}>
                {n.type === 'like' && <Heart size={10} fill="currentColor" />}
                {n.type === 'unlock' && <Unlock size={10} />}
                {n.type === 'repost' && <Repeat2 size={10} />}
                {n.type === 'mention' && <MessageSquare size={10} />}
              </div>
            </div>
            <div className="flex-1">
              <p className={`text-[14px] ${textColor} leading-tight`}>
                <span className="font-bold">{n.user.name}</span> {n.content}
              </p>
              <p className={`text-[11px] ${mutedColor} mt-1.5`}>{n.time} ago</p>
            </div>
            
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenuId(showMenuId === n.id ? null : n.id);
                }}
                className={`p-2 ${mutedColor} hover:${textColor} transition-colors`}
              >
                <MoreHorizontal size={18} />
              </button>

              <AnimatePresence>
                {showMenuId === n.id && (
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

            {n.id === '1' && <div className="w-2 h-2 rounded-full bg-teal shadow-[0_0_8px_rgba(20,184,166,0.5)] ml-2" />}
          </div>
        ))}
      </div>
    </div>
  );
}
