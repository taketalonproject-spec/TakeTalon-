'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  User, 
  Lock, 
  Bell, 
  Shield, 
  CircleHelp, 
  LogOut, 
  ChevronLeft,
  Smartphone,
  Globe,
  Eye,
  CreditCard,
  UserCheck
} from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  bgColor: string;
  onNavigateToVerification: () => void;
  isProfessional: boolean;
}

export default function SettingsView({
  onBack,
  isDarkMode,
  textColor,
  borderColor,
  mutedColor,
  bgColor,
  onNavigateToVerification,
  isProfessional
}: SettingsViewProps) {
  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', sub: 'Name, Email, Phone' },
        { icon: UserCheck, label: 'Verification', sub: 'Get your blue badge' },
        { icon: Lock, label: 'Security', sub: 'Password, Two-factor' },
        { icon: CreditCard, label: 'Wallet & Payments', sub: 'Lumicash, M-Pesa' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', sub: 'Push, Email, SMS' },
        { icon: Eye, label: 'Privacy', sub: 'Unlockers, Visibility' },
        { icon: Smartphone, label: 'Display', sub: 'Dark mode, Font size' },
        { icon: Globe, label: 'Language', sub: 'English, Swahili, French' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: Shield, label: 'Safety', sub: 'Blocked users, Reporting' },
        { icon: CircleHelp, label: 'Help Center', sub: 'FAQs, Contact us' },
      ]
    }
  ];

  return (
    <div className={`flex-1 flex flex-col h-full ${bgColor}`}>
      {/* Header */}
      <div className={`px-4 py-4 flex items-center gap-4 border-b ${borderColor} sticky top-0 z-10 ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md`}>
        <button 
          onClick={onBack}
          className={`p-2 rounded-full hover:${isDarkMode ? 'bg-white/10' : 'bg-black/5'} transition-colors`}
        >
          <ChevronLeft size={24} className={textColor} />
        </button>
        <h2 className={`text-xl font-black ${textColor} tracking-tight`}>Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {settingsGroups.map((group, gIdx) => (
          <div key={gIdx} className="mt-6">
            <h3 className={`px-6 mb-2 text-[10px] font-black uppercase tracking-[0.2em] ${mutedColor}`}>
              {group.title}
            </h3>
            <div className={`border-y ${borderColor} ${isDarkMode ? 'bg-white/[0.02]' : 'bg-black/[0.01]'}`}>
              {group.items.map((item, iIdx) => (
                <button
                  key={iIdx}
                  onClick={() => {
                    if (item.label === 'Verification') {
                      onNavigateToVerification();
                    }
                  }}
                  className={`w-full px-6 py-4 flex items-center justify-between hover:${isDarkMode ? 'bg-white/5' : 'bg-black/5'} transition-all group ${
                    iIdx !== group.items.length - 1 ? `border-b ${borderColor}` : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} group-hover:scale-110 transition-transform`}>
                      <item.icon size={20} className="text-teal" />
                    </div>
                    <div className="text-left">
                      <p className={`text-[15px] font-bold ${textColor}`}>{item.label}</p>
                      <p className={`text-[11px] ${mutedColor}`}>{item.sub}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className={mutedColor} />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Delete Account Box */}
        <div className="mt-10 px-6">
          <div className={`p-6 rounded-[24px] border border-red-500/20 ${isDarkMode ? 'bg-red-500/5' : 'bg-red-50/50'} flex flex-col items-center text-center`}>
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
              <Shield size={24} className="text-red-500" />
            </div>
            <h4 className={`text-lg font-black ${textColor} mb-2`}>Danger Zone</h4>
            <p className={`text-[13px] ${mutedColor} mb-6`}>
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button className="w-full py-4 bg-red-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">
              Delete Account Permanently
            </button>
          </div>
          <p className={`mt-8 text-center text-[10px] font-bold ${mutedColor} uppercase tracking-widest`}>
            TakeTalon v1.0.4 • Masterpiece Edition
          </p>
        </div>
      </div>
    </div>
  );
}
