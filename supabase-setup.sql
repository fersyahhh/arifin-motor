-- ============================================
-- MOTORCYCLE DEALERSHIP DATABASE SETUP
-- ============================================
-- Run this in Supabase SQL Editor
-- ============================================

-- STEP 1: Drop existing table (WARNING: Deletes all data!)
-- Uncomment the line below if you want to start fresh
-- DROP TABLE IF EXISTS motorcycles CASCADE;

-- STEP 2: Create motorcycles table with correct schema
CREATE TABLE IF NOT EXISTS motorcycles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Basic Info
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  motor_type VARCHAR(50) NOT NULL,
  description TEXT,
  
  -- Pricing
  price DECIMAL(12, 2) NOT NULL,
  down_payment DECIMAL(12, 2) DEFAULT 0,
  monthly_installment DECIMAL(12, 2) DEFAULT 0,
  
  -- Image
  image_url TEXT
);

-- If table already exists, add missing columns:
ALTER TABLE motorcycles ADD COLUMN IF NOT EXISTS motor_type VARCHAR(50);
ALTER TABLE motorcycles ADD COLUMN IF NOT EXISTS down_payment DECIMAL(12, 2) DEFAULT 0;
ALTER TABLE motorcycles ADD COLUMN IF NOT EXISTS monthly_installment DECIMAL(12, 2) DEFAULT 0;
ALTER TABLE motorcycles ADD COLUMN IF NOT EXISTS image_url TEXT;

-- STEP 3: Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_motorcycles_motor_type ON motorcycles(motor_type);
CREATE INDEX IF NOT EXISTS idx_motorcycles_price ON motorcycles(price);
CREATE INDEX IF NOT EXISTS idx_motorcycles_created_at ON motorcycles(created_at DESC);

-- STEP 4: Enable Row Level Security
ALTER TABLE motorcycles ENABLE ROW LEVEL SECURITY;

-- STEP 5: Drop existing policies if they exist
DROP POLICY IF EXISTS "Public motorcycles are viewable by everyone" ON motorcycles;
DROP POLICY IF EXISTS "Authenticated users can insert motorcycles" ON motorcycles;
DROP POLICY IF EXISTS "Authenticated users can update motorcycles" ON motorcycles;
DROP POLICY IF EXISTS "Authenticated users can delete motorcycles" ON motorcycles;

-- STEP 6: Create RLS policies
-- Policy: Anyone can view motorcycles
CREATE POLICY "Public motorcycles are viewable by everyone"
  ON motorcycles FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert
CREATE POLICY "Authenticated users can insert motorcycles"
  ON motorcycles FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update motorcycles"
  ON motorcycles FOR UPDATE
  TO authenticated
  USING (true);

-- Policy: Only authenticated users can delete
CREATE POLICY "Authenticated users can delete motorcycles"
  ON motorcycles FOR DELETE
  TO authenticated
  USING (true);

-- STEP 7: Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_motorcycles_updated_at ON motorcycles;

CREATE TRIGGER update_motorcycles_updated_at
  BEFORE UPDATE ON motorcycles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- Next steps:
-- 1. Create a storage bucket named "motorcycles" (make it public)
-- 2. Create an admin user in Authentication > Users
-- 3. Update your .env file with Supabase credentials
-- ============================================
