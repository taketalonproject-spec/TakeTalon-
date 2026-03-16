'use client';

import React from 'react';
import { Home, Users, Handshake, Bell, MessageSquare } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'motion/react';

interface BottomNavProps {
  isDarkMode: boolean;
  isVisible: boolean;
}

export default function BottomNav({ isDarkMode, isVisible }: BottomNavProps) {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', path: '/feed' },
    { icon: Users, label: 'People', path: '/people' },
    { icon: Handshake, label: 'Deal', path: '/deal' },
    { icon: Bell, label: 'Alerts', path: '/notifications' },
    { icon: MessageSquare, label: 'Inbox', path: '/messages' },
  ];

  return (
    <motion.div 
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : 100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 ${isDarkMode ? 'bg-[#0A0A0A]/90' : 'bg-white/90'} backdrop-blur-xl border-t ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}
    >
      <div className="max-w-[430px] mx-auto flex items-center justify-between px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className="relative flex flex-col items-center gap-1 p-2 group"
            >
              <div className={`transition-all duration-300 ${isActive ? 'text-teal scale-110' : isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-tighter transition-all ${isActive ? 'text-teal opacity-100' : 'opacity-0'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="navDot"
                  className="absolute -top-1 w-1 h-1 bg-teal rounded-full shadow-[0_0_8px_rgba(20,184,166,0.8)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
