import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'elevated' | 'premium';
}

export function Card({ children, className = '', onClick, variant = 'default' }: CardProps) {
  const baseStyles = 'bg-white rounded-xl p-5';
  const variantStyles = {
    default: 'shadow-sm',
    elevated: 'shadow-lg',
    premium: 'shadow-lg bg-gradient-to-br from-slate-800 to-slate-900 text-white',
  };
  const hoverStyles = onClick ? 'cursor-pointer hover:shadow-xl transition-shadow' : '';

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
