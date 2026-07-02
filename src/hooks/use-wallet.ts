import { useCallback, useEffect, useState } from "react";

const BALANCE_KEY = "luckypop:balance";
const TX_KEY = "luckypop:transactions";
const PROFILE_KEY = "luckypop:profile";
const BONUS_KEY = "luckypop:lastBonus";
const STARTING_BALANCE = 1000;

export type TxKind = "bet" | "win" | "loss" | "topup" | "deposit" | "withdraw";

export type Transaction = {
  id: string;
  kind: TxKind;
  game: string;
  amount: number;
  balanceAfter: number;
  createdAt: number;
  meta?: Record<string, unknown>;
};

export type Profile = {
  name: string;
  avatar: string;
  email?: string;
  phone?: string;
  joinedAt?: number;
};

const DEFAULT_PROFILE: Profile = {
  name: "Player One",
  avatar: "🐻",
  email: "guest@luckypop.app",
  phone: "",
  joinedAt: Date.now(),
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function useWallet() {
  const [balance, setBalance] = useState<number>(() => read(BALANCE_KEY, STARTING_BALANCE));
  const [transactions, setTransactions] = useState<Transaction[]>(() => read(TX_KEY, []));
  const [profile, setProfile] = useState<Profile>(() => read(PROFILE_KEY, DEFAULT_PROFILE));

  useEffect(() => {
    const sync = () => {
      setBalance(read(BALANCE_KEY, STARTING_BALANCE));
      setTransactions(read(TX_KEY, []));
      setProfile(read(PROFILE_KEY, DEFAULT_PROFILE));
    };
    sync();
    listeners.add(sync);
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const addTransaction = useCallback(
    (kind: TxKind, game: string, amount: number, meta?: Record<string, unknown>) => {
      const current = read<number>(BALANCE_KEY, STARTING_BALANCE);
      const next = current + amount;
      const tx: Transaction = {
        id: crypto.randomUUID(),
        kind, game, amount,
        balanceAfter: next,
        createdAt: Date.now(),
        meta,
      };
      const history = read<Transaction[]>(TX_KEY, []);
      write(BALANCE_KEY, next);
      write(TX_KEY, [tx, ...history].slice(0, 300));
      notify();
      return tx;
    },
    [],
  );

  const updateProfile = useCallback((next: Partial<Profile>) => {
    const merged = { ...read<Profile>(PROFILE_KEY, DEFAULT_PROFILE), ...next };
    write(PROFILE_KEY, merged);
    notify();
  }, []);

  const reset = useCallback(() => {
    write(BALANCE_KEY, STARTING_BALANCE);
    write(TX_KEY, []);
    notify();
  }, []);

  const claimDailyBonus = useCallback((amount = 250) => {
    const last = read<number>(BONUS_KEY, 0);
    const today = new Date().toDateString();
    const lastDay = last ? new Date(last).toDateString() : "";
    if (today === lastDay) return false;
    write(BONUS_KEY, Date.now());
    addTransaction("topup", "Daily Bonus", amount);
    return true;
  }, [addTransaction]);

  const topUp = useCallback((amount = 250) => {
    addTransaction("topup", "Daily Bonus", amount);
  }, [addTransaction]);

  const deposit = useCallback((amount: number, method: string) => {
    addTransaction("deposit", `Deposit · ${method}`, amount, { method });
  }, [addTransaction]);

  const withdraw = useCallback((amount: number, method: string) => {
    addTransaction("withdraw", `Withdraw · ${method}`, -Math.abs(amount), { method });
  }, [addTransaction]);

  // Aggregates
  const totalDeposits = transactions.filter((t) => t.kind === "deposit").reduce((s, t) => s + t.amount, 0);
  const totalWithdraws = transactions.filter((t) => t.kind === "withdraw").reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalBonus = transactions.filter((t) => t.kind === "topup").reduce((s, t) => s + t.amount, 0);
  const totalWins = transactions.filter((t) => t.kind === "win").reduce((s, t) => s + t.amount, 0);
  const totalBets = transactions.filter((t) => t.kind === "bet").reduce((s, t) => s + Math.abs(t.amount), 0);

  return {
    balance, transactions, profile,
    addTransaction, updateProfile, reset,
    topUp, claimDailyBonus, deposit, withdraw,
    totalDeposits, totalWithdraws, totalBonus, totalWins, totalBets,
  };
}
