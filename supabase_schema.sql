-- SQL Script to create the single table in Supabase.
-- Copy and paste this code in your Supabase Dashboard SQL Editor (https://supabase.com -> Project -> SQL Editor -> New Query) and run it.

CREATE TABLE IF NOT EXISTS public.users (
    "ID" BIGSERIAL PRIMARY KEY,
    "NAME" TEXT,
    "EMAIL" TEXT UNIQUE NOT NULL,
    "PASSWORD" TEXT,
    "PHONE_NUMBER" TEXT,
    "DATE_OF_BIRTH" DATE,
    "BALANCE" NUMERIC DEFAULT 0,
    "SIGNUP_DATE" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Disable Row Level Security (RLS) so the app can add, access, and modify this table directly without auth
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
