import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-full font-semibold transition-all duration-200 disabled:opacity-50 inline-flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-primary-container text-white hover:opacity-90 shadow-[0_4px_14px_0_rgba(151,67,98,0.39)]',
    secondary: 'bg-surface-bright/80 backdrop-blur-md border border-outline-variant/15 text-on-surface hover:bg-surface-bright',
    tertiary: 'text-primary hover:bg-primary/5',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
