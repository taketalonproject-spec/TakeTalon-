'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { Button, Input } from '@/components/UI';

interface LoginScreenProps {
  onSignUp?: () => void;
  onLoginSuccess?: () => void;
  onForgotPassword?: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSignUp, onLoginSuccess, onForgotPassword }) => {
  const [identifier, setIdentifier] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    
    // If it looks like a phone number (starts with digit or 0)
    const digits = val.replace(/\D/g, '');
    if (digits.length > 0 && !val.includes('@')) {
      // If user is deleting, don't auto-format
      if (val.length < identifier.length) {
        setIdentifier(val);
        return;
      }

      if (!val.startsWith('+')) {
        if (val.startsWith('0')) {
          val = '+257' + val.substring(1);
        } else if (digits.length >= 8) {
          if (digits.startsWith('6') || digits.startsWith('7') || digits.startsWith('2')) {
            if (digits.length === 8) val = '+257' + digits;
          } else if (digits.startsWith('257') || digits.startsWith('254') || digits.startsWith('250')) {
            val = '+' + digits;
          }
        }
      }
    }
    
    setIdentifier(val);
  };

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="flex items-center justify-center px-5 pt-3 min-h-[54px] shrink-0">
        <div className="w-[34px] h-[34px] relative">
          <Image 
            src="/logo.png" 
            alt="TakeTalon Logo" 
            fill 
            className="object-contain" 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* SCROLL CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-[22px] pb-9 pt-8">
        {/* FORM */}
        <div className="space-y-[14px]">
          <Input 
            label="Email or Phone Number"
            placeholder="example@email.com or phone number"
            value={identifier}
            onChange={handleIdentifierChange}
          />

          <Input 
            label="Password"
            placeholder="Enter your password"
            type={showPassword ? 'text' : 'password'}
            rightElement={
              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} strokeWidth={1.8} /> : <Eye size={18} strokeWidth={1.8} />}
              </button>
            }
          />

          <div className="text-right -mt-1 mb-4">
            <button 
              onClick={onForgotPassword}
              className="text-[12px] font-semibold text-teal hover:opacity-75 transition-opacity"
            >
              Forgot password?
            </button>
          </div>

          <Button 
            variant="teal" 
            className="mb-[14px]"
            onClick={handleLogin}
            isLoading={isLoading}
          >
            Sign In
          </Button>
        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-[1px] bg-border" />
          <span className="text-[12px] text-muted font-medium whitespace-nowrap">or continue with</span>
          <div className="flex-1 h-[1px] bg-border" />
        </div>

        {/* GOOGLE BUTTON */}
        <button className="w-full h-[48px] bg-s1 border-[1.5px] border-border rounded-full flex items-center justify-center gap-[11px] text-text font-semibold text-[14px] hover:border-[#5F6368] hover:bg-s2 transition-all active:scale-98 mb-6">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        {/* FOOTER */}
        <div className="text-center text-[13px] text-muted mt-1">
          Don&apos;t have an account? <button onClick={onSignUp} className="text-teal font-bold hover:opacity-80">Sign Up</button>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginScreen;
