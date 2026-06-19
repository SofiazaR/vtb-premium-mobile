import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  CircleDot,
  ClipboardCheck,
  FileText,
  Globe2,
  Hospital,
  Phone,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Video,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { categoryTitles, privileges } from "../data/vtbPremium";
import { usePremiumState } from "../context/PremiumStateContext";

const loungeRules = [
  ["0 посещений в месяц", "если условия пакета не выполнены"],
  ["2 посещения в месяц", "при активах от 2,5 млн ₽ в регионах или 3 млн ₽ в Москве"],
  ["8 посещений в месяц", "ваш уровень: активы от 10 млн ₽"],
];

const loungeHow = [
  "Mir Pass дает доступ к бизнес-залам аэропортов и ж/д вокзалов в России и за границей через ON PASS.",
  "Для входа покажите QR-код или назовите Mir Pass ID.",
  "С собой можно проводить гостей, каждое посещение учитывается отдельно.",
  "Историю посещений можно посмотреть в личном кабинете Mir Pass.",
];

const telemedIncludes = [
  {
    icon: Video,
    title: "Врачи онлайн",
    text: "Терапевт, педиатр и гинеколог доступны в любое время.",
  },
  {
    icon: FileText,
    title: "Второе мнение",
    text: "Проверка диагноза и рекомендации по уже назначенному лечению.",
  },
  {
    icon: Hospital,
    title: "25+ направлений",
    text: "До 12 обращений к профильным специалистам в год.",
  },
  {
    icon: ClipboardCheck,
    title: "Маршрут лечения",
    text: "Помощь с клиникой, врачом, анализами и препаратами.",
  },
];

const telemedBooking = [
  "Через сайт Доктис",
  "В мобильном приложении Доктис",
  "По телефону 8 800 500-02-99",
];

const insuranceSteps = [
  "Позвоните в ассистанс по номеру ниже",
  "Назовите номер полиса и имя",
  "Следуйте инструкциям оператора: он организует помощь",
  "Сохраните все чеки и документы для компенсации",
];

const insuranceCoverage = [
  ["Сумма покрытия", "1 000 000 €"],
  ["Медицинские расходы", "Включено"],
  ["Стоматология", "До 200 €"],
  ["Транспортировка", "Включено"],
  ["Срок поездки", "До 90 дней"],
];

function Timeline({
  items,
  activeIndex = 0,
}: {
  items: Array<[string, string]>;
  activeIndex?: number;
}) {
  return (
    <div className="mt-5 space-y-2">
      {items.map(([title, subtitle], index) => (
        <div key={title} className="flex items-start gap-2">
          <div className="flex w-6 flex-col items-center">
            <CircleDot
              size={16}
              className={index === activeIndex ? "text-[#4A90D9]" : ""}
              style={index === activeIndex ? undefined : { color: "var(--t-muted)" }}
            />
            {index < items.length - 1 ? <div className="mt-1 h-5 w-px" style={{ backgroundColor: "var(--t-muted)" }} /> : null}
          </div>
          <div className="min-w-0 pb-2">
            {index === activeIndex ? <p className="text-[11px] font-bold leading-none text-[#4A90D9]">текущий уровень</p> : null}
            <p className="text-sm font-bold leading-tight" style={{ color: "var(--t-text)" }}>{title}</p>
            <p className="mt-1 text-xs leading-tight" style={{ color: "var(--t-muted)" }}>{subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PrivilegeCard() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { level } = usePremiumState();
  const detail = privileges.find((item) => item.id === id) ?? privileges[0];
  const Icon = detail.icon;
  const currentLogic = detail.packages.privilege;
  const isLounge = detail.id === "lounge";
  const isInsurance = detail.id === "insurance";
  const isTelemed = detail.id === "telemed";
  const hasUnlimitedLounges = level.id === "prime";
  const isLoungeLimitEnded = isLounge && !hasUnlimitedLounges;
  const isPrimeOnly = !currentLogic.available && detail.packages.prime.available;
  const nextNote = "nextNote" in detail ? detail.nextNote : undefined;
  const categoryTitle = categoryTitles[detail.category];

  return (
    <div className="flex min-h-full flex-col pb-32" style={{ backgroundColor: "var(--t-bg)" }}>
      <header
        className="sticky top-0 z-20 flex items-center justify-between border-b px-5 pb-4 pt-8 backdrop-blur"
        style={{ backgroundColor: "var(--t-header)", borderColor: "var(--t-border)" }}
      >
        <button onClick={() => navigate(-1)} className="-ml-2 rounded-lg p-2 text-[#0077FF]">
          <ChevronLeft size={24} />
        </button>
        <span className="text-base font-medium" style={{ color: "var(--t-text)" }}>
          {isInsurance ? "Страховка в поездках" : isTelemed ? "Доктис" : isLounge ? "Бизнес-залы" : detail.title}
        </span>
        <div className="h-10 w-10" />
      </header>

      {isInsurance ? (
        <section className="px-3 pb-4 pt-5">
          <div className="rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: "var(--t-surface-2)" }}>
                <ShieldCheck size={30} strokeWidth={1.9} className="text-[#4A90D9]" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight" style={{ color: "var(--t-text)" }}>ВЗР-страховка</h1>
                <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-muted)" }}>ВЗР - страхование выезжающих за рубеж</p>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border p-4" style={{ backgroundColor: "rgba(52,199,89,0.14)", borderColor: "#34C759" }}>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={24} className="mt-0.5 flex-shrink-0 text-[#34C759]" />
              <div>
                <p className="text-base font-bold" style={{ color: "var(--t-text)" }}>Полис активен</p>
                <p className="mt-1 text-xs leading-snug text-[#0F8F42]">Действует по всему миру · до 31.12.2026</p>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border p-4" style={{ backgroundColor: "rgba(239,68,68,0.12)", borderColor: "#EF4444" }}>
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-[#EF4444]" />
              <h2 className="text-sm font-bold text-[#EF4444]">Страховой случай? Действуйте так:</h2>
            </div>
            <div className="mt-4 space-y-3">
              {insuranceSteps.map((step, index) => (
                <div key={step} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#EF4444] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-snug" style={{ color: "var(--t-text)" }}>{step}</p>
                </div>
              ))}
            </div>
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#EF2B2D] px-4 py-4 text-base font-bold text-white">
              <Phone size={22} />
              +7 800 100-20-30
            </button>
            <p className="mt-2 text-center text-xs text-[#EF4444]">звонок бесплатный</p>
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center gap-2 border-b p-4" style={{ borderColor: "var(--t-border)" }}>
              <Globe2 size={18} className="text-[#4A90D9]" />
              <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Покрытие</h2>
            </div>
            {insuranceCoverage.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b px-4 py-3 last:border-0" style={{ borderColor: "var(--t-border)" }}>
                <p className="text-sm" style={{ color: "var(--t-muted)" }}>{label}</p>
                <p className="text-sm font-bold" style={{ color: value.includes("€") ? "#4A90D9" : "var(--t-text)" }}>{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center gap-2">
              <ReceiptText size={18} className="text-[#4A90D9]" />
              <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Что подготовить</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--t-text)" }}>
              Паспорт, номер полиса, медицинские документы, назначения врача, чеки и подтверждения оплаты. Если есть возможность, свяжитесь с ассистансом до оплаты услуг.
            </p>
          </div>
        </section>
      ) : isTelemed ? (
        <section className="px-3 pb-4 pt-5">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex w-[96px] flex-col items-center gap-2">
              <div className="flex h-[89px] w-[96px] items-center justify-center rounded-2xl border" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
                <Icon size={57} strokeWidth={1.8} style={{ color: "var(--t-text)" }} />
              </div>
              <p className="text-xs font-bold uppercase leading-none text-[#4A90D9]">Здоровье</p>
            </div>
            <div className="max-w-[416px]">
              <h1 className="text-xl font-bold leading-tight" style={{ color: "var(--t-text)" }}>Доктис</h1>
              <p className="mt-2 text-sm leading-snug" style={{ color: "var(--t-text)" }}>
                Онлайн-консультации врачей, второе медицинское мнение и сопровождение лечения для клиентов Привилегии.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center justify-between px-2 text-xs">
              <span className="font-bold" style={{ color: "var(--t-text)" }}>Доступно</span>
              <span style={{ color: "var(--t-muted)" }}>10 из 12 обращений</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "var(--t-track)" }}>
              <div className="h-full w-[83%] rounded-full bg-gradient-to-r from-[#4A90D9] to-transparent" />
            </div>
          </div>

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Что входит</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {telemedIncludes.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface-2)", borderColor: "var(--t-border)" }}>
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--t-overlay)" }}>
                      <ItemIcon size={18} style={{ color: "var(--t-text)" }} />
                    </div>
                    <p className="mt-3 text-sm font-bold leading-tight" style={{ color: "var(--t-text)" }}>{item.title}</p>
                    <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-muted)" }}>{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Как записаться</h2>
            <div className="mt-5 space-y-3">
              {telemedBooking.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#4A90D9] text-xs font-bold text-white">{index + 1}</div>
                  <p className="text-sm font-medium leading-snug" style={{ color: "var(--t-text)" }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : isLounge ? (
        <section className="px-3 pb-4 pt-5">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex w-[96px] flex-col items-center gap-2">
              <div className="flex h-[89px] w-[96px] items-center justify-center rounded-2xl border" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
                <Icon size={57} strokeWidth={1.8} style={{ color: "var(--t-text)" }} />
              </div>
              <p className="text-xs font-bold uppercase leading-none text-[#4A90D9]">Путешествия</p>
            </div>
            <div className="max-w-[416px]">
              <h1 className="text-xl font-bold leading-tight" style={{ color: "var(--t-text)" }}>Бизнес-залы</h1>
              <p className="mt-2 text-sm leading-snug" style={{ color: "var(--t-text)" }}>
                Доступ в 120+ бизнес-залов по всему миру для вас и ваших спутников
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center justify-between px-2 text-xs">
              <span className="font-bold" style={{ color: "var(--t-text)" }}>{hasUnlimitedLounges ? "Безлимитные проходы" : "Осталось 0 из 8"}</span>
              <span style={{ color: "var(--t-muted)" }}>Действует до 30.11</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "var(--t-track)" }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: hasUnlimitedLounges ? "100%" : "69%",
                  backgroundImage: hasUnlimitedLounges
                    ? "linear-gradient(90deg, #4A90D9 0%, rgba(74,144,217,0.2) 100%)"
                    : "linear-gradient(90deg, #F89EA0 0%, rgba(248,158,160,0.2) 100%)",
                }}
              />
            </div>
          </div>

          <div className="mt-3 rounded-2xl border px-3 py-3 text-center" style={{ backgroundColor: hasUnlimitedLounges ? "rgba(52,199,89,0.14)" : "rgba(239,68,68,0.14)", borderColor: hasUnlimitedLounges ? "#34C759" : "#EF4444" }}>
            <p className="text-xs font-bold leading-snug" style={{ color: "var(--t-text)" }}>
              {hasUnlimitedLounges ? "Вы на Прайм+: проходы в бизнес-залы доступны безлимитно." : "Лимит бесплатных проходов на этот месяц закончился."}
            </p>
            <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-text)" }}>
              {hasUnlimitedLounges ? "Для входа покажите QR-код Mir Pass или назовите Mir Pass ID." : "Стоимость каждого посещения будет списана отдельно."}
            </p>
          </div>

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Условия бесплатных посещений</h2>
            <Timeline items={loungeRules} activeIndex={2} />
            <button className="mt-2 text-left text-sm font-medium text-[#4A90D9]">Подробнее об условиях</button>
          </div>

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Как пользоваться</h2>
            <p className="mt-5 text-sm leading-relaxed" style={{ color: "var(--t-text)" }}>{loungeHow.join(" ")}</p>
            <button className="mt-4 text-left text-sm font-medium text-[#4A90D9]">Подробнее о Mir Pass</button>
          </div>
        </section>
      ) : (
        <section className="px-3 pb-4 pt-5">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex w-[96px] flex-col items-center gap-2">
              <div className="flex h-[89px] w-[96px] items-center justify-center rounded-2xl border" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
                <Icon size={57} strokeWidth={1.8} style={{ color: "var(--t-text)" }} />
              </div>
              <p className="text-xs font-bold uppercase leading-none text-[#4A90D9]">{categoryTitle}</p>
            </div>
            <div className="max-w-[416px]">
              <h1 className="text-xl font-bold leading-tight" style={{ color: "var(--t-text)" }}>{detail.title}</h1>
              <p className="mt-2 text-sm leading-snug" style={{ color: "var(--t-text)" }}>{detail.short}</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <div className="flex items-center justify-between gap-4 px-2 text-xs">
              <span className="font-bold" style={{ color: "var(--t-text)" }}>{currentLogic.badge}</span>
              <span style={{ color: "var(--t-muted)" }}>{detail.current}</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "var(--t-track)" }}>
              <div className="h-full rounded-full bg-gradient-to-r from-[#4A90D9] to-transparent" style={{ width: isPrimeOnly ? "0%" : "62%" }} />
            </div>
          </div>

          {nextNote ? (
            <div className="mt-3 rounded-2xl border px-3 py-3" style={{ backgroundColor: "var(--t-surface-2)", borderColor: "var(--t-border-hi)" }}>
              <p className="text-xs leading-snug" style={{ color: "var(--t-text)" }}>{nextNote}</p>
            </div>
          ) : null}

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Как воспользоваться</h2>
            <div className="mt-5 space-y-3">
              {detail.how.map((step, index) => (
                <div key={step} className="flex items-start gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#4A90D9] text-xs font-bold text-white">{index + 1}</div>
                  <p className="pt-1 text-sm leading-snug" style={{ color: "var(--t-text)" }}>{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
            <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Условия программы</h2>
            <Timeline items={detail.conditions.map((condition) => [condition, ""])} activeIndex={0} />
          </div>

          {detail.glossary?.length ? (
            <div className="mt-3 rounded-2xl border p-3" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}>
              <h2 className="text-base font-bold" style={{ color: "var(--t-text)" }}>Сноски</h2>
              <div className="mt-4 space-y-3">
                {detail.glossary.map((item) => (
                  <div key={item.term}>
                    <p className="text-sm font-bold" style={{ color: "var(--t-text)" }}>{item.term}</p>
                    <p className="mt-1 text-xs leading-snug" style={{ color: "var(--t-muted)" }}>{item.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      )}

      <div
        className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 px-5 pb-5 pt-8"
        style={{ background: "linear-gradient(to top, var(--t-bg) 60%, rgba(0,0,0,0))" }}
      >
        <button
          onClick={() => {
            if (isLoungeLimitEnded || isPrimeOnly) navigate("/upgrade");
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0077FF] py-4 text-base font-semibold text-white shadow-lg shadow-[#0077FF]/20"
        >
          {isLounge ? <QrCode size={22} /> : isTelemed || isInsurance ? <Phone size={22} /> : null}
          {isLoungeLimitEnded
            ? "Перейти на Прайм+"
            : isLounge
              ? "Получить QR-код"
              : isTelemed
                ? "Записаться в Доктис"
                : isInsurance
                  ? "Позвонить в ассистанс"
                  : detail.cta}
        </button>
      </div>
    </div>
  );
}
