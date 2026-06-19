import {
  Bell,
  Car,
  ChevronRight,
  Circle,
  Headphones,
  Plane,
  ShieldCheck,
  Stethoscope,
  Trophy,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router";
import { formatRub, usePremiumState } from "../context/PremiumStateContext";

const monthlyCashback = [4, 6, 3, 8, 5, 7, 4, 9, 12, 10, 15, 23];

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
      className="flex min-h-[138px] flex-col justify-between rounded-2xl p-4"
      style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3FF]">
          <Icon size={20} color="#4A90D9" />
        </div>
        <ChevronRight size={18} color="#8A9BB8" />
      </div>
      <div>
        <p className="text-[15px] font-bold leading-[18px]" style={{ color: "var(--t-text)" }}>{title}</p>
        <p className="mt-1 text-xs leading-[15px]" style={{ color: "var(--t-muted)" }}>{subtitle}</p>
      </div>
    </Link>
  );
}

function LimitCard({
  icon: Icon,
  title,
  value,
  color,
  to,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  color: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="flex min-h-[84px] flex-1 flex-col justify-between rounded-2xl p-3"
      style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
    >
      <Icon size={22} color="#4A90D9" />
      <div>
        <p className="text-[11px] leading-[13px]" style={{ color: "var(--t-muted)" }}>{title}</p>
        <p className="mt-1 text-xs font-bold leading-[14px]" style={{ color }}>{value}</p>
      </div>
    </Link>
  );
}

export function Dashboard() {
  const { level, nextLevel, progressPercent, amountToNext } = usePremiumState();
  const hasUnlimitedLounges = level.id === "prime";

  const loungeLimitValue =
    level.id === "base" ? "0/мес" : hasUnlimitedLounges ? "безлимит" : level.id === "classic" ? "0 из 2" : "0 из 8";
  const loungeLimitColor = level.id === "base" ? "var(--t-muted)" : hasUnlimitedLounges ? "#12A150" : "#E52B35";
  const restaurantLimitValue = level.id === "base" ? "нет" : level.id === "classic" ? "0 из 12" : level.id === "prime" ? "18 из 25" : "18 из 30";
  const restaurantLimitColor = level.id === "base" ? "var(--t-muted)" : "#12A150";
  const taxiLimitValue = level.id === "base" || level.id === "prime" ? "нет" : level.id === "classic" ? "0 из 12" : "29 из 30";
  const taxiLimitColor = level.id === "base" || level.id === "prime" ? "var(--t-muted)" : "#D28B00";

  return (
    <div className="min-h-full overflow-y-auto pb-24" style={{ background: "var(--t-bg)" }}>
      <header className="px-6 pb-4 pt-10" style={{ background: "var(--t-surface)" }}>
        <div className="flex items-center justify-between">
          <h1 className="text-[20px] font-bold leading-6" style={{ color: "var(--t-text)" }}>
            Доброе утро, Александр
          </h1>
          <button className="relative">
            <Bell size={22} color="var(--t-text)" />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#E52B35]" />
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-3 px-4 pt-3">
        <Link
          to="/status"
          className="rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3FF]">
                <Trophy size={20} color="#4A90D9" />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: "var(--t-text)" }}>Ваш уровень:</p>
                <p className="text-lg font-bold leading-6" style={{ color: "var(--t-text)" }}>{level.title}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#DFF8EA] px-3 py-1 text-[10px] font-bold uppercase text-[#12A150]">
              Активен
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs">
            <span style={{ color: "var(--t-muted)" }}>{nextLevel ? `Прогресс до ${nextLevel.title}` : "Максимальный уровень"}</span>
            <span className="font-semibold text-[#4A90D9]">{progressPercent}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E8F1FF]">
            <div className="h-full rounded-full bg-[#4A90D9]" style={{ width: `${progressPercent}%` }} />
          </div>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-xs" style={{ color: "var(--t-muted)" }}>Не хватает до {nextLevel?.title ?? "Прайм+"}</p>
              <p className="mt-1 text-sm font-bold text-[#4A90D9]">{nextLevel ? formatRub(amountToNext) : "0 ₽"}</p>
            </div>
            <Link to="/upgrade" className="flex items-center gap-1 text-xs font-semibold text-[#4A90D9]">
              Подробнее
              <ChevronRight size={14} />
            </Link>
          </div>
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

        <Link
          to="/privileges/insurance"
          className="flex items-center gap-3 rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3FF]">
            <ShieldCheck size={20} color="#4A90D9" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-bold" style={{ color: "var(--t-text)" }}>Страховка в поездках</p>
              <span className="rounded-full bg-[#DFF8EA] px-2 py-0.5 text-[10px] font-bold uppercase text-[#12A150]">Активна</span>
            </div>
            <p className="mt-1 text-xs" style={{ color: "var(--t-muted)" }}>ВЗР · покрытие до 1 млн €</p>
          </div>
          <ChevronRight size={18} color="#8A9BB8" />
        </Link>

        <section>
          <h2 className="mb-3 text-lg font-bold" style={{ color: "var(--t-text)" }}>Доступные лимиты</h2>
          <div className="flex gap-2">
            <LimitCard
              to="/privileges/lounge"
              icon={Plane}
              title="Бизнес-залы"
              value={loungeLimitValue}
              color={loungeLimitColor}
            />
            <LimitCard
              to="/privileges/restaurants"
              icon={UtensilsCrossed}
              title="Рестораны"
              value={restaurantLimitValue}
              color={restaurantLimitColor}
            />
            <LimitCard
              to="/privileges/taxi"
              icon={Car}
              title="Такси"
              value={taxiLimitValue}
              color={taxiLimitColor}
            />
          </div>
        </section>

        <Link
          to="/history"
          className="rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm" style={{ color: "var(--t-muted)" }}>Моя выгода</p>
            <ChevronRight size={18} color="#8A9BB8" />
          </div>
          <p className="mt-2 text-2xl font-bold leading-7" style={{ color: "var(--t-text)" }}>47 320 ₽</p>
          <p className="mt-1 text-xs text-[#12A150]">↗ +18% к прошлому году</p>
          <div className="mt-4 flex items-center justify-between text-[10px]">
            <span style={{ color: "var(--t-muted)" }}>Кэшбэк в этом месяце</span>
            <span className="font-bold" style={{ color: "var(--t-text)" }}>23 000 / 30 000 ₽</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#E8F1FF]">
            <div className="h-full w-[77%] rounded-full bg-[#E6A817]" />
          </div>
          <div className="mt-4 flex h-9 items-end gap-1">
            {monthlyCashback.map((value, index) => (
              <div
                key={`${value}-${index}`}
                className="flex-1 rounded-sm"
                style={{
                  height: value,
                  background: index === monthlyCashback.length - 1 ? "#4A90D9" : "#DCEBFF",
                }}
              />
            ))}
          </div>
        </Link>

        <Link
          to="/manager"
          className="flex items-center gap-3 rounded-2xl p-4"
          style={{ background: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3FF]">
            <Headphones size={20} color="#4A90D9" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>Мой менеджер</p>
            <p className="text-base font-bold leading-5" style={{ color: "var(--t-text)" }}>Андрей</p>
          </div>
          <div className="flex items-center gap-1">
            <Circle size={8} fill="#12A150" strokeWidth={0} />
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>2 мин</p>
          </div>
        </Link>
      </main>
    </div>
  );
}
