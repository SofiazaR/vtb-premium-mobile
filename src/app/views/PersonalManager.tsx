import { Calendar, ChevronLeft, Clock, Headphones, MessageCircle, Phone, Star } from "lucide-react";
import { useNavigate } from "react-router";

const history = [
  { date: "12 мая 2026", topic: "Подбор инвестиционного продукта", duration: "15 мин" },
  { date: "3 апреля 2026", topic: "Рефинансирование ипотеки", duration: "22 мин" },
  { date: "18 марта 2026", topic: "Вопрос по страховке", duration: "8 мин" },
];

export function PersonalManager() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-full flex-col" style={{ backgroundColor: "var(--t-bg)" }}>
      <header
        className="flex items-center gap-3 border-b px-4 pb-3 pt-12"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}
      >
        <button
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--t-surface-2)", color: "var(--t-text)" }}
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <p className="text-[17px] font-semibold" style={{ color: "var(--t-text)" }}>
          Мой менеджер
        </p>
      </header>

      <main className="flex-1 overflow-y-auto pb-8">
        <section className="mb-3 px-5 pb-6 pt-6" style={{ backgroundColor: "var(--t-surface)" }}>
          <div className="mb-5 flex flex-col items-center text-center">
            <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: "var(--t-surface-2)" }}>
              <Headphones size={36} color="#0050A0" />
            </div>
            <p className="text-[22px] font-bold leading-7" style={{ color: "var(--t-text)" }}>
              Андрей Петров
            </p>
            <p className="text-sm" style={{ color: "var(--t-muted)" }}>
              Персональный менеджер
            </p>
            <div className="mt-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star key={item} size={14} fill="#F59E0B" color="#F59E0B" />
              ))}
              <p className="ml-1 text-[13px]" style={{ color: "var(--t-muted)" }}>
                5.0 (47 отзывов)
              </p>
            </div>
          </div>

          <div className="mx-auto mb-5 flex w-fit items-center justify-center gap-2 rounded-full bg-[#ECFDF5] px-4 py-2">
            <div className="h-2 w-2 rounded-full bg-[#10B981]" />
            <p className="text-[13px] font-medium text-[#047857]">
              Онлайн · Ответит через 2 мин
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-2xl bg-[#0050A0] py-3">
              <Phone size={18} color="#fff" />
              <p className="text-[15px] font-semibold text-white">Позвонить</p>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-2xl py-3" style={{ backgroundColor: "var(--t-surface-2)" }}>
              <MessageCircle size={18} color="#0050A0" />
              <p className="text-[15px] font-semibold text-[#0050A0]">Написать</p>
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-3 px-4">
          <div className="rounded-2xl p-4 shadow-sm" style={{ backgroundColor: "var(--t-surface)" }}>
            <div className="mb-3 flex items-center gap-2">
              <Calendar size={18} color="#0050A0" />
              <p className="text-[15px] font-semibold" style={{ color: "var(--t-text)" }}>
                Запись на встречу
              </p>
            </div>
            <p className="mb-3 text-[13px] leading-snug" style={{ color: "var(--t-muted)" }}>
              Запланируйте встречу с менеджером в отделении или онлайн
            </p>
            <button className="w-full rounded-xl py-3" style={{ backgroundColor: "var(--t-surface-2)" }}>
              <p className="text-sm font-semibold text-[#0050A0]">Выбрать время</p>
            </button>
          </div>

          <div className="rounded-2xl p-4 shadow-sm" style={{ backgroundColor: "var(--t-surface)" }}>
            <div className="mb-3 flex items-center gap-2">
              <Clock size={18} color="#0050A0" />
              <p className="text-[15px] font-semibold" style={{ color: "var(--t-text)" }}>
                График работы
              </p>
            </div>
            {[
              { day: "Пн-Пт", time: "9:00 - 19:00" },
              { day: "Сб", time: "10:00 - 15:00" },
              { day: "Вс", time: "Выходной" },
            ].map((row) => (
              <div key={row.day} className="flex justify-between py-1.5">
                <p className="text-sm" style={{ color: "var(--t-muted)" }}>{row.day}</p>
                <p
                  className="text-sm font-medium"
                  style={{ color: row.time === "Выходной" ? "var(--t-muted)" : "var(--t-text)" }}
                >
                  {row.time}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl p-4 shadow-sm" style={{ backgroundColor: "var(--t-surface)" }}>
            <p className="mb-3 text-[15px] font-semibold" style={{ color: "var(--t-text)" }}>
              История обращений
            </p>
            <div className="flex flex-col gap-3">
              {history.map((item) => (
                <div key={item.date} className="flex items-start gap-3 border-b pb-3 last:border-0 last:pb-0" style={{ borderColor: "var(--t-border)" }}>
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0050A0]" />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: "var(--t-text)" }}>{item.topic}</p>
                    <p className="text-xs" style={{ color: "var(--t-muted)" }}>{item.date} · {item.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
