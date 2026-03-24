import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  className?: string;
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ label, title, className = "", light = false }) => {
  return (
    <div className={`mb-12 ${className}`}>
      <span className={`text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block ${light ? 'text-secondary' : 'text-accent'}`}>
        {label}
      </span>
      <h2 className={`text-4xl md:text-5xl font-serif leading-tight ${light ? 'text-surface' : 'text-ink'}`}>
        {title}
      </h2>
    </div>
  );
};
