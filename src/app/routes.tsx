import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from "react-router";
import { BottomNav } from "./components/BottomNav";
import { Dashboard } from "./views/Dashboard";
import { StatusDetails } from "./views/StatusDetails";
import { PrivilegesCatalog } from "./views/PrivilegesCatalog";
import { PrivilegeCard } from "./views/PrivilegeCard";
import { BenefitsHistory } from "./views/BenefitsHistory";
import { PersonalManager } from "./views/PersonalManager";
import { Settings } from "./views/Settings";
import { ThemeProvider, useTheme, DARK_VARS, LIGHT_VARS } from "./context/ThemeContext";
import { PremiumStateProvider } from "./context/PremiumStateContext";
import { UpgradeLevel } from "./views/UpgradeLevel";
import { TopUpBalance } from "./views/TopUpBalance";
import { TopUpSuccess } from "./views/TopUpSuccess";
import { NewLevel } from "./views/NewLevel";

function AppLayout() {
  const { theme } = useTheme();
  const location = useLocation();
  const vars = theme === "dark" ? DARK_VARS : LIGHT_VARS;
  const hideBottomNav =
    location.pathname === "/status" ||
    location.pathname === "/manager" ||
    location.pathname.startsWith("/upgrade") ||
    /^\/privileges\/[^/]+$/.test(location.pathname);

  return (
    <div
      className="flex justify-center min-h-screen font-sans transition-colors duration-300"
      style={{
        backgroundColor: theme === "dark" ? "#050d18" : "#DCE8F8",
        ...vars,
      }}
    >
      <div
        className="w-full max-w-md min-h-screen relative flex flex-col shadow-2xl overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: "var(--t-bg)", color: "var(--t-text)" }}
      >
        <ScrollRestoration />
        <div className={`flex-1 overflow-y-auto no-scrollbar ${hideBottomNav ? "" : "pb-20"}`}>
          <Outlet />
        </div>
        {hideBottomNav ? null : <BottomNav />}
      </div>
    </div>
  );
}

function Root() {
  return (
    <ThemeProvider>
      <PremiumStateProvider>
        <AppLayout />
      </PremiumStateProvider>
    </ThemeProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "status", Component: StatusDetails },
      { path: "privileges", Component: PrivilegesCatalog },
      { path: "privileges/catalog", Component: PrivilegesCatalog },
      { path: "privileges/:id", Component: PrivilegeCard },
      { path: "history", Component: BenefitsHistory },
      { path: "manager", Component: PersonalManager },
      { path: "settings", Component: Settings },
      { path: "upgrade", Component: UpgradeLevel },
      { path: "upgrade/top-up", Component: TopUpBalance },
      { path: "upgrade/success", Component: TopUpSuccess },
      { path: "upgrade/new-level", Component: NewLevel },
    ],
  },
]);
