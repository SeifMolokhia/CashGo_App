import React from 'react';
import { MaterialIcon } from './MaterialIcon';

interface ToastProps {
  message: string | null;
  icon?: string;
}

export const Toast: React.FC<ToastProps> = ({ message, icon = 'check_circle' }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-[70] bg-inverse-surface text-inverse-on-surface px-4 py-2.5 rounded-full font-body-sm text-body-sm shadow-lg flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
        message ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
      }`}
    >
      <MaterialIcon name={icon} className="text-[18px] text-inverse-primary" />
      <span>{message}</span>
    </div>
  );
};
