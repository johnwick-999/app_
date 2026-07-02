import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Coins, Gift, Home, LogOut, Sparkles, Trophy, User, Wallet } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useWallet } from "@/hooks/use-wallet";
import { useAuth } from "@/hooks/use-auth";
import { SplashScreen } from "@/components/SplashScreen";
import { AuthModal } from "@/components/AuthModal";
import { NoInternet } from "@/components/NoInternet";
import { MidnightSky } from "@/components/MidnightSky";
import { SquareLoader } from "@/components/SquareLoader";

const navItems = [
  { to: "/",        label: "Home",    icon: Home },
  { to: "/games",   label: "Games",   icon: Sparkles },
  { to: "/news",    label: "News",    icon: Bell },
  { to: "/wallet",  label: "Wallet",  icon: Wallet },
  { to: "/history", label: "History", icon: Trophy },
  { to: "/profile", label: "Me",      icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { balance, profile, claimDailyBonus, transactions } = useWallet();
  const auth = useAuth();
  const [popDelta, setPopDelta]           = useState<number | null>(null);
  const [bonusFlash, setBonusFlash]       = useState(false);
  const [splashDone, setSplashDone]       = useState(false);
  const [authOpen, setAuthOpen]           = useState(false);
  const [showBonusStrip, setShowBonusStrip] = useState(true);
  const [isOffline, setIsOffline]         = useState(false);
  const location = useLocation();

  // Determine display name: prefer Supabase app table name, then auth user, then wallet profile
  const displayName = auth.appUser?.NAME || auth.user?.email?.split("@")[0] || profile.name;
  const displayBalance = auth.appUser?.BALANCE ?? balance;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const skip = sessionStorage.getItem("luckypop:splash-shown");
    if (skip) setSplashDone(true);

    const handleOnline  = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online",  handleOnline);
    window.addEventListener("offline", handleOffline);
    if (!navigator.onLine) setIsOffline(true);
    return () => {
      window.removeEventListener("online",  handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Balance animation
  useEffect(() => {
    const last = transactions[0];
    if (!last) return;
    setPopDelta(last.amount);
    const t = setTimeout(() => setPopDelta(null), 1400);
    return () => clearTimeout(t);
  }, [transactions]);

  const handleSplashDone = () => {
    sessionStorage.setItem("luckypop:splash-shown", "1");
    setSplashDone(true);
    if (!auth.isAuthenticated) setAuthOpen(true);
  };

  const handleClaim = () => {
    const ok = claimDailyBonus(250);
    setBonusFlash(true);
    setTimeout(() => setBonusFlash(false), 1200);
    if (!ok) return; // already claimed
  };

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

      {isOffline && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex items-center justify-center">
          <NoInternet />
        </div>
      )}

      <MidnightSky />

      <div className="phone-frame relative flex h-[100dvh] flex-col overflow-hidden">

        {/* Top bar */}
        <header className="relative z-10 flex items-center justify-between gap-3 px-4 pt-5 pb-3">
          <Link to="/profile" className="flex min-w-0 items-center gap-2.5">
            <motion.div
              whileTap={{ scale: 0.9, rotate: -8 }}
              className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-2xl gold-border flex-shrink-0"
              style={{ background: "var(--surface-2)" }}
            >
              {profile.avatar}
              <span
                className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full text-[7px] font-black text-[color:var(--ink)]"
                style={{ background: "var(--gradient-gold)" }}
              >
                VIP
              </span>
            </motion.div>
            <div className="min-w-0">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[color:var(--gold)]">
                {auth.isAuthenticated ? "Welcome back" : "Welcome"}
              </p>
              <p className="truncate font-display text-sm leading-tight">{displayName}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2 flex-shrink-0">
            {auth.isAuthenticated ? (
              <motion.button
                onClick={() => auth.signOut()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="grid h-9 w-9 place-items-center rounded-full glass text-gold/50 hover:text-gold transition-colors border border-white/5"
                aria-label="Sign Out"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </motion.button>
            ) : (
              <motion.button
                onClick={() => setAuthOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="grid h-9 w-9 place-items-center rounded-full glass border border-white/5 text-white/60 hover:text-white transition-colors"
                aria-label="Sign In"
              >
                <User className="h-4 w-4" />
              </motion.button>
            )}

            {/* Balance chip */}
            <div className="relative">
              <motion.div
                key={displayBalance}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="candy-pill flex items-center gap-1.5 px-3 py-1.5 text-[color:var(--ink)]"
                style={{ background: "var(--gradient-gold)" }}
              >
                <Coins className="h-4 w-4 flex-shrink-0" />
                <span className="font-display text-sm tabular-nums">{displayBalance.toLocaleString()}</span>
              </motion.div>
              <AnimatePresence>
                {popDelta !== null && popDelta !== 0 && (
                  <motion.span
                    key={popDelta + ":" + transactions[0]?.id}
                    initial={{ opacity: 0, y: 0, scale: 0.8 }}
                    animate={{ opacity: 1, y: -24, scale: 1 }}
                    exit={{ opacity: 0, y: -36 }}
                    className={`pointer-events-none absolute right-2 top-1 font-display text-sm font-bold ${popDelta > 0 ? "text-[color:var(--win)]" : "text-[color:var(--loss)]"}`}
                  >
                    {popDelta > 0 ? "+" : ""}{popDelta}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Daily bonus strip */}
        <AnimatePresence>
          {showBonusStrip && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="relative z-10 px-4 pb-2 overflow-hidden"
            >
              <div className="relative">
                <motion.button
                  onClick={handleClaim}
                  whileTap={{ scale: 0.97 }}
                  animate={bonusFlash ? { y: [0, -3, 0] } : {}}
                  className="group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl px-3 py-2.5 text-left gold-border"
                  style={{ background: "linear-gradient(110deg, oklch(0.16 0.045 284), oklch(0.22 0.07 290))" }}
                >
                  <div
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[color:var(--ink)]"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    <Gift className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm leading-tight text-gold">Daily Bonus Ready</p>
                    <p className="truncate text-[11px] font-semibold text-[color:var(--muted-foreground)]">
                      Tap to claim +250 coins · resets every 24h
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center flex-shrink-0">
                    <SquareLoader />
                  </div>
                  <span className="shimmer-strip pointer-events-none absolute inset-0 opacity-50" />
                </motion.button>
                <button
                  onClick={(e) => { e.stopPropagation(); setShowBonusStrip(false); }}
                  className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white/40 hover:text-white z-20 transition-colors"
                >
                  <span className="text-[10px]">✕</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page content */}
        <main className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-y-contain px-4 pb-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-5 left-1/2 z-50 w-full max-w-[440px] -translate-x-1/2 px-4 pointer-events-none">
          <div
            className="flex h-[60px] items-center justify-around gap-0.5 rounded-[22px] px-1 py-1 shadow-2xl pointer-events-auto"
            style={{
              background: "oklch(0.11 0.038 285 / 90%)",
              backdropFilter: "blur(28px) saturate(180%)",
              WebkitBackdropFilter: "blur(28px) saturate(180%)",
              border: "1px solid oklch(0.86 0.06 80 / 16%)",
              boxShadow: "0 -1px 0 oklch(1 0 0 / 6%) inset, 0 20px 50px -8px rgba(0,0,0,0.6)",
            }}
          >
            {navItems.map((item) => {
              const active = location.pathname === item.to || (item.to !== "/" && location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative flex h-12 w-12 flex-col items-center justify-center rounded-[18px] transition-all duration-250 ${
                    active ? "text-gold" : "text-white/35 hover:text-white/65"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-[18px]"
                      style={{
                        background: "oklch(0.86 0.17 83 / 12%)",
                        boxShadow: "0 0 20px oklch(0.86 0.17 83 / 20%)",
                      }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <item.icon className={`h-[18px] w-[18px] relative z-10 transition-transform duration-250 ${active ? "scale-110" : "scale-100"}`} />
                  <span className={`text-[8px] font-bold uppercase tracking-wider relative z-10 transition-all duration-250 mt-0.5 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}

export function SectionTitle({ icon, title, subtitle, action }: { icon?: ReactNode; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="relative mb-5 mt-7 flex items-center gap-4 px-1">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-xl"
        style={{ background: "oklch(0.16 0.045 284)", border: "1px solid oklch(0.86 0.17 83 / 22%)" }}
      >
        <div className="text-gold opacity-90">{icon}</div>
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-xl leading-none text-white">{title}</h2>
        {subtitle && <p className="mt-1 truncate text-[10px] font-bold text-white/35 uppercase tracking-[0.15em]">{subtitle}</p>}
      </div>
      {action}
      <div className="absolute -left-3 -top-3 z-[-1] h-16 w-16 rounded-full bg-gold/8 blur-[36px] pointer-events-none" />
    </div>
  );
}

export function PopButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "mint" | "sun" | "grape" | "ghost" | "gold";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const palette: Record<string, string> = {
    primary:   "bg-[color:var(--candy)] text-white shadow-[0_4px_20px_oklch(0.72_0.24_12_/_28%)]",
    secondary: "bg-[color:var(--bubble)] text-blue-950",
    mint:      "bg-[color:var(--mint)] text-emerald-950",
    sun:       "bg-[color:var(--sun)] text-orange-950",
    grape:     "bg-[color:var(--grape)] text-white shadow-[0_4px_20px_oklch(0.55_0.20_300_/_28%)]",
    ghost:     "bg-white/4 text-white/60 hover:text-white border border-white/8 hover:border-white/16",
    gold:      "text-amber-950 shadow-[0_4px_20px_oklch(0.86_0.17_83_/_28%)]",
  };
  const style = variant === "gold" ? { background: "var(--gradient-gold)" } : undefined;
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      whileTap={{ scale: 0.95 }}
      whileHover={{ y: -1 }}
      className={`candy-pill inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-base disabled:opacity-50 ${palette[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function Coin({ icon = <Wallet className="h-3 w-3" /> }: { icon?: ReactNode }) {
  return <span className="inline-flex items-center">{icon}</span>;
}
