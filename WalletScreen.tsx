'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  ChevronRight, 
  CreditCard, 
  Smartphone, 
  Globe,
  History,
  TrendingUp,
  Info,
  DollarSign,
  ArrowRightLeft,
  ShieldCheck,
  Zap,
  ChevronLeft,
  Copy,
  CheckCircle2
} from 'lucide-react';

interface WalletScreenProps {
  isDarkMode: boolean;
}

const WalletScreen: React.FC<WalletScreenProps> = ({ isDarkMode }) => {
  const [selectedCurrency, setSelectedCurrency] = useState('FBu');
  const [trustScore, setTrustScore] = useState(85);

  const CURRENCIES = [
    { code: 'FBu', name: 'Burundian Franc', rate: 2850 },
    { code: 'USD', name: 'US Dollar', rate: 1 },
    { code: 'TZS', name: 'Tanzanian Shilling', rate: 2550 },
    { code: 'RWF', name: 'Rwandan Franc', rate: 1280 },
    { code: 'KES', name: 'Kenyan Shilling', rate: 135 },
    { code: 'UGX', name: 'Ugandan Shilling', rate: 3800 },
  ];

  const EXCHANGE_DATA = [32, 45, 42, 58, 52, 65, 60, 78, 72, 85, 80, 95]; // Mock graph data

  const textColor = isDarkMode ? 'text-text' : 'text-gray-900';
  const bgColor = isDarkMode ? 'bg-bg' : 'bg-[#F8F9FA]';
  const cardBg = isDarkMode ? 'bg-white/[0.03]' : 'bg-white';
  const borderColor = isDarkMode ? 'border-border' : 'border-gray-200';
  const mutedColor = isDarkMode ? 'text-muted' : 'text-gray-500';

  const renderMain = () => (
    <>
      {/* Wallet Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-2xl font-black ${textColor} tracking-tight`}>My Wallet</h2>
          <div className="flex gap-2">
            <div className={`p-2 rounded-xl ${cardBg} border ${borderColor}`}>
              <History size={20} className="text-teal" />
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[32px] p-8 bg-linear-to-br from-[#00D4AA] to-[#7000FF] shadow-2xl shadow-teal/20 mb-6"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Wallet size={120} />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-1 block">Total Balance</span>
                <div className="flex items-baseline gap-2">
                  <h1 className="text-4xl font-black text-white">12,000</h1>
                  <select 
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-2 py-1 text-xs font-bold text-white outline-none"
                  >
                    {CURRENCIES.map(c => <option key={c.code} value={c.code} className="text-black">{c.code}</option>)}
                  </select>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-1 block">TTC Balance</span>
                <div className="flex items-baseline gap-1 justify-end">
                  <h2 className="text-2xl font-black text-white">9,600</h2>
                  <span className="text-[10px] font-bold text-white/80">TTC</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TTC Info & Conversion */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`p-4 rounded-2xl ${cardBg} border ${borderColor}`}>
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-teal" />
              <span className="text-[10px] font-black text-teal uppercase tracking-widest">Rate</span>
            </div>
            <p className={`text-sm font-black ${textColor}`}>100 TTC = 1$</p>
            <p className={`text-[10px] ${mutedColor} mt-1`}>Fixed SocialFi Rate</p>
          </div>
          <div className={`p-4 rounded-2xl ${cardBg} border ${borderColor}`}>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={14} className="text-violet" />
              <span className="text-[10px] font-black text-violet uppercase tracking-widest">Trust Score</span>
            </div>
            <div className="flex items-center gap-2">
              <p className={`text-sm font-black ${textColor}`}>{trustScore}%</p>
              <div className={`w-2 h-2 rounded-full ${trustScore > 80 ? 'bg-teal' : 'bg-orange'} animate-pulse`} />
            </div>
            <p className={`text-[10px] ${mutedColor} mt-1`}>Increasing steadily</p>
          </div>
        </div>

        {/* Exchange Graph */}
        <div className={`p-6 rounded-3xl ${cardBg} border ${borderColor} mb-6`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-sm font-black ${textColor}`}>EAC Market Dashboard</h3>
              <p className={`text-[10px] ${mutedColor} uppercase tracking-widest`}>USD to EAC Currencies</p>
            </div>
            <TrendingUp size={20} className="text-teal" />
          </div>
          
          <div className="h-24 flex items-end gap-1 mb-4">
            {EXCHANGE_DATA.map((val, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                className={`flex-1 rounded-t-sm ${i === EXCHANGE_DATA.length - 1 ? 'bg-teal' : 'bg-teal/20'}`}
              />
            ))}
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div className="text-center">
              <p className={`text-[10px] font-bold ${mutedColor}`}>USD/FBu</p>
              <p className={`text-xs font-black ${textColor}`}>2,850</p>
            </div>
            <div className="text-center">
              <p className={`text-[10px] font-bold ${mutedColor}`}>USD/KES</p>
              <p className={`text-xs font-black ${textColor}`}>135</p>
            </div>
            <div className="text-center">
              <p className={`text-[10px] font-bold ${mutedColor}`}>USD/TZS</p>
              <p className={`text-xs font-black ${textColor}`}>2,550</p>
            </div>
          </div>
        </div>

        {/* TTC Actions */}
        <div className="space-y-3">
          <button className="w-full py-4 bg-linear-to-r from-teal to-teal/80 text-black rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-teal/20">
            <ArrowRightLeft size={20} />
            Buy TTC Tokens
          </button>
          <button className={`w-full py-4 ${cardBg} border ${borderColor} ${textColor} rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3`}>
            <DollarSign size={20} />
            Convert TTC to Cash
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-24 ${bgColor}`}>
      {renderMain()}
    </div>
  );
};

export default WalletScreen;
