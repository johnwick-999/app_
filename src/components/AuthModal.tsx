import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Eye, EyeOff, Loader2, Lock, Mail, Phone, User,
  UserPlus, X, Calendar, ShieldCheck, Star
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

type Tab = "login" | "signup" | "reset";

const INPUT_CLS =
  "flex items-center premium-input px-3.5 py-0.5 transition-all duration-200";

function Label({ icon, text, hint }: { icon: React.ReactNode; text: string; hint?: string }) {
  return (
    <div className="flex items-center gap-2 mb-1.5 ml-0.5">
      <span className="text-[#FFBF00] opacity-90">{icon}</span>
      <span className="text-[10px] sm:text-[11px] font-black uppercase text-zinc-300 tracking-[0.12em]">{text}</span>
      {hint && <span className="text-[9px] sm:text-[10px] text-zinc-500 font-semibold ml-auto">{hint}</span>}
    </div>
  );
}

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const auth = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("signup");

  // Form fields
  const [fullName, setFullName]             = useState("");
  const [phoneNumber, setPhoneNumber]       = useState("");
  const [email, setEmail]                   = useState("");
  const [password, setPassword]             = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode]     = useState("");
  const [dob, setDob]                       = useState("");

  // UI state
  const [showPassword, setShowPassword]             = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting]                 = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setFullName(""); setPhoneNumber(""); setEmail("");
      setPassword(""); setConfirmPassword(""); setReferralCode(""); setDob("");
      setShowPassword(false); setShowConfirmPassword(false);
      setSubmitting(false);
      setActiveTab("signup");
    }
  }, [open]);

  // Close on auth success
  useEffect(() => {
    if (auth.isAuthenticated && open) {
      const timer = setTimeout(onClose, 1500);
      return () => clearTimeout(timer);
    }
  }, [auth.isAuthenticated, open, onClose]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Please fill in all fields.");
    setSubmitting(true);
    const ok = await auth.signIn(email, password);
    setSubmitting(false);
    if (ok) toast.success("Welcome back! 🎉");
    else toast.error(auth.error || "Invalid credentials.");
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phoneNumber || !email || !password || !confirmPassword) {
      return toast.error("Please fill in all required fields.");
    }
    const emailLower = email.toLowerCase().trim();
    if (!emailLower.endsWith("@gmail.com")) return toast.error("Only Gmail addresses are allowed.");
    const rawDigits = phoneNumber.replace(/\D/g, "");
    if (rawDigits.length < 10) return toast.error("Enter a valid 10-digit phone number.");
    if (password.length < 6) return toast.error("Password must be at least 6 characters.");
    if (password !== confirmPassword) return toast.error("Passwords do not match.");

    setSubmitting(true);
    const ok = await auth.signUp({
      fullName: fullName.trim(),
      phone: `+92${rawDigits}`,
      email: emailLower,
      password,
      referralCode: referralCode.trim() || undefined,
      dob: dob || undefined,
    });
    setSubmitting(false);
    if (ok) toast.success("Account created! Welcome to Lucky Pop 🎲");
    else toast.error(auth.error || "Sign up failed. Please try again.");
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email.");
    setSubmitting(true);
    const ok = await auth.resetPassword(email);
    setSubmitting(false);
    if (ok) toast.success("Reset link sent! Check your inbox.");
    else toast.error(auth.error || "Failed to send reset email.");
  };

  const strengthInfo = !password ? null
    : password.length < 6  ? { text: "Too short", color: "text-red-400",    width: "20%" }
    : password.length < 9  ? { text: "Weak",      color: "text-orange-400", width: "45%" }
    : password.length < 12 ? { text: "Good ✓",    color: "text-amber-400",  width: "70%" }
    : { text: "Strong ✓", color: "text-emerald-400", width: "100%" };

  const tabs: { id: Tab; label: string }[] = [
    { id: "login",  label: "Login" },
    { id: "signup", label: "Sign Up" },
    { id: "reset",  label: "Reset" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="auth-modal-inner relative z-10 w-full max-w-[420px] sm:rounded-[32px] rounded-t-[32px] flex flex-col max-h-[96dvh] sm:max-h-[88vh] overflow-hidden"
            style={{
              background: "linear-gradient(175deg, #120f1c 0%, #0a0810 100%)",
              boxShadow:
                "0 -6px 60px -10px rgba(255,191,0,0.08), 0 40px 80px -12px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)",
            }}
          >
            <style>{`
              .auth-scroll::-webkit-scrollbar { width: 3px; }
              .auth-scroll::-webkit-scrollbar-track { background: transparent; }
              .auth-scroll::-webkit-scrollbar-thumb { background: rgba(255,191,0,0.10); border-radius: 99px; }
            `}</style>

            {/* Ambient glows */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-t-[32px] sm:rounded-[32px]">
              <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[#FFBF00]/6 blur-[70px] animate-breathe" />
              <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-purple-700/6 blur-[70px] animate-breathe" style={{ animationDelay: '1.8s' }} />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFBF00]/20 to-transparent" />
            </div>

            {/* Close button */}
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-4 top-4 h-8 w-8 grid place-items-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all z-20 border border-white/5"
            >
              <X className="h-4 w-4" />
            </motion.button>

            {/* Scrollable content */}
            <div className="auth-scroll overflow-y-auto px-5 sm:px-7 py-6 sm:py-7 flex-1 relative z-10">

              {/* Header */}
              <div className="text-center mb-5">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl mx-auto mb-3"
                     style={{ background: "linear-gradient(140deg, #FFBF00, #d49000)" }}>
                  <Star className="h-7 w-7 text-[#120D1B]" strokeWidth={2.5} />
                </div>
                <h2 className="text-[21px] sm:text-[24px] font-display text-white tracking-tight">
                  {activeTab === "reset" ? "Forgot Password?" : activeTab === "login" ? "Welcome Back" : "Join Lucky Pop"}
                </h2>
                <p className="text-[11px] text-zinc-500 mt-1 font-medium">
                  {activeTab === "reset" ? "We'll send you a reset link" : activeTab === "login" ? "Sign in to your account" : "Create your account for free"}
                </p>
              </div>

              {/* Tabs */}
              <div className="flex bg-[#120d1c] p-1 rounded-2xl mb-5 border border-white/5 relative">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className="relative flex-1 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold capitalize transition-all select-none z-10 rounded-xl"
                  >
                    <span className={`block transition-colors duration-200 ${
                      activeTab === tab.id ? "text-[#120D1B] font-black" : "text-zinc-500 hover:text-zinc-300"
                    }`}>
                      {tab.label}
                    </span>
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="authTabPill"
                        className="absolute inset-0 bg-[#FFBF00] rounded-xl -z-10"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Authenticated state */}
              {auth.isAuthenticated ? (
                <div className="flex flex-col items-center gap-4 py-10 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="h-20 w-20 rounded-full grid place-items-center"
                    style={{ background: "linear-gradient(140deg, #FFBF00, #d49000)", boxShadow: "0 0 40px rgba(255,191,0,0.4)" }}
                  >
                    <Check className="h-10 w-10 text-[#120D1B]" strokeWidth={3} />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-display text-[#FFBF00]">You're In!</h3>
                    <p className="text-sm text-zinc-400 mt-1">Successfully authenticated.</p>
                    {auth.appUser && (
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Hi, {auth.appUser.NAME} · Balance: {(auth.appUser.BALANCE ?? 0).toLocaleString()} coins
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.16 }}
                  >
                    {/* ===== SIGNUP ===== */}
                    {activeTab === "signup" && (
                      <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                        <div>
                          <Label icon={<User className="h-3.5 w-3.5" />} text="Full Name" />
                          <div className={INPUT_CLS}>
                            <input
                              type="text"
                              placeholder="John Doe"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label icon={<Phone className="h-3.5 w-3.5" />} text="Phone Number" />
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 premium-input px-2.5 py-3 text-xs text-white font-bold select-none shrink-0">
                              <svg className="w-4 h-3 rounded-sm" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
                                <rect width="600" height="400" fill="#01411C" />
                                <rect width="150" height="400" fill="#FFF" />
                                <circle cx="412.5" cy="200" r="120" fill="#FFF" />
                                <circle cx="442.5" cy="170" r="120" fill="#01411C" />
                              </svg>
                              <span>+92</span>
                            </div>
                            <div className={`flex-1 ${INPUT_CLS}`}>
                              <input
                                type="tel"
                                placeholder="3XX XXX XXXX"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <Label icon={<Mail className="h-3.5 w-3.5" />} text="Gmail Address" hint="Gmail only" />
                          <div className={INPUT_CLS}>
                            <input
                              type="email"
                              placeholder="you@gmail.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label icon={<Calendar className="h-3.5 w-3.5" />} text="Date of Birth" hint="Optional" />
                          <div className={INPUT_CLS}>
                            <input
                              type="date"
                              value={dob}
                              onChange={(e) => setDob(e.target.value)}
                              max={new Date().toISOString().split("T")[0]}
                              className="w-full bg-transparent py-3 text-sm text-white outline-none [color-scheme:dark]"
                            />
                          </div>
                        </div>

                        <div>
                          <Label icon={<Lock className="h-3.5 w-3.5" />} text="Password" />
                          <div className={`${INPUT_CLS} justify-between`}>
                            <input
                              type={showPassword ? "text" : "password"}
                              placeholder="Min 6 characters"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                              className="text-zinc-500 hover:text-[#FFBF00] p-1 transition-colors ml-2 shrink-0">
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          {strengthInfo && (
                            <div className="mt-1.5 ml-0.5">
                              <div className="h-0.5 w-full rounded-full bg-white/5 overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: strengthInfo.width }}
                                  style={{ background: strengthInfo.color.includes("red") ? "#f87171" : strengthInfo.color.includes("orange") ? "#fb923c" : strengthInfo.color.includes("amber") ? "#fbbf24" : "#34d399" }}
                                />
                              </div>
                              <p className={`text-[10px] mt-0.5 font-bold tracking-wide ${strengthInfo.color}`}>{strengthInfo.text}</p>
                            </div>
                          )}
                        </div>

                        <div>
                          <Label icon={<Lock className="h-3.5 w-3.5" />} text="Confirm Password" />
                          <div className={`${INPUT_CLS} justify-between`}>
                            <input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Re-enter password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="text-zinc-500 hover:text-[#FFBF00] p-1 transition-colors ml-2 shrink-0">
                              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          {confirmPassword && (
                            <p className={`text-[10px] mt-1 ml-0.5 font-bold ${password === confirmPassword ? "text-emerald-400" : "text-red-400"}`}>
                              {password === confirmPassword ? "Passwords match ✓" : "Passwords don't match"}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label icon={<UserPlus className="h-3.5 w-3.5" />} text="Referral Code" hint="Optional" />
                          <div className={INPUT_CLS}>
                            <input
                              type="text"
                              placeholder="ENTER CODE"
                              value={referralCode}
                              onChange={(e) => setReferralCode(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none uppercase tracking-widest"
                            />
                          </div>
                        </div>

                        <SubmitButton loading={submitting} text="Create Account" loadingText="Creating..." />

                        <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-medium pt-1">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#FFBF00]/50" />
                          Your data is encrypted and stored securely via Supabase.
                        </div>
                      </form>
                    )}

                    {/* ===== LOGIN ===== */}
                    {activeTab === "login" && (
                      <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <div>
                          <Label icon={<Mail className="h-3.5 w-3.5" />} text="Email" />
                          <div className={INPUT_CLS}>
                            <input
                              type="email"
                              placeholder="you@gmail.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label icon={<Lock className="h-3.5 w-3.5" />} text="Password" />
                          <div className={`${INPUT_CLS} justify-between`}>
                            <input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                              className="text-zinc-500 hover:text-[#FFBF00] p-1 transition-colors ml-2 shrink-0">
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-end -mt-1">
                          <button type="button" onClick={() => setActiveTab("reset")}
                            className="text-[11px] text-[#FFBF00]/70 hover:text-[#FFBF00] font-semibold transition-colors">
                            Forgot password?
                          </button>
                        </div>

                        <SubmitButton loading={submitting} text="Sign In" loadingText="Signing in..." />
                      </form>
                    )}

                    {/* ===== RESET ===== */}
                    {activeTab === "reset" && (
                      <form onSubmit={handleResetSubmit} className="space-y-4">
                        <div>
                          <Label icon={<Mail className="h-3.5 w-3.5" />} text="Email Address" />
                          <div className={INPUT_CLS}>
                            <input
                              type="email"
                              placeholder="you@gmail.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 outline-none"
                              required
                            />
                          </div>
                        </div>
                        <SubmitButton loading={submitting} text="Send Reset Link" loadingText="Sending..." />
                      </form>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SubmitButton({ loading, text, loadingText }: { loading: boolean; text: string; loadingText: string }) {
  return (
    <motion.button
      type="submit"
      disabled={loading}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      className="relative w-full overflow-hidden py-3.5 text-[#120D1B] font-black text-sm rounded-2xl uppercase tracking-wider transition-all duration-300 mt-2 flex items-center justify-center gap-2 disabled:opacity-55"
      style={{
        background: "linear-gradient(135deg, #FFCF30 0%, #FFBF00 45%, #e0a800 100%)",
        boxShadow: "0 4px 24px rgba(255,191,0,0.28), 0 1px 0 rgba(255,255,255,0.3) inset",
      }}
    >
      <div className="shimmer-strip absolute inset-0 opacity-20 pointer-events-none" />
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        text
      )}
    </motion.button>
  );
}
