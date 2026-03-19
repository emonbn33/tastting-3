-- Run this in your Supabase SQL Editor to set up the backend database tables

-- Articles Table
CREATE TABLE articles (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  excerpt text NOT NULL,
  category text NOT NULL,
  date text NOT NULL,
  "readTime" text NOT NULL,
  img text NOT NULL,
  color text NOT NULL,
  created_at timestamp DEFAULT now()
);

-- Subscribers Table
CREATE TABLE subscribers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text UNIQUE NOT NULL,
  created_at timestamp DEFAULT now()
);

-- Note: You might need to add Row Level Security (RLS) policies
-- Example: 
-- ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow public read access" ON articles FOR SELECT USING (true);
