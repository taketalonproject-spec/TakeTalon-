'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  HelpCircle, 
  ChevronRight, 
  BookOpen, 
  MessageSquare, 
  Shield, 
  Zap, 
  Coins,
  ChevronDown,
  ExternalLink
} from 'lucide-react';

interface HelpScreenProps {
  isDarkMode: boolean;
}

const HelpScreen: React.FC<HelpScreenProps> = ({ isDarkMode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const textColor = isDarkMode ? 'text-text' : 'text-gray-900';
  const bgColor = isDarkMode ? 'bg-bg' : 'bg-[#F8F9FA]';
  const cardBg = isDarkMode ? 'bg-white/[0.03]' : 'bg-white';
  const borderColor = isDarkMode ? 'border-border' : 'border-gray-200';
  const mutedColor = isDarkMode ? 'text-muted' : 'text-gray-500';

  const HELP_CATEGORIES = [
    { id: 'getting-started', title: 'Getting Started', icon: <Zap size={18} />, color: 'text-teal' },
    { id: 'wallet-ttc', title: 'Wallet & TTC', icon: <Coins size={18} />, color: 'text-orange' },
    { id: 'security', title: 'Security', icon: <Shield size={18} />, color: 'text-violet' },
    { id: 'community', title: 'Community', icon: <MessageSquare size={18} />, color: 'text-teal' },
  ];

  const FAQS = [
    {
      id: 'q1',
      question: 'What is TTC (TakeTalon Coin)?',
      answer: 'TTC is the native utility token of the TakeTalon ecosystem. It is used for unlocking profiles, participating in deals, and rewarding creators. The value of TTC fluctuates based on platform activity and demand.',
      category: 'wallet-ttc'
    },
    {
      id: 'q2',
      question: 'How do I unlock a profile?',
      answer: 'To unlock a profile, navigate to the user profile and click the "Unlock" button. You will need a sufficient TTC balance. Once unlocked, you can see all their private content and deals.',
      category: 'getting-started'
    },
    {
      id: 'q3',
      question: 'How can I deposit FBU?',
      answer: 'Go to the Wallet section, select "Deposit", choose your preferred payment method (M-Pesa, Lumicash, etc.), enter the amount, and follow the instructions to complete the transaction.',
      category: 'wallet-ttc'
    },
    {
      id: 'q4',
      question: 'Is my data secure on TakeTalon?',
      answer: 'Yes, we use industry-standard encryption and decentralized protocols to ensure your data and assets are protected. We never share your private information with third parties.',
      category: 'security'
    },
    {
      id: 'q5',
      question: 'What are Unlocking, Unlockers, and Mutuel?',
      answer: 'Unlocking refers to the users you have granted access to so they can view your posts and services. Unlockers are people who have granted you access to view their posts and overall services. Mutuel (matched) are people who have mutually unlocked each other through an "unlock back" action, allowing both parties to see each other\'s posts and services.',
      category: 'getting-started'
    }
  ];

  const filteredFaqs = FAQS.filter(f => 
    f.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`flex-1 overflow-y-auto no-scrollbar pb-24 ${bgColor}`}>
      {/* Help Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-2xl font-black ${textColor} tracking-tight`}>Help Center</h2>
          <div className={`p-2 rounded-xl ${cardBg} border ${borderColor}`}>
            <HelpCircle size={20} className="text-teal" />
          </div>
        </div>

        {/* Search Bar */}
        <div className={`relative flex items-center ${cardBg} border ${borderColor} rounded-2xl px-4 py-4 shadow-xl shadow-black/5`}>
          <Search size={20} className={mutedColor} />
          <input 
            type="text" 
            placeholder="How can we help you today?" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 bg-transparent border-none outline-none px-4 text-[15px] ${textColor} placeholder:${mutedColor}`}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mb-8">
        <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] ${mutedColor} mb-4`}>Browse Categories</h3>
        <div className="grid grid-cols-2 gap-3">
          {HELP_CATEGORIES.map((cat) => (
            <button 
              key={cat.id}
              className={`p-4 ${cardBg} border ${borderColor} rounded-2xl flex flex-col items-start gap-3 hover:border-teal/50 transition-all group`}
            >
              <div className={`p-2 rounded-xl bg-white/5 ${cat.color} group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className={`text-sm font-bold ${textColor}`}>{cat.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="px-6">
        <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] ${mutedColor} mb-4`}>Frequently Asked Questions</h3>
        <div className="space-y-3">
          {filteredFaqs.map((faq) => (
            <div 
              key={faq.id}
              className={`${cardBg} border ${borderColor} rounded-2xl overflow-hidden transition-all`}
            >
              <button 
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                className="w-full px-5 py-4 flex items-center justify-between text-left"
              >
                <span className={`text-[14px] font-bold ${textColor}`}>{faq.question}</span>
                <motion.div
                  animate={{ rotate: expandedId === faq.id ? 180 : 0 }}
                  className={mutedColor}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              <AnimatePresence>
                {expandedId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5"
                  >
                    <p className={`text-[13px] ${mutedColor} leading-relaxed`}>
                      {faq.answer}
                    </p>
                    <button className="mt-4 flex items-center gap-2 text-[11px] font-black text-teal uppercase tracking-widest">
                      Learn More <ExternalLink size={12} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="px-6 mt-10">
        <div className="relative overflow-hidden rounded-[24px] p-6 bg-linear-to-br from-violet/20 to-teal/20 border border-white/10">
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
              <MessageSquare size={24} className="text-white" />
            </div>
            <h4 className={`text-lg font-black ${textColor} mb-2`}>Still need help?</h4>
            <p className={`text-[13px] ${mutedColor} mb-6`}>
              Our support team is available 24/7 to assist you with any issues.
            </p>
            <button className="w-full py-3 bg-white text-black rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-white/90 transition-all">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpScreen;
