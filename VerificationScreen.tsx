'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/UI';

interface VerificationScreenProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

const VerificationScreen: React.FC<VerificationScreenProps> = ({ onBack, onSuccess }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);

  // Auto-fill fake codes
  useEffect(() => {
    const fakeCode = ['4', '8', '2', '9', '1', '5'];
    let currentIdx = 0;
    
    const interval = setInterval(() => {
      if (currentIdx < 6) {
        setCode(prev => {
          const next = [...prev];
          next[currentIdx] = fakeCode[currentIdx];
          return next;
        });
        currentIdx++;
      } else {
        clearInterval(interval);
        // Auto-verify after a short delay
        setTimeout(() => {
          setIsVerifying(true);
          setTimeout(() => {
            setIsVerifying(false);
            onSuccess?.();
          }, 1500);
        }, 1000);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [onSuccess]);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onSuccess?.();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full bg-bg"
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-5 pt-3 min-h-[54px] shrink-0">
        <button 
          onClick={onBack}
          className="w-9 h-9 rounded-full border-[1.5px] border-border flex items-center justify-center text-muted hover:border-teal hover:text-teal transition-all"
        >
          <ChevronLeft size={16} strokeWidth={2.2} />
        </button>
        <span className="text-[14px] font-bold text-text tracking-widest uppercase">Verification</span>
        <div className="w-9" />
      </div>

      <div className="flex-1 px-8 pt-12 flex flex-col items-center">
        <div className="w-16 h-16 bg-teal/10 rounded-2xl flex items-center justify-center mb-8">
          <div className="w-8 h-8 rounded-full border-2 border-teal border-t-transparent animate-spin" />
        </div>

        <h2 className="text-2xl font-black text-text mb-3 text-center">Check your email</h2>
        <p className="text-sm text-muted text-center mb-10 leading-relaxed">
          We&apos;ve sent a 6-digit verification code to your email address. It will be auto-filled for your convenience.
        </p>

        <div className="flex gap-2 mb-12">
          {code.map((digit, idx) => (
            <div 
              key={idx}
              className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-xl font-black transition-all ${
                digit ? 'border-teal bg-teal/5 text-teal' : 'border-border bg-s1 text-muted'
              }`}
            >
              {digit}
            </div>
          ))}
        </div>

        <Button 
          variant="teal" 
          className="w-full"
          onClick={handleVerify}
          isLoading={isVerifying}
        >
          Verify Account
        </Button>

        <button className="mt-8 text-xs font-bold text-muted uppercase tracking-widest hover:text-teal transition-colors">
          Resend Code in 0:45
        </button>
      </div>
    </motion.div>
  );
};

export default VerificationScreen;
