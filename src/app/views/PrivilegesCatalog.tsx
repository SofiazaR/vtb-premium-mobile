import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { privileges, type CategoryId } from "../data/vtbPremium";
import { type PremiumLevelId, usePremiumState } from "../context/PremiumStateContext";

const categoryTabs: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "travel", label: "Путешествия" },
  { id: "food", label: "Рестораны" },
  { id: "taxi", label: "Такси" },
  { id: "health", label: "Здоровье" },
  { id: "finance", label: "Финансы" },
  { id: "mobile", label: "Связь" },
  { id: "support", label: "Поддержка" },
];

const categoryMeta: Record<CategoryId, { label: string; color: string; bg: string }> = {
  all: { label: "Все", color: "#4A90D9", bg: "#EEF3FF" },
  travel: { label: "Путешествия", color: "#4A90D9", bg: "#EEF3FF" },
  food: { label: "Рестораны", color: "#047857", bg: "#ECFDF5" },
  taxi: { label: "Такси", color: "#B45309", bg: "#FFFBEB" },
  health: { label: "Здоровье", color: "#7C3AED", bg: "#F5F3FF" },
  finance: { label: "Финансы", color: "#0050A0", bg: "#EEF3FF" },
  mobile: { label: "Связь", color: "#0F766E", bg: "#ECFDF5" },
  support: { label: "Поддержка", color: "#475569", bg: "#F1F5F9" },
};

const privilegeMeta: Record<string, { title: string; subtitle: string; limit: string; warning?: boolean }> = {
  lounge: {
    title: "Бизнес-залы",
    subtitle: "Mir Pass, лимит на текущий месяц закончился",
    limit: "0 из 8",
    warning: true,
  },
  fasttrack: {
    title: "Fast Track",
    subtitle: "Ускоренный контроль в аэропорту",
    limit: "6 из 8",
  },
  restaurants: {
    title: "Рестораны",
    subtitle: "Компенсация в аэропортах до 2 500 ₽",
    limit: "18 из 30",
  },
  taxi: {
    title: "Такси",
    subtitle: "Компенсация поездок до 1 000 ₽",
    limit: "1 из 30",
  },
  insurance: {
    title: "Страховка",
    subtitle: "Полис для путешествий на 90 дней",
    limit: "активна",
  },
  telemed: {
    title: "Доктис",
    subtitle: "Онлайн-врачи и второе мнение",
    limit: "10 из 12",
  },
  fitmost: {
    title: "Фитмост",
    subtitle: "120 баллов в год только для Прайм+",
    limit: "Прайм+",
  },
  cashback: {
    title: "Кэшбэк",
    subtitle: "Повышенный месячный лимит за покупки",
    limit: "30 000 ₽",
  },
  savings: {
    title: "Счета и вклады",
    subtitle: "Надбавки к ставкам",
    limit: "+0,5 п.п.",
  },
  mobile: {
    title: "ВТБ Мобайл",
    subtitle: "Скидка на тарифы связи",
    limit: "-20%",
  },
  broker: {
    title: "Инвестиции",
    subtitle: "Тариф и брокерские активы",
    limit: "0,04%",
  },
  manager: {
    title: "Менеджер",
    subtitle: "Помощь по премиальным вопросам",
    limit: "онлайн",
  },
  concierge: {
    title: "Консьерж",
    subtitle: "Поручения, поездки и организация досуга",
    limit: "24/7",
  },
};

const levelTabs = [
  { id: "base", label: "Базовый" },
  { id: "classic", label: "Классик" },
  { id: "privilege", label: "Привилегия" },
  { id: "prime", label: "Прайм+" },
] as const;

const availablePrivilegeIdsByLevel: Record<PremiumLevelId, string[]> = {
  base: [],
  classic: [
    "lounge",
    "fasttrack",
    "restaurants",
    "taxi",
    "insurance",
    "cashback",
    "savings",
    "mobile",
    "broker",
    "manager",
    "concierge",
  ],
  privilege: [
    "lounge",
    "fasttrack",
    "restaurants",
    "taxi",
    "insurance",
    "telemed",
    "cashback",
    "savings",
    "mobile",
    "broker",
    "manager",
    "concierge",
  ],
  prime: [
    "lounge",
    "fasttrack",
    "restaurants",
    "insurance",
    "telemed",
    "fitmost",
    "cashback",
    "savings",
    "mobile",
    "broker",
    "manager",
    "concierge",
  ],
};

export function PrivilegesCatalog() {
  const navigate = useNavigate();
  const { level } = usePremiumState();
  const [params] = useSearchParams();
  const initialCategory = (params.get("category") as CategoryId | null) ?? "all";
  const [activeTab, setActiveTab] = useState<CategoryId>(initialCategory);
  const hasUnlimitedLounges = level.id === "prime";
  const availableIds = availablePrivilegeIdsByLevel[level.id];
  const currentPackageKey = level.id === "prime" ? "prime" : "privilege";
  const loungeSummary = level.id === "prime" ? "∞" : level.id === "privilege" ? "0/8" : level.loungeLimit;
  const visibleCategoryTabs = categoryTabs.filter((tab) => {
    if (tab.id === "all") return true;
    return privileges.some((item) => availableIds.includes(item.id) && item.category === tab.id);
  });
  const activeCategory = visibleCategoryTabs.some((tab) => tab.id === activeTab) ? activeTab : "all";

  const filteredPrivileges = useMemo(
    () =>
      privileges.filter((item) => {
        const availableOnLevel = availableIds.includes(item.id);
        const inCategory = activeCategory === "all" || item.category === activeCategory;
        return availableOnLevel && inCategory;
      }),
    [activeCategory, availableIds],
  );

  const availableCount = availableIds.length;

  return (
    <div className="flex min-h-full flex-col gap-5 px-3 pb-8 pt-4" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="flex h-6 w-full items-center justify-between">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full" style={{ color: "var(--t-text)" }}>
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
          Привилегии
        </h1>
        <button className="rounded-full" style={{ color: "var(--t-text)" }}>
          <SlidersHorizontal size={24} strokeWidth={2.2} />
        </button>
      </header>

      <section className="-mx-3 border-y px-3 py-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {levelTabs.map((tab) => {
            const active = tab.id === level.id;
            return (
              <button
                key={tab.id}
                className="flex-shrink-0 rounded-full px-4 py-2 text-[13px]"
                style={{
                  backgroundColor: active ? "#4A90D9" : "var(--t-overlay)",
                  color: active ? "#fff" : "var(--t-muted)",
                  fontWeight: active ? 700 : 500,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, #0050A0 0%, #003880 100%)" }}>
        <p className="text-xs text-white/70">Текущий уровень</p>
        <div className="mt-1 flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-bold leading-7">{level.title}</p>
            <p className="mt-1 text-xs text-white/70">{level.subtitle}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold leading-7">{availableCount}</p>
            <p className="text-xs text-white/70">доступно</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">{loungeSummary}</p>
            <p className="text-[11px] text-white/70">бизнес-залы</p>
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">10/12</p>
            <p className="text-[11px] text-white/70">Доктис</p>
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">30 000 ₽</p>
            <p className="text-[11px] text-white/70">кэшбэк</p>
          </div>
        </div>
      </section>

      <section className="-mr-3 overflow-x-auto no-scrollbar">
        <div className="flex h-[35px] w-max gap-[9px] pr-3">
          {visibleCategoryTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex h-[35px] items-center justify-center whitespace-nowrap rounded-2xl border px-3 text-base leading-[19px]"
                style={{
                  backgroundColor: active ? "#4A90D9" : "transparent",
                  borderColor: active ? "#4A90D9" : "var(--t-border-hi)",
                  color: active ? "#fff" : "var(--t-text)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex items-end justify-between">
        <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
          {activeCategory === "all" ? "Все привилегии" : categoryMeta[activeCategory].label}
        </h2>
        <p className="text-xs" style={{ color: "var(--t-muted)" }}>
          {filteredPrivileges.length} шт.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        {filteredPrivileges.map((item) => {
          const meta = privilegeMeta[item.id] ?? {
            title: item.title,
            subtitle: item.short,
            limit: item.packages.privilege.value,
          };
          const category = categoryMeta[item.category];
          const Icon = item.icon;
          const unavailableOnCurrentLevel = !item.packages[currentPackageKey].available;
          const isLounge = item.id === "lounge";
          const displayLimit = isLounge && hasUnlimitedLounges ? "безлимит" : meta.limit;
          const displaySubtitle = isLounge && hasUnlimitedLounges ? "Mir Pass, проходы доступны без месячного лимита" : meta.subtitle;
          const showWarning = meta.warning && !(isLounge && hasUnlimitedLounges);
          const limitColor = unavailableOnCurrentLevel ? "var(--t-muted)" : showWarning ? "#E84545" : category.color;

          return (
            <Link
              key={item.id}
              to={`/privileges/${item.id}`}
              className="flex min-h-[88px] items-center gap-3 rounded-2xl border p-4"
              style={{
                backgroundColor: unavailableOnCurrentLevel ? "var(--t-surface-2)" : "var(--t-surface)",
                borderColor: "var(--t-border-hi)",
              }}
            >
              <div
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: unavailableOnCurrentLevel ? "var(--t-overlay)" : category.bg }}
              >
                <Icon size={20} strokeWidth={1.9} style={{ color: unavailableOnCurrentLevel ? "var(--t-muted)" : category.color }} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center gap-2">
                  <p
                    className="truncate text-[15px] font-bold leading-[18px]"
                    style={{ color: unavailableOnCurrentLevel ? "var(--t-muted)" : "var(--t-text)" }}
                  >
                    {meta.title}
                  </p>
                  <span
                    className="flex-shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-3"
                    style={{
                      backgroundColor: unavailableOnCurrentLevel ? "var(--t-overlay)" : category.bg,
                      color: unavailableOnCurrentLevel ? "var(--t-muted)" : category.color,
                    }}
                  >
                    {unavailableOnCurrentLevel ? "Прайм+" : category.label}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-[15px]" style={{ color: "var(--t-muted)" }}>
                  {displaySubtitle}
                </p>
              </div>

              <div className="flex min-w-[58px] flex-shrink-0 items-center justify-end gap-1">
                <p className="text-right text-[13px] font-bold leading-[16px]" style={{ color: limitColor }}>
                  {displayLimit}
                </p>
                <ChevronRight size={15} strokeWidth={2.2} style={{ color: "var(--t-muted)" }} />
              </div>
            </Link>
          );
        })}
        {filteredPrivileges.length === 0 ? (
          <div
            className="rounded-2xl border p-5 text-center"
            style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
          >
            <p className="text-base font-bold" style={{ color: "var(--t-text)" }}>
              На этом уровне нет доступных привилегий
            </p>
            <p className="mt-2 text-sm leading-snug" style={{ color: "var(--t-muted)" }}>
              Премиальные сервисы появятся после выполнения условий пакета. В таблице ВТБ для преференций указан минимум от 2/2,5 млн ₽.
            </p>
            <Link to="/upgrade" className="mt-4 inline-flex rounded-2xl bg-[#4A90D9] px-5 py-3 text-sm font-semibold text-white">
              Повысить уровень
            </Link>
          </div>
        ) : null}
      </section>
    </div>
  );
}
