import { ChevronLeft, Sun, Moon, Bell, Shield, Smartphone, Info, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "motion/react";

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="relative w-12 h-6 rounded-full transition-colors duration-300 flex-shrink-0 focus:outline-none"
      style={{ backgroundColor: enabled ? "#0077FF" : "var(--t-border-hi)" }}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
        style={{ left: enabled ? "calc(100% - 1.375rem)" : "0.125rem" }}
      />
    </button>
  );
}

function SettingsRow({
  icon: Icon,
  label,
  sublabel,
  right,
}: {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  right?: React.ReactNode;
}) {
  return (
    <div
      className="flex items-center p-4 border-b last:border-0"
      style={{ borderColor: "var(--t-border)" }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mr-3 flex-shrink-0"
        style={{ backgroundColor: "var(--t-overlay)" }}
      >
        <Icon size={18} style={{ color: "var(--t-muted)" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm" style={{ color: "var(--t-text)" }}>
          {label}
        </p>
        {sublabel && (
          <p className="text-xs mt-0.5" style={{ color: "var(--t-muted)" }}>
            {sublabel}
          </p>
        )}
      </div>
      {right}
    </div>
  );
}

export function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const isLight = theme === "light";

  return (
    <div className="flex flex-col min-h-full pb-8">
      {/* Header */}
      <header
        className="px-5 pt-8 pb-4 flex items-center sticky top-0 backdrop-blur z-20"
        style={{ backgroundColor: "var(--t-header)" }}
      >
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full transition"
          style={{ color: "var(--t-text)" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--t-overlay)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-medium ml-2" style={{ color: "var(--t-text)" }}>
          Настройки
        </h1>
      </header>

      {/* Theme Switcher — hero block */}
      <div className="px-5 mt-4 mb-6">
        <div
          className="rounded-2xl p-5 border"
          style={{
            background: `linear-gradient(135deg, var(--t-surface), var(--t-bg))`,
            borderColor: "var(--t-border-hi)",
          }}
        >
          <p className="text-xs font-medium uppercase tracking-wider mb-4" style={{ color: "var(--t-muted)" }}>
            Внешний вид
          </p>
          <div className="flex gap-3">
            {/* Dark option */}
            <button
              onClick={() => setTheme("dark")}
              className="flex-1 flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all duration-200"
              style={{
                borderColor: !isLight ? "#0077FF" : "var(--t-border)",
                backgroundColor: !isLight ? "rgba(0,119,255,0.10)" : "var(--t-overlay)",
              }}
            >
              <Moon
                size={22}
                style={{ color: !isLight ? "#0077FF" : "var(--t-muted)" }}
              />
              <span
                className="text-xs font-medium"
                style={{ color: !isLight ? "#0077FF" : "var(--t-muted)" }}
              >
                Тёмная
              </span>
              {!isLight && (
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#0077FF20", color: "#0077FF" }}
                >
                  Активна
                </span>
              )}
            </button>

            {/* Light option */}
            <button
              onClick={() => setTheme("light")}
              className="flex-1 flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all duration-200"
              style={{
                borderColor: isLight ? "#0077FF" : "var(--t-border)",
                backgroundColor: isLight ? "rgba(0,119,255,0.10)" : "var(--t-overlay)",
              }}
            >
              <Sun
                size={22}
                style={{ color: isLight ? "#0077FF" : "var(--t-muted)" }}
              />
              <span
                className="text-xs font-medium"
                style={{ color: isLight ? "#0077FF" : "var(--t-muted)" }}
              >
                Светлая
              </span>
              {isLight && (
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#0077FF20", color: "#0077FF" }}
                >
                  Активна
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="px-5 mb-5">
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: "var(--t-muted)" }}>
          Уведомления
        </p>
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}
        >
          <SettingsRow
            icon={Bell}
            label="Push-уведомления"
            sublabel="Операции, акции, новости"
            right={<Toggle enabled={true} onChange={() => {}} />}
          />
          <SettingsRow
            icon={Bell}
            label="Email-рассылка"
            sublabel="Ежемесячный отчёт"
            right={<Toggle enabled={false} onChange={() => {}} />}
          />
        </div>
      </div>

      {/* Security */}
      <div className="px-5 mb-5">
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: "var(--t-muted)" }}>
          Безопасность
        </p>
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}
        >
          <SettingsRow
            icon={Smartphone}
            label="Биометрия"
            sublabel="Face ID / Touch ID"
            right={<Toggle enabled={true} onChange={() => {}} />}
          />
          <SettingsRow
            icon={Shield}
            label="Автоблокировка"
            sublabel="Через 5 минут"
            right={
              <span className="text-sm flex items-center gap-1" style={{ color: "var(--t-muted)" }}>
                5 мин <ChevronRight size={14} />
              </span>
            }
          />
        </div>
      </div>

      {/* About */}
      <div className="px-5">
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: "var(--t-muted)" }}>
          О приложении
        </p>
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}
        >
          <SettingsRow
            icon={Info}
            label="Версия"
            sublabel="Премиальный банкинг"
            right={
              <span className="text-xs" style={{ color: "var(--t-muted)" }}>
                2.4.1
              </span>
            }
          />
        </div>
      </div>
    </div>
  );
}
