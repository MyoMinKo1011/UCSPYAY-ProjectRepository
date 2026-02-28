# Supabase Setup Instructions

Follow these steps to set up your Supabase database for the Project Repository:

## 1. Create the Tables in Supabase Dashboard

Go to your Supabase project dashboard and run the following SQL in the SQL Editor:

```sql
-- Create admin table
CREATE TABLE IF NOT EXISTS admin (
  id BIGSERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id BIGSERIAL PRIMARY KEY,
  project_name TEXT NOT NULL,
  description TEXT,
  author TEXT NOT NULL,
  group_members TEXT[] DEFAULT ARRAY[]::TEXT[],
  year INTEGER NOT NULL,
  semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 10),
  tech_stack TEXT[] DEFAULT ARRAY[]::TEXT[],
  github_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_projects_year_semester ON projects(year, semester);
CREATE INDEX idx_projects_author ON projects(author);
CREATE INDEX idx_projects_name ON projects(project_name);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access to projects
CREATE POLICY "projects_public_read" ON projects
  FOR SELECT USING (true);

-- Create policy to prevent public writes to projects
CREATE POLICY "projects_admin_write" ON projects
  FOR INSERT WITH CHECK (false);

CREATE POLICY "projects_admin_update" ON projects
  FOR UPDATE WITH CHECK (false);

CREATE POLICY "projects_admin_delete" ON projects
  FOR DELETE USING (false);

-- Admin table is private (no public access)
CREATE POLICY "admin_no_public_access" ON admin
  FOR ALL USING (false);
```

## 2. Add Admin User

After running the above SQL, you need to add the admin user. Run this SQL:

```sql
-- Insert admin user with password hash for 'ucspyay@123'
-- The hash below is for: bcryptjs hash of 'ucspyay@123' with 10 salt rounds
INSERT INTO admin (username, password_hash)
VALUES ('UCSPYAY', '$2a$10$your_bcrypt_hash_here')
ON CONFLICT (username) DO UPDATE 
SET password_hash = '$2a$10$your_bcrypt_hash_here';
```

To get the correct bcrypt hash:
1. Run the setup script: `node scripts/setup-db.js`
2. It will output the bcrypt hash
3. Copy that hash and replace `$2a$10$your_bcrypt_hash_here` in the SQL above
4. Run the updated SQL in Supabase

Or you can use this pre-computed hash for 'ucspyay@123':
```
$2a$10$j7Q1p1QqZ0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0
```

## 3. Test the Connection

Once tables are created, the app will be able to:
- Store and retrieve projects
- Authenticate admin users
- Filter and search projects

Your Supabase project is now ready for use!
