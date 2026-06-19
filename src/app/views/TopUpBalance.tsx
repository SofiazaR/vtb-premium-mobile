import { ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { formatRub, usePremiumState } from "../context/PremiumStateContext";

export function TopUpBalance() {
  const navigate = useNavigate();
  const { balance, setBalance, nextLevel, amountToNext } = usePremiumState();
  const defaultAmount = Math.max(100_000, amountToNext);
  const [amount, setAmount] = useState(defaultAmount);
  const newBalance = useMemo(() => balance + Math.max(0, amount), [amount, balance]);

  const submit = () => {
    setBalance(newBalance);
    navigate("/upgrade/success", { replace: true });
  };

  return (
    <div className="flex min-h-full flex-col gap-5 px-3 pb-8 pt-4" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="flex h-6 items-center justify-between">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full" style={{ color: "var(--t-text)" }}>
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <h1 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>Пополнить баланс</h1>
        <div className="w-6" />
      </header>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <p className="text-sm" style={{ color: "var(--t-muted)" }}>Карта другого банка</p>
        <div className="mt-4 flex items-center gap-3 rounded-2xl p-4" style={{ backgroundColor: "var(--t-bg)" }}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4A90D9] text-white">
            <CreditCard size={22} />
          </div>
          <div>
            <p className="text-base font-bold" style={{ color: "var(--t-text)" }}>•••• 4821</p>
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>МИР, другой банк</p>
          </div>
        </div>
      </section>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <label className="text-xs font-semibold" style={{ color: "var(--t-muted)" }}>
          Сумма пополнения
        </label>
        <div className="mt-2 flex items-center gap-2">
          <input
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            inputMode="numeric"
            className="h-14 min-w-0 flex-1 rounded-2xl border px-4 text-2xl font-bold outline-none"
            style={{
              backgroundColor: "var(--t-bg)",
              borderColor: "var(--t-border-hi)",
              color: "var(--t-text)",
            }}
          />
          <span className="text-2xl font-bold" style={{ color: "var(--t-text)" }}>₽</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[1_000_000, 3_000_000, 5_000_000].map((quickAmount) => (
            <button
              key={quickAmount}
              onClick={() => setAmount(quickAmount)}
              className="rounded-xl px-2 py-2 text-xs font-semibold"
              style={{ backgroundColor: "var(--t-overlay)", color: "var(--t-text)" }}
            >
              +{formatRub(quickAmount)}
            </button>
          ))}
        </div>
      </section>

      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: "var(--t-surface)", borderColor: "var(--t-border-hi)" }}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck size={24} className="mt-0.5 text-[#34C759]" />
          <div>
            <p className="text-base font-bold" style={{ color: "var(--t-text)" }}>После пополнения</p>
            <p className="mt-1 text-sm leading-snug" style={{ color: "var(--t-muted)" }}>
              Баланс станет {formatRub(newBalance)}. {nextLevel ? `Если сумма достигнет ${formatRub(nextLevel.threshold)}, уровень обновится автоматически.` : "У вас уже максимальный уровень."}
            </p>
          </div>
        </div>
      </section>

      <button
        onClick={submit}
        className="mt-auto h-12 rounded-2xl bg-[#4A90D9] text-base font-semibold text-white"
      >
        Пополнить
      </button>
    </div>
  );
}
