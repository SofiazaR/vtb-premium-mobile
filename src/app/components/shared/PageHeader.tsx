import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 pt-6 pb-12">
      <div className="max-w-md mx-auto">
        <h1 className="text-white text-2xl font-bold mb-2">{title}</h1>
        {subtitle && <p className="text-slate-300 text-sm mb-4">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
