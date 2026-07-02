import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { SectionTitle } from "@/components/AppShell";
import { CoinFlipGame, DiceGame, ScratchGame, SlotsGame } from "@/components/games";

const tabs = [
  { id: "coinflip", label: "Coin", emoji: "🪙", Comp: CoinFlipGame },
  { id: "dice", label: "Dice", emoji: "🎲", Comp: DiceGame },
  { id: "slots", label: "Slots", emoji: "🎰", Comp: SlotsGame },
  { id: "scratch", label: "Scratch", emoji: "🎟️", Comp: ScratchGame },
] as const;

const searchSchema = z.object({
  tab: z.enum(["coinflip", "dice", "slots", "scratch"]).optional(),
});

export const Route = createFileRoute("/_app/games")({
  validateSearch: searchSchema,
  component: GamesPage,
});

function GamesPage() {
  const { tab = "coinflip" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const Active = tabs.find((t) => t.id === tab)?.Comp ?? CoinFlipGame;
  const meta = tabs.find((t) => t.id === tab) ?? tabs[0];

  return (
    <div>
      <SectionTitle title="Arcade Floor" subtitle="Pick a game and tap to play" />

      {/* Tabs */}
      <div className="candy-card mb-3 flex items-center gap-1 bg-[color:var(--surface-2)] p-1">
        {tabs.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              onClick={() => navigate({ search: { tab: t.id } })}
              className="relative flex-1 rounded-2xl px-2 py-2 text-xs font-extrabold"
            >
              {active && (
                <motion.span
                  layoutId="games-tab"
                  className="absolute inset-0 rounded-2xl bg-[color:var(--candy)]"
                  transition={{ type: "spring", stiffness: 480, damping: 32 }}
                />
              )}
              <span className={`relative z-10 flex items-center justify-center gap-1 ${active ? "text-white" : "text-[color:var(--grape)]"}`}>
                <span className="text-base">{t.emoji}</span>
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 360, damping: 26 }}
          className="candy-card bg-[color:var(--surface-2)] p-4"
        >
          <h3 className="mb-3 text-center font-display text-2xl">
            {meta.emoji} {meta.label}
          </h3>
          <Active />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
