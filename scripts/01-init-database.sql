-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  authors TEXT NOT NULL,
  group_members TEXT,
  year INTEGER NOT NULL CHECK (year >= 1 AND year <= 5),
  semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 10),
  tech_stacks TEXT,
  github_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create admin table
CREATE TABLE IF NOT EXISTS admin (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_projects_year ON projects(year);
CREATE INDEX IF NOT EXISTS idx_projects_semester ON projects(semester);
CREATE INDEX IF NOT EXISTS idx_projects_name ON projects(name);
CREATE INDEX IF NOT EXISTS idx_admin_username ON admin(username);

-- Enable RLS (Row Level Security)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects table
-- Allow public read access
CREATE POLICY IF NOT EXISTS "allow_public_read_projects" ON projects
  FOR SELECT
  USING (true);

-- Deny all write access for now (will be managed via API with auth check)
CREATE POLICY IF NOT EXISTS "deny_public_write_projects" ON projects
  FOR INSERT
  WITH CHECK (false);

CREATE POLICY IF NOT EXISTS "deny_public_update_projects" ON projects
  FOR UPDATE
  USING (false);

CREATE POLICY IF NOT EXISTS "deny_public_delete_projects" ON projects
  FOR DELETE
  USING (false);

-- RLS Policies for admin table
-- Deny all access (managed via API only)
CREATE POLICY IF NOT EXISTS "deny_all_admin" ON admin
  USING (false);

-- Insert initial admin user with bcrypt hashed password
-- Note: Password "ucspyay@123" - hash will be computed in Node.js
-- This is a placeholder - actual hash needs to be computed
INSERT INTO admin (username, password_hash)
VALUES ('UCSPYAY', '$2b$10$8qAQqn5JzNWqVDZ8qQqpjO.5qXlJ8qVDZ8qQqpjO.5qXlJ8qVDZ8qQ')
ON CONFLICT (username) DO NOTHING;
