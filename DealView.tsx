'use client';

import React, { useState } from 'react';
import { Plus, ChevronLeft, Bell, Star, ShoppingCart, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

import MatchDetailView from './MatchDetailView';

interface Match {
  id: string;
  league: string;
  countryId: string;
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

interface DealViewProps {
  bgColor: string;
  borderColor: string;
  mutedColor: string;
  textColor: string;
  cardBg: string;
  isDarkMode: boolean;
  dealCategory: 'Investing' | 'Betting' | 'Trending' | 'Games';
  setDealCategory: (cat: 'Investing' | 'Betting' | 'Trending' | 'Games') => void;
  selectedCountry: string | null;
  setSelectedCountry: (country: string | null) => void;
  onScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

const MOCK_MATCHES: Match[] = [
  // UK - Premier League
  {
    id: 'uk1',
    league: 'Premier League',
    countryId: 'uk',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    time: '17.03.26 22:00',
    odds: { '1': '1.85', 'X': '3.60', '2': '4.20' }
  },
  {
    id: 'uk2',
    league: 'Premier League',
    countryId: 'uk',
    homeTeam: 'Manchester City',
    awayTeam: 'Liverpool',
    time: '18.03.26 20:00',
    odds: { '1': '1.95', 'X': '3.75', '2': '3.80' }
  },
  // Espagne - LaLiga
  {
    id: 'es1',
    league: 'LaLiga',
    countryId: 'espagne',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    time: '17.03.26 21:00',
    odds: { '1': '2.10', 'X': '3.50', '2': '3.40' }
  },
  {
    id: 'es2',
    league: 'LaLiga',
    countryId: 'espagne',
    homeTeam: 'Atletico Madrid',
    awayTeam: 'Sevilla',
    time: '18.03.26 19:00',
    odds: { '1': '1.75', 'X': '3.40', '2': '5.20' }
  },
  // France - Ligue 1
  {
    id: 'fr1',
    league: 'Ligue 1',
    countryId: 'france',
    homeTeam: 'Paris Saint-Germain',
    awayTeam: 'Marseille',
    time: '17.03.26 20:45',
    odds: { '1': '1.45', 'X': '4.80', '2': '6.50' }
  },
  // Germany - Bundesliga
  {
    id: 'de1',
    league: 'Bundesliga',
    countryId: 'germany',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Borussia Dortmund',
    time: '17.03.26 18:30',
    odds: { '1': '1.60', 'X': '4.20', '2': '5.00' }
  },
  // Champions League (Other)
  {
    id: 'cl1',
    league: 'Champions League',
    countryId: 'other',
    homeTeam: 'Inter Milan',
    awayTeam: 'Benfica',
    time: '19.03.26 21:00',
    odds: { '1': '1.70', 'X': '3.80', '2': '4.90' }
  }
];

export default function DealView({
  bgColor,
  borderColor,
  mutedColor,
  textColor,
  cardBg,
  isDarkMode,
  dealCategory,
  setDealCategory,
  selectedCountry,
  setSelectedCountry,
  onScroll
}: DealViewProps) {
  const [selections, setSelections] = useState<Selection[]>([]);
  const [isSlipOpen, setIsSlipOpen] = useState(false);
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const categories = [
    { id: 'Investing', label: '•Investing' },
    { id: 'Betting', label: '•Betting' },
    { id: 'Trending', label: '•Trending' },
    { id: 'Games', label: '•Games' }
  ];

  const countries = [
    { id: 'espagne', name: 'Espagne', leagues: ['LaLiga', "Supercupe d'Espagne", "Coupe d'Euro"] },
    { id: 'france', name: 'France', leagues: ['Ligue 1', 'Coupe de France'] },
    { id: 'italie', name: 'Italie', leagues: ['Serie A', 'Coppa Italia'] },
    { id: 'germany', name: 'Germany', leagues: ['Bundesliga', 'DFB-Pokal'] },
    { id: 'uk', name: 'UK', leagues: ['Premier League', 'Carabao Cup', 'FA Cup'] },
    { id: 'portugal', name: 'Portugal', leagues: ['Primeira Liga'] },
    { id: 'belgique', name: 'Belgique', leagues: ['Pro League'] },
    { id: 'pays-bas', name: 'Pays-Bas', leagues: ['Eredivisie'] },
    { id: 'turquie', name: 'Turquie', leagues: ['Süper Lig'] }
  ];

  const otherLeagues = ['Champions League', 'Coupe du Monde', 'Mondial des Clubs', 'Amical'];
  const continents = ['Afrique', 'Amerique', 'Europe', 'Asie', 'Australia'];

  const toggleSelection = (matchId: string, type: string, odds: string, label: string) => {
    setSelections(prev => {
      const exists = prev.find(s => s.matchId === matchId && s.type === type);
      if (exists) {
        return prev.filter(s => !(s.matchId === matchId && s.type === type));
      }
      // Remove other selections for the same match if we want only one pick per match
      const filtered = prev.filter(s => s.matchId !== matchId);
      return [...filtered, { matchId, type, odds, label }];
    });
  };

  const renderMatchCard = (match: Match) => {
    const selection = selections.find(s => s.matchId === match.id);

    return (
      <div key={match.id} className={`mb-4 p-4 rounded-3xl ${cardBg} border ${borderColor}`}>
        <div onClick={() => setSelectedMatch(match)} className="cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <span className={`text-[10px] font-bold ${mutedColor} uppercase tracking-tight`}>{match.league}</span>
            <div className="flex gap-2">
              <button className={`p-1.5 rounded-full ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
                <Bell size={14} className={mutedColor} />
              </button>
              <button className={`p-1.5 rounded-full ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
                <Star size={14} className={mutedColor} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex flex-col items-center gap-2 w-1/3">
              <span className={`text-xs font-black text-center ${textColor}`}>{match.homeTeam}</span>
            </div>
            
            <div className="flex flex-col items-center">
              <span className={`text-lg font-black ${mutedColor}`}>VS</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-1/3">
              <span className={`text-xs font-black text-center ${textColor}`}>{match.awayTeam}</span>
            </div>
          </div>

          <div className="text-center mb-4">
            <span className={`text-[10px] font-bold ${mutedColor}`}>{match.time}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(['1', 'X', '2'] as const).map((type) => {
            const isSelected = selection?.type === type;
            const label = type === '1' ? '1' : type === '2' ? 'W2' : 'X';
            return (
              <button
                key={type}
                onClick={() => toggleSelection(match.id, type, match.odds[type], label)}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all relative ${
                  isSelected 
                    ? 'bg-teal border-teal text-black' 
                    : `${borderColor} ${isDarkMode ? 'bg-black/20' : 'bg-white'} ${textColor}`
                }`}
              >
                <span className="text-[10px] font-black opacity-60">{label}</span>
                <span className="text-sm font-black">{match.odds[type]}</span>
                {isSelected && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-teal" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderBetting = () => (
    <div className="flex flex-col">
      {!selectedLeague ? (
        <>
          {!selectedCountry ? (
            <>
              <p className={`px-4 py-3 text-[10px] font-bold ${mutedColor} uppercase tracking-widest`}>Championnat Europe</p>
              <div className="grid grid-cols-2 gap-2 px-4 mb-6">
                {countries.map(c => (
                  <button 
                    key={c.id} 
                    onClick={() => setSelectedCountry(c.id)}
                    className={`${cardBg} border ${borderColor} p-4 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all`}
                  >
                    <div className={`w-10 h-10 rounded-full ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'} flex items-center justify-center text-lg`}>
                      {c.id === 'espagne' && '🇪🇸'}
                      {c.id === 'france' && '🇫🇷'}
                      {c.id === 'italie' && '🇮🇹'}
                      {c.id === 'germany' && '🇩🇪'}
                      {c.id === 'uk' && '🇬🇧'}
                      {c.id === 'portugal' && '🇵🇹'}
                      {c.id === 'belgique' && '🇧🇪'}
                      {c.id === 'pays-bas' && '🇳🇱'}
                      {c.id === 'turquie' && '🇹🇷'}
                    </div>
                    <span className={`text-xs font-bold ${textColor}`}>{c.name}</span>
                  </button>
                ))}
              </div>

              <p className={`px-4 py-3 text-[10px] font-bold ${mutedColor} uppercase tracking-widest`}>Other</p>
              <div className="flex flex-col px-4 gap-2 mb-6">
                {otherLeagues.map(l => (
                  <button 
                    key={l} 
                    onClick={() => setSelectedLeague(l)}
                    className={`flex items-center justify-between p-4 ${cardBg} border ${borderColor} rounded-2xl active:bg-white/5`}
                  >
                    <span className={`text-sm font-medium ${textColor}`}>{l}</span>
                    <Plus size={16} className="text-teal" />
                  </button>
                ))}
              </div>

              <p className={`px-4 py-3 text-[10px] font-bold ${mutedColor} uppercase tracking-widest`}>Continents</p>
              <div className="flex flex-wrap gap-2 px-4 mb-10">
                {continents.map(c => (
                  <button key={c} className={`px-4 py-2 ${cardBg} border ${borderColor} rounded-full text-xs font-medium ${textColor}`}>{c}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="px-4 py-2">
              <button onClick={() => setSelectedCountry(null)} className="flex items-center gap-2 text-teal text-xs font-bold mb-4">
                <ChevronLeft size={16} /> Back to Countries
              </button>
              <h2 className={`text-xl font-black mb-4 flex items-center gap-2 ${textColor}`}>
                {countries.find(c => c.id === selectedCountry)?.name} Leagues
              </h2>
              <div className="flex flex-col gap-2">
                {countries.find(c => c.id === selectedCountry)?.leagues.map(l => (
                  <button 
                    key={l} 
                    onClick={() => setSelectedLeague(l)}
                    className={`flex items-center justify-between p-4 ${cardBg} border ${borderColor} rounded-2xl active:bg-white/5`}
                  >
                    <span className={`text-sm font-medium ${textColor}`}>{l}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-teal/10 text-teal px-2 py-0.5 rounded-full font-bold">Select</span>
                      <Plus size={16} className="text-teal" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="px-4 py-2">
          <button onClick={() => setSelectedLeague(null)} className="flex items-center gap-2 text-teal text-xs font-bold mb-4">
            <ChevronLeft size={16} /> Back to Leagues
          </button>
          <h2 className={`text-xl font-black mb-6 ${textColor}`}>{selectedLeague}</h2>
          
          <div className="space-y-2">
            {MOCK_MATCHES.filter(m => m.league === selectedLeague || (selectedCountry && m.countryId === selectedCountry && m.league === selectedLeague)).map(renderMatchCard)}
            {MOCK_MATCHES.filter(m => m.league === selectedLeague || (selectedCountry && m.countryId === selectedCountry && m.league === selectedLeague)).length === 0 && (
              <div className={`p-10 text-center ${mutedColor} text-xs italic`}>
                No matches scheduled for this league yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const renderInvesting = () => (
    <div className="px-4 py-4 flex flex-col gap-4">
      <div className={`p-5 ${cardBg} border ${borderColor} rounded-2xl`}>
        <h3 className={`text-sm font-bold mb-1 ${textColor}`}>Microfinance Les Champions</h3>
        <p className={`text-xs ${mutedColor} mb-4`}>High yield investment with community backing.</p>
        <button className="w-full py-3 bg-teal text-black font-black rounded-xl text-xs">INVEST NOW</button>
      </div>
      <div className={`p-5 ${cardBg} border ${borderColor} rounded-2xl`}>
        <h3 className={`text-sm font-bold mb-1 ${textColor}`}>Banque Classic BCB</h3>
        <p className={`text-xs ${mutedColor} mb-4`}>Secure traditional banking investment options.</p>
        <button className={`w-full py-3 ${isDarkMode ? 'bg-white/10 text-white' : 'bg-black/10 text-black'} font-black rounded-xl text-xs`}>INVEST NOW</button>
      </div>
    </div>
  );

  const renderTrending = () => (
    <div className="px-4 py-4 flex flex-col gap-4">
      <div className="p-5 bg-linear-to-br from-orange/20 to-orange2/5 border border-orange/30 rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-bold ${textColor}`}>Trending Forex</h3>
          <span className="text-[10px] bg-orange/20 text-orange px-2 py-0.5 rounded-full font-bold">HOT</span>
        </div>
        <p className={`text-xs ${mutedColor} mb-4`}>Copy the top performing forex strategies in real-time.</p>
        <button className="w-full py-3 bg-orange text-black font-black rounded-xl text-xs">VIEW TREND SYSTEM</button>
      </div>
    </div>
  );

  const renderGames = () => (
    <div className="px-4 py-4 flex flex-col gap-4">
      <div className={`p-5 ${cardBg} border ${borderColor} rounded-2xl flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${isDarkMode ? 'bg-violet/20' : 'bg-violet/10'} rounded-xl flex items-center justify-center text-xl`}>🎲</div>
          <div>
            <h3 className={`text-sm font-bold ${textColor}`}>Ludo Master</h3>
            <p className={`text-[10px] ${mutedColor}`}>Classic board game</p>
          </div>
        </div>
        <button className="p-3 bg-violet text-white rounded-xl">
          <Plus size={20} />
        </button>
      </div>
    </div>
  );

  const totalOdds = selections.reduce((acc, s) => acc * parseFloat(s.odds), 1).toFixed(2);

  return (
    <div className={`flex-1 flex flex-col overflow-hidden ${bgColor}`}>
      {/* STICKY CATEGORIES */}
      <div className={`sticky top-0 z-20 ${isDarkMode ? 'bg-[#0A0A0A]/95' : 'bg-white/95'} backdrop-blur-md border-b ${borderColor} shadow-sm`}>
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button 
              key={cat.id} 
              onClick={() => { setDealCategory(cat.id as any); setSelectedCountry(null); setSelectedLeague(null); }}
              className={`px-4 py-2 rounded-full border text-xs font-bold whitespace-nowrap transition-all ${
                dealCategory === cat.id 
                  ? 'border-teal bg-teal/10 text-teal' 
                  : `${borderColor} ${mutedColor}`
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32" onScroll={onScroll}>
        {dealCategory === 'Betting' && renderBetting()}
        {dealCategory === 'Investing' && renderInvesting()}
        {dealCategory === 'Trending' && renderTrending()}
        {dealCategory === 'Games' && renderGames()}
      </div>

      <AnimatePresence>
        {selectedMatch && (
          <MatchDetailView 
            match={selectedMatch}
            onBack={() => setSelectedMatch(null)}
            isDarkMode={isDarkMode}
            textColor={textColor}
            borderColor={borderColor}
            mutedColor={mutedColor}
            bgColor={bgColor}
            cardBg={cardBg}
            selections={selections}
            onToggleSelection={toggleSelection}
          />
        )}
      </AnimatePresence>

      {/* BET SLIP FAB */}
      <AnimatePresence>
        {selections.length > 0 && (
          <motion.button
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 20 }}
            onClick={() => setIsSlipOpen(true)}
            className="fixed bottom-24 right-6 w-16 h-16 bg-teal rounded-full flex items-center justify-center shadow-2xl z-[70] group active:scale-95 transition-all"
          >
            <ShoppingCart size={24} className="text-black" />
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-bg">
              {selections.length}
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* BET SLIP MODAL */}
      <AnimatePresence>
        {isSlipOpen && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSlipOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`relative w-full max-w-lg ${isDarkMode ? 'bg-[#111111]' : 'bg-white'} rounded-t-[40px] overflow-hidden border-t ${borderColor} shadow-2xl flex flex-col max-h-[80vh]`}
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className={`text-xl font-black ${textColor}`}>Betting Slip</h3>
                  <p className={`text-[10px] ${mutedColor} uppercase tracking-widest`}>{selections.length} Selections</p>
                </div>
                <button onClick={() => setIsSlipOpen(false)} className={`p-2 rounded-full ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
                  <X size={20} className={textColor} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {selections.map((s) => {
                  const match = MOCK_MATCHES.find(m => m.id === s.matchId);
                  if (!match) return null;
                  return (
                    <div key={`${s.matchId}-${s.type}`} className={`p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${borderColor} flex items-center justify-between`}>
                      <div>
                        <p className={`text-xs font-black ${textColor}`}>{match.homeTeam} vs {match.awayTeam}</p>
                        <p className={`text-[10px] ${mutedColor} mt-1`}>Pick: <span className="text-teal font-black">{s.label}</span> @ {s.odds}</p>
                      </div>
                      <button 
                        onClick={() => toggleSelection(s.matchId, s.type, s.odds, s.label)}
                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className={`p-6 pb-12 border-t ${borderColor} ${isDarkMode ? 'bg-white/[0.02]' : 'bg-black/[0.01]'}`}>
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-sm font-bold ${mutedColor}`}>Total Odds</span>
                  <span className={`text-2xl font-black ${textColor}`}>{totalOdds}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <button className={`py-4 rounded-2xl border ${borderColor} ${textColor} font-black uppercase tracking-widest text-[11px] hover:bg-white/5 transition-all`}>
                    Achat
                  </button>
                  <button className="py-4 rounded-2xl bg-teal text-black font-black uppercase tracking-widest text-[11px] shadow-lg shadow-teal/20 hover:scale-[1.02] active:scale-95 transition-all">
                    Bet
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
