import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type PremiumLevelId = "base" | "classic" | "privilege" | "prime";

export interface PremiumLevel {
  id: PremiumLevelId;
  title: string;
  subtitle: string;
  threshold: number;
  loungeLimit: string;
  restaurantLimit: string;
  taxiLimit: string;
  insurance: string;
  health: string;
}

export const premiumLevels: PremiumLevel[] = [
  {
    id: "base",
    title: "Базовый",
    subtitle: "условия пакета не выполнены",
    threshold: 0,
    loungeLimit: "0/мес",
    restaurantLimit: "нет",
    taxiLimit: "нет",
    insurance: "нет",
    health: "нет",
  },
  {
    id: "classic",
    title: "Классик",
    subtitle: "активы от 2,5 млн ₽",
    threshold: 2_500_000,
    loungeLimit: "2/мес",
    restaurantLimit: "до 12/год",
    taxiLimit: "до 12/год",
    insurance: "100 тыс $",
    health: "нет",
  },
  {
    id: "privilege",
    title: "Привилегия",
    subtitle: "активы от 10 млн ₽",
    threshold: 10_000_000,
    loungeLimit: "8/мес",
    restaurantLimit: "до 30/год",
    taxiLimit: "до 30/год",
    insurance: "100 тыс $",
    health: "Доктис",
  },
  {
    id: "prime",
    title: "Прайм+",
    subtitle: "активы от 15 млн ₽",
    threshold: 15_000_000,
    loungeLimit: "безлимит",
    restaurantLimit: "до 25/мес",
    taxiLimit: "нет",
    insurance: "500 тыс $",
    health: "Доктис + Фитмост",
  },
];

interface PremiumState {
  balance: number;
  setBalance: (value: number) => void;
  level: PremiumLevel;
  nextLevel: PremiumLevel | null;
  progressPercent: number;
  amountToNext: number;
}

const PremiumStateContext = createContext<PremiumState | null>(null);
const STORAGE_KEY = "vtb-premium-balance";

function getInitialBalance() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isFinite(saved) && saved >= 0 ? saved : 10_000_000;
}

function getLevel(balance: number) {
  return [...premiumLevels].reverse().find((level) => balance >= level.threshold) ?? premiumLevels[0];
}

function getNextLevel(balance: number) {
  return premiumLevels.find((level) => balance < level.threshold) ?? null;
}

export function formatRub(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.max(0, Math.round(value))) + " ₽";
}

export function formatMillion(value: number) {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1).replace(".", ",")} млн ₽`;
  }
  return formatRub(value);
}

export function PremiumStateProvider({ children }: { children: ReactNode }) {
  const [balance, setBalanceState] = useState(getInitialBalance);

  const setBalance = (value: number) => {
    const normalized = Math.max(0, Math.round(value || 0));
    setBalanceState(normalized);
    localStorage.setItem(STORAGE_KEY, String(normalized));
  };

  const state = useMemo<PremiumState>(() => {
    const level = getLevel(balance);
    const nextLevel = getNextLevel(balance);
    const previousThreshold = level.threshold;
    const target = nextLevel?.threshold ?? level.threshold;
    const span = Math.max(1, target - previousThreshold);
    const progressPercent = nextLevel ? Math.min(100, Math.round(((balance - previousThreshold) / span) * 100)) : 100;

    return {
      balance,
      setBalance,
      level,
      nextLevel,
      progressPercent,
      amountToNext: nextLevel ? nextLevel.threshold - balance : 0,
    };
  }, [balance]);

  return <PremiumStateContext.Provider value={state}>{children}</PremiumStateContext.Provider>;
}

export function usePremiumState() {
  const context = useContext(PremiumStateContext);
  if (!context) {
    throw new Error("usePremiumState must be used inside PremiumStateProvider");
  }
  return context;
}
