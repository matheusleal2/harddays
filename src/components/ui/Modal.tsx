import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/40 backdrop-blur-sm">
      <div className="bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant/15 shadow-ambient rounded-3xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface">
          <X size={20} />
        </button>
        <h2 className="text-2xl font-display font-bold text-primary mb-6">{title}</h2>
        {children}
      </div>
    </div>
  );
}
