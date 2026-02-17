-- Update motorcycles table to support multiple images
-- Run this SQL in your Supabase SQL Editor

-- Add new column for multiple images (array of URLs)
ALTER TABLE motorcycles ADD COLUMN IF NOT EXISTS images TEXT[];

-- Update existing motorcycles to move single image to array
UPDATE motorcycles 
SET images = ARRAY[image_url]
WHERE image_url IS NOT NULL AND (images IS NULL OR array_length(images, 1) IS NULL);

-- Optional: You can keep image_url as the primary/thumbnail image
-- or remove it if you want to use only the images array
-- ALTER TABLE motorcycles DROP COLUMN image_url;

-- Note: We'll keep image_url for backward compatibility
-- and use images array for the gallery
