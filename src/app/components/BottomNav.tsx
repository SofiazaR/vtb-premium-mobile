import { NavLink } from "react-router";
import { Home, Star, List, History, Settings } from "lucide-react";

const navItems = [
  { to: "/", icon: Home, label: "Главная" },
  { to: "/status", icon: Star, label: "Статус" },
  { to: "/privileges", icon: List, label: "Услуги" },
  { to: "/history", icon: History, label: "Выгода" },
  { to: "/settings", icon: Settings, label: "Настройки" },
];

export function BottomNav() {
  return (
    <nav
      className="absolute bottom-0 left-0 right-0 backdrop-blur-md border-t pb-safe transition-colors duration-300"
      style={{
        backgroundColor: "var(--t-nav)",
        borderColor: "var(--t-border)",
      }}
    >
      <div className="flex h-16 items-center justify-around px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className="flex w-full flex-col items-center justify-center gap-1 transition-colors"
            style={({ isActive }) => ({
              color: isActive ? "#0077FF" : "var(--t-muted)",
            })}
          >
            <Icon size={20} strokeWidth={1.8} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
