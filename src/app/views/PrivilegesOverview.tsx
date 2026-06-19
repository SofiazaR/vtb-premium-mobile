import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { packages, type PackageId } from "../data/vtbPremium";

export function PrivilegesOverview() {
  const navigate = useNavigate();
  const [activePackage, setActivePackage] = useState<PackageId>("privilege");
  const currentPackage = packages.find((item) => item.id === activePackage) ?? packages[0];

  return (
    <div className="flex min-h-full flex-col pb-8" style={{ backgroundColor: "var(--t-bg)" }}>
      <header
        className="sticky top-0 z-20 flex items-center justify-between px-5 pb-4 pt-8 backdrop-blur"
        style={{ backgroundColor: "var(--t-header)" }}
      >
        <button onClick={() => navigate(-1)} className="-ml-2 rounded-lg p-2" style={{ color: "var(--t-text)" }}>
          <ChevronLeft size={24} />
        </button>
        <span className="rounded-full px-4 py-1 text-xs font-black uppercase tracking-[0.12em]" style={{ backgroundColor: "var(--t-surface)", color: "var(--t-text)" }}>
          ВТБ Premium
        </span>
        <div className="h-10 w-10" />
      </header>

      <section className="px-5 pb-6 pt-4 text-center">
        <h1 className="mx-auto max-w-xs text-4xl font-semibold leading-tight" style={{ color: "var(--t-text)" }}>
          {currentPackage.heroTitle}
        </h1>
      </section>

      <section className="px-5 pb-6">
        <div className="mx-auto flex w-fit gap-2 rounded-full border p-1" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}>
          {packages.map((pack) => (
            <button
              key={pack.id}
              onClick={() => setActivePackage(pack.id)}
              className="rounded-full px-5 py-2.5 text-sm font-semibold"
              style={{ backgroundColor: activePackage === pack.id ? "#0077FF" : "transparent", color: activePackage === pack.id ? "#ffffff" : "var(--t-muted)" }}
            >
              {pack.label}
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 pb-6">
        <div
          className="relative overflow-hidden rounded-3xl border p-5"
          style={{
            background: "linear-gradient(135deg, var(--t-card-gradient-from), var(--t-card-gradient-to))",
            borderColor: "rgba(56,189,248,0.28)",
          }}
        >
          <div className="relative">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#38BDF8" }}>
                  {activePackage === "privilege" ? "Текущий уровень" : "Следующий пакет"}
                </p>
                <h2 className="text-2xl font-semibold" style={{ color: "var(--t-text)" }}>
                  {currentPackage.statusTitle}
                </h2>
                <p className="mt-2 max-w-xs text-base leading-snug" style={{ color: "var(--t-muted)" }}>
                  {currentPackage.statusSubtitle}
                </p>
              </div>
              <span
                className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ backgroundColor: activePackage === "privilege" ? "#34D399" : "var(--t-surface)", color: activePackage === "privilege" ? "#06281C" : "var(--t-text)" }}
              >
                {currentPackage.statusLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {currentPackage.highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border p-4" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}>
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "var(--t-overlay)" }}>
                      <Icon size={20} style={{ color: "#0077FF" }} />
                    </div>
                    <p className="text-base font-semibold leading-snug" style={{ color: "var(--t-text)" }}>{item.title}</p>
                    <p className="mt-1 text-sm leading-snug" style={{ color: "var(--t-muted)" }}>{item.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-6">
        <h3 className="mb-3 text-lg font-semibold" style={{ color: "var(--t-text)" }}>
          Условия уровня
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {currentPackage.tiers.map((tier) => (
            <div key={tier.title} className="rounded-2xl border px-2 py-3 text-center" style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border)" }}>
              <p className="text-xs font-semibold" style={{ color: "var(--t-text)" }}>{tier.title}</p>
              <p className="mt-1 text-[10px] leading-tight" style={{ color: "var(--t-muted)" }}>{tier.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5">
        <Link
          to="/privileges/catalog?category=travel"
          className="flex items-center justify-between rounded-3xl bg-[#0077FF] px-5 py-4 text-base font-semibold text-white"
        >
          <span>Открыть каталог привилегий</span>
          <ChevronRight size={20} />
        </Link>
      </section>
    </div>
  );
}
