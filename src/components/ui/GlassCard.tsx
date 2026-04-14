import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'low';
}

export function GlassCard({ variant = 'default', className = '', children, ...props }: GlassCardProps) {
  // Luminous Sanctuary rule: 'surface-container-lowest' for primary cards to create a "lifted" effect.
  // 'surface-container-low' for large content areas.
  const variants = {
    default: 'bg-surface-container-lowest/80 backdrop-blur-xl border border-outline-variant/15 shadow-ambient',
    low: 'bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/15 shadow-ambient',
  };

  return (
    <div className={`rounded-xl p-6 ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}
