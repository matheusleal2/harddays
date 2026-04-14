import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && <label className="text-sm font-medium text-on-surface-variant font-sans">{label}</label>}
        <input
          ref={ref}
          className={`ghost-input w-full ${error ? 'border-error/50 focus:border-error focus:ring-error/20' : ''} ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-error font-sans">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
