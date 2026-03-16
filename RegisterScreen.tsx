'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronDown } from 'lucide-react';
import { Button, Input } from '@/components/UI';

interface RegisterScreenProps {
  onBack?: () => void;
  onLogin?: () => void;
  onSuccess?: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onBack, onLogin, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [retypePassword, setRetypePassword] = useState('');
  const [isUsernameEdited, setIsUsernameEdited] = useState(false);

  // Auto-generate username
  React.useEffect(() => {
    if (fullName && !isUsernameEdited) {
      const names = fullName.trim().split(/\s+/);
      // Use the last name as the base
      const lastName = names[names.length - 1].toLowerCase().replace(/[^a-z0-9]/g, '');
      
      let generated = lastName;

      // Add numbers from email if available
      if (email && email.includes('@')) {
        const emailPrefix = email.split('@')[0];
        const numbers = emailPrefix.match(/\d+/g);
        if (numbers) {
          generated += numbers.join('');
        }
      }

      if (generated) {
        setUsername('@' + generated);
      }
    }
  }, [fullName, email, isUsernameEdited]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    
    // If user is deleting, don't auto-format too aggressively
    if (val.length < phone.length) {
      setPhone(val);
      return;
    }

    const digits = val.replace(/\D/g, '');
    
    // Auto-detect and prepend country code (Facebook style)
    if (!val.startsWith('+') && digits.length > 0) {
      if (val.startsWith('0')) {
        // Local format, assume Burundi (+257)
        val = '+257' + val.substring(1);
      } else if (digits.length >= 8) {
        // Heuristics for EAC
        if (digits.startsWith('6') || digits.startsWith('7') || digits.startsWith('2')) {
          // Burundi (+257)
          if (digits.length === 8) val = '+257' + digits;
        } else if (digits.startsWith('257')) {
          val = '+' + digits;
        } else if (digits.startsWith('254') || digits.startsWith('250') || digits.startsWith('255') || digits.startsWith('256')) {
          val = '+' + digits;
        }
      }
    }
    
    setPhone(val);
  };

  const getPasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let strength = 0;
    if (pass.length > 6) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    return strength;
  };

  const strength = getPasswordStrength(password);
  const strengthColors = ['bg-border', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-teal'];
  const strengthColor = strengthColors[strength];

  const handleRegister = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess?.();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-5 pt-3 min-h-[54px] shrink-0">
        <button 
          onClick={onBack}
          className="w-9 h-9 rounded-full border-[1.5px] border-border flex items-center justify-center text-muted hover:border-teal hover:text-teal hover:bg-teal/5 transition-all active:scale-92"
        >
          <ChevronLeft size={16} strokeWidth={2.2} />
        </button>
        
        <div className="w-[34px] h-[34px] relative">
          <Image 
            src="/logo.png" 
            alt="TakeTalon Logo" 
            fill 
            className="object-contain" 
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="w-9" />
      </div>

      {/* SCROLL CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-[22px] pb-9 pt-8">
        {/* FORM GRID */}
        <div className="space-y-[14px]">
          <div className="grid grid-cols-2 gap-3">
            <Input 
              label="Full Name" 
              placeholder="First Last" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <Input 
              label="Username" 
              placeholder="@username" 
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setIsUsernameEdited(true);
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input 
              label="Email" 
              placeholder="you@email.com" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input 
              label="Phone" 
              placeholder="phone number" 
              type="tel" 
              value={phone}
              onChange={handlePhoneChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-[7px]">
              <label className="block font-sans text-[10px] font-bold text-muted tracking-[0.12em] uppercase ml-1">
                Gender
              </label>
              <div className="relative">
                <select className="w-full h-[48px] bg-s1 border-[1.5px] border-border rounded-[14px] px-4 font-sans text-[14px] text-text appearance-none cursor-pointer focus:outline-none focus:border-teal transition-all">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>
            <Input label="Birthdate" placeholder="DD/MM/YYYY" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input 
              label="Password" 
              placeholder="••••••••" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Input 
              label="Retype Password" 
              placeholder="••••••••" 
              type="password" 
              value={retypePassword}
              onChange={(e) => setRetypePassword(e.target.value)}
            />
          </div>

          {/* Strength Indicator */}
          <div className="h-1 w-full bg-border rounded-full overflow-hidden -mt-1">
            <motion.div 
              className={`h-full ${strengthColor}`}
              initial={{ width: 0 }}
              animate={{ width: `${(strength / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <div className="hint-box bg-orange/10 border border-orange/20 rounded-xl p-3 mb-4">
            <p className="text-[11px] font-bold text-orange2 mb-1">Age Verification</p>
            <p className="text-[11px] text-muted leading-relaxed">
              By continuing, you confirm that you are at least 18 years old.
            </p>
          </div>

          <Button 
            variant="violet" 
            className="mt-2"
            onClick={handleRegister}
            isLoading={isLoading}
          >
            Create Account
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
          Already have an account? <button onClick={onLogin} className="text-teal font-bold hover:opacity-80">Log In</button>
        </div>
      </div>
    </motion.div>
  );
};

export default RegisterScreen;
