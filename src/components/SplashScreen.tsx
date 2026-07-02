import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SPARKLE_POSITIONS = [
  { top: "15%", left: "18%", delay: 0, size: "text-xl" },
  { top: "28%", left: "80%", delay: 0.3, size: "text-2xl" },
  { top: "60%", left: "12%", delay: 0.6, size: "text-lg" },
  { top: "70%", left: "85%", delay: 0.9, size: "text-2xl" },
  { top: "45%", left: "50%", delay: 1.2, size: "text-xl" },
  { top: "82%", left: "35%", delay: 0.4, size: "text-lg" },
  { top: "22%", left: "55%", delay: 1.5, size: "text-sm" },
];

export function SplashScreen({ onDone, duration = 4500 }: { onDone: () => void; duration?: number }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 500);
    }, duration);
    return () => clearTimeout(t);
  }, [duration, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden"
          style={{ background: "#050507" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full animate-breathe"
              style={{ background: "radial-gradient(circle, oklch(0.86 0.17 83 / 12%) 0%, transparent 70%)" }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-[200px] h-[200px] rounded-full animate-breathe"
              style={{ background: "radial-gradient(circle, oklch(0.62 0.22 305 / 8%) 0%, transparent 70%)", animationDelay: "1.5s" }}
            />
          </div>

          {/* Sparkles */}
          {SPARKLE_POSITIONS.map((s, i) => (
            <span
              key={i}
              className={`pointer-events-none absolute text-[color:var(--gold)] animate-sparkle ${s.size}`}
              style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
              aria-hidden
            >
              ✦
            </span>
          ))}

          <div className="relative z-10 flex flex-col items-center px-6">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 13, delay: 0.1 }}
              className="relative"
            >
              <div
                className="absolute inset-0 -m-8 rounded-[48px] animate-pulse-glow"
                style={{ background: "var(--gradient-gold)", filter: "blur(24px)", opacity: 0.45 }}
              />
              <div
                className="relative grid h-28 w-28 place-items-center rounded-[32px] text-6xl animate-dice"
                style={{
                  background: "linear-gradient(165deg, oklch(0.96 0.03 90), oklch(0.80 0.05 82))",
                  boxShadow:
                    "inset 0 -5px 0 oklch(0.55 0.06 80 / 55%), inset 0 5px 0 oklch(1 0 0 / 65%), 0 28px 60px -12px rgba(0,0,0,0.7), 0 0 0 3px oklch(0.86 0.17 83 / 50%)",
                }}
              >
                🎲
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-8 font-display text-4xl tracking-wider"
              style={{
                background: "linear-gradient(180deg, oklch(0.96 0.14 96), oklch(0.74 0.19 67))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              LUCKY POP
            </motion.h1>

            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-2 text-[11px] font-bold uppercase tracking-[0.45em] text-[color:var(--muted-foreground)]"
            >
              Premium Arcade
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-10 h-1.5 w-48 overflow-hidden rounded-full"
              style={{ background: "oklch(0.18 0.04 284)" }}
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: duration / 1000 - 1.2, ease: "easeInOut" }}
                className="h-full rounded-full relative overflow-hidden"
                style={{ background: "var(--gradient-gold)" }}
              >
                <div className="absolute inset-0 shimmer-strip opacity-40" />
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]"
            >
              Loading your arcade…
            </motion.p>
          </div>

          <p className="absolute bottom-6 left-0 right-0 text-center text-[10px] font-semibold uppercase tracking-widest text-[color:var(--muted-foreground)]">
            © {new Date().getFullYear()} Lucky Pop · 18+ Play Responsibly
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
