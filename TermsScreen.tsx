'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Languages, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/UI';

interface TermsScreenProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

const TermsScreen: React.FC<TermsScreenProps> = ({ onBack, onSuccess }) => {
  const [isRead, setIsRead] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 20) {
      setIsRead(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full bg-bg"
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-5 pt-3 min-h-[54px] shrink-0 border-b border-border/30">
        <button 
          onClick={onBack}
          className="w-9 h-9 rounded-full border-[1.5px] border-border flex items-center justify-center text-muted hover:border-teal hover:text-teal transition-all"
        >
          <ChevronLeft size={16} strokeWidth={2.2} />
        </button>
        <span className="text-[12px] font-black text-text tracking-[0.2em] uppercase">Terms of Service</span>
        <button className="w-9 h-9 rounded-full border-[1.5px] border-border flex items-center justify-center text-orange hover:border-orange transition-all">
          <Languages size={18} />
        </button>
      </div>

      {/* SCROLLABLE TERMS */}
      <div 
        className="flex-1 overflow-y-auto no-scrollbar px-6 py-8"
        onScroll={handleScroll}
      >
        <h2 className="text-2xl font-black text-text mb-6">TakeTalon Community Guidelines & Terms</h2>
        
        <div className="space-y-6 text-sm text-muted leading-relaxed">
          <p className="font-bold text-text">Last Updated: March 13, 2026</p>
          
          <section>
            <h3 className="text-lg font-bold text-teal mb-2">1. Introduction</h3>
            <p>
              Welcome to TakeTalon. By accessing or using our platform, you agree to be bound by these terms. TakeTalon is a SocialFi platform designed to empower creators and users through a value-based social economy.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">2. User Conduct</h3>
            <p>
              Users are expected to maintain a respectful and constructive environment. Harassment, hate speech, and illegal activities are strictly prohibited. We reserve the right to suspend accounts that violate these principles.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">3. The Social Economy</h3>
            <p>
              TakeTalon utilizes a unique &quot;Unlock&quot; mechanic. Interactions have real value, and creators can monetize their influence. You understand that digital assets and interactions on the platform may carry financial implications.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">4. Privacy & Data</h3>
            <p>
              Your privacy is paramount. We collect minimal data necessary for platform functionality. By using TakeTalon, you consent to our data processing practices as outlined in our Privacy Policy.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">5. Intellectual Property</h3>
            <p>
              You retain ownership of the content you post. However, by posting on TakeTalon, you grant us a non-exclusive, worldwide license to host and display your content.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">6. Limitation of Liability</h3>
            <p>
              TakeTalon is provided &quot;as is&quot;. We are not liable for any financial losses or damages resulting from your use of the platform or interactions with other users.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">7. Account Security</h3>
            <p>
              You are responsible for maintaining the security of your account and verification codes. Do not share your credentials with anyone.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">8. Termination</h3>
            <p>
              We may terminate or suspend your access to TakeTalon at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users of the platform.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">9. Governing Law</h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which TakeTalon operates, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-teal mb-2">10. Changes to Terms</h3>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <div className="pt-8 pb-4 border-t border-border/30">
            <div className="flex items-center gap-3 p-4 bg-teal/5 rounded-2xl border border-teal/20">
              <CheckCircle2 size={20} className={isRead ? 'text-teal' : 'text-muted'} />
              <p className="text-xs font-medium">
                {isRead ? 'You have read all the terms.' : 'Please scroll to the bottom to confirm you have read the terms.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER ACTION */}
      <div className="p-6 border-t border-border/30 bg-bg/80 backdrop-blur-md">
        <Button 
          variant="teal" 
          className="w-full"
          disabled={!isRead}
          onClick={onSuccess}
        >
          Confirm & Continue
        </Button>
      </div>
    </motion.div>
  );
};

export default TermsScreen;
