import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Gift, Trophy } from "lucide-react";
import { SectionTitle } from "@/components/AppShell";
import { useWallet } from "@/hooks/use-wallet";
import { HistoryStatCard } from "@/components/HistoryStatCard";
import { MonthlyRevenueCard } from "@/components/MonthlyRevenueCard";

export const Route = createFileRoute("/_app/history")({
  component: HistoryPage,
});

function HistoryPage() {
  const { transactions, totalWins, totalBets } = useWallet();

  return (
    <div>
      <SectionTitle icon={<Trophy className="h-5 w-5 text-[color:var(--candy)]" />} title="Activity" subtitle={`${transactions.length} entries`} />

      {/* Summary Card */}
      <div className="mb-4">
        <HistoryStatCard totalWins={totalWins} totalBets={totalBets} />
      </div>

      {/* Revenue Card */}
      <div className="mb-6">
        <MonthlyRevenueCard />
      </div>

      {transactions.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="candy-card p-8 text-center"
        >
          <p className="text-5xl">🎈</p>
          <p className="mt-3 font-display text-lg text-white">No bets yet</p>
          <p className="text-xs font-semibold text-[color:var(--muted-foreground)]">Play a game to start your story.</p>
        </motion.div>
      ) : (
        <ul className="space-y-2">
          {transactions.map((t, i) => {
            const positive = t.amount > 0;
            const Icon = t.kind === "topup" ? Gift : positive ? ArrowUpRight : ArrowDownLeft;
            const accent = t.kind === "topup"
              ? "text-[color:var(--sun)]"
              : positive
              ? "text-[color:var(--win)]"
              : "text-[color:var(--loss)]";
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.025, 0.35) }}
                className="candy-card flex items-center gap-3 p-3"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/6" style={{ background: "var(--surface-2)" }}>
                  <Icon className={`h-5 w-5 ${accent}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm text-white">{t.game}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[color:var(--muted-foreground)]">
                    {t.kind} · {new Date(t.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`font-display tabular-nums ${positive ? "text-[color:var(--win)]" : t.amount < 0 ? "text-[color:var(--loss)]" : ""}`}>
                    {positive ? "+" : ""}{t.amount}
                  </p>
                  <p className="text-[10px] font-bold text-[color:var(--muted-foreground)]">bal {t.balanceAfter}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
