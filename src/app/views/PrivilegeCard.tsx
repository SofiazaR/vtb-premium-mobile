import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Circle, FileText, Phone, Plane, QrCode, ShieldCheck } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { privileges } from "../data/vtbPremium";
import { type PremiumLevelId, usePremiumState } from "../context/PremiumStateContext";

const ru = {
  travel: "\u041f\u0423\u0422\u0415\u0428\u0415\u0421\u0422\u0412\u0418\u042f",
  loungeTitle: "\u0411\u0438\u0437\u043d\u0435\u0441-\u0437\u0430\u043b\u044b",
  loungeSubtitle: "\u0414\u043e\u0441\u0442\u0443\u043f \u0432 120+ \u0431\u0438\u0437\u043d\u0435\u0441-\u0437\u0430\u043b\u043e\u0432 \u043f\u043e \u0432\u0441\u0435\u043c\u0443 \u043c\u0438\u0440\u0443 \u0434\u043b\u044f \u0432\u0430\u0441 \u0438 \u0432\u0430\u0448\u0438\u0445 \u0441\u043f\u0443\u0442\u043d\u0438\u043a\u043e\u0432",
  conditionsTitle: "\u0423\u0441\u043b\u043e\u0432\u0438\u044f \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0445 \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0439",
  currentLevel: "\u0442\u0435\u043a\u0443\u0449\u0438\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c",
  moreConditions: "\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435 \u043e\u0431 \u0443\u0441\u043b\u043e\u0432\u0438\u044f\u0445",
  howTitle: "\u041a\u0430\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c\u0441\u044f",
  moreMirPass: "\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435 \u043e Mir Pass",
  morePasses: "\u0411\u043e\u043b\u044c\u0448\u0435 \u043f\u0440\u043e\u0445\u043e\u0434\u043e\u0432",
  seePrime: "\u041f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c \u041f\u0440\u0430\u0439\u043c+",
  getQr: "\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c QR-\u043a\u043e\u0434",
  qrNote: "\u041f\u0440\u043e\u0445\u043e\u0434 \u0430\u043a\u0442\u0438\u0432\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0437\u0430 2 \u0447\u0430\u0441\u0430 \u0434\u043e \u0432\u044b\u043b\u0435\u0442\u0430",
  insuranceTitle: "\u0421\u0442\u0440\u0430\u0445\u043e\u0432\u043a\u0430 \u0432 \u043f\u043e\u0435\u0437\u0434\u043a\u0430\u0445",
  insuranceSubtitle: "\u0412\u0417\u0420 - \u0441\u0442\u0440\u0430\u0445\u043e\u0432\u0430\u043d\u0438\u0435 \u0432\u044b\u0435\u0437\u0436\u0430\u044e\u0449\u0438\u0445 \u0437\u0430 \u0440\u0443\u0431\u0435\u0436",
  policyActive: "\u041f\u043e\u043b\u0438\u0441 \u0430\u043a\u0442\u0438\u0432\u0435\u043d",
  callAssistance: "\u041f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u044c \u0432 \u0430\u0441\u0441\u0438\u0441\u0442\u0430\u043d\u0441",
};

const loungeByLevel: Record<PremiumLevelId, {
  usedLabel: string;
  periodLabel: string;
  alertTitle: string;
  alertText: string;
  highlightIndex: number;
  upgradeText: string;
  isUnlimited: boolean;
}> = {
  base: {
    usedLabel: "\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c 0 \u0438\u0437 0",
    periodLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043e 30.11",
    alertTitle: "\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u043f\u0440\u043e\u0445\u043e\u0434\u044b \u043f\u043e\u043a\u0430 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b.",
    alertText: "\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u0443\u0441\u043b\u043e\u0432\u0438\u044f \u043f\u0430\u043a\u0435\u0442\u0430, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0434\u043e\u0441\u0442\u0443\u043f.",
    highlightIndex: 0,
    upgradeText: "\u041d\u0430 \u0443\u0440\u043e\u0432\u043d\u0435 \u041f\u0440\u0438\u0432\u0438\u043b\u0435\u0433\u0438\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u0434\u043e 8 \u043f\u0440\u043e\u0445\u043e\u0434\u043e\u0432 \u0432 \u043c\u0435\u0441\u044f\u0446, \u043d\u0430 \u041f\u0440\u0430\u0439\u043c+ - \u0434\u043e \u0431\u0435\u0437\u043b\u0438\u043c\u0438\u0442\u0430.",
    isUnlimited: false,
  },
  classic: {
    usedLabel: "\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c 0 \u0438\u0437 2",
    periodLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043e 30.11",
    alertTitle: "\u041b\u0438\u043c\u0438\u0442 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0445 \u043f\u0440\u043e\u0445\u043e\u0434\u043e\u0432 \u043d\u0430 \u044d\u0442\u043e\u0442 \u043c\u0435\u0441\u044f\u0446 \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f.",
    alertText: "\u0421\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u044f \u0431\u0443\u0434\u0435\u0442 \u0441\u043f\u0438\u0441\u0430\u043d\u0430 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e.",
    highlightIndex: 1,
    upgradeText: "\u041d\u0430 \u0443\u0440\u043e\u0432\u043d\u0435 \u041f\u0440\u0438\u0432\u0438\u043b\u0435\u0433\u0438\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u0434\u043e 8 \u043f\u0440\u043e\u0445\u043e\u0434\u043e\u0432 \u0432 \u043c\u0435\u0441\u044f\u0446, \u043d\u0430 \u041f\u0440\u0430\u0439\u043c+ - \u0434\u043e \u0431\u0435\u0437\u043b\u0438\u043c\u0438\u0442\u0430.",
    isUnlimited: false,
  },
  privilege: {
    usedLabel: "\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c 0 \u0438\u0437 8",
    periodLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043e 30.11",
    alertTitle: "\u041b\u0438\u043c\u0438\u0442 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0445 \u043f\u0440\u043e\u0445\u043e\u0434\u043e\u0432 \u043d\u0430 \u044d\u0442\u043e\u0442 \u043c\u0435\u0441\u044f\u0446 \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f.",
    alertText: "\u0421\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u044f \u0431\u0443\u0434\u0435\u0442 \u0441\u043f\u0438\u0441\u0430\u043d\u0430 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e.",
    highlightIndex: 2,
    upgradeText: "\u0412 \u041f\u0440\u0430\u0439\u043c+ \u0431\u0438\u0437\u043d\u0435\u0441-\u0437\u0430\u043b\u044b \u0441\u0442\u0430\u043d\u043e\u0432\u044f\u0442\u0441\u044f \u0431\u0435\u0437\u043b\u0438\u043c\u0438\u0442\u043d\u044b\u043c\u0438 \u043f\u0440\u0438 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0438 \u0443\u0441\u043b\u043e\u0432\u0438\u0439.",
    isUnlimited: false,
  },
  prime: {
    usedLabel: "\u0411\u0435\u0437\u043b\u0438\u043c\u0438\u0442\u043d\u044b\u0435 \u043f\u0440\u043e\u0445\u043e\u0434\u044b",
    periodLabel: "\u0410\u043a\u0442\u0438\u0432\u043d\u043e \u0434\u043e 30.11",
    alertTitle: "\u041f\u0440\u043e\u0445\u043e\u0434\u044b \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b \u0431\u0435\u0437 \u043c\u0435\u0441\u044f\u0447\u043d\u043e\u0433\u043e \u043b\u0438\u043c\u0438\u0442\u0430.",
    alertText: "QR-\u043a\u043e\u0434 \u043d\u0443\u0436\u0435\u043d \u0434\u043b\u044f \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u044f \u0438 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u0433\u043e\u0441\u0442\u044f \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e.",
    highlightIndex: 3,
    upgradeText: "\u0423 \u0432\u0430\u0441 \u0443\u0436\u0435 \u043c\u0430\u043a\u0441\u0438\u043c\u0430\u043b\u044c\u043d\u044b\u0435 \u0443\u0441\u043b\u043e\u0432\u0438\u044f \u043f\u043e \u0431\u0438\u0437\u043d\u0435\u0441-\u0437\u0430\u043b\u0430\u043c.",
    isUnlimited: true,
  },
};

const loungeConditions = [
  ["0 \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0439 \u0432 \u043c\u0435\u0441\u044f\u0446", "\u0435\u0441\u043b\u0438 \u0443\u0441\u043b\u043e\u0432\u0438\u044f \u043f\u0430\u043a\u0435\u0442\u0430 \u043d\u0435 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u044b"],
  ["2 \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u044f \u0432 \u043c\u0435\u0441\u044f\u0446", "\u043f\u0440\u0438 \u0430\u043a\u0442\u0438\u0432\u0430\u0445 \u043e\u0442 2,5 \u043c\u043b\u043d \u20bd"],
  ["8 \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0439 \u0432 \u043c\u0435\u0441\u044f\u0446", "\u0430\u043a\u0442\u0438\u0432\u044b \u043e\u0442 10 \u043c\u043b\u043d \u20bd"],
  ["\u0431\u0435\u0437\u043b\u0438\u043c\u0438\u0442", "\u041f\u0440\u0430\u0439\u043c+ \u043e\u0442 15 \u043c\u043b\u043d \u20bd"],
];

const loungeHowTo = [
  "Mir Pass \u0434\u0430\u0435\u0442 \u0434\u043e\u0441\u0442\u0443\u043f \u043a \u0431\u0438\u0437\u043d\u0435\u0441-\u0437\u0430\u043b\u0430\u043c \u0430\u044d\u0440\u043e\u043f\u043e\u0440\u0442\u043e\u0432 \u0438 \u0436/\u0434 \u0432\u043e\u043a\u0437\u0430\u043b\u043e\u0432 \u0432 \u0420\u043e\u0441\u0441\u0438\u0438 \u0438 \u0437\u0430 \u0433\u0440\u0430\u043d\u0438\u0446\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 ON PASS.",
  "\u0414\u043b\u044f \u0432\u0445\u043e\u0434\u0430 \u043f\u043e\u043a\u0430\u0436\u0438\u0442\u0435 QR-\u043a\u043e\u0434 \u0438\u043b\u0438 \u043d\u0430\u0437\u043e\u0432\u0438\u0442\u0435 Mir Pass ID.",
  "\u0421 \u0441\u043e\u0431\u043e\u0439 \u043c\u043e\u0436\u043d\u043e \u043f\u0440\u043e\u0432\u043e\u0434\u0438\u0442\u044c \u0433\u043e\u0441\u0442\u0435\u0439, \u043a\u0430\u0436\u0434\u043e\u0435 \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0435 \u0443\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e.",
  "\u0418\u0441\u0442\u043e\u0440\u0438\u044e \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0439 \u043c\u043e\u0436\u043d\u043e \u043f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c \u0432 \u043b\u0438\u0447\u043d\u043e\u043c \u043a\u0430\u0431\u0438\u043d\u0435\u0442\u0435 Mir Pass.",
];

function InfoCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl ${className}`} style={{ backgroundColor: "var(--t-surface)", border: "1px solid var(--t-border-hi)" }}>
      {children}
    </section>
  );
}

function LoungeConditions({ activeIndex }: { activeIndex: number }) {
  return (
    <InfoCard className="p-5">
      <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>{ru.conditionsTitle}</h2>
      <div className="mt-6 space-y-5">
        {loungeConditions.map(([title, subtitle], index) => {
          const active = activeIndex === index;
          const isLast = index === loungeConditions.length - 1;

          return (
            <div key={title} className="grid grid-cols-[24px_1fr] gap-3">
              <div className="flex flex-col items-center pt-0.5">
                <Circle size={16} color={active ? "#4A90D9" : "#8D9EB7"} fill={active ? "#EAF3FF" : "transparent"} strokeWidth={2} />
                {!isLast ? <div className="mt-2 h-9 w-px bg-[#8D9EB7]/60" /> : null}
              </div>
              <div>
                {active ? <p className="mb-1 text-xs font-bold leading-[14px] text-[#4A90D9]">{ru.currentLevel}</p> : null}
                <p className="text-base font-bold leading-5" style={{ color: "var(--t-text)" }}>{title}</p>
                <p className="mt-1 text-sm leading-[17px]" style={{ color: "var(--t-muted)" }}>{subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button className="mt-6 text-base font-semibold text-[#4A90D9]">{ru.moreConditions}</button>
    </InfoCard>
  );
}

function LoungeScreen() {
  const { level } = usePremiumState();
  const navigate = useNavigate();
  const lounge = loungeByLevel[level.id];
  const progressWidth = lounge.isUnlimited ? "100%" : level.id === "base" ? "0%" : "100%";

  return (
    <>
      <main className="flex flex-col gap-4 px-4 pb-32 pt-3">
        <section className="flex flex-col items-center gap-3 text-center">
          <div className="flex w-[104px] flex-col items-center gap-2">
            <div className="flex h-[96px] w-[96px] items-center justify-center rounded-2xl bg-white" style={{ border: "1px solid #DFECFF" }}>
              <Plane size={58} color="#071B35" strokeWidth={1.8} />
            </div>
            <p className="text-xs font-bold leading-[14px] text-[#4A90D9]">{ru.travel}</p>
          </div>
          <div>
            <h1 className="text-2xl font-bold leading-7" style={{ color: "var(--t-text)" }}>{ru.loungeTitle}</h1>
            <p className="mt-2 max-w-[360px] text-sm leading-[18px]" style={{ color: "var(--t-muted)" }}>{ru.loungeSubtitle}</p>
          </div>
        </section>

        <InfoCard className="p-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-sm font-bold leading-[17px]" style={{ color: "var(--t-text)" }}>{lounge.usedLabel}</p>
            <p className="text-sm leading-[17px]" style={{ color: "var(--t-text)" }}>{lounge.periodLabel}</p>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#EAF3FF]">
            <div className="h-full rounded-full" style={{ width: progressWidth, background: lounge.isUnlimited ? "linear-gradient(90deg, #34C759 0%, #FFFFFF 100%)" : "linear-gradient(90deg, #F89EA0 0%, #FFFFFF 100%)" }} />
          </div>
        </InfoCard>

        <section className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-2xl border px-5 py-4 text-center" style={{ backgroundColor: lounge.isUnlimited ? "#E8FAF0" : "#FFE6E7", borderColor: lounge.isUnlimited ? "#34C759" : "#EF4444" }}>
          <p className="text-sm font-bold leading-[17px] text-[#071B35]">{lounge.alertTitle}</p>
          <p className="text-sm leading-[17px] text-[#071B35]">{lounge.alertText}</p>
        </section>

        <LoungeConditions activeIndex={lounge.highlightIndex} />

        <InfoCard className="p-5">
          <h2 className="text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>{ru.howTitle}</h2>
          <ul className="mt-5 space-y-3 pl-5">
            {loungeHowTo.map((item) => (
              <li key={item} className="list-disc text-base leading-[21px]" style={{ color: "var(--t-text)" }}>{item}</li>
            ))}
          </ul>
          <button className="mt-6 text-base font-semibold text-[#4A90D9]">{ru.moreMirPass}</button>
        </InfoCard>

        <section className="rounded-2xl bg-[#DFECFF] p-5" style={{ border: "1px solid #DFECFF" }}>
          <p className="text-sm font-bold leading-[17px] text-[#071B35]">{ru.morePasses}</p>
          <p className="mt-4 text-sm leading-[18px] text-[#071B35]">{lounge.upgradeText}</p>
          {!lounge.isUnlimited ? (
            <button onClick={() => navigate("/upgrade")} className="mt-4 text-base font-semibold text-[#4A90D9]">{ru.seePrime}</button>
          ) : null}
        </section>
      </main>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 px-4 pb-4 pt-8" style={{ background: "linear-gradient(to top, var(--t-bg) 65%, rgba(0,0,0,0))" }}>
        <button className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[#4A90D9] px-4 text-lg font-semibold text-white">
          <QrCode size={24} />
          {ru.getQr}
        </button>
        <p className="mt-3 text-center text-sm leading-[17px]" style={{ color: "var(--t-muted)" }}>{ru.qrNote}</p>
      </div>
    </>
  );
}

function LoungeHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center px-3" style={{ backgroundColor: "var(--t-bg)" }}>
      <button onClick={onBack} className="flex h-8 w-8 items-center justify-center rounded-full">
        <ChevronLeft size={24} color="#8A9BB8" />
      </button>
      <div className="flex-1" />
      <div className="h-8 w-8" />
    </header>
  );
}

function InsuranceScreen() {
  return (
    <main className="flex flex-col gap-4 px-4 pb-28 pt-3">
      <InfoCard className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3FF]">
            <ShieldCheck size={24} color="#4A90D9" />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--t-text)" }}>{ru.insuranceTitle}</h1>
            <p className="mt-1 text-xs" style={{ color: "var(--t-muted)" }}>{ru.insuranceSubtitle}</p>
          </div>
        </div>
      </InfoCard>
      <section className="rounded-2xl border p-4" style={{ backgroundColor: "#E8FAF0", borderColor: "#34C759" }}>
        <div className="flex items-center gap-3">
          <CheckCircle2 size={24} color="#12A150" />
          <div>
            <p className="text-base font-bold text-[#071B35]">{ru.policyActive}</p>
            <p className="mt-1 text-xs text-[#12A150]">31.12.2026</p>
          </div>
        </div>
      </section>
      <section className="rounded-2xl border p-4" style={{ backgroundColor: "#FFE8E8", borderColor: "#EF4444" }}>
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} color="#E52B35" />
          <p className="text-sm font-bold text-[#E52B35]">{ru.callAssistance}</p>
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E52B35] px-4 py-4 text-base font-bold text-white">
          <Phone size={20} />
          +7 800 100-20-30
        </button>
      </section>
      <InfoCard className="p-4">
        <div className="flex items-center gap-3">
          <FileText size={22} color="#4A90D9" />
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: "var(--t-text)" }}>PDF</p>
            <p className="text-xs" style={{ color: "var(--t-muted)" }}>VTB-2026-4821</p>
          </div>
          <ChevronRight size={18} color="#8A9BB8" />
        </div>
      </InfoCard>
    </main>
  );
}

function GenericPrivilegeScreen({ detail }: { detail: (typeof privileges)[number] }) {
  const Icon = detail.icon;

  return (
    <main className="px-4 pb-28 pt-4">
      <InfoCard className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3FF]">
            <Icon size={24} color="#4A90D9" />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold" style={{ color: "var(--t-text)" }}>{detail.title}</p>
            <p className="mt-1 text-xs" style={{ color: "var(--t-muted)" }}>{detail.short}</p>
          </div>
        </div>
      </InfoCard>
    </main>
  );
}

export function PrivilegeCard() {
  const navigate = useNavigate();
  const { id } = useParams();
  const detail = privileges.find((item) => item.id === id) ?? privileges[0];
  const isInsurance = id === "insurance";
  const isLounge = id === "lounge";

  if (isLounge) {
    return (
      <div className="flex min-h-full flex-col" style={{ backgroundColor: "var(--t-bg)" }}>
        <LoungeHeader onBack={() => navigate(-1)} />
        <LoungeScreen />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col" style={{ backgroundColor: "var(--t-bg)" }}>
      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 px-3" style={{ backgroundColor: "var(--t-bg)" }}>
        <button onClick={() => navigate(-1)} className="flex h-8 w-8 items-center justify-center rounded-full">
          <ChevronLeft size={24} color="#8A9BB8" />
        </button>
        <h1 className="flex-1 text-center text-xl font-bold leading-6" style={{ color: "var(--t-text)" }}>
          {isInsurance ? ru.insuranceTitle : detail.title}
        </h1>
        <div className="h-8 w-8" />
      </header>
      {isInsurance ? <InsuranceScreen /> : <GenericPrivilegeScreen detail={detail} />}
    </div>
  );
}
