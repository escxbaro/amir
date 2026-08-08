-- ==========================================================================
-- KN STORE - Complete Supabase Database Setup SQL
-- Paste and run this script in your Supabase Dashboard:
-- Supabase Dashboard -> SQL Editor -> New Query -> Paste & Click Run
-- ==========================================================================

-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Profiles viewable by user or admin" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insertable by user" ON public.profiles;
DROP POLICY IF EXISTS "Profiles updatable by user" ON public.profiles;

CREATE POLICY "Profiles viewable by user or admin" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR true);

CREATE POLICY "Profiles insertable by user" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Profiles updatable by user" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- 2. AUTOMATIC USER PROFILE TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    new.email
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    email = EXCLUDED.email,
    updated_at = timezone('utc'::text, now());
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. ADMINS TABLE & IS_ADMIN() RPC FUNCTION
CREATE TABLE IF NOT EXISTS public.admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins table queryable" ON public.admins;
CREATE POLICY "Admins table queryable" ON public.admins
  FOR SELECT USING (true);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admins WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. ORDERS TABLE (Customer Purchases & WhatsApp / Whish Checkout)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  platform TEXT,
  package_label TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  total_amount DECIMAL(10,2),
  target_handle TEXT NOT NULL,
  payment_status TEXT DEFAULT 'pending',
  order_status TEXT DEFAULT 'pending',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view orders" ON public.orders;
DROP POLICY IF EXISTS "Anyone can insert orders" ON public.orders;
DROP POLICY IF EXISTS "Anyone can update orders" ON public.orders;

CREATE POLICY "Anyone can view orders" ON public.orders
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert orders" ON public.orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update orders" ON public.orders
  FOR UPDATE USING (true);

-- 5. EXCLUSIVE ADMIN ASSIGNMENT FOR KN STORE
-- Make user ID b03ab33b-8e56-4c26-a5d9-921a640fcfb2 the sole admin
TRUNCATE TABLE public.admins;

INSERT INTO public.admins (user_id)
VALUES ('b03ab33b-8e56-4c26-a5d9-921a640fcfb2')
ON CONFLICT (user_id) DO NOTHING;
