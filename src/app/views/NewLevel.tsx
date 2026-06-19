import { ChevronLeft, Plane, ShieldCheck, Sparkles, Trophy, Utensils } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { usePremiumState } from "../context/PremiumStateContext";

const iconMap = {
  lounge: Plane,
  restaurant: Utensils,
  insurance: ShieldCheck,
};

function BenefitTile({
  icon,
  title,
  value,
}: {
  icon: keyof typeof iconMap;
  title: string;
  value: string;
}) {
  const Icon = iconMap[icon];

  return (
    <div
      className="rounded-2xl border p-4"
      style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--t-overlay)" }}>
        <Icon size={22} className="text-[#4A90D9]" />
      </div>
      <p className="mt-4 text-sm font-bold leading-tight" style={{ color: "var(--t-text)" }}>{title}</p>
      <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-muted)" }}>{value}</p>
    </div>
  );
}

export function NewLevel() {
  const navigate = useNavigate();
  const { level } = usePremiumState();
  const isPrime = level.id === "prime";

  return (
    <div className="flex min-h-full flex-col gap-5 px-3 pb-8 pt-4" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="flex h-6 items-center justify-between">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full" style={{ color: "var(--t-text)" }}>
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>Новый уровень</h1>
        <div className="w-6" />
      </header>

      <section
        className="overflow-hidden rounded-[28px] p-6 text-white"
        style={{ background: "linear-gradient(160deg, #071B35 0%, #0050A0 58%, #4A90D9 100%)" }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
          <Trophy size={30} />
        </div>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">статус обновлен</p>
        <h2 className="mt-2 text-4xl font-bold leading-tight">{level.title}</h2>
        <p className="mt-3 text-base leading-snug text-white/75">
          {isPrime
            ? "Теперь доступны расширенные условия Прайм+: больше аэропортовых сервисов, выше страховое покрытие и Фитмост."
            : "Уровень пересчитан по текущему балансу. Доступные лимиты обновились автоматически."}
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>Что доступно сейчас</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <BenefitTile icon="lounge" title="Бизнес-залы" value={level.loungeLimit} />
          <BenefitTile icon="restaurant" title="Рестораны" value={level.restaurantLimit} />
          <BenefitTile icon="insurance" title="Страховка" value={level.insurance} />
          <BenefitTile icon="lounge" title="Здоровье" value={level.health} />
        </div>
      </section>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <div className="flex items-start gap-3">
          <Sparkles size={22} className="mt-0.5 text-[#4A90D9]" />
          <p className="text-sm leading-snug" style={{ color: "var(--t-text)" }}>
            Если баланс изменится, статус и лимиты можно проверить на экране “Мой статус”. В прототипе сумму можно менять вручную.
          </p>
        </div>
      </section>

      <Link
        to="/status"
        className="mt-auto flex h-12 items-center justify-center rounded-2xl bg-[#4A90D9] text-base font-semibold text-white"
      >
        Перейти в мой статус
      </Link>
    </div>
  );
}
