interface ProgressBarProps {
  value: number;
  max: number;
  color?: 'blue' | 'amber' | 'green';
  label?: string;
  valueLabel?: string;
}

export function ProgressBar({ value, max, color = 'blue', label, valueLabel }: ProgressBarProps) {
  const percentage = (value / max) * 100;
  const colorClasses = {
    blue: 'bg-blue-600',
    amber: 'bg-amber-500',
    green: 'bg-emerald-600',
  };

  return (
    <div>
      {(label || valueLabel) && (
        <div className="flex justify-between mb-2">
          {label && <span className="text-sm text-gray-700">{label}</span>}
          {valueLabel && <span className="text-sm font-medium text-gray-900">{valueLabel}</span>}
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${colorClasses[color]} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
