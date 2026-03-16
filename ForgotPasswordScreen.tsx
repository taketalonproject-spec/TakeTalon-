'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock } from 'lucide-react';
import { Button, Input } from '@/components/UI';

interface ForgotPasswordScreenProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onBack, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'email' | 'code' | 'password'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSendCodes = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('code');
      // Auto-fill 6 digits as requested
      setCode(['8', '8', '2', '9', '1', '0']);
    }, 1500);
  };

  const handleVerifyCode = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('password');
    }, 1000);
  };

  const handleResetPassword = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess?.();
    }, 1500);
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      {/* TOP BAR (Empty for now to match image layout) */}
      <div className="min-h-[40px] shrink-0" />

      {/* SCROLL CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-[22px] pb-9">
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-[32px] leading-[1.1] text-text mb-3 tracking-tight">
            {step === 'email' ? 'Reset Password' : step === 'code' ? 'Verify Code' : 'New Password'}
          </h1>
          <p className="text-[14px] text-muted leading-[1.55]">
            {step === 'email' 
              ? 'Enter your registered email. We\'ll send you 6-digit verification codes.' 
              : step === 'code'
              ? 'We\'ve sent a 6-digit code to your email. Please enter it below to verify.'
              : 'Create a strong new password for your account.'}
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-[18px]">
          {step === 'email' && (
            <>
              <Input 
                label="REGISTERED EMAIL"
                placeholder="you@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {/* HINT BOX */}
              <div className="bg-[#1A1110] border border-orange/10 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[14px]">📌</span>
                  <span className="text-[12px] font-bold text-orange2 uppercase tracking-wider">Important</span>
                </div>
                <p className="text-[12px] text-muted leading-[1.6]">
                  Your email cannot be changed after registration. Use the same email you signed up with.
                </p>
              </div>

              <Button 
                variant="orange" 
                className="mt-6"
                onClick={handleSendCodes}
                isLoading={isLoading}
              >
                Send Codes
              </Button>
            </>
          )}

          {step === 'code' && (
            <>
              <div className="flex justify-between gap-2 mb-4">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    className="w-12 h-14 bg-s1 border-[1.5px] border-border rounded-xl text-center text-xl font-bold text-text focus:border-teal outline-none transition-all"
                  />
                ))}
              </div>

              <Button 
                variant="orange" 
                className="mt-6"
                onClick={handleVerifyCode}
                isLoading={isLoading}
              >
                Verify Code
              </Button>
            </>
          )}

          {step === 'password' && (
            <>
              <Input 
                label="NEW PASSWORD"
                placeholder="••••••••"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              
              <Input 
                label="CONFIRM PASSWORD"
                placeholder="••••••••"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <Button 
                variant="teal" 
                className="mt-6"
                onClick={handleResetPassword}
                isLoading={isLoading}
              >
                Update Password
              </Button>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="text-center text-[13px] text-muted mt-8">
          Remembered it? <button onClick={onBack} className="text-teal font-bold hover:opacity-80">Back to Sign In</button>
        </div>
      </div>
    </motion.div>
  );
};

export default ForgotPasswordScreen;
