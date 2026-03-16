'use client';

import React from 'react';
import { Plus, BadgeCheck, MoreHorizontal, MessageCircle, Heart, Repeat2, Upload } from 'lucide-react';
import Image from 'next/image';

interface MyProfileProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  cardBg: string;
  isDarkMode: boolean;
  onScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  onCreatePost?: () => void;
  mockPosts: any[];
}

export default function MyProfile({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  cardBg,
  isDarkMode,
  onScroll,
  onCreatePost,
  mockPosts
}: MyProfileProps) {
  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-32 ${bgColor}`} onScroll={onScroll}>
      {/* Profile Header */}
      <div className="relative h-48 bg-linear-to-br from-teal/20 via-violet/10 to-orange/5">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cover/800/400')] opacity-20 mix-blend-overlay" />
        <div className="absolute -bottom-14 left-6">
          <div className={`w-28 h-28 rounded-[32px] border-4 ${isDarkMode ? 'border-bg' : 'border-white'} ${cardBg} flex items-center justify-center text-teal font-black text-4xl shadow-2xl relative overflow-hidden group`}>
            <div className="absolute inset-0 bg-linear-to-br from-teal/20 to-violet/20 opacity-50" />
            <Image src="https://i.pravatar.cc/150?u=me" alt="Me" fill className="object-cover relative z-10" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer z-20">
              <Upload size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="pt-18 px-6">
        <div className="flex justify-between items-start mb-5">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className={`text-2xl font-black ${textColor} tracking-tight`}>amissi_talon</h2>
              <BadgeCheck size={20} className="text-teal" fill="currentColor" fillOpacity={0.2} />
            </div>
            <p className={`text-[13px] ${mutedColor} font-medium`}>@amissi · <span className="text-teal/80">Pro Member</span></p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={onCreatePost}
              className={`p-2.5 ${isDarkMode ? 'bg-white/[0.05]' : 'bg-black/[0.05]'} border ${borderColor} rounded-xl text-teal hover:bg-teal/10 transition-all`}
            >
              <Plus size={20} />
            </button>
            <button className={`px-5 py-2.5 ${isDarkMode ? 'bg-white/[0.05]' : 'bg-black/[0.05]'} border ${borderColor} rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-white/[0.08] active:scale-95 transition-all ${textColor}`}>
              Edit Profile
            </button>
          </div>
        </div>
        
        <p className={`text-[14px] ${textColor} opacity-80 mb-7 leading-relaxed font-medium`}>
          SocialFi enthusiast. Building the future of social economy in East Africa. 🚀 <span className="text-teal">#TAKETALON</span> <span className="text-violet">#Burundi</span>
        </p>
        
        <div className="flex gap-8 mb-8">
          <div className="flex flex-col">
            <span className={`text-xl font-black ${textColor}`}>1.2k</span>
            <span className={`text-[9px] ${mutedColor} uppercase tracking-widest font-black`}>Unlockers</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-black ${textColor}`}>450</span>
            <span className={`text-[9px] ${mutedColor} uppercase tracking-widest font-black`}>Unlocking</span>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className={`flex border-b ${borderColor} mb-6`}>
          {['Posts', 'Deals', 'Media', 'Likes'].map((tab, i) => (
            <button key={tab} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest border-b-2 transition-all ${i === 0 ? `border-teal ${textColor}` : `border-transparent ${mutedColor}`}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Mock Posts */}
        <div className="space-y-5">
          {mockPosts.filter(p => p.user.handle === '@amissi').map(post => (
            <div key={post.id} className={`p-5 ${cardBg} border ${borderColor} rounded-2xl shadow-sm hover:border-border/80 transition-colors`}>
              <div className="flex justify-between items-center mb-3">
                <span className={`text-[11px] ${mutedColor} font-bold`}>{post.time} ago</span>
                <MoreHorizontal size={16} className={mutedColor} />
              </div>
              <p className={`text-[14px] leading-relaxed mb-4 ${textColor} opacity-90`}>{post.content}</p>
              {post.image && (
                <div className={`relative aspect-video rounded-xl overflow-hidden mb-4 border ${borderColor}/50`}>
                  <Image src={post.image} alt="" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              )}
              <div className={`flex gap-6 ${mutedColor}`}>
                <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                  <Heart size={16} />
                  <span className="text-[12px] font-bold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-teal transition-colors">
                  <MessageCircle size={16} />
                  <span className="text-[12px] font-bold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-violet transition-colors">
                  <Repeat2 size={16} />
                  <span className="text-[12px] font-bold">{post.reposts}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
