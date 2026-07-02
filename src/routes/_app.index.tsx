import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Sparkles, TrendingUp, Trophy, Zap } from "lucide-react";
import { CoinFlipGame } from "@/components/games";
import { SectionTitle } from "@/components/AppShell";
import { useWallet } from "@/hooks/use-wallet";
import { useAuth } from "@/hooks/use-auth";
import { PillButton } from "@/components/PillButton";
import { Astronaut } from "@/components/Astronaut";
import { SocialDoodle } from "@/components/SocialDoodle";
import { PacmanLoader } from "@/components/PacmanLoader";

export const Route = createFileRoute("/_app/")({
  component: HomePage,
});

const featured: { id: "coinflip" | "dice" | "slots" | "scratch"; title: string; emoji: string }[] = [
  { id: "coinflip", title: "Coin Flip", emoji: "🪙" },
  { id: "dice", title: "Dice Roll", emoji: "🎲" },
  { id: "slots", title: "Lucky Slots", emoji: "🎰" },
  { id: "scratch", title: "Scratch & Win", emoji: "🎟️" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.08, type: "spring", stiffness: 300, damping: 22 },
  }),
};

function HomePage() {
  const { transactions, balance } = useWallet();
  const auth = useAuth();
  const wins = transactions.filter((t) => t.kind === "win").length;
  const biggest = transactions.reduce((m, t) => (t.amount > m ? t.amount : m), 0);
  const displayBalance = auth.appUser?.BALANCE ?? balance;

  return (
    <div className="space-y-4">
      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="candy-card relative overflow-hidden p-5"
        style={{ background: "linear-gradient(135deg, oklch(0.55 0.24 308 / 80%), oklch(0.35 0.22 280 / 90%))" }}
      >
        <div className="absolute -right-6 -top-6 opacity-80 pointer-events-none">
          <Astronaut scale={0.4} />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Welcome to</p>
          <h1 className="font-display text-[28px] sm:text-3xl leading-tight text-stroke mt-0.5">Lucky Pop Arcade</h1>
          <p className="mt-1.5 max-w-[78%] text-[12px] font-semibold text-white/80 leading-relaxed">
            Tap, flip, spin and scratch your way to coins. Pure cartoon fun.
          </p>
        </div>
        <div className="mt-3.5 flex items-center gap-2.5 relative z-10">
          <Link to="/games">
            <PillButton>
              <Zap className="mr-1 inline h-4 w-4" /> Play now
            </PillButton>
          </Link>
          <span className="text-[10px] font-bold uppercase text-white/60">No real money · 18+</span>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Balance", value: displayBalance.toLocaleString(), icon: TrendingUp, bg: "oklch(0.80 0.18 165 / 15%)", iconColor: "text-emerald-400" },
          { label: "Wins", value: wins, icon: Trophy, bg: "oklch(0.86 0.18 90 / 15%)", iconColor: "text-amber-400" },
          { label: "Best", value: biggest > 0 ? `+${biggest}` : "—", icon: Flame, bg: "oklch(0.72 0.24 12 / 15%)", iconColor: "text-rose-400" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="candy-card p-3 text-center"
          >
            <s.icon className={`mx-auto h-4 w-4 ${s.iconColor}`} />
            <p className="mt-1.5 font-display text-lg leading-none tabular-nums text-white">{s.value}</p>
            <p className="text-[9px] font-black uppercase tracking-wider text-white/35 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <PacmanLoader />

      {/* Featured games grid */}
      <SectionTitle icon={<Sparkles className="h-5 w-5 text-[color:var(--candy)]" />} title="Featured Games" subtitle="Tap to play" />
      <div className="grid grid-cols-2 gap-3">
        {featured.map((g, i) => (
          <motion.div
            key={g.id}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <Link
              to="/games"
              search={{ tab: g.id }}
              className="candy-card group relative flex h-[140px] flex-col items-center justify-center gap-3 overflow-hidden text-center"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Emoji */}
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                className="text-5xl drop-shadow-xl brightness-110"
              >
                {g.emoji}
              </motion.span>

              {/* Label */}
              <div className="flex flex-col items-center gap-1">
                <span className="font-display text-sm font-bold tracking-wide text-white">{g.title}</span>
                <div className="flex items-center gap-1.5 opacity-50">
                  <div className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">Live</span>
                </div>
              </div>

              {/* Bottom hover bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick play */}
      <SectionTitle icon={<Zap className="h-5 w-5 text-[color:var(--candy)]" />} title="Quick Flip" subtitle="One tap. One coin. One win." />
      <div className="candy-card p-4">
        <CoinFlipGame />
      </div>

      <SocialDoodle />
    </div>
  );
}
