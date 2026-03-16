'use client';

import React, { useState } from 'react';
import { ChevronLeft, Zap, MoreVertical, Bell, Star, ChevronDown, ChevronUp, Pin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

interface Match {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  time: string;
  odds: {
    '1': string;
    'X': string;
    '2': string;
  };
}

interface Selection {
  matchId: string;
  type: string;
  odds: string;
  label: string;
}

interface MatchDetailViewProps {
  match: Match;
  onBack: () => void;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  bgColor: string;
  cardBg: string;
  selections: Selection[];
  onToggleSelection: (matchId: string, type: string, odds: string, label: string) => void;
}

export default function MatchDetailView({
  match,
  onBack,
  isDarkMode,
  textColor,
  borderColor,
  mutedColor,
  bgColor,
  cardBg,
  selections,
  onToggleSelection
}: MatchDetailViewProps) {
  const [activeMarketTab, setActiveMarketTab] = useState('All markets');
  const [activeTimeTab, setActiveTimeTab] = useState('Regular time');
  const [expandedSections, setExpandedSections] = useState<string[]>(['1X2', 'Double Chance', 'Both Teams To Score', 'Total']);
  const [isBetSlipOpen, setIsBetSlipOpen] = useState(false);

  const marketTabs = ['All markets', 'Popular', 'Total', 'Handicap', 'Result + Total'];
  const timeTabs = ['Regular time', '1st half', '2nd half', 'Corners', 'Cards'];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const isSelected = (type: string) => selections.some(s => s.matchId === match.id && s.type === type);

  const renderMarketSection = (title: string, content: React.ReactNode) => {
    const isExpanded = expandedSections.includes(title);
    return (
      <div className={`border-b ${borderColor}`}>
        <button 
          onClick={() => toggleSection(title)}
          className="w-full px-4 py-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span className={`text-sm font-black ${textColor}`}>{title}</span>
          </div>
          <div className="flex items-center gap-3">
            <Pin size={14} className={mutedColor} />
            {isExpanded ? <ChevronUp size={18} className={mutedColor} /> : <ChevronDown size={18} className={mutedColor} />}
          </div>
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4">
                {content}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className={`fixed inset-0 z-[60] flex flex-col ${bgColor} animate-in slide-in-from-right duration-300`}>
      {/* Header */}
      <div className={`px-4 py-4 flex items-center justify-between border-b ${borderColor} ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md`}>
        <div className="flex items-center gap-4">
          <button onClick={onBack} className={`p-1 ${textColor}`}>
            <ChevronLeft size={24} />
          </button>
          <div className="flex flex-col">
            <h2 className={`text-sm font-black ${textColor} leading-tight`}>Football. {match.league.split('.')[0]}</h2>
            <span className={`text-[10px] ${mutedColor} font-bold`}>{match.league.split('.').slice(1).join('.')}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Zap size={20} className="text-teal" />
          <MoreVertical size={20} className={mutedColor} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Hero Section */}
        <div className="relative h-64 flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image 
              src={`https://picsum.photos/seed/${match.id}/800/400?blur=10`} 
              alt="Background" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/80" />
          </div>

          <div className="relative z-10 flex flex-col items-center w-full px-6">
            <div className="flex items-center justify-between w-full mb-4">
              <div className="flex flex-col items-center gap-3 w-1/3">
                <span className="text-sm font-black text-white text-center">{match.homeTeam}</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-white/40 italic">VS</span>
                <div className="mt-2 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Days until start: 1</span>
                  <span className="text-xl font-black text-white tracking-tighter">06 : 57 : 42</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 w-1/3">
                <span className="text-sm font-black text-white text-center">{match.awayTeam}</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/10">
              <span className="text-[10px] font-bold text-white/80">{match.time}</span>
            </div>
          </div>
        </div>

        {/* Market Tabs */}
        <div className={`sticky top-0 z-20 ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md border-b ${borderColor}`}>
          <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
            {marketTabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveMarketTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                  activeMarketTab === tab 
                    ? 'bg-white text-black' 
                    : `${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${mutedColor}`
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex gap-6 px-6 py-2 overflow-x-auto no-scrollbar">
            {timeTabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTimeTab(tab)}
                className={`pb-2 text-[11px] font-black whitespace-nowrap transition-all relative ${
                  activeTimeTab === tab ? 'text-teal' : mutedColor
                }`}
              >
                {tab}
                {activeTimeTab === tab && (
                  <motion.div layoutId="detailTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-teal" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Markets */}
        <div className="pb-40">
          {renderMarketSection('1X2', (
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: '1', label: 'W1', odds: match.odds['1'] },
                { type: 'X', label: 'X', odds: match.odds['X'] },
                { type: '2', label: 'W2', odds: match.odds['2'] }
              ].map(opt => (
                <button 
                  key={opt.type}
                  onClick={() => onToggleSelection(match.id, opt.type, opt.odds, opt.label)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    isSelected(opt.type) ? 'bg-teal border-teal text-black' : `${borderColor} ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${textColor}`
                  }`}
                >
                  <span className="text-[10px] font-bold opacity-60 mb-1">{opt.label}</span>
                  <span className="text-sm font-black">{opt.odds}</span>
                </button>
              ))}
            </div>
          ))}

          {renderMarketSection('Double Chance', (
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: '1X', label: '1X', odds: (parseFloat(match.odds['1']) * 0.8).toFixed(3) },
                { type: '12', label: '12', odds: (parseFloat(match.odds['X']) * 0.25).toFixed(3) },
                { type: '2X', label: '2X', odds: (parseFloat(match.odds['2']) * 0.4).toFixed(3) }
              ].map(opt => (
                <button 
                  key={opt.type}
                  onClick={() => onToggleSelection(match.id, opt.type, opt.odds, opt.label)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    isSelected(opt.type) ? 'bg-teal border-teal text-black' : `${borderColor} ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${textColor}`
                  }`}
                >
                  <span className="text-[10px] font-bold opacity-60 mb-1">{opt.label}</span>
                  <span className="text-sm font-black">{opt.odds}</span>
                </button>
              ))}
            </div>
          ))}

          {renderMarketSection('Both Teams To Score', (
            <div className="grid grid-cols-2 gap-2">
              {[
                { type: 'BTTS_YES', label: 'Yes', odds: '1.85' },
                { type: 'BTTS_NO', label: 'No', odds: '1.95' }
              ].map(opt => (
                <button 
                  key={opt.type}
                  onClick={() => onToggleSelection(match.id, opt.type, opt.odds, opt.label)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    isSelected(opt.type) ? 'bg-teal border-teal text-black' : `${borderColor} ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${textColor}`
                  }`}
                >
                  <span className="text-xs font-black">{opt.label}</span>
                  <span className="text-sm font-black">{opt.odds}</span>
                </button>
              ))}
            </div>
          ))}

          {renderMarketSection('Total', (
            <div className="space-y-2">
              {[
                { type: 'OVER_2.5', label: 'Over 2.5', odds: '1.75' },
                { type: 'UNDER_2.5', label: 'Under 2.5', odds: '2.10' },
                { type: 'OVER_3.5', label: 'Over 3.5', odds: '2.85' },
                { type: 'UNDER_3.5', label: 'Under 3.5', odds: '1.45' }
              ].map(opt => (
                <button 
                  key={opt.type}
                  onClick={() => onToggleSelection(match.id, opt.type, opt.odds, opt.label)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    isSelected(opt.type) ? 'bg-teal border-teal text-black' : `${borderColor} ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${textColor}`
                  }`}
                >
                  <span className="text-xs font-black">{opt.label}</span>
                  <span className="text-sm font-black">{opt.odds}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* BET SLIP FAB */}
      <AnimatePresence>
        {selections.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 z-[70]"
          >
            <button 
              onClick={() => setIsBetSlipOpen(true)}
              className="w-full bg-teal text-black h-14 rounded-2xl flex items-center justify-between px-6 shadow-2xl shadow-teal/20 active:scale-95 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black/10 rounded-lg flex items-center justify-center font-black text-sm">
                  {selections.length}
                </div>
                <span className="font-black text-sm uppercase tracking-tight">Bet Slip</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold opacity-60 leading-none">Total Odds</span>
                <span className="text-lg font-black leading-none">
                  {selections.reduce((acc, s) => acc * parseFloat(s.odds), 1).toFixed(2)}
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bet Slip Modal (Simplified for Detail View) */}
      <AnimatePresence>
        {isBetSlipOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-end"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`w-full max-h-[80vh] ${cardBg} rounded-t-[40px] flex flex-col overflow-hidden`}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className={`text-lg font-black ${textColor}`}>Bet Slip ({selections.length})</h3>
                <button onClick={() => setIsBetSlipOpen(false)} className={mutedColor}>
                  <ChevronDown size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {selections.map(s => (
                  <div key={`${s.matchId}-${s.type}`} className={`p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${borderColor}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold ${mutedColor}`}>Match Selection</span>
                      <span className="text-sm font-black text-teal">{s.odds}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-black ${textColor}`}>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className={`text-sm font-bold ${mutedColor}`}>Total Odds</span>
                  <span className={`text-xl font-black ${textColor}`}>
                    {selections.reduce((acc, s) => acc * parseFloat(s.odds), 1).toFixed(2)}
                  </span>
                </div>
                <button className="w-full py-4 bg-teal text-black font-black rounded-2xl">PLACE BET</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
