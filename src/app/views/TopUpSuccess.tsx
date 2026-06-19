import { Check, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { formatRub, usePremiumState } from "../context/PremiumStateContext";

export function TopUpSuccess() {
  const { balance, level } = usePremiumState();

  return (
    <div className="flex min-h-full flex-col items-center px-3 pb-8 pt-16 text-center" style={{ backgroundColor: "var(--t-bg)" }}>
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#34C759] text-white">
        <Check size={52} strokeWidth={2.6} />
      </div>

      <h1 className="mt-8 text-3xl font-bold leading-tight" style={{ color: "var(--t-text)" }}>
        Баланс пополнен
      </h1>
      <p className="mt-3 text-base leading-snug" style={{ color: "var(--t-muted)" }}>
        Теперь на счетах и вкладах {formatRub(balance)}.
      </p>

      <section
        className="mt-8 w-full rounded-2xl border p-5 text-left"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <p className="text-xs" style={{ color: "var(--t-muted)" }}>Текущий уровень</p>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold leading-7" style={{ color: "var(--t-text)" }}>{level.title}</p>
            <p className="mt-1 text-sm" style={{ color: "var(--t-muted)" }}>{level.subtitle}</p>
          </div>
          <Sparkles size={28} className="text-[#4A90D9]" />
        </div>
      </section>

      <Link
        to="/upgrade/new-level"
        className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#4A90D9] text-base font-semibold text-white"
      >
        Показать новый уровень
        <ChevronRight size={18} />
      </Link>
    </div>
  );
}
