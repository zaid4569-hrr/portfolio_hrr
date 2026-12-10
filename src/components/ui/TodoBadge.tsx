import React from 'react';

interface TodoBadgeProps {
  value?: string;
  field?: string;
  label?: string;
  className?: string;
}

export const isPlaceholder = (value?: string): boolean =>
  !value || value === 'TODO' || value.startsWith('TODO_');

export const TodoBadge: React.FC<TodoBadgeProps> = ({
  value,
  label = 'Coming Soon',
  className = ''
}) => {
  if (!isPlaceholder(value)) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono font-medium text-slate-400 bg-slate-900/70 border border-white/10 rounded-full ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
      {label}
    </span>
  );
};
