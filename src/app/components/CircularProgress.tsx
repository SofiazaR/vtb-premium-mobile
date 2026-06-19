import { motion } from "motion/react";

interface CircularProgressProps {
  label: string;
  used: number;
  total: number;
  icon: string;
}

export function CircularProgress({ label, used, total, icon }: CircularProgressProps) {
  const percentage = (used / total) * 100;
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="flex flex-col items-center rounded-2xl p-4 min-w-[100px] flex-shrink-0 border"
      style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}
    >
      <div className="relative mb-3 flex items-center justify-center">
        <svg className="w-16 h-16 transform -rotate-90">
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="var(--t-border-hi)"
            strokeWidth="4"
            fill="transparent"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            cx="32"
            cy="32"
            r={radius}
            stroke="#0077FF"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-lg">{icon}</span>
      </div>
      <p className="text-xs mb-1" style={{ color: "var(--t-muted)" }}>{label}</p>
      <p className="text-sm font-semibold" style={{ color: "var(--t-text)" }}>
        {total - used}{" "}
        <span className="font-normal" style={{ color: "var(--t-muted)" }}>из {total}</span>
      </p>
    </div>
  );
}
