import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Coins, Sparkles } from "lucide-react";
import { useState } from "react";
import { useWallet } from "@/hooks/use-wallet";
import { PopButton } from "@/components/AppShell";

type Outcome = { delta: number; label: string; win: boolean; detail?: string };

const BET_OPTIONS = [10, 50, 100, 250];

export function BetControls({
  stake,
  setStake,
  max,
}: {
  stake: number;
  setStake: (n: number) => void;
  max: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {BET_OPTIONS.map((v) => (
        <motion.button
          key={v}
          whileTap={{ scale: 0.9 }}
          onClick={() => setStake(v)}
          disabled={v > max}
          className={`candy-pill px-3 py-1.5 text-sm font-extrabold transition ${
            stake === v ? "bg-[color:var(--candy)] text-white" : "bg-[color:var(--surface-2)] text-[color:var(--card-foreground)]"
          } disabled:opacity-40`}
        >
          <Coins className="mr-1 inline h-3.5 w-3.5" /> {v}
        </motion.button>
      ))}
    </div>
  );
}

export function OutcomeBanner({ outcome }: { outcome: Outcome | null }) {
  return (
    <AnimatePresence>
      {outcome && (
        <motion.div
          key={outcome.label + outcome.delta}
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 380, damping: 18 }}
          className={`candy-pill mx-auto mt-3 inline-flex items-center gap-2 px-4 py-2 font-display ${
            outcome.win ? "bg-[color:var(--mint)] animate-win" : "bg-[color:var(--loss)]/15 animate-loss text-[color:var(--loss)]"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          {outcome.label} {outcome.delta > 0 ? `+${outcome.delta}` : outcome.delta}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function fireConfetti() {
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#ff6b9b", "#ffd23f", "#56e0b6", "#7ad7ff", "#b388ff"],
  });
}

/* ===================== COIN FLIP ===================== */
export function CoinFlipGame() {
  const { balance, addTransaction } = useWallet();
  const [stake, setStake] = useState(50);
  const [choice, setChoice] = useState<"heads" | "tails">("heads");
  const [flipping, setFlipping] = useState(false);
  const [face, setFace] = useState<"heads" | "tails">("heads");
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const play = () => {
    if (flipping || stake > balance) return;
    setFlipping(true);
    setOutcome(null);
    addTransaction("bet", "Coin Flip", -stake, { choice });
    setTimeout(() => {
      const result = Math.random() < 0.5 ? "heads" : "tails";
      setFace(result);
      const win = result === choice;
      const payout = win ? stake * 2 : 0;
      if (win) {
        addTransaction("win", "Coin Flip", payout, { result });
        fireConfetti();
      } else {
        addTransaction("loss", "Coin Flip", 0, { result });
      }
      setOutcome({ win, delta: win ? stake : -stake, label: win ? "You won!" : "Try again!" });
      setFlipping(false);
    }, 1600);
  };

  return (
    <div className="text-center">
      <div className="mx-auto grid h-36 w-36 place-items-center">
        <motion.div
          animate={flipping ? { rotateY: 1800, scale: [1, 1.15, 1] } : { rotateY: face === "heads" ? 0 : 180 }}
          transition={flipping ? { duration: 1.6, ease: [0.4, 0.1, 0.2, 1] } : { type: "spring", stiffness: 200 }}
          className="grid h-32 w-32 place-items-center rounded-full chunky-border bg-[color:var(--sun)] pop-shadow text-5xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          {face === "heads" ? "👑" : "⭐"}
        </motion.div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {(["heads", "tails"] as const).map((s) => (
          <PopButton
            key={s}
            variant={choice === s ? "primary" : "ghost"}
            onClick={() => setChoice(s)}
          >
            {s === "heads" ? "👑 Heads" : "⭐ Tails"}
          </PopButton>
        ))}
      </div>

      <div className="mt-4">
        <BetControls stake={stake} setStake={setStake} max={balance} />
      </div>

      <OutcomeBanner outcome={outcome} />

      <div className="mt-4">
        <PopButton variant="grape" onClick={play} disabled={flipping || stake > balance} className="w-full">
          {flipping ? "Flipping…" : `Flip for ${stake}`}
        </PopButton>
      </div>
    </div>
  );
}

/* ===================== DICE ROLL ===================== */
const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

export function DiceGame() {
  const { balance, addTransaction } = useWallet();
  const [stake, setStake] = useState(50);
  const [target, setTarget] = useState<"high" | "low">("high"); // high=4-6, low=1-3
  const [rolling, setRolling] = useState(false);
  const [dice, setDice] = useState(3);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const play = () => {
    if (rolling || stake > balance) return;
    setRolling(true);
    setOutcome(null);
    addTransaction("bet", "Dice Roll", -stake, { target });
    let ticks = 0;
    const id = setInterval(() => {
      setDice(Math.floor(Math.random() * 6) + 1);
      ticks++;
      if (ticks > 14) {
        clearInterval(id);
        const final = Math.floor(Math.random() * 6) + 1;
        setDice(final);
        const win = target === "high" ? final >= 4 : final <= 3;
        const payout = win ? stake * 2 : 0;
        if (win) {
          addTransaction("win", "Dice Roll", payout, { final });
          fireConfetti();
        } else {
          addTransaction("loss", "Dice Roll", 0, { final });
        }
        setOutcome({ win, delta: win ? stake : -stake, label: win ? "Lucky roll!" : "Tough roll!" });
        setRolling(false);
      }
    }, 80);
  };

  return (
    <div className="text-center">
      <motion.div
        animate={rolling ? { rotate: [0, -10, 12, -8, 0], scale: [1, 1.08, 1] } : { rotate: 0 }}
        transition={{ duration: 0.5, repeat: rolling ? Infinity : 0 }}
        className="mx-auto grid h-32 w-32 place-items-center rounded-3xl chunky-border bg-[color:var(--surface-2)] pop-shadow text-7xl"
      >
        {DICE_FACES[dice - 1]}
      </motion.div>

      <div className="mt-4 flex justify-center gap-2">
        <PopButton variant={target === "low" ? "primary" : "ghost"} onClick={() => setTarget("low")}>
          Low 1–3
        </PopButton>
        <PopButton variant={target === "high" ? "primary" : "ghost"} onClick={() => setTarget("high")}>
          High 4–6
        </PopButton>
      </div>

      <div className="mt-4">
        <BetControls stake={stake} setStake={setStake} max={balance} />
      </div>

      <OutcomeBanner outcome={outcome} />

      <div className="mt-4">
        <PopButton variant="secondary" onClick={play} disabled={rolling || stake > balance} className="w-full">
          {rolling ? "Rolling…" : `Roll for ${stake}`}
        </PopButton>
      </div>
    </div>
  );
}

/* ===================== SLOTS ===================== */
const SYMBOLS = ["🍒", "🍋", "🍇", "🔔", "⭐", "💎"];

function Reel({ symbol, spinning, delay }: { symbol: string; spinning: boolean; delay: number }) {
  return (
    <div className="relative grid h-20 w-16 place-items-center overflow-hidden rounded-2xl chunky-border bg-[color:var(--surface-2)] pop-shadow-sm">
      <motion.div
        animate={spinning ? { y: [-160, 0] } : { y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay }}
        className="text-4xl"
      >
        {symbol}
      </motion.div>
    </div>
  );
}

export function SlotsGame() {
  const { balance, addTransaction } = useWallet();
  const [stake, setStake] = useState(50);
  const [reels, setReels] = useState(["🍒", "🍋", "🍇"]);
  const [spinning, setSpinning] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const play = () => {
    if (spinning || stake > balance) return;
    setSpinning(true);
    setOutcome(null);
    addTransaction("bet", "Slots", -stake);
    setTimeout(() => {
      const next = [0, 1, 2].map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
      // Bias for some near-misses
      setReels(next);
      const allMatch = next[0] === next[1] && next[1] === next[2];
      const twoMatch = !allMatch && (next[0] === next[1] || next[1] === next[2] || next[0] === next[2]);
      let mult = 0;
      if (allMatch) mult = next[0] === "💎" ? 10 : 5;
      else if (twoMatch) mult = 1;
      const payout = stake * mult;
      const win = payout > stake;
      if (payout > 0) {
        addTransaction(win ? "win" : "loss", "Slots", payout, { reels: next });
        if (win) fireConfetti();
      } else {
        addTransaction("loss", "Slots", 0, { reels: next });
      }
      setOutcome({
        win,
        delta: payout - stake,
        label: allMatch ? "JACKPOT!" : twoMatch ? "Small win!" : "No match",
      });
      setSpinning(false);
    }, 950);
  };

  return (
    <div className="text-center">
      <div className="mx-auto flex w-fit items-center justify-center gap-2 rounded-3xl chunky-border bg-[color:var(--grape)] p-3 pop-shadow">
        {reels.map((s, i) => (
          <Reel key={i} symbol={s} spinning={spinning} delay={i * 0.15} />
        ))}
      </div>

      <div className="mt-4">
        <BetControls stake={stake} setStake={setStake} max={balance} />
      </div>

      <OutcomeBanner outcome={outcome} />

      <div className="mt-4">
        <PopButton variant="primary" onClick={play} disabled={spinning || stake > balance} className="w-full">
          {spinning ? "Spinning…" : `Spin for ${stake}`}
        </PopButton>
      </div>
      <p className="mt-2 text-[11px] font-semibold text-[color:var(--grape)]/70">
        3× match pays 5x · 💎💎💎 pays 10x · 2× match returns bet
      </p>
    </div>
  );
}

/* ===================== SCRATCH ===================== */
export function ScratchGame() {
  const { balance, addTransaction } = useWallet();
  const [stake, setStake] = useState(50);
  const [revealed, setRevealed] = useState<(string | null)[]>([null, null, null, null, null, null]);
  const [playing, setPlaying] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [cardKey, setCardKey] = useState(0);
  const [winSymbol, setWinSymbol] = useState<string>("");

  const start = () => {
    if (playing || stake > balance) return;
    setPlaying(true);
    setOutcome(null);
    setRevealed([null, null, null, null, null, null]);
    setCardKey((k) => k + 1);
    addTransaction("bet", "Scratch", -stake);
    // Decide outcome: ~28% win
    const willWin = Math.random() < 0.28;
    const symbols = ["🍀", "🎁", "🌈", "🎈", "🐻", "⭐"];
    const pickedWin = symbols[Math.floor(Math.random() * symbols.length)];
    setWinSymbol(willWin ? pickedWin : "");
    const arr: string[] = [];
    if (willWin) {
      arr.push(pickedWin, pickedWin, pickedWin);
      const others = symbols.filter((s) => s !== pickedWin);
      arr.push(others[0], others[1], others[2]);
      // shuffle
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    } else {
      // ensure no 3 identical
      while (arr.length < 6) {
        const pick = symbols[Math.floor(Math.random() * symbols.length)];
        const count = arr.filter((s) => s === pick).length;
        if (count < 2) arr.push(pick);
      }
    }
    (window as any).__scratch = arr;
  };

  const reveal = (idx: number) => {
    if (!playing || revealed[idx]) return;
    const arr = (window as any).__scratch as string[];
    const next = [...revealed];
    next[idx] = arr[idx];
    setRevealed(next);
    if (next.every((v) => v !== null)) {
      const counts: Record<string, number> = {};
      next.forEach((s) => (counts[s!] = (counts[s!] || 0) + 1));
      const winSym = Object.entries(counts).find(([, c]) => c >= 3)?.[0];
      if (winSym) {
        const payout = stake * 3;
        addTransaction("win", "Scratch", payout, { symbol: winSym });
        setOutcome({ win: true, delta: stake * 2, label: "3 match!" });
        fireConfetti();
      } else {
        addTransaction("loss", "Scratch", 0);
        setOutcome({ win: false, delta: -stake, label: "No 3-match" });
      }
      setPlaying(false);
    }
  };

  return (
    <div className="text-center">
      <div key={cardKey} className="mx-auto grid w-fit grid-cols-3 gap-2 rounded-3xl chunky-border bg-[color:var(--bubble)] p-3 pop-shadow">
        {revealed.map((v, i) => (
          <motion.button
            key={i}
            onClick={() => reveal(i)}
            disabled={!playing || v !== null}
            whileTap={{ scale: 0.85 }}
            className="relative grid h-16 w-16 place-items-center overflow-hidden rounded-2xl chunky-border bg-[color:var(--surface-2)] text-3xl"
          >
            {v ? (
              <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 400 }}>
                {v}
              </motion.span>
            ) : (
              <span className="absolute inset-0 grid place-items-center bg-[color:var(--sun)] text-xs font-extrabold uppercase">
                {playing ? "Scratch" : "—"}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <div className="mt-4">
        <BetControls stake={stake} setStake={setStake} max={balance} />
      </div>

      <OutcomeBanner outcome={outcome} />

      <div className="mt-4">
        <PopButton variant="mint" onClick={start} disabled={playing || stake > balance} className="w-full">
          {playing ? "Tap squares to reveal" : `New ticket — ${stake}`}
        </PopButton>
      </div>
      <p className="mt-2 text-[11px] font-semibold text-[color:var(--grape)]/70">
        Match 3 symbols, win 3× your bet {winSymbol && playing ? "" : ""}
      </p>
    </div>
  );
}
