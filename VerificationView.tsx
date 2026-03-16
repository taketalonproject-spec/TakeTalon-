'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BadgeCheck, 
  ChevronLeft, 
  Users, 
  UserPlus, 
  Handshake,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Briefcase
} from 'lucide-react';

interface VerificationViewProps {
  onBack: () => void;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  bgColor: string;
  userStats: {
    unlockers: number;
    unlocking: number;
    mutuel: number;
  };
  isProfessional: boolean;
  onRequestProfessional: () => void;
}

export default function VerificationView({
  onBack,
  isDarkMode,
  textColor,
  borderColor,
  mutedColor,
  bgColor,
  userStats,
  isProfessional,
  onRequestProfessional
}: VerificationViewProps) {
  const requirements = [
    { 
      label: 'Unlockers', 
      current: userStats.unlockers, 
      required: 100, 
      icon: Users,
      color: 'text-teal'
    },
    { 
      label: 'Unlocking', 
      current: userStats.unlocking, 
      required: 100, 
      icon: UserPlus,
      color: 'text-violet'
    },
    { 
      label: 'Mutuel', 
      current: userStats.mutuel, 
      required: 50, 
      icon: Handshake,
      color: 'text-orange'
    }
  ];

  const allMet = requirements.every(req => req.current >= req.required);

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
        <h2 className={`text-xl font-black ${textColor} tracking-tight`}>Verification</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        {/* Verification Status Card */}
        <div className={`p-8 rounded-[32px] ${isDarkMode ? 'bg-white/5' : 'bg-white'} border ${borderColor} text-center mb-8 shadow-xl shadow-black/5`}>
          <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 relative">
            <BadgeCheck size={48} className="text-teal" />
            {isProfessional && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-teal text-black p-1 rounded-full border-4 border-bg"
              >
                <CheckCircle2 size={16} />
              </motion.div>
            )}
          </div>
          <h3 className={`text-xl font-black ${textColor} mb-2`}>
            {isProfessional ? 'Professional Account' : 'Standard Account'}
          </h3>
          <p className={`text-[13px] ${mutedColor} leading-relaxed`}>
            {isProfessional 
              ? 'Your account is verified. You have full access to all TakeTalon features including Deals.' 
              : 'Verify your identity and reach the community milestones to unlock professional features.'}
          </p>
        </div>

        {/* Requirements Section */}
        <div className="mb-10">
          <h4 className={`text-[11px] font-black uppercase tracking-[0.2em] ${mutedColor} mb-6`}>Verification Milestones</h4>
          <div className="space-y-4">
            {requirements.map((req, idx) => {
              const progress = Math.min((req.current / req.required) * 100, 100);
              const isMet = req.current >= req.required;

              return (
                <div key={idx} className={`p-5 rounded-2xl ${isDarkMode ? 'bg-white/[0.02]' : 'bg-black/[0.01]'} border ${borderColor}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl bg-white/5 ${req.color}`}>
                        <req.icon size={18} />
                      </div>
                      <span className={`text-sm font-bold ${textColor}`}>{req.label}</span>
                    </div>
                    <span className={`text-xs font-black ${isMet ? 'text-teal' : mutedColor}`}>
                      {req.current} / {req.required}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-black/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className={`h-full ${isMet ? 'bg-teal' : 'bg-teal/30'} rounded-full`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Professional Account Request */}
        {!isProfessional && (
          <div className={`p-6 rounded-[24px] border border-teal/20 bg-teal/5 mb-8`}>
            <div className="flex items-center gap-3 mb-4">
              <Briefcase size={20} className="text-teal" />
              <h4 className={`text-sm font-black ${textColor} uppercase tracking-widest`}>Professional Status</h4>
            </div>
            <p className={`text-[13px] ${mutedColor} mb-6 leading-relaxed`}>
              Professional accounts get a verified badge and can participate in/buy services from the 🤝 Deal section.
            </p>
            
            {allMet ? (
              <button 
                onClick={onRequestProfessional}
                className="w-full py-4 bg-teal text-black rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-teal/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Request Professional Account
              </button>
            ) : (
              <div className="flex items-center gap-2 p-3 bg-orange/10 rounded-xl text-orange">
                <AlertCircle size={16} />
                <span className="text-[11px] font-bold">Complete all milestones to apply</span>
              </div>
            )}
          </div>
        )}

        {/* Benefits List */}
        <div className="space-y-4">
          <h4 className={`text-[11px] font-black uppercase tracking-[0.2em] ${mutedColor}`}>Professional Benefits</h4>
          {[
            'Verified Blue Badge on Profile',
            'Access to 🤝 Deal Marketplace',
            'Higher TTC Withdrawal Limits',
            'Priority Support Access',
            'Enhanced Profile Visibility'
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-3">
              <CheckCircle2 size={16} className="text-teal" />
              <span className={`text-[13px] ${textColor}`}>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
