import { CheckCircle2, ChevronLeft, ChevronRight, Circle, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router";

const benefitStructure = [
  ["Рестораны", "21 000 ₽", "#20C779"],
  ["Бизнес-залы", "16 800 ₽", "#4A90D9"],
  ["Кэшбэк", "10 000 ₽", "#8B5CF6"],
  ["ВТБ Мобайл", "3 200 ₽", "#F59E0B"],
  ["Страховка", "2 700 ₽", "#22C55E"],
  ["Прочее", "800 ₽", "#E84545"],
];

const categoryCards = [
  ["16 800 ₽", "Бизнес-залы", "8 проходов по Mir Pass", "#4A90D9"],
  ["21 000 ₽", "Рестораны", "18 компенсаций", "#20C779"],
  ["3 200 ₽", "ВТБ Мобайл", "скидка на связь", "#F59E0B"],
];

const history = [
  ["Начисление кэшбэка", "Кэшбэк · 13 мая", "+3 201 ₽"],
  ["Компенсация ресторана", "Рестораны · 10 мая", "+2 500 ₽"],
  ["Бизнес-зал DME T2", "Бизнес-залы · 8 мая", "+1 800 ₽"],
  ["Скидка ВТБ Мобайл", "ВТБ Мобайл · 5 мая", "+320 ₽"],
];

function Donut() {
  return (
    <div className="relative h-[148px] w-[148px] flex-shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(#20C779 0 38%, #4A90D9 38% 68%, #8B5CF6 68% 86%, #F59E0B 86% 93%, #22C55E 93% 98%, #E84545 98% 100%)",
        }}
      />
      <div className="absolute inset-[22px] rounded-full bg-white" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-base font-bold leading-5 text-[#071B35]">54 500</p>
        <p className="text-[10px] text-[#8A9BB8]">всего выгоды</p>
      </div>
    </div>
  );
}

export function BenefitsHistory() {
  const navigate = useNavigate();

  return (
    <div className="min-h-full overflow-y-auto pb-8" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b px-5 pb-4 pt-10" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}>
        <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF3FF]">
          <ChevronLeft size={20} color="#8A9BB8" />
        </button>
        <h1 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Вы сэкономили</h1>
      </header>

      <main className="flex flex-col gap-3 px-4 pt-4">
        <section>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs" style={{ color: "var(--t-muted)" }}>За все время</p>
              <p className="mt-1 text-[32px] font-bold leading-9" style={{ color: "var(--t-text)" }}>54 500 ₽</p>
              <p className="mt-1 text-xs text-[#12A150]">↗ +18% к прошлому году</p>
            </div>
            <button className="mt-5 text-xs font-semibold text-[#4A90D9]">Выбрать период</button>
          </div>
        </section>

        <section className="rounded-2xl p-4" style={{ backgroundColor: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}>
          <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Структура выгоды</h2>
          <div className="mt-4 flex items-center gap-4">
            <Donut />
            <div className="min-w-0 flex-1 space-y-2">
              {benefitStructure.map(([label, amount, color]) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                  <span className="min-w-0 flex-1 truncate text-[11px]" style={{ color: "var(--t-muted)" }}>{label}</span>
                  <span className="text-[11px] font-bold" style={{ color: "var(--t-text)" }}>{amount}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold" style={{ color: "var(--t-text)" }}>По категориям</h2>
          <div className="-mr-4 overflow-x-auto no-scrollbar">
            <div className="flex gap-3 pr-4">
              {categoryCards.map(([amount, title, subtitle, color]) => (
                <div key={title} className="min-h-[122px] w-[132px] flex-shrink-0 rounded-2xl p-4" style={{ backgroundColor: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: `${color}1F` }}>
                    <Circle size={10} fill={color} strokeWidth={0} />
                  </div>
                  <p className="mt-3 text-base font-bold leading-5" style={{ color: "var(--t-text)" }}>{amount}</p>
                  <p className="mt-1 text-xs font-bold" style={{ color: "var(--t-text)" }}>{title}</p>
                  <p className="mt-1 text-[10px] leading-3" style={{ color: "var(--t-muted)" }}>{subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl" style={{ backgroundColor: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}>
          {[
            [HelpCircle, "Как считается выгода"],
            [CheckCircle2, "Перейти к привилегиям"],
          ].map(([Icon, label]) => {
            const RowIcon = Icon as typeof HelpCircle;
            return (
              <button key={label as string} className="flex w-full items-center gap-3 border-b p-4 text-left last:border-0" style={{ borderColor: "var(--t-border)" }}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8FAF0]">
                  <RowIcon size={18} color="#12A150" />
                </div>
                <span className="flex-1 text-sm font-bold" style={{ color: "var(--t-text)" }}>{label as string}</span>
                <ChevronRight size={16} color="#8A9BB8" />
              </button>
            );
          })}
        </section>

        <section className="rounded-2xl p-4" style={{ backgroundColor: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>История начислений</h2>
            <button className="text-xs font-semibold text-[#4A90D9]">Все</button>
          </div>
          <div className="mt-4 space-y-4">
            {history.map(([title, subtitle, amount]) => (
              <div key={title} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF3FF]">
                  <Circle size={9} fill="#4A90D9" strokeWidth={0} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium" style={{ color: "var(--t-text)" }}>{title}</p>
                  <p className="text-xs" style={{ color: "var(--t-muted)" }}>{subtitle}</p>
                </div>
                <p className="text-sm font-bold text-[#12A150]">{amount}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
