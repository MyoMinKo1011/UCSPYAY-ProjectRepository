# Quick Start Guide

Get your Project Repository running in 5 minutes!

## 1. Setup Environment Variables (2 minutes)

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**Where to find these:**

1. Log in to https://supabase.com
2. Select your project
3. Go to Settings → API
4. Copy the values and paste them above

## 2. Create Database Tables (2 minutes)

### Option A: Use Supabase Dashboard (Easiest)

1. In Supabase, go to SQL Editor
2. Click "New Query"
3. Copy and paste this SQL:

```sql
-- Admin table
CREATE TABLE IF NOT EXISTS admin (
  id BIGSERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id BIGSERIAL PRIMARY KEY,
  project_name TEXT NOT NULL,
  description TEXT,
  author TEXT NOT NULL,
  group_members TEXT[] DEFAULT ARRAY[]::TEXT[],
  year INTEGER NOT NULL CHECK (year >= 1 AND year <= 5),
  semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 10),
  tech_stack TEXT[] DEFAULT ARRAY[]::TEXT[],
  github_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_projects_year_semester ON projects(year, semester);
CREATE INDEX idx_projects_author ON projects(author);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "projects_public_read" ON projects FOR SELECT USING (true);
CREATE POLICY "admin_private" ON admin FOR ALL USING (false);

-- Add admin user
INSERT INTO admin (username, password_hash)
VALUES ('UCSPYAY', '$2a$10$j7Q1p1QqZ0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0')
ON CONFLICT (username) DO NOTHING;
```

4. Click "Run"
5. Done! ✓

### Option B: Use Setup Script

```bash
node scripts/setup-db.js
```

## 3. Start the App (1 minute)

```bash
pnpm install
pnpm dev
```

The app will run on `http://localhost:3000`

## 4. Access the Admin Dashboard

1. Go to `http://localhost:3000/admin/loginx`
2. Login with:
   - Username: `UCSPYAY`
   - Password: `ucspyay@123`
3. You're in! ✓

## 5. Add Your First Projects

### Method A: Add Manually

1. Click "Add Project" tab
2. Fill in the form
3. Click "Create Project"

### Method B: Import from CSV

1. Click "Import CSV" tab
2. Download the example: `/public/example-projects.csv`
3. Edit it with your projects
4. Upload and import

## 6. View Projects Publicly

1. Go to `http://localhost:3000`
2. Search and filter projects
3. Share with students! ✓

## Important URLs

| Page              | URL                                   |
| ----------------- | ------------------------------------- |
| Public (Students) | http://localhost:3000                 |
| Admin Login       | http://localhost:3000/admin/login     |
| Admin Dashboard   | http://localhost:3000/admin/dashboard |

## Default Admin Credentials

```
Username: UCSPYAY
Password: ucspyay@123
```

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Connect to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Select your GitHub repository
4. Add environment variables:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
5. Deploy!

## Troubleshooting

### Issue: Login fails

```
Check that the admin table exists and has the default user.
Run the SQL to add admin user again if needed.
```

### Issue: No projects showing

```
Make sure the projects table was created.
Check environment variables are correct.
Try adding a project manually first.
```

### Issue: CSV import errors

```
Make sure CSV format is correct (use the example file as template).
Check that year is 1-5 and semester is 1-10.
Verify all required fields are filled.
```

## Next Steps

1. ✓ Change the admin password (update in Supabase directly)
2. ✓ Add all your existing projects
3. ✓ Deploy to production
4. ✓ Share with students!

## Need More Help?

Check the full README.md for:

- Detailed API documentation
- Security best practices
- Advanced features
- Troubleshooting guide

---

**Happy project sharing!** 🎓
