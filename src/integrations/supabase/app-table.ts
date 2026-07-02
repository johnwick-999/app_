/**
 * Supabase "users" table integration
 * 
 * Interacts directly with the "users" table using the requested columns.
 * Bypasses standard Supabase GoTrue Auth completely for database-only lookup.
 */

import { supabase } from "./client";

export interface AppUser {
  ID: number;
  NAME: string;
  EMAIL: string;
  PHONE: number;
  PASS_HASH: string;
  BALANCE: number;
  DOB: string | null;
  SIGNUP: string;
}

export type AppUserInsert = Omit<AppUser, "ID">;
export type AppUserUpdate = Partial<Omit<AppUser, "ID">>;

export function normalizeUser(raw: any): AppUser | null {
  if (!raw) return null;
  return {
    ID: raw.ID !== undefined ? Number(raw.ID) : (raw.id !== undefined ? Number(raw.id) : 0),
    NAME: raw.NAME !== undefined ? raw.NAME : (raw.name !== undefined ? raw.name : ""),
    EMAIL: raw.EMAIL !== undefined ? raw.EMAIL : (raw.email !== undefined ? raw.email : ""),
    PHONE: raw.PHONE_NUMBER !== undefined ? Number(raw.PHONE_NUMBER.toString().replace(/\D/g, "")) : (raw.phone !== undefined ? Number(raw.phone) : (raw.PHONE !== undefined ? Number(raw.PHONE) : 0)),
    PASS_HASH: raw.PASSWORD !== undefined ? raw.PASSWORD : (raw.pass_hash !== undefined ? raw.pass_hash : ""),
    BALANCE: raw.BALANCE !== undefined ? Number(raw.BALANCE) : (raw.balance !== undefined ? Number(raw.balance) : 0),
    DOB: raw.DATE_OF_BIRTH !== undefined ? raw.DATE_OF_BIRTH : (raw.dob !== undefined ? raw.dob : (raw.DOB !== undefined ? raw.DOB : null)),
    SIGNUP: raw.SIGNUP_DATE !== undefined ? raw.SIGNUP_DATE : (raw.signup !== undefined ? raw.signup : (raw.SIGNUP !== undefined ? raw.SIGNUP : new Date().toISOString())),
  };
}

/**
 * Insert a new user record into the database during sign-up.
 */
export async function insertAppUser(data: {
  name: string;
  email: string;
  phone: string;  // digits only, e.g. "923001234567"
  passHash: string;
  dob?: string;    // ISO date string, e.g. "2000-01-15"
}): Promise<{ data: AppUser | null; error: string | null }> {
  try {
    const { data: row, error } = await supabase
      .from("users" as any)
      .insert({
        NAME: data.name,
        EMAIL: data.email.toLowerCase().trim(),
        PASSWORD: data.passHash, // store the password directly in PASSWORD column
        PHONE_NUMBER: data.phone,
        DATE_OF_BIRTH: data.dob || null,
        BALANCE: 0,
        SIGNUP_DATE: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error("[app-table] Insert error:", error);
      return { data: null, error: error.message };
    }

    return { data: normalizeUser(row), error: null };
  } catch (e: any) {
    console.error("[app-table] Insert exception:", e);
    return { data: null, error: e?.message || "Failed to create user record" };
  }
}

/**
 * Get a user record by email.
 */
export async function getAppUserByEmail(email: string): Promise<AppUser | null> {
  try {
    const { data, error } = await supabase
      .from("users" as any)
      .select("*")
      .eq("EMAIL", email.toLowerCase().trim())
      .maybeSingle();

    if (error || !data) return null;
    return normalizeUser(data);
  } catch {
    return null;
  }
}

/**
 * Get a user record by ID.
 */
export async function getAppUserById(id: number): Promise<AppUser | null> {
  try {
    const { data, error } = await supabase
      .from("users" as any)
      .select("*")
      .eq("ID", id)
      .maybeSingle();

    if (error || !data) return null;
    return normalizeUser(data);
  } catch {
    return null;
  }
}

/**
 * Get a user record by email and password (for database-only auth check).
 */
export async function verifyAppUserCredentials(email: string, password: string): Promise<AppUser | null> {
  try {
    const { data, error } = await supabase
      .from("users" as any)
      .select("*")
      .eq("EMAIL", email.toLowerCase().trim())
      .eq("PASSWORD", password)
      .maybeSingle();

    if (error || !data) return null;
    return normalizeUser(data);
  } catch {
    return null;
  }
}

/**
 * Update a user record by email.
 */
export async function updateAppUser(
  email: string,
  updates: AppUserUpdate,
): Promise<{ success: boolean; error: string | null }> {
  try {
    const payload: any = {};
    if (updates.NAME !== undefined) payload.NAME = updates.NAME;
    if (updates.EMAIL !== undefined) payload.EMAIL = updates.EMAIL;
    if (updates.PHONE !== undefined) payload.PHONE_NUMBER = updates.PHONE.toString();
    if (updates.PASS_HASH !== undefined) payload.PASSWORD = updates.PASS_HASH;
    if (updates.BALANCE !== undefined) payload.BALANCE = updates.BALANCE;
    if (updates.DOB !== undefined) payload.DATE_OF_BIRTH = updates.DOB;
    if (updates.SIGNUP !== undefined) payload.SIGNUP_DATE = updates.SIGNUP;

    const { error } = await supabase
      .from("users" as any)
      .update(payload)
      .eq("EMAIL", email.toLowerCase().trim());

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (e: any) {
    return { success: false, error: e?.message || "Update failed" };
  }
}

/**
 * Update the user's balance.
 */
export async function updateAppUserBalance(
  email: string,
  newBalance: number,
): Promise<boolean> {
  const { success } = await updateAppUser(email, { BALANCE: newBalance });
  return success;
}
