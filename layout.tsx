'use client';

import React, { useState, useRef, useCallback } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import BottomNav from '@/components/layout/BottomNav';
import Header from '@/components/layout/Header';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const lastScrollY = useRef(0);
  const router = useRouter();

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollY = e.currentTarget.scrollTop;
    const delta = currentScrollY - lastScrollY.current;

    if (currentScrollY <= 10) {
      setIsNavVisible(true);
    } else if (delta > 0 && currentScrollY > 100) {
      setIsNavVisible(false);
    } else if (delta < 0) {
      setIsNavVisible(true);
    }
    
    lastScrollY.current = currentScrollY;
  }, []);

  const onLogout = () => {
    router.push('/login');
  };

  return (
    <div className={`flex flex-col h-screen ${isDarkMode ? 'bg-[#05050A] text-white' : 'bg-[#F8F9FA] text-gray-900'} overflow-hidden relative transition-colors duration-300`}>
      <Sidebar 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onOpenLanguage={() => setIsLanguageModalOpen(true)}
        onLogout={onLogout}
      />

      <Header 
        onOpenMenu={() => setIsMenuOpen(true)}
        isDarkMode={isDarkMode}
        isVisible={isNavVisible}
        onSearch={() => router.push('/search')}
        onNotifications={() => router.push('/notifications')}
        onProfile={() => router.push('/profile')}
      />

      <main 
        className="flex-1 overflow-y-auto no-scrollbar pb-32"
        onScroll={handleScroll}
      >
        {children}
      </main>

      <BottomNav isDarkMode={isDarkMode} isVisible={isNavVisible} />
    </div>
  );
}
