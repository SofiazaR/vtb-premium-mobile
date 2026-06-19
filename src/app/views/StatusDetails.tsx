import { Check, ChevronLeft, ChevronRight, Circle, Trophy, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { formatMillion, formatRub, usePremiumState } from "../context/PremiumStateContext";

function StatusCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-2xl border p-4 ${className}`}
      style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
    >
      {children}
    </section>
  );
}

export function StatusDetails() {
  const navigate = useNavigate();
  const { balance, level, nextLevel, progressPercent, amountToNext } = usePremiumState();
  const hasPrime = level.id === "prime";

  const preserveConditions = [
    [`Баланс от ${formatMillion(level.threshold)}`, balance >= level.threshold],
    ["Или траты от 125 тыс ₽/мес", false],
    ["Или зарплата от 200 тыс ₽/мес", false],
  ] as const;

  const comparison = [
    ["Бизнес-залы", level.loungeLimit, nextLevel?.loungeLimit ?? "безлимит"],
    ["Рестораны", level.restaurantLimit, nextLevel?.restaurantLimit ?? level.restaurantLimit],
    ["Такси", level.taxiLimit, nextLevel?.taxiLimit ?? level.taxiLimit],
    ["Страховка", level.insurance, nextLevel?.insurance ?? level.insurance],
    ["Медицина", level.health, nextLevel?.health ?? level.health],
  ];

  return (
    <div className="flex min-h-full flex-col gap-5 px-3 pb-8 pt-4" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="flex h-6 items-center justify-between">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full" style={{ color: "var(--t-muted)" }}>
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
          Мой статус
        </h1>
        <div className="w-6" />
      </header>

      <div className="flex flex-col gap-6">
        <StatusCard className="min-h-[89px]">
          <div className="flex items-center gap-[18px]">
            <UserRound size={57} strokeWidth={1.9} style={{ color: "var(--t-text)" }} />
            <p className="text-base font-bold leading-[19px]" style={{ color: "var(--t-text)" }}>
              Александр Петров
            </p>
          </div>
        </StatusCard>

        <StatusCard className="min-h-[74px]">
          <div className="flex items-start gap-3">
            <Trophy size={21} strokeWidth={2} style={{ color: "var(--t-text)" }} />
            <div>
              <p className="text-xl font-bold uppercase leading-6 text-[#4A90D9]">{level.title}</p>
              <p className="mt-1 text-xs leading-[14px]" style={{ color: "var(--t-muted)" }}>
                с 15 марта 2024
              </p>
            </div>
          </div>
        </StatusCard>

        <StatusCard className="min-h-[118px]">
          <p className="text-xs leading-[14px]" style={{ color: "var(--t-text)" }}>
            {nextLevel ? `Прогресс до ${nextLevel.title}` : "Максимальный уровень"}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs leading-[14px]">
            <span className="font-bold" style={{ color: "var(--t-text)" }}>{formatMillion(balance)}</span>
            <span style={{ color: "var(--t-muted)" }}>{nextLevel ? `из ${formatMillion(nextLevel.threshold)}` : "условия выполнены"}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "var(--t-track)" }}>
            <div className="h-full rounded-full bg-gradient-to-r from-[#4A90D9] to-transparent" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="mt-3 text-xs leading-[14px]" style={{ color: "var(--t-muted)" }}>
            {nextLevel ? `Осталось накопить ${formatRub(amountToNext)} до 15 июля` : "Следующий пересмотр подтвердит статус"}
          </p>
          <Link
            to="/upgrade"
            className="mt-4 flex h-10 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-white"
            style={{ backgroundColor: "#4A90D9" }}
          >
            Изменить баланс
            <ChevronRight size={16} strokeWidth={2.4} />
          </Link>
        </StatusCard>

        <section>
          <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
            Условия сохранения уровня:
          </h2>

          <div className="mt-4 flex flex-col gap-[5px]">
            {preserveConditions.map(([label, done]) => (
              <div
                key={label}
                className="flex h-[50px] items-center rounded-2xl border px-4"
                style={{
                  backgroundColor: done ? "var(--t-surface)" : "var(--t-bg)",
                  borderColor: "var(--t-border-hi)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  {done ? (
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#34C759] text-[#34C759]">
                      <Check size={11} strokeWidth={3} />
                    </span>
                  ) : (
                    <Circle size={18} strokeWidth={2.2} style={{ color: "var(--t-muted)" }} />
                  )}
                  <p className="text-xs leading-[14px]" style={{ color: done ? "var(--t-text)" : "var(--t-muted)" }}>
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {!hasPrime ? (
            <Link to="/upgrade" className="mt-3 flex items-center gap-1.5 text-xs leading-[14px] text-[#3694FE]">
              Как ускорить переход?
              <ChevronRight size={14} strokeWidth={2.4} />
            </Link>
          ) : null}
        </section>

        <section>
          <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
            Сравнение привилегий:
          </h2>

          <div
            className="mt-4 rounded-2xl border p-4"
            style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
          >
            <div className="grid grid-cols-[1.1fr_1.1fr_1fr] gap-3">
              <p className="text-base font-bold leading-[19px]" style={{ color: "var(--t-text)" }}>Услуга</p>
              <p className="text-base font-bold uppercase leading-[19px] text-[#4A90D9]">{level.title}</p>
              <p className="text-base font-bold uppercase leading-[19px]" style={{ color: "var(--t-text)" }}>
                {nextLevel?.title ?? "Прайм+"}
              </p>
            </div>

            <div className="mt-[17px] space-y-[19px]">
              {comparison.map(([service, current, next]) => (
                <div key={service} className="grid grid-cols-[1.1fr_1.1fr_1fr] gap-3">
                  <p className="text-sm leading-[17px]" style={{ color: "var(--t-text)" }}>{service}</p>
                  <p className="text-sm leading-[17px] text-[#4A90D9]">{current}</p>
                  <p className="text-sm leading-[17px]" style={{ color: "var(--t-text)" }}>{next}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
