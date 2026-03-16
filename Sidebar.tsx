'use client';

import React from 'react';
import { 
  X, 
  LayoutDashboard, 
  Wallet as WalletIcon, 
  ArrowDownCircle, 
  ArrowUpCircle, 
  BadgeCheck, 
  Sun, 
  Moon, 
  Languages, 
  HelpCircle, 
  Settings, 
  LogOut 
} from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenLanguage: () => void;
  onLogout: () => void;
}

export default function Sidebar({ 
  isOpen, 
  onClose, 
  isDarkMode, 
  onToggleTheme, 
  onOpenLanguage,
  onLogout 
}: SidebarProps) {
  const router = useRouter();

  const navigate = (path: string) => {
    router.push(path);
    onClose();
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', color: 'text-teal', action: () => navigate('/feed') },
    { icon: WalletIcon, label: 'Wallet', color: 'text-orange', action: () => navigate('/wallet') },
    { icon: ArrowDownCircle, label: 'Deposit', color: 'text-teal', action: () => navigate('/deposit') },
    { icon: ArrowUpCircle, label: 'Withdraw', color: 'text-red', action: () => navigate('/withdraw') },
    { icon: BadgeCheck, label: 'Verified', color: 'text-teal', action: () => navigate('/verification') },
    { icon: isDarkMode ? Sun : Moon, label: 'Theme', color: 'text-violet', action: onToggleTheme },
    { icon: Languages, label: 'Language', color: 'text-orange', action: onOpenLanguage },
    { icon: HelpCircle, label: 'Help Center', color: 'text-teal', action: () => navigate('/help') },
    { icon: Settings, label: 'Settings', color: 'text-muted', action: () => navigate('/settings') },
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <div className={`fixed top-0 left-0 bottom-0 w-[280px] ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-white'} border-r border-border z-[101] transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display font-black text-teal italic tracking-widest">TAKETALON</h2>
            <button onClick={onClose} className="p-2 text-muted hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-6 bg-linear-to-b from-white/[0.03] to-transparent">
            <button 
              onClick={() => navigate('/profile')}
              className="flex items-center gap-4 mb-4 text-left w-full group"
            >
              <div className="w-12 h-12 rounded-2xl border-2 border-teal/30 flex items-center justify-center bg-teal/10 text-teal font-black text-lg group-hover:scale-105 transition-transform">
                A
              </div>
              <div>
                <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>amissi_talon</p>
                <p className="text-[11px] text-muted">@amissi · Pro Member</p>
              </div>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <div className={`${isDarkMode ? 'bg-white/[0.03]' : 'bg-gray-100'} border border-border rounded-xl p-2.5`}>
                <p className="text-[9px] font-bold text-muted uppercase tracking-wider mb-1">Status</p>
                <p className="text-xs font-bold text-teal">Active</p>
              </div>
              <div className={`${isDarkMode ? 'bg-white/[0.03]' : 'bg-gray-100'} border border-border rounded-xl p-2.5`}>
                <p className="text-[9px] font-bold text-muted uppercase tracking-wider mb-1">Level</p>
                <p className="text-xs font-bold text-violet">Gold</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1">
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                onClick={item.action}
                className={`w-full flex items-center gap-4 p-3.5 rounded-2xl ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-black/5'} transition-all group`}
              >
                <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon size={18} />
                </div>
                <span className={`text-sm font-bold ${isDarkMode ? 'text-white/80' : 'text-black/80'} group-hover:text-white transition-colors`}>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6 border-t border-border">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-4 p-3.5 rounded-2xl hover:bg-red-500/10 text-red-500 transition-all group"
            >
              <div className="p-2 rounded-xl bg-red-500/10 group-hover:scale-110 transition-transform">
                <LogOut size={18} />
              </div>
              <span className="text-sm font-black uppercase tracking-widest">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
