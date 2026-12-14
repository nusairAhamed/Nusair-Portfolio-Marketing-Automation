import React from 'react';

interface SectionBadgeProps {
  label: string;
  className?: string;
}

export const SectionBadge: React.FC<SectionBadgeProps> = ({ label, className = '' }) => {
  const hasTextColor = /\btext-/.test(className);
  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase ${
        hasTextColor ? '' : 'text-slate-500'
      } ${className}`}
    >
      <span>{label}</span>
    </div>
  );
};
