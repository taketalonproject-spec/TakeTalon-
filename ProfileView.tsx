'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MoreHorizontal, BadgeCheck, Unlock, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface ProfileViewProps {
  user: any;
  isDarkMode: boolean;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  bgColor: string;
  unlockStatus: 'idle' | 'unlocking' | 'unlocked';
  onUnlock: () => void;
  onBack: () => void;
  onScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export default function ProfileView({
  user,
  isDarkMode,
  textColor,
  mutedColor,
  cardBg,
  bgColor,
  unlockStatus,
  onUnlock,
  onBack,
  onScroll
}: ProfileViewProps) {
  if (!user) return null;

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-32 ${bgColor}`} onScroll={onScroll}>
      {/* Profile Header */}
      <div className="relative h-48 bg-linear-to-br from-violet/20 via-teal/10 to-orange/5">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/other/800/400')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-4 left-4 z-10">
          <button 
            onClick={onBack}
            className={`p-2 rounded-full ${isDarkMode ? 'bg-black/40' : 'bg-white/40'} backdrop-blur-md ${textColor}`}
          >
            <ArrowLeft size={20} />
          </button>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <button className={`p-2 rounded-full ${isDarkMode ? 'bg-black/40' : 'bg-white/40'} backdrop-blur-md ${textColor}`}>
            <MoreHorizontal size={20} />
          </button>
        </div>
        <div className="absolute -bottom-14 left-6">
          <div className={`w-28 h-28 rounded-[32px] border-4 ${isDarkMode ? 'border-bg' : 'border-white'} ${cardBg} flex items-center justify-center shadow-2xl relative overflow-hidden`}>
            <Image src={user.avatar} alt={user.name} fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
      
      <div className="pt-18 px-6">
        <div className="flex justify-between items-start mb-5">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className={`text-2xl font-black ${textColor} tracking-tight`}>{user.name}</h2>
              {user.verified && <BadgeCheck size={20} className="text-teal" fill="currentColor" fillOpacity={0.2} />}
            </div>
            <p className={`text-[13px] ${mutedColor} font-medium`}>{user.handle} · <span className="text-violet/80">Creator</span></p>
          </div>
          
          <button 
            onClick={onUnlock}
            disabled={unlockStatus === 'unlocking'}
            className={`px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
              unlockStatus === 'idle' 
                ? 'bg-teal text-black hover:scale-105 active:scale-95' 
                : unlockStatus === 'unlocking'
                ? 'bg-teal/20 text-teal cursor-wait'
                : 'bg-white/[0.05] text-teal border border-teal/30'
            }`}
          >
            {unlockStatus === 'idle' && (
              <>
                <Unlock size={14} />
                Unlock
              </>
            )}
            {unlockStatus === 'unlocking' && (
              <>
                <Loader2 size={14} className="animate-spin" />
                Unlocking...
              </>
            )}
            {unlockStatus === 'unlocked' && (
              <>
                <BadgeCheck size={14} />
                Unlocked
              </>
            )}
          </button>
        </div>
        
        <p className={`text-[14px] ${textColor} opacity-80 mb-7 leading-relaxed font-medium`}>
          Digital creator and SocialFi enthusiast. Unlocking new possibilities in the social economy. 🚀
        </p>
        
        <div className="flex gap-8 mb-8">
          <div className="cursor-pointer group">
            <p className={`text-lg font-black ${textColor} group-hover:text-teal transition-colors`}>1.2k</p>
            <p className={`text-[11px] font-bold ${mutedColor} uppercase tracking-widest`}>Unlockers</p>
          </div>
          <div className="cursor-pointer group">
            <p className={`text-lg font-black ${textColor} group-hover:text-violet transition-colors`}>450</p>
            <p className={`text-[11px] font-bold ${mutedColor} uppercase tracking-widest`}>Unlocking</p>
          </div>
        </div>
        
        <div className="flex border-b border-border/50 mb-6">
          {['Posts', 'Deals', 'Media'].map((tab) => (
            <button 
              key={tab}
              className={`flex-1 py-4 text-[13px] font-black uppercase tracking-widest relative transition-all ${tab === 'Posts' ? textColor : mutedColor}`}
            >
              {tab}
              {tab === 'Posts' && (
                <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal" />
              )}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} className="aspect-square bg-white/[0.03] relative group overflow-hidden cursor-pointer">
              <Image src={`https://picsum.photos/seed/user${user.id}${i}/300/300`} alt="Post" fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              {unlockStatus !== 'unlocked' && i > 3 && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center">
                  <Unlock size={20} className="text-white/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
