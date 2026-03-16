'use client';

import React, { useState } from 'react';
import { ChevronLeft, Smartphone, ChevronRight, CheckCircle2, Copy, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

interface WithdrawViewProps {
  isDarkMode: boolean;
  onBack: () => void;
}

const PAYMENT_METHODS = [
  { id: 'lumicash', name: 'Lumicash', logo: 'https://lumitel.bi/images/logo_lumicash.png', color: 'bg-[#FFD700]' },
  { id: 'ecocash', name: 'Ecocash', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/EcoCash_Logo.png/1200px-EcoCash_Logo.png', color: 'bg-white' },
  { id: 'mpesa', name: 'M-Pesa', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_logo-01.svg/1200px-M-PESA_logo-01.svg.png', color: 'bg-white' },
];

export default function WithdrawView({ isDarkMode, onBack }: WithdrawViewProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const textColor = isDarkMode ? 'text-text' : 'text-gray-900';
  const bgColor = isDarkMode ? 'bg-bg' : 'bg-[#F8F9FA]';
  const cardBg = isDarkMode ? 'bg-white/[0.03]' : 'bg-white';
  const borderColor = isDarkMode ? 'border-border' : 'border-gray-200';
  const mutedColor = isDarkMode ? 'text-muted' : 'text-gray-500';

  const handleBack = () => {
    if (selectedMethod) {
      setSelectedMethod(null);
    } else {
      onBack();
    }
  };

  const renderMethodList = () => (
    <div className="px-6 py-8 animate-in fade-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className={`p-2 rounded-full ${cardBg} border ${borderColor}`}>
          <ChevronLeft size={20} className={textColor} />
        </button>
        <h3 className={`text-2xl font-black ${textColor} tracking-tight`}>Withdraw</h3>
      </div>

      <div className={`p-6 rounded-3xl ${cardBg} border ${borderColor} mb-8`}>
        <div className="w-12 h-12 bg-violet/10 rounded-2xl flex items-center justify-center mb-4">
          <ArrowUpRight size={24} className="text-violet" />
        </div>
        <h4 className={`text-lg font-black ${textColor} mb-2`}>Cash Out</h4>
        <p className={`text-sm ${mutedColor} leading-relaxed`}>
          Withdraw your earnings directly to your mobile money account.
        </p>
      </div>

      <div className="space-y-3">
        <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${mutedColor} mb-2 px-2`}>Select Payout Method</p>
        {PAYMENT_METHODS.map(method => (
          <button 
            key={method.id} 
            onClick={() => setSelectedMethod(method.id)}
            className={`w-full p-5 rounded-2xl ${cardBg} border ${borderColor} flex items-center justify-between group hover:border-violet/50 transition-all active:scale-[0.98]`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 relative rounded-xl overflow-hidden ${method.color} p-2 border ${borderColor}`}>
                <Image src={method.logo} alt={method.name} fill className="object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="text-left">
                <span className={`block font-black ${textColor}`}>{method.name}</span>
                <span className={`text-[10px] ${mutedColor} font-bold uppercase`}>24h Payout</span>
              </div>
            </div>
            <ChevronRight size={18} className={mutedColor} />
          </button>
        ))}
      </div>
    </div>
  );

  const renderWithdrawForm = () => (
    <div className="px-6 py-8 animate-in fade-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={handleBack} className={`p-2 rounded-full ${cardBg} border ${borderColor}`}>
          <ChevronLeft size={20} className={textColor} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 relative rounded-lg overflow-hidden bg-white p-1">
            <Image 
              src={PAYMENT_METHODS.find(m => m.id === selectedMethod)?.logo || ''} 
              alt="Method" 
              fill 
              className="object-contain" 
            />
          </div>
          <h3 className={`text-xl font-black ${textColor}`}>Withdraw to {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}</h3>
        </div>
      </div>

      <div className="space-y-6">
        <div className={`p-6 rounded-3xl ${cardBg} border ${borderColor}`}>
          <label className={`block text-[10px] font-black uppercase tracking-widest ${mutedColor} mb-4`}>Amount to Withdraw</label>
          <div className={`flex items-center gap-3 p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${borderColor} mb-2`}>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00" 
              className={`bg-transparent border-none outline-none flex-1 font-black text-2xl ${textColor}`} 
            />
            <span className="font-black text-violet">FBu</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] ${mutedColor} font-bold`}>Available: 12,000 FBu</p>
            <button onClick={() => setAmount('12000')} className="text-[10px] font-black text-violet uppercase tracking-widest">Withdraw Max</button>
          </div>
        </div>

        <div className={`p-6 rounded-3xl ${cardBg} border ${borderColor}`}>
          <label className={`block text-[10px] font-black uppercase tracking-widest ${mutedColor} mb-4`}>Phone Number</label>
          <div className={`flex items-center gap-3 p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${borderColor}`}>
            <Smartphone size={20} className={mutedColor} />
            <input 
              type="tel" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter phone number" 
              className={`bg-transparent border-none outline-none flex-1 font-bold ${textColor}`} 
            />
          </div>
        </div>

        <button 
          disabled={!amount || !phoneNumber}
          className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg transition-all active:scale-95 ${
            amount && phoneNumber ? 'bg-violet text-white shadow-violet/20' : 'bg-white/5 text-muted cursor-not-allowed'
          }`}
        >
          Confirm Withdrawal
        </button>
      </div>
    </div>
  );

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-24 ${bgColor}`}>
      {!selectedMethod ? renderMethodList() : renderWithdrawForm()}
    </div>
  );
}
