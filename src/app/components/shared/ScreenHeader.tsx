import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router";

interface ScreenHeaderProps {
  title: string;
  /** Optional control rendered on the right side (e.g. a filter button). Defaults to a spacer that keeps the title centered. */
  right?: ReactNode;
  /** Custom back handler. Defaults to navigating one step back in history. */
  onBack?: () => void;
}

/**
 * Unified top bar for all secondary screens: a plain back chevron on the left,
 * a centered title, and an optional right-side control. Matches the "Мой статус" reference.
 */
export function ScreenHeader({ title, right, onBack }: ScreenHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="flex h-6 items-center justify-between">
      <button
        type="button"
        onClick={onBack ?? (() => navigate(-1))}
        className="-ml-1 rounded-full"
        style={{ color: "var(--t-text)" }}
        aria-label="Назад"
      >
        <ChevronLeft size={24} strokeWidth={2.4} />
      </button>
      <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
        {title}
      </h1>
      {right ?? <div className="w-6" />}
    </header>
  );
}
