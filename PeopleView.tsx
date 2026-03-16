'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, MoreHorizontal, UserMinus, Flag, Share2, EyeOff, UserPlus } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface PeopleViewProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  cardBg: string;
  isDarkMode: boolean;
  peopleTab: 'unlock' | 'unlocking' | 'unlockers';
  setPeopleTab: (tab: 'unlock' | 'unlocking' | 'unlockers') => void;
  unlockUsers: any[];
  unlockStates: Record<string, string>;
  handleUnlock: (id: string) => void;
  activeMenuId: string | null;
  setActiveMenuId: (id: string | null) => void;
  onViewUser?: (user: any) => void;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
}

export default function PeopleView({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  cardBg,
  isDarkMode,
  peopleTab,
  setPeopleTab,
  unlockUsers,
  unlockStates,
  handleUnlock,
  activeMenuId,
  setActiveMenuId,
  onViewUser,
  onScroll
}: PeopleViewProps) {
  const [showMenuId, setShowMenuId] = useState<string | null>(null);
  const router = useRouter();

  const menuOptions = [
    { icon: Share2, label: 'Share profile', color: 'text-text' },
    { icon: EyeOff, label: 'Hide profile', color: 'text-text' },
    { icon: UserMinus, label: 'Block user', color: 'text-red-500' },
    { icon: Flag, label: 'Report user', color: 'text-red-500' },
  ];

  return (
    <div className={`flex-1 flex flex-col overflow-hidden ${bgColor}`}>
      {/* Sub Tabs */}
      <div className={`flex border-b ${borderColor} shrink-0`}>
        {(['unlock', 'unlocking', 'unlockers'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setPeopleTab(tab)}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all relative ${
              peopleTab === tab ? 'text-teal' : mutedColor
            }`}
          >
            {tab}
            {peopleTab === tab && (
              <motion.div layoutId="peopleActiveTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-teal" />
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32" onScroll={onScroll}>
        {peopleTab === 'unlock' && (
          <div className="grid grid-cols-3 gap-3 p-4">
            {unlockUsers.map((user) => {
              const state = unlockStates[user.id] || 'locked';
              return (
                <div key={user.id} className={`${cardBg} border ${borderColor} rounded-2xl p-3 flex flex-col items-center text-center relative`}>
                  <div className={`w-14 h-14 rounded-full overflow-hidden mb-2 border ${borderColor}`}>
                    <Image src={user.avatar} alt={user.name} width={56} height={56} className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <h3 className={`text-[11px] font-bold ${textColor} truncate w-full`}>{user.name}</h3>
                  <p className={`text-[9px] ${mutedColor} mb-3`}>{user.handle}</p>
                  
                  <div className="flex items-center gap-1 w-full">
                    <button
                      disabled={state !== 'locked'}
                      onClick={() => handleUnlock(user.id)}
                      className={`flex-1 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                        state === 'locked' ? 'bg-teal text-black' :
                        state === 'unlocking' ? 'bg-teal/20 text-teal' :
                        `${isDarkMode ? 'bg-white/10' : 'bg-gray-100'} ${mutedColor}`
                      }`}
                    >
                      {state === 'locked' && 'Unlock'}
                      {state === 'unlocking' && (
                        <div className="flex items-center justify-center gap-1">
                          <Loader2 size={10} className="animate-spin" />
                          <span>...</span>
                        </div>
                      )}
                      {state === 'unlocked' && 'Unlocked'}
                    </button>
                    
                    <div className="relative">
                      <button 
                        onClick={() => setShowMenuId(showMenuId === user.id ? null : user.id)}
                        className={`p-1.5 ${mutedColor} hover:${textColor}`}
                      >
                        <MoreHorizontal size={14} />
                      </button>
                      
                      <AnimatePresence>
                        {showMenuId === user.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setShowMenuId(null)} />
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: 10 }}
                              className={`absolute bottom-full right-0 mb-2 w-48 ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'} border ${borderColor} rounded-xl shadow-2xl z-50 overflow-hidden`}
                            >
                              {menuOptions.map((option, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setShowMenuId(null)}
                                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-[10px] font-bold text-left hover:${isDarkMode ? 'bg-teal/10' : 'bg-gray-50'} transition-colors ${option.color}`}
                                >
                                  <option.icon size={14} />
                                  {option.label}
                                </button>
                              ))}
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {peopleTab === 'unlocking' && (
          <div className="flex flex-col">
            {unlockUsers.filter(u => unlockStates[u.id] === 'unlocked').length === 0 ? (
              <div className={`p-10 text-center ${mutedColor} text-xs italic`}>No unlocked users yet</div>
            ) : (
              unlockUsers.filter(u => unlockStates[u.id] === 'unlocked').map((user) => (
                <div key={user.id} className={`flex items-center gap-3 px-4 py-3 border-b ${borderColor}`}>
                  <div className={`w-10 h-10 rounded-full overflow-hidden border ${borderColor}`}>
                    <Image src={user.avatar} alt={user.name} width={40} height={40} className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${textColor}`}>{user.name}</p>
                    <p className={`text-[11px] ${mutedColor}`}>{user.handle}</p>
                  </div>
                  <div className="px-3 py-1 bg-teal/10 border border-teal/30 rounded-full text-[10px] font-bold text-teal">Unlocked</div>
                </div>
              ))
            )}
          </div>
        )}

        {peopleTab === 'unlockers' && (
          <div className="flex flex-col">
            {unlockUsers.map((user) => (
              <div 
                key={user.id} 
                onClick={() => {
                  if (onViewUser) {
                    onViewUser(user);
                  } else {
                    router.push(`/profile/${user.id}`);
                  }
                }}
                className={`flex items-center gap-3 px-4 py-3 border-b ${borderColor} cursor-pointer hover:bg-white/[0.02] transition-colors`}
              >
                <div className={`w-10 h-10 rounded-full overflow-hidden border ${borderColor}`}>
                  <Image src={user.avatar} alt={user.name} width={40} height={40} className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-bold ${textColor}`}>{user.name}</p>
                  <p className={`text-[11px] ${mutedColor}`}>{user.handle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 bg-violet/10 border border-violet/30 rounded-full text-[10px] font-bold text-violet">Unlocker</div>
                  <button className={`p-1.5 ${mutedColor} hover:${textColor}`}>
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
