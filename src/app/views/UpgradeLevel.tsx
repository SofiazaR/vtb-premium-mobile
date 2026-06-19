import { ChevronLeft, ChevronRight, CreditCard, Plane, Sparkles, Trophy } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { formatMillion, formatRub, premiumLevels, usePremiumState } from "../context/PremiumStateContext";

function LevelPill({ title, active }: { title: string; active: boolean }) {
  return (
    <div
      className="flex-shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
      style={{
        backgroundColor: active ? "#4A90D9" : "var(--t-surface)",
        color: active ? "#fff" : "var(--t-muted)",
        border: `1px solid ${active ? "#4A90D9" : "var(--t-border-hi)"}`,
      }}
    >
      {title}
    </div>
  );
}

export function UpgradeLevel() {
  const navigate = useNavigate();
  const { balance, setBalance, level, nextLevel, progressPercent, amountToNext } = usePremiumState();
  const target = nextLevel ?? level;

  return (
    <div className="flex min-h-full flex-col gap-5 px-3 pb-8 pt-4" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="flex h-6 items-center justify-between">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full" style={{ color: "var(--t-text)" }}>
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>Перейти уровнем выше</h1>
        <div className="w-6" />
      </header>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--t-overlay)" }}>
            <Plane size={23} className="text-[#4A90D9]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold leading-tight" style={{ color: "var(--t-text)" }}>
              Бесплатные проходы закончились
            </p>
            <p className="mt-1 text-sm leading-snug" style={{ color: "var(--t-muted)" }}>
              На текущем уровне лимит бизнес-залов на месяц уже использован. Прайм+ откроет повышенный лимит или безлимит при активных условиях.
            </p>
          </div>
        </div>
      </section>

      <section className="-mr-3 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 pr-3">
          {premiumLevels.map((item) => (
            <LevelPill key={item.id} title={item.title} active={item.id === level.id} />
          ))}
        </div>
      </section>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--t-surface-2)" }}>
            <Trophy size={22} className="text-[#4A90D9]" />
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>Текущий уровень</p>
            <p className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>{level.title}</p>
          </div>
        </div>

        <label className="mt-5 block text-xs font-semibold" style={{ color: "var(--t-muted)" }}>
          Баланс на счетах и вкладах
        </label>
        <input
          value={balance}
          onChange={(event) => setBalance(Number(event.target.value))}
          inputMode="numeric"
          className="mt-2 h-12 w-full rounded-2xl border px-4 text-xl font-bold outline-none"
          style={{
            backgroundColor: "var(--t-bg)",
            borderColor: "var(--t-border-hi)",
            color: "var(--t-text)",
          }}
        />

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-bold" style={{ color: "var(--t-text)" }}>{formatMillion(balance)}</span>
          <span style={{ color: "var(--t-muted)" }}>
            {nextLevel ? `из ${formatMillion(nextLevel.threshold)}` : "максимальный уровень"}
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "var(--t-track)" }}>
          <div className="h-full rounded-full bg-gradient-to-r from-[#4A90D9] to-transparent" style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="mt-3 text-xs leading-[14px]" style={{ color: "var(--t-muted)" }}>
          {nextLevel ? `До ${target.title} осталось ${formatRub(amountToNext)}` : "Вы уже на максимальном уровне обслуживания"}
        </p>
      </section>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <p className="text-base font-bold" style={{ color: "var(--t-text)" }}>
          Что изменится на {target.title}
        </p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--t-muted)" }}>Бизнес-залы</span>
            <span className="text-sm font-bold" style={{ color: "var(--t-text)" }}>{target.loungeLimit}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--t-muted)" }}>Рестораны</span>
            <span className="text-sm font-bold" style={{ color: "var(--t-text)" }}>{target.restaurantLimit}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--t-muted)" }}>Медицина</span>
            <span className="text-sm font-bold" style={{ color: "var(--t-text)" }}>{target.health}</span>
          </div>
        </div>
      </section>

      <Link
        to="/upgrade/top-up"
        className="mt-auto flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#4A90D9] text-base font-semibold text-white"
      >
        <CreditCard size={20} />
        Пополнить с карты другого банка
        <ChevronRight size={18} />
      </Link>

      <Link to="/upgrade/new-level" className="flex items-center justify-center gap-2 text-sm font-semibold text-[#4A90D9]">
        <Sparkles size={16} />
        Показать экран нового уровня
      </Link>
    </div>
  );
}
