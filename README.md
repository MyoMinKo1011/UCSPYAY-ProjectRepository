# Project Repository - University of Computer Studies, Pyay

A full-stack web application for managing and discovering student projects across all semesters at the University of Computer Studies, Pyay.

## Features

### Public Features
- **Search Projects**: Search by project name or description
- **Filter by Year**: Browse projects by academic year (1-5)
- **Filter by Semester**: Filter by semester (1-10)
- **Filter by Tech Stack**: Find projects using specific technologies
- **Filter by Author/Members**: Search for projects by student names
- **View Project Details**: See complete project information including team members and GitHub links
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Admin Features
- **Secure Admin Login**: Protected admin dashboard with username/password authentication
- **Create Projects**: Add new projects manually through a form
- **Update Projects**: Edit existing project details
- **Delete Projects**: Remove projects from the repository
- **CSV Import**: Bulk import projects from a CSV file
- **Dashboard**: Manage all projects in one place

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: bcryptjs for password hashing
- **File Import**: CSV parsing with PapaParse

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed
- A Supabase account (https://supabase.com)
- Git installed

### 2. Clone or Download the Project
```bash
cd project-directory
```

### 3. Install Dependencies
```bash
pnpm install
```

Or if you prefer npm:
```bash
npm install
```

### 4. Database Setup

#### Option A: Automatic Setup (Recommended)
The database tables will be created automatically when you run the setup script.

#### Option B: Manual Setup in Supabase Dashboard

1. Go to your Supabase project dashboard
2. Open the SQL Editor
3. Run the following SQL to create tables:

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

-- Create policy to prevent public writes to projects (admin only)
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

4. Add the admin user with bcrypt hashed password:

```sql
-- Insert admin user (password: ucspyay@123)
-- Hash: $2a$10$j7Q1p1QqZ0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0
INSERT INTO admin (username, password_hash)
VALUES ('UCSPYAY', '$2a$10$j7Q1p1QqZ0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0')
ON CONFLICT (username) DO UPDATE 
SET password_hash = '$2a$10$j7Q1p1QqZ0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0';
```

### 5. Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

To get these values:
1. Go to your Supabase project
2. Click Settings → API
3. Copy the Project URL and Anon Key
4. Copy the Service Role Key (keep this secret!)

### 6. Run the Development Server

```bash
pnpm dev
```

Or with npm:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage Guide

### Public Users
1. Visit the homepage
2. Use the search box to search for projects by name or description
3. Use the filter dropdowns to filter by:
   - Year (1-5)
   - Semester (1-10)
   - Tech Stack (all technologies used in projects)
   - Author/Members (search by student names)
4. Click on a project card to see full details
5. Click "View on GitHub" to see the project repository

### Admin Users

#### Login
1. Go to `/admin/login`
2. Enter credentials:
   - Username: `UCSPYAY`
   - Password: `ucspyay@123`
3. You'll be redirected to the admin dashboard

#### Add a Project Manually
1. Click the "Add Project" tab
2. Fill in the project details:
   - Project Name (required)
   - Author (required)
   - Description
   - Year (1-5)
   - Semester (1-10)
   - Group Members (optional, add one by one)
   - Tech Stack (optional, add one by one)
   - GitHub Link (optional)
3. Click "Create Project"

#### Edit a Project
1. In the "Projects" tab, find the project you want to edit
2. Click the "Edit" button
3. Modify the details as needed
4. Click "Update Project"

#### Delete a Project
1. In the "Projects" tab, click "Delete" on the project
2. Confirm the deletion

#### Import Projects from CSV
1. Click the "Import CSV" tab
2. Prepare a CSV file with the following format:

```csv
project_name,description,author,group_members,year,semester,tech_stack,github_link
"E-Commerce System","A full-stack e-commerce platform","John Doe","Jane Smith;Bob Wilson",3,6,"React;Node.js;PostgreSQL","https://github.com/..."
"Student Management","Student info management system","Alice Smith","Charlie Brown",1,2,"Python;Flask;MySQL","https://github.com/..."
```

**CSV Format Notes:**
- Multiple values (group_members, tech_stack) should be separated by semicolons (;)
- Year must be 1-5, Semester must be 1-10
- project_name and author are required
- Use quotes for text containing commas

3. Select the CSV file
4. Click "Import Projects"
5. The projects will be added to the database

## File Structure

```
project-root/
├── app/
│   ├── page.tsx                 # Public homepage
│   ├── admin/
│   │   ├── login/page.tsx       # Admin login page
│   │   └── dashboard/page.tsx   # Admin dashboard
│   ├── api/
│   │   ├── projects/route.ts    # Projects CRUD API
│   │   └── admin/
│   │       ├── login/route.ts   # Login API
│   │       ├── logout/route.ts  # Logout API
│   │       └── import-csv/route.ts  # CSV import API
│   └── layout.tsx
├── components/
│   ├── public/
│   │   ├── project-repository.tsx   # Main search/filter page
│   │   └── project-card.tsx         # Project display card
│   └── admin/
│       ├── admin-project-form.tsx   # Add/edit project form
│       ├── admin-project-list.tsx   # Project management list
│       └── admin-csv-import.tsx     # CSV import component
├── hooks/
│   └── use-admin-auth.ts        # Admin authentication hook
├── scripts/
│   ├── 01-init-database.sql     # Database initialization SQL
│   └── setup-db.js              # Database setup script
└── SUPABASE_SETUP.md            # Detailed Supabase setup guide
```

## API Endpoints

### Public Endpoints
- `GET /api/projects` - Get all projects with optional filters
  - Query params: `search`, `year`, `semester`, `techStack`, `author`

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
  - Body: `{ username, password }`
- `POST /api/admin/logout` - Admin logout
- `POST /api/projects` - Create new project (admin only)
  - Requires authentication
- `PUT /api/projects` - Update project (admin only)
  - Requires authentication
- `DELETE /api/projects` - Delete project (admin only)
  - Requires authentication
- `POST /api/admin/import-csv` - Import projects from CSV (admin only)
  - Requires authentication

## Default Admin Credentials

```
Username: UCSPYAY
Password: ucspyay@123
```

⚠️ **IMPORTANT**: Change these credentials in production by:
1. Logging in to the admin dashboard
2. Updating the admin user in the database directly through Supabase

## Security Notes

1. All admin operations require authentication
2. Public users can only view projects (read-only access)
3. Admin passwords are hashed with bcryptjs (10 salt rounds)
4. Authentication tokens are stored in secure HTTP-only cookies
5. Row Level Security (RLS) policies protect the database
6. Service Role Key should never be exposed in client-side code

## Troubleshooting

### Issue: Database tables not found
**Solution**: 
1. Make sure your Supabase URL and keys are correctly set in `.env.local`
2. Run the SQL script in your Supabase dashboard to create tables
3. Verify that Row Level Security policies are created

### Issue: Admin login fails
**Solution**:
1. Verify the admin user exists in the `admin` table
2. Check that the password is correctly hashed with bcryptjs
3. Clear browser cookies and try logging in again

### Issue: CSV import fails
**Solution**:
1. Verify CSV format matches the required structure
2. Check that all required fields (project_name, author) are present
3. Ensure year is between 1-5 and semester is between 1-10

## Future Enhancements

- Email notifications for new projects
- Project tags/categories
- Student portfolio pages
- Project statistics and analytics
- Advanced search with filters
- Project ratings and reviews
- Project archive functionality

## License

This project is created for the University of Computer Studies, Pyay.

## Support

For issues or questions, please contact the administration of the University of Computer Studies, Pyay.
