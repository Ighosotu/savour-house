-- ============================================================
-- SAVOUR HOUSE — Database Schema & Row Level Security
-- Run this in the Supabase SQL Editor after creating a project.
-- ============================================================

-- Enable the pgcrypto extension for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================
-- TABLE: menu_items
-- Public can READ. Only service role can INSERT/UPDATE/DELETE.
-- (For this portfolio the menu is seeded manually or via the
--  service role from a seed script.)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.menu_items (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  description   TEXT NOT NULL,
  category      TEXT NOT NULL CHECK (
                  category IN ('starters','nigerian-classics','west-african','grills','desserts','drinks')
                ),
  price         INTEGER NOT NULL CHECK (price >= 0),
  image_url     TEXT,
  dietary_tags  TEXT[] NOT NULL DEFAULT '{}',
  is_available  BOOLEAN NOT NULL DEFAULT TRUE,
  is_signature  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE: reservations
-- Public can INSERT only (a submission form).
-- Public CANNOT read — protects customer privacy.
-- Service role can read/update for admin review.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.reservations (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name     TEXT NOT NULL,
  email             TEXT NOT NULL,
  phone             TEXT NOT NULL,
  reservation_date  DATE NOT NULL,
  reservation_time  TEXT NOT NULL,
  guest_count       INTEGER NOT NULL CHECK (guest_count >= 1 AND guest_count <= 12),
  special_requests  TEXT,
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','confirmed','declined','cancelled')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reservations_created_at ON public.reservations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON public.reservations (status);
CREATE INDEX IF NOT EXISTS idx_reservations_date ON public.reservations (reservation_date);

-- ============================================================
-- TABLE: contact_messages
-- Public can INSERT only. Public CANNOT read.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages (created_at DESC);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.menu_items        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages  ENABLE ROW LEVEL SECURITY;

-- ---------- menu_items policies ----------
-- Anyone (anon + authenticated) can read the menu
DROP POLICY IF EXISTS "menu_items_public_read" ON public.menu_items;
CREATE POLICY "menu_items_public_read"
  ON public.menu_items FOR SELECT
  TO anon, authenticated
  USING (TRUE);

-- Only service role can write (no policy = denied for everyone else,
-- because RLS is enabled and the service role bypasses RLS entirely).

-- ---------- reservations policies ----------
-- Anyone can submit a reservation request (INSERT only)
DROP POLICY IF EXISTS "reservations_public_insert" ON public.reservations;
CREATE POLICY "reservations_public_insert"
  ON public.reservations FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

-- No SELECT/UPDATE/DELETE policy = public cannot read or modify.
-- The service role bypasses RLS, so admin tools using the service
-- role key can still query and update reservations.

-- ---------- contact_messages policies ----------
-- Anyone can submit a contact message (INSERT only)
DROP POLICY IF EXISTS "contact_messages_public_insert" ON public.contact_messages;
CREATE POLICY "contact_messages_public_insert"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

-- ============================================================
-- OPTIONAL: Seed a few signature menu_items from the codebase.
-- Uncomment and run if you want the menu to come from the DB
-- instead of the static `menu-data.ts` file.
-- ============================================================
-- INSERT INTO public.menu_items (name, description, category, price, image_url, dietary_tags, is_signature)
-- VALUES
--   ('Nigerian Jollof Rice', 'Rich, smoky tomato-infused rice served with perfectly grilled chicken.', 'nigerian-classics', 12500, NULL, ARRAY['contains-gluten'], TRUE),
--   ('Ofada Rice & Ayamase',  'Local Ofada rice paired with a rich, traditional green pepper sauce.', 'nigerian-classics', 13500, NULL, ARRAY['spicy'], TRUE),
--   ('Egusi Soup & Pounded Yam', 'Ground melon seeds, leafy greens and carefully seasoned protein.', 'nigerian-classics', 14000, NULL, ARRAY['contains-nuts'], TRUE),
--   ('Ghanaian Waakye', 'Rice and beans served with traditional accompaniments.', 'west-african', 11500, NULL, ARRAY['spicy'], TRUE),
--   ('Beef Suya', 'Spiced grilled beef skewers served with onions and tomatoes.', 'grills', 9500, NULL, ARRAY['spicy','contains-nuts'], TRUE),
--   ('Grilled Tilapia', 'Freshly grilled fish seasoned with African spices.', 'grills', 15000, NULL, ARRAY['spicy','pescatarian'], TRUE)
-- ON CONFLICT DO NOTHING;
