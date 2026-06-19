import {
  Bell,
  Car,
  ChevronRight,
  Clock,
  Plane,
  ShieldCheck,
  Stethoscope,
  Trophy,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router";
import { formatRub, usePremiumState } from "../context/PremiumStateContext";
import managerPhoto from "../assets/manager.png";

const savings = [2, 3, 1.5, 4, 2.5, 3, 2, 5, 3.5, 4.5, 6, 8.2];

function QuickCard({
  to,
  icon: Icon,
  title,
  subtitle,
}: {
  to: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
}) {
  return (
    <Link
      to={to}
      className="rounded-2xl p-4 text-left"
      style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: "var(--t-surface-2)" }}>
          <Icon size={18} color="#4A90D9" />
        </div>
        <ChevronRight size={16} color="var(--t-muted)" />
      </div>
      <p className="mt-2 text-sm font-semibold" style={{ color: "var(--t-text)" }}>
        {title}
      </p>
      <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-muted)" }}>
        {subtitle}
      </p>
    </Link>
  );
}

function LimitButton({
  to,
  icon: Icon,
  label,
  value,
  color,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Link
      to={to}
      className="flex flex-col items-start gap-2 rounded-2xl p-3 text-left"
      style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
    >
      <Icon size={22} color="#4A90D9" />
      <div>
        <p className="text-xs" style={{ color: "var(--t-muted)" }}>{label}</p>
        <p className="text-sm font-bold" style={{ color }}>{value}</p>
      </div>
    </Link>
  );
}

export function Dashboard() {
  const { level, nextLevel, progressPercent, amountToNext } = usePremiumState();
  const hasUnlimitedLounges = level.id === "prime";

  return (
    <div className="flex min-h-full flex-col overflow-y-auto" style={{ background: "var(--t-bg)" }}>
      <header className="px-5 pb-4 pt-10" style={{ background: "var(--t-surface)" }}>
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-semibold leading-7" style={{ color: "var(--t-text)" }}>
            Доброе утро, Александр
          </h1>
          <button className="relative">
            <Bell size={24} color="var(--t-text)" />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#E84545]" />
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-3 px-3 pb-24 pt-3">
        <Link
          to="/status"
          className="rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "var(--t-surface-2)" }}>
              <Trophy size={20} color="#4A90D9" />
            </div>
            <p className="text-lg font-bold" style={{ color: "var(--t-text)" }}>
              Ваш уровень: {level.title}
            </p>
          </div>

          <div className="mb-2 flex items-center justify-between">
            <p className="text-[13px]" style={{ color: "var(--t-muted)" }}>
              {nextLevel ? `Прогресс до ${nextLevel.title}` : "Максимальный уровень"}
            </p>
            <p className="text-[13px] font-semibold text-[#4A90D9]">{progressPercent}%</p>
          </div>
          <div className="mb-3 h-2 w-full rounded-full" style={{ background: "var(--t-surface-2)" }}>
            <div className="h-2 rounded-full bg-[#4A90D9]" style={{ width: `${progressPercent}%` }} />
          </div>

          <p className="text-[13px]" style={{ color: "var(--t-muted)" }}>
            {nextLevel ? (
              <>
                До следующего уровня <span className="font-semibold text-[#4A90D9]">{formatRub(amountToNext)}</span> на счету
              </>
            ) : (
              "Условия верхнего уровня выполнены"
            )}
          </p>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--t-muted)" }}>
            Пересмотр: 15 июля 2026
          </p>
        </Link>

        <Link
          to="/upgrade"
          className="-mt-1 flex items-center justify-center gap-1.5 rounded-2xl py-3 text-sm font-semibold text-[#4A90D9]"
          style={{ background: "var(--t-surface)" }}
        >
          Изменить баланс и пересчитать уровень
          <ChevronRight size={16} strokeWidth={2.2} />
        </Link>

        <div className="grid grid-cols-2 gap-3">
          <QuickCard
            to="/privileges/lounge"
            icon={Plane}
            title="Собрались в отпуск?"
            subtitle="Бизнес-залы, страховка, отели"
          />
          <QuickCard
            to="/privileges/telemed"
            icon={Stethoscope}
            title="Заболели?"
            subtitle="Доктис 24/7 на связи"
          />
        </div>

        <section>
          <h2 className="mb-2.5 text-lg font-semibold" style={{ color: "var(--t-text)" }}>
            Доступные лимиты
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <LimitButton
              to="/privileges/lounge"
              icon={Plane}
              label="Бизнес-залы"
              value={hasUnlimitedLounges ? "безлимит" : "0 из 8"}
              color={hasUnlimitedLounges ? "#27AE60" : "#E84545"}
            />
            <LimitButton
              to="/privileges/restaurants"
              icon={UtensilsCrossed}
              label="Рестораны"
              value="18 из 30"
              color="#27AE60"
            />
            <LimitButton
              to="/privileges/taxi"
              icon={Car}
              label="Такси"
              value={level.id === "prime" ? "нет" : "29 из 30"}
              color="#E6A817"
            />
          </div>
        </section>

        <Link
          to="/history"
          className="w-full rounded-2xl p-4 text-left"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="mb-1 flex items-center justify-between">
            <p className="text-[15px]" style={{ color: "var(--t-muted)" }}>Моя выгода</p>
            <ChevronRight size={18} color="var(--t-muted)" />
          </div>
          <p className="text-[26px] font-bold leading-8" style={{ color: "var(--t-text)" }}>54 500 ₽</p>
          <p className="mb-3 text-[13px]" style={{ color: "var(--t-muted)" }}>Экономия за 12 месяцев</p>
          <div className="flex h-10 items-end gap-1">
            {savings.map((val, index) => (
              <div
                key={`${val}-${index}`}
                className="flex-1 rounded-sm"
                style={{
                  height: `${(val / 8.2) * 40}px`,
                  background: index === savings.length - 1 ? "#4A90D9" : "var(--t-surface-2)",
                }}
              />
            ))}
          </div>
        </Link>

        <Link
          to="/privileges/insurance"
          className="flex w-full items-center gap-3 rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full" style={{ background: "var(--t-surface-2)" }}>
            <ShieldCheck size={20} color="#4A90D9" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>Страховка в поездках</p>
            <p className="text-[15px] font-semibold" style={{ color: "var(--t-text)" }}>Полис активен</p>
          </div>
          <ChevronRight size={18} color="var(--t-muted)" />
        </Link>

        <Link
          to="/manager"
          className="flex w-full items-center gap-3 rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full" style={{ background: "var(--t-surface-2)" }}>
            <img src={managerPhoto} alt="Андрей" className="h-full w-full object-cover" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>Мой менеджер</p>
            <p className="text-[15px] font-semibold" style={{ color: "var(--t-text)" }}>Андрей</p>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} color="var(--t-muted)" />
            <p className="text-[13px]" style={{ color: "var(--t-muted)" }}>2 мин</p>
          </div>
        </Link>
      </main>
    </div>
  );
}
