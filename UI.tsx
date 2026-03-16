'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'teal' | 'violet' | 'orange' | 'outline';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'teal',
  fullWidth = true,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'h-[52px] px-6 rounded-full font-sans font-extrabold text-[15px] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] letter-spacing-[0.01em]';
  
  const variants = {
    teal: 'bg-linear-to-br from-teal to-[#00A882] text-[#03120F] shadow-[0_8px_28px_rgba(0,212,170,0.28)] hover:shadow-[0_10px_34px_rgba(0,212,170,0.36)]',
    violet: 'bg-linear-to-br from-violet to-[#6D28D9] text-text shadow-[0_8px_28px_rgba(168,85,247,0.28)] hover:shadow-[0_10px_34px_rgba(168,85,247,0.36)]',
    orange: 'bg-linear-to-br from-orange to-orange2 text-[#1A0800] shadow-[0_8px_28px_rgba(255,107,53,0.28)] hover:shadow-[0_10px_34px_rgba(255,107,53,0.36)]',
    outline: 'bg-s1 border-[1.5px] border-border text-text font-semibold hover:border-muted',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
        />
      ) : (
        children
      )}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  rightElement,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full space-y-[7px]">
      {label && (
        <label className="block font-sans text-[10px] font-bold text-muted tracking-[0.12em] uppercase ml-1">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={`
            w-full h-[48px] bg-s1 border-[1.5px] border-border rounded-[14px] px-4 
            font-sans text-[14px] text-text placeholder:text-muted
            focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10
            transition-all duration-200
            ${rightElement ? 'pr-12' : ''}
            ${error ? 'border-red focus:border-red focus:ring-red/10' : ''}
            ${className}
          `}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-teal transition-colors cursor-pointer">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p className="text-red text-[11px] ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};
