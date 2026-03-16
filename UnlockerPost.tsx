'use client';

import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, MoreHorizontal, EyeOff, UserPlus, Share2, Flag, UserMinus } from 'lucide-react';
import BettingTicket from './BettingTicket';
import TrendingCard from './TrendingCard';
import LudoLiveCard from './LudoLiveCard';
import InvestingCard from './InvestingCard';
import { motion, AnimatePresence } from 'motion/react';

interface UnlockerPostProps {
  post: any;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  cardBg: string;
  onCreatePost?: () => void;
}

export default function UnlockerPost({ 
  post, 
  isDarkMode, 
  textColor, 
  borderColor, 
  mutedColor, 
  cardBg,
  onCreatePost
}: UnlockerPostProps) {
  const [showMenu, setShowMenu] = useState(false);

  const menuOptions = [
    { icon: EyeOff, label: 'Not interested', color: 'text-text' },
    { icon: Share2, label: 'Share post', color: 'text-text' },
    { icon: Flag, label: 'Report post', color: 'text-red-500' },
    { icon: UserMinus, label: `Block ${post.user.handle}`, color: 'text-red-500' },
  ];

  return (
    <div key={post.id} className={`post relative px-4 py-4 border-b ${borderColor} ${cardBg}`}>
      <div className="flex gap-3 items-start">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border ${
          post.user.type === 'teal' ? 'bg-teal/10 border-teal/30 text-teal' : 
          post.user.type === 'violet' ? 'bg-violet/10 border-violet/30 text-violet' :
          'bg-orange/10 border-orange/30 text-orange'
        }`}>
          {post.user.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[13px] font-bold ${textColor}`}>{post.user.name} <span className={`${mutedColor} font-normal`}>{post.user.handle}</span></span>
            <div className="flex items-center gap-2">
              <span className={`text-[11px] ${mutedColor}`}>{post.time}</span>
              <div className="relative">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(!showMenu);
                  }}
                  className={`${mutedColor} hover:text-teal transition-colors p-1`}
                >
                  <MoreHorizontal size={16} />
                </button>

                <AnimatePresence>
                  {showMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setShowMenu(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className={`absolute right-0 top-8 w-56 rounded-2xl shadow-2xl z-50 overflow-hidden border ${borderColor} ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'}`}
                      >
                        {menuOptions.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowMenu(false);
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
          </div>
          <p className={`text-[13.5px] mb-3 ${textColor}`}>{post.content}</p>
          
          {post.type === 'Betting' && (
            <BettingTicket 
              matches={post.data?.matches || []} 
              isDarkMode={isDarkMode}
              textColor={textColor}
              borderColor={borderColor}
              mutedColor={mutedColor}
              cardBg={cardBg}
            />
          )}
          {post.type === 'Trending' && (
            <TrendingCard 
              data={post.data} 
              textColor={textColor}
              borderColor={borderColor}
              mutedColor={mutedColor}
              cardBg={cardBg}
            />
          )}
          {post.type === 'Games' && (
            <LudoLiveCard 
              data={post.data} 
              isDarkMode={isDarkMode}
              textColor={textColor}
              borderColor={borderColor}
              mutedColor={mutedColor}
              cardBg={cardBg}
            />
          )}
          {post.type === 'Investing' && (
            <InvestingCard 
              data={post.data} 
              isDarkMode={isDarkMode}
              textColor={textColor}
              borderColor={borderColor}
              mutedColor={mutedColor}
              cardBg={cardBg}
            />
          )}

          <div className="flex items-center gap-6 mt-3">
            <button className={`flex items-center gap-1.5 ${mutedColor} text-xs hover:text-red transition-colors`}><Heart size={14} /> {post.likes}</button>
            <button className={`flex items-center gap-1.5 ${mutedColor} text-xs hover:text-teal transition-colors`}><MessageCircle size={14} /> {post.comments}</button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onCreatePost?.();
              }}
              className={`flex items-center gap-1.5 ${mutedColor} text-xs hover:text-teal transition-colors`}
            >
              <Repeat2 size={14} /> {post.reposts}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
