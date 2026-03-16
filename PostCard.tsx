'use client';

import React, { useState } from 'react';
import { MessageCircle, Repeat2, Heart, BarChart3, Upload, MoreHorizontal, Flag, UserMinus, UserPlus, EyeOff, Share2, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

interface PostCardProps {
  post: any;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  onImageClick?: (url: string) => void;
  onCreatePost?: () => void;
}

export default function PostCard({ 
  post, 
  isDarkMode, 
  textColor, 
  borderColor, 
  mutedColor,
  onImageClick,
  onCreatePost
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(parseInt(post.likes.replace(/[^0-9]/g, '')) || 0);
  const [showMenu, setShowMenu] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const menuOptions = [
    { icon: EyeOff, label: 'Not interested', color: 'text-text' },
    { icon: Share2, label: 'Share post', color: 'text-text' },
    { icon: Flag, label: 'Report post', color: 'text-red-500' },
    { icon: UserMinus, label: `Block ${post.user.handle}`, color: 'text-red-500' },
  ];

  return (
    <div key={post.id} className={`post relative px-4 py-3.5 border-b ${borderColor} transition-colors active:bg-white/[0.02]`}>
      {post.hasThread && (
        <div className={`absolute left-[30px] top-[54px] bottom-0 w-[1.5px] ${isDarkMode ? 'bg-linear-to-b from-border to-transparent' : 'bg-linear-to-b from-gray-200 to-transparent'}`} />
      )}
      
      <div className="flex gap-[11px] items-start relative z-10">
        {/* Avatar */}
        <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs border-[1.5px] shadow-[0_0_10px_rgba(0,212,170,0.12)] ${
          post.user.type === 'teal' ? 'bg-linear-to-br from-teal/25 to-violet/25 border-teal/40 text-teal' :
          post.user.type === 'violet' ? 'bg-linear-to-br from-violet/25 to-violet2/15 border-violet/40 text-violet' :
          'bg-linear-to-br from-orange/25 to-orange2/15 border-orange/40 text-orange'
        }`}>
          {post.user.avatar}
        </div>

        {/* Content Body */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-[13px] font-bold ${textColor}`}>{post.user.name}</span>
              <span className={`text-[11px] ${mutedColor}`}>{post.user.handle} · {post.time}</span>
            </div>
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

          <p className={`text-[13.5px] leading-[1.6] mb-2.5 ${textColor}`}>
            {post.content.split(' ').map((word: string, i: number) => (
              word.startsWith('#') ? (
                <span key={i} className="text-teal">{word} </span>
              ) : (
                <span key={i}>{word} </span>
              )
            ))}
          </p>

          {post.image && (
            <div 
              onClick={() => onImageClick?.(post.image)}
              className={`relative aspect-video w-full rounded-xl overflow-hidden border ${borderColor} mb-2.5 cursor-pointer group`}
            >
              <Image src={post.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-1 max-w-[320px]">
            <button className={`flex items-center gap-2 ${mutedColor} hover:text-teal transition-colors py-2`}>
              <MessageCircle size={18} strokeWidth={1.5} />
              <span className="text-[13px] font-medium">{post.comments}</span>
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onCreatePost?.();
              }}
              className={`flex items-center gap-2 ${mutedColor} hover:text-teal transition-colors py-2`}
            >
              <Repeat2 size={18} strokeWidth={1.5} />
              <span className="text-[13px] font-medium">{post.reposts}</span>
            </button>
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 ${isLiked ? 'text-red' : mutedColor} hover:text-red transition-colors py-2`}
            >
              <Heart size={18} strokeWidth={1.5} fill={isLiked ? "currentColor" : "none"} />
              <span className="text-[13px] font-medium">{likeCount}</span>
            </button>
            <button className={`flex items-center gap-2 ${mutedColor} hover:text-teal transition-colors py-2`}>
              <BarChart3 size={18} strokeWidth={1.5} />
              <span className="text-[13px] font-medium">{post.views}</span>
            </button>
            <button className={`${mutedColor} hover:text-teal transition-colors py-2`}>
              <Upload size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
