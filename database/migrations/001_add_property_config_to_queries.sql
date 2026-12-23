-- ==============================================================================
-- 001: Store the property configuration of an inquiry in its own column
-- Run in the Supabase Dashboard SQL Editor BEFORE deploying the matching code.
-- Safe to run more than once. Existing inquiries are not modified: their
-- configuration stays inside project_details ("Config: ...").
--
-- Rollback (also deletes the saved configurations):
--   ALTER TABLE public.queries DROP COLUMN IF EXISTS property_config;
-- ==============================================================================

BEGIN;

ALTER TABLE public.queries
  ADD COLUMN IF NOT EXISTS property_config TEXT;

-- Length limit in the database too, because visitors may insert rows directly (RLS)
ALTER TABLE public.queries
  DROP CONSTRAINT IF EXISTS queries_property_config_length;
ALTER TABLE public.queries
  ADD CONSTRAINT queries_property_config_length
  CHECK (property_config IS NULL OR char_length(property_config) <= 150);

COMMIT;

-- Make the Supabase API pick up the new column immediately
NOTIFY pgrst, 'reload schema';

-- Result check: must list property_config. "service" must be text, or varchar of
-- at least 108, and no rule shown may restrict it to a fixed list of services.
SELECT 'column' AS kind, column_name::text AS name,
       data_type || COALESCE('(' || character_maximum_length || ')', '') AS definition
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'queries'
  AND column_name IN ('service', 'property_config')
UNION ALL
SELECT 'rule', conname::text, pg_get_constraintdef(oid)
FROM pg_constraint
WHERE conrelid = 'public.queries'::regclass AND contype = 'c';
