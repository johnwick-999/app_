import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  insertAppUser,
  getAppUserByEmail,
  updateAppUser,
  updateAppUserBalance,
  verifyAppUserCredentials,
  type AppUser,
  type AppUserUpdate
} from "@/integrations/supabase/app-table";
import type { User, Session } from "@supabase/supabase-js";
import { toast } from "sonner";

export type AuthStep = "phone" | "otp" | "authenticated";

export interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  step: AuthStep;
  phone: string;
  error: string | null;
  otpSending: boolean;
  otpVerifying: boolean;
  cooldown: number;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState<AuthStep>("phone");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [appUser, setAppUser] = useState<AppUser | null>(null);

  // Restore authenticated session from localStorage on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const storedStr = localStorage.getItem("luckypop:authenticated_user");
        if (storedStr) {
          const storedUser = JSON.parse(storedStr) as AppUser;
          if (storedUser && storedUser.EMAIL) {
            // Load fresh records from the Supabase users table
            const freshUser = await getAppUserByEmail(storedUser.EMAIL);
            if (freshUser) {
              setAppUser(freshUser);
              localStorage.setItem("luckypop:authenticated_user", JSON.stringify(freshUser));
              setUser({ id: String(freshUser.ID), email: freshUser.EMAIL } as any);
              setSession({ user: { id: String(freshUser.ID), email: freshUser.EMAIL } } as any);
              setStep("authenticated");

              if (typeof freshUser.BALANCE === "number") {
                localStorage.setItem("luckypop:balance", freshUser.BALANCE.toString());
                window.dispatchEvent(new Event("storage"));
              }
            } else {
              localStorage.removeItem("luckypop:authenticated_user");
            }
          }
        }
      } catch (err) {
        console.warn("Failed to restore session:", err);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  // Synchronize balance from localStorage back to database when authenticated
  useEffect(() => {
    if (!appUser || !appUser.EMAIL) return;

    const handleBalanceChange = async () => {
      try {
        const storedBalance = localStorage.getItem("luckypop:balance");
        if (storedBalance) {
          const newBal = Number(storedBalance);
          if (!isNaN(newBal) && newBal !== appUser.BALANCE) {
            // Update balance in database
            await updateAppUserBalance(appUser.EMAIL, newBal);
            // Update our local state representation of appUser
            setAppUser(prev => prev ? { ...prev, BALANCE: newBal } : null);
          }
        }
      } catch (err) {
        console.warn("Failed to sync balance change:", err);
      }
    };

    window.addEventListener("storage", handleBalanceChange);
    const intervalObj = setInterval(handleBalanceChange, 1500);

    return () => {
      window.removeEventListener("storage", handleBalanceChange);
      clearInterval(intervalObj);
    };
  }, [appUser]);

  // Synchronize profile updates back to database when authenticated
  useEffect(() => {
    if (!appUser || !appUser.EMAIL) return;

    const handleProfileChange = async () => {
      try {
        const storedProfileStr = localStorage.getItem("luckypop:profile");
        if (storedProfileStr) {
          const storedProfile = JSON.parse(storedProfileStr);
          const rawPhone = String(storedProfile.phone || "").replace(/\D/g, "");
          const needsUpdate =
            storedProfile.name !== appUser.NAME ||
            (rawPhone && Number(rawPhone) !== appUser.PHONE);

          if (needsUpdate) {
            const updates: AppUserUpdate = {};
            if (storedProfile.name) updates.NAME = storedProfile.name;
            if (rawPhone) updates.PHONE = Number(rawPhone);

            const result = await updateAppUser(appUser.EMAIL, updates);
            if (result.success) {
              setAppUser(prev => prev ? { ...prev, ...updates } : null);
              // Update stored user
              const updatedAppUser = { ...appUser, ...updates };
              localStorage.setItem("luckypop:authenticated_user", JSON.stringify(updatedAppUser));
            }
          }
        }
      } catch (err) {
        console.warn("Failed to sync profile change:", err);
      }
    };

    window.addEventListener("storage", handleProfileChange);
    const intervalObj = setInterval(handleProfileChange, 2000);

    return () => {
      window.removeEventListener("storage", handleProfileChange);
      clearInterval(intervalObj);
    };
  }, [appUser]);

  const sendOtp = useCallback(
    async (rawPhone: string) => {
      // Mock for compatibility with existing UI elements (not needed for simple database auth)
      setPhone(rawPhone.replace(/\D/g, ""));
      setStep("otp");
      setCooldown(60);
      return true;
    },
    [],
  );

  const verifyOtp = useCallback(
    async (otp: string) => {
      // Mock for compatibility with existing UI elements
      setStep("authenticated");
      return true;
    },
    [],
  );

  const resendOtp = useCallback(async () => {
    // Mock
    setCooldown(60);
    return true;
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    localStorage.removeItem("luckypop:authenticated_user");
    setUser(null);
    setSession(null);
    setStep("phone");
    setPhone("");
    setAppUser(null);
  }, []);

  const resetFlow = useCallback(() => {
    setStep("phone");
    setPhone("");
    setError(null);
    setCooldown(0);
  }, []);

  /**
   * Sign up with email/password and insert into the "users" table directly (Without Gotrue auth check)
   */
  const signUp = useCallback(async (data: {
    fullName: string;
    phone: string;
    email: string;
    password?: string;
    referralCode?: string;
    dob?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const phoneDigits = data.phone.replace(/\D/g, "");

      // Direct insertion to users table
      const { data: insertedAppUser, error: appError } = await insertAppUser({
        name: data.fullName,
        email: data.email,
        phone: phoneDigits,
        passHash: data.password || "",
        dob: data.dob,
      });

      if (appError) {
        setError(appError);
        return false;
      }

      if (insertedAppUser) {
        setAppUser(insertedAppUser);
        localStorage.setItem("luckypop:authenticated_user", JSON.stringify(insertedAppUser));
        setUser({ id: String(insertedAppUser.ID), email: insertedAppUser.EMAIL } as any);
        setSession({ user: { id: String(insertedAppUser.ID), email: insertedAppUser.EMAIL } } as any);
        setStep("authenticated");

        // Set local balance and sync it
        const initialBalance = 1000;
        localStorage.setItem("luckypop:balance", initialBalance.toString());
        await updateAppUserBalance(insertedAppUser.EMAIL, initialBalance);
        setAppUser(prev => prev ? { ...prev, BALANCE: initialBalance } : null);
        window.dispatchEvent(new Event("storage"));

        // Setup local wallet profile to match
        const profilePayload = {
          name: data.fullName,
          avatar: "🐯",
          email: data.email,
          phone: phoneDigits,
          joinedAt: Date.now()
        };
        localStorage.setItem("luckypop:profile", JSON.stringify(profilePayload));
      }

      return true;
    } catch (e: any) {
      setError(e?.message || "Sign up failed");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Sign in with email/password and get from "users" table (database auth check)
   */
  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const profile = await verifyAppUserCredentials(email, password);

      if (!profile) {
        setError("Invalid email or password.");
        return false;
      }

      setAppUser(profile);
      localStorage.setItem("luckypop:authenticated_user", JSON.stringify(profile));
      setUser({ id: String(profile.ID), email: profile.EMAIL } as any);
      setSession({ user: { id: String(profile.ID), email: profile.EMAIL } } as any);
      setStep("authenticated");

      if (typeof profile.BALANCE === "number") {
        localStorage.setItem("luckypop:balance", profile.BALANCE.toString());
        window.dispatchEvent(new Event("storage"));
      }

      // Sync wallet profile locally based on user record
      const localProfile = {
        name: profile.NAME,
        avatar: "🐯",
        email: profile.EMAIL,
        phone: profile.PHONE.toString(),
        joinedAt: profile.SIGNUP ? new Date(profile.SIGNUP).getTime() : Date.now()
      };
      localStorage.setItem("luckypop:profile", JSON.stringify(localProfile));

      return true;
    } catch (e: any) {
      setError(e?.message || "Sign in failed");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Demo passwords lookup function for account recovery/reset
   */
  const resetPassword = useCallback(async (email: string) => {
    setLoading(true);
    setError(null);
    try {
      const existing = await getAppUserByEmail(email);
      if (!existing) {
        setError("No account found with this email address.");
        return false;
      }
      toast.info(`[Demo Mode] Stored password for ${email} is: "${existing.PASS_HASH}"`, {
        duration: 8000
      });
      return true;
    } catch (e: any) {
      setError(e?.message || "Failed to retrieve password");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    user,
    session,
    loading,
    step,
    phone,
    error,
    otpSending,
    otpVerifying,
    cooldown,
    sendOtp,
    verifyOtp,
    resendOtp,
    signOut,
    resetFlow,
    signUp,
    signIn,
    resetPassword,
    appUser,
    isAuthenticated: !!session?.user,
  };
}
