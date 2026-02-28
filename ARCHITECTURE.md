# Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────┐      ┌──────────────────────┐        │
│  │  Public Interface    │      │  Admin Dashboard     │        │
│  │  (/ - Students)      │      │  (/admin/dashboard)  │        │
│  ├──────────────────────┤      ├──────────────────────┤        │
│  │ • Search Projects    │      │ • Manage Projects    │        │
│  │ • Filter by Year     │      │ • Add/Edit/Delete    │        │
│  │ • Filter by Semester │      │ • CSV Import         │        │
│  │ • Filter by Tech     │      │ • View All Projects  │        │
│  │ • View Details       │      │                      │        │
│  │ • GitHub Links       │      │                      │        │
│  └──────────────────────┘      └──────────────────────┘        │
│           │                              │                      │
│           │                    ┌────────▼────────┐             │
│           │                    │ Admin Login Page │             │
│           │                    │ (/admin/login)  │             │
│           │                    └─────────────────┘             │
│           │                              │                      │
└───────────┼──────────────────────────────┼──────────────────────┘
            │                              │
            │ HTTP/REST API Calls         │
            │                              │
            ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   NEXT.JS API ROUTES (Backend)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              /api/projects (Public)                     │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │  GET   - Fetch projects with filters                   │    │
│  │         - Search by name/description                   │    │
│  │         - Filter by year, semester, tech, author       │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              /api/projects (Protected)                 │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │  POST   - Create new project (admin only)              │    │
│  │  PUT    - Update project (admin only)                  │    │
│  │  DELETE - Delete project (admin only)                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              /api/admin/login (Public)                 │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │  POST - Validate credentials                           │    │
│  │       - Hash password comparison                       │    │
│  │       - Return auth token                              │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              /api/admin/logout (Protected)             │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │  POST - Clear session/cookies                          │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │            /api/admin/import-csv (Protected)           │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │  POST - Parse CSV file                                 │    │
│  │       - Validate data                                  │    │
│  │       - Bulk insert projects                           │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
└──────────────────────────────┼──────────────────────────────────┘
                               │
                  Supabase Client (SDK)
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  SUPABASE (PostgreSQL Database)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────┐  ┌───────────────────────────┐ │
│  │    PROJECTS TABLE          │  │    ADMIN TABLE            │ │
│  ├────────────────────────────┤  ├───────────────────────────┤ │
│  │ • id (PRIMARY KEY)         │  │ • id (PRIMARY KEY)        │ │
│  │ • project_name (TEXT)      │  │ • username (TEXT UNIQUE)  │ │
│  │ • description (TEXT)       │  │ • password_hash (TEXT)    │ │
│  │ • author (TEXT)            │  │ • created_at (TIMESTAMP)  │ │
│  │ • group_members (TEXT[])   │  │ • updated_at (TIMESTAMP)  │ │
│  │ • year (INTEGER 1-5)       │  └───────────────────────────┘ │
│  │ • semester (INTEGER 1-10)  │                                │
│  │ • tech_stack (TEXT[])      │  ┌───────────────────────────┐ │
│  │ • github_link (TEXT)       │  │    INDEXES                │ │
│  │ • created_at (TIMESTAMP)   │  ├───────────────────────────┤ │
│  │ • updated_at (TIMESTAMP)   │  │ • idx_projects_year_sem   │ │
│  │                            │  │ • idx_projects_author     │ │
│  │ ┌──────────────────────┐   │  │ • idx_projects_name       │ │
│  │ │   RLS POLICIES       │   │  └───────────────────────────┘ │
│  │ ├──────────────────────┤   │                                │
│  │ │ Public Read: ✓       │   │  ┌───────────────────────────┐ │
│  │ │ Public Write: ✗      │   │  │    ROW LEVEL SECURITY     │ │
│  │ │ Admin Only: ✓        │   │  ├───────────────────────────┤ │
│  │ └──────────────────────┘   │  │ Projects: Public Read      │ │
│  └────────────────────────────┘  │ Admin: Private Only        │ │
│                                   │ Updates: Admin Only        │ │
│                                   └───────────────────────────┘ │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Public User Flow (Search & View Projects)

```
Student/Public User
        │
        │ (1) Visits http://localhost:3000
        ▼
    [Public Page]
        │
        │ (2) Enters search term or applies filters
        ▼
    [Search/Filter Component]
        │
        │ (3) Calls GET /api/projects?search=...&year=...
        ▼
    [Next.js API Route]
        │
        │ (4) Executes query: SELECT * FROM projects WHERE ...
        ▼
    [Supabase PostgreSQL]
        │
        │ (5) Returns filtered projects
        ▼
    [Next.js API Route]
        │
        │ (6) Returns JSON with projects
        ▼
    [React Component]
        │
        │ (7) Renders ProjectCard components
        ▼
    [Browser Display]
        │
        └─► User sees projects with filters applied
```

### 2. Admin CRUD Flow (Create Project)

```
Admin User
        │
        │ (1) Visits /admin/login
        ▼
    [Login Page]
        │
        │ (2) Enters username & password
        ▼
    [Clicks Login Button]
        │
        │ (3) POST /api/admin/login
        ▼
    [Login Route Handler]
        │
        │ (4) Queries admin table
        │    SELECT password_hash FROM admin WHERE username = ?
        ▼
    [Supabase PostgreSQL]
        │
        │ (5) Returns password hash
        ▼
    [Login Route]
        │
        │ (6) Compares passwords (bcryptjs)
        │    if (await bcrypt.compare(input, stored))
        ▼
    [Creates session token]
        │
        │ (7) Sets HTTP-only cookie
        ▼
    [Redirects to /admin/dashboard]
        │
        │ (8) Dashboard loads authenticated
        ▼
    [Admin Dashboard Page]
        │
        │ (9) Admin clicks "Add Project"
        ▼
    [Project Form Component]
        │
        │ (10) Fills form and clicks Create
        ▼
    [POST /api/projects]
        │
        │ (11) Validates auth (checks cookie)
        ▼
    [Validates data]
        │
        │ (12) INSERT INTO projects (...)
        ▼
    [Supabase PostgreSQL]
        │
        │ (13) Returns new project
        ▼
    [Next.js API Route]
        │
        │ (14) Returns created project
        ▼
    [Admin Dashboard Refreshes]
        │
        └─► New project appears in list
```

### 3. CSV Import Flow

```
Admin User
        │
        │ (1) Goes to "Import CSV" tab
        ▼
    [CSV Import Component]
        │
        │ (2) Selects CSV file from computer
        ▼
    [File Selected]
        │
        │ (3) Clicks "Import Projects"
        ▼
    [FormData created with file]
        │
        │ (4) POST /api/admin/import-csv
        ▼
    [Import CSV Route]
        │
        │ (5) Checks authentication
        ▼
    [Parses CSV file]
        │
        │ (6) Validates each row
        │    - Check required fields
        │    - Validate year (1-5)
        │    - Validate semester (1-10)
        ▼
    [Builds project objects]
        │
        │ (7) Bulk INSERT all projects
        │    INSERT INTO projects (...) VALUES (...)
        ▼
    [Supabase PostgreSQL]
        │
        │ (8) Returns inserted projects
        ▼
    [Import Route]
        │
        │ (9) Returns success message
        ▼
    [CSV Import Component Shows Success]
        │
        └─► Success message: "Imported X projects"
```

## Authentication & Security Flow

```
┌─────────────────────────────────────────────────────────┐
│                 Authentication System                    │
├─────────────────────────────────────────────────────────┤
│                                                           │
│ Admin enters credentials at /admin/login                 │
│            │                                             │
│            ▼                                             │
│ POST /api/admin/login { username, password }            │
│            │                                             │
│            ├─► Fetch from admin table by username       │
│            │         SELECT password_hash FROM admin    │
│            │         WHERE username = ?                 │
│            │                                             │
│            ├─► Compare passwords                        │
│            │   const match = await bcrypt.compare(     │
│            │       inputPassword,                       │
│            │       storedHash                           │
│            │   )                                        │
│            │                                             │
│            ├─► If match:                                │
│            │   ├─► Create token                         │
│            │   ├─► Set HTTP-only secure cookie         │
│            │   └─► Return { success: true }            │
│            │                                             │
│            └─► If no match:                             │
│                └─► Return { error: "Invalid creds" }    │
│                                                           │
│ Subsequent requests include auth token in cookie        │
│            │                                             │
│            ├─► Check cookie on protected routes        │
│            ├─► Validate admin has permission           │
│            └─► Execute operation or reject             │
│                                                           │
│ At logout:                                              │
│            ├─► Delete HTTP-only cookie                  │
│            └─► Redirect to login                        │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
app/
├── page.tsx (Root layout → Public Homepage)
│   └── ProjectRepository Component
│       ├── Search Input
│       ├── Filter Controls
│       │   ├── Year Dropdown
│       │   ├── Semester Dropdown
│       │   ├── Tech Stack Dropdown
│       │   └── Author Search
│       ├── Results Grid
│       │   └── ProjectCard Component (repeated)
│       │       ├── Project Title
│       │       ├── Author Info
│       │       ├── Group Members Tags
│       │       ├── Tech Stack Tags
│       │       └── GitHub Link
│       └── Loading/Empty States
│
└── admin/
    ├── login/page.tsx
    │   └── AdminLoginPage Component
    │       ├── Username Input
    │       ├── Password Input
    │       ├── Login Button
    │       └── Error Messages
    │
    └── dashboard/page.tsx
        └── AdminDashboardPage Component
            ├── Header (with logout)
            ├── Tab Navigation
            ├── Tab Content:
            │   ├── [List Tab]
            │   │   └── AdminProjectList Component
            │   │       └── ProjectCard (with edit/delete)
            │   │
            │   ├── [Create Tab]
            │   │   └── AdminProjectForm Component
            │   │       ├── Form Inputs
            │   │       ├── Group Members Manager
            │   │       ├── Tech Stack Manager
            │   │       └── Submit Button
            │   │
            │   └── [Import Tab]
            │       └── AdminCSVImport Component
            │           ├── File Upload
            │           ├── Format Instructions
            │           └── Import Button
            │
            └── Loading/Error States
```

## API Request/Response Examples

### GET /api/projects (Public)

**Request:**
```
GET /api/projects?search=management&year=2&semester=4&techStack=React&author=John
```

**Response:**
```json
[
  {
    "id": "1",
    "project_name": "Student Management System",
    "description": "Manage student records",
    "author": "John Doe",
    "group_members": ["Jane Smith", "Bob Wilson"],
    "year": 2,
    "semester": 4,
    "tech_stack": ["React", "Node.js", "PostgreSQL"],
    "github_link": "https://github.com/..."
  }
]
```

### POST /api/admin/login

**Request:**
```json
{
  "username": "UCSPYAY",
  "password": "ucspyay@123"
}
```

**Response:**
```json
{
  "success": true,
  "username": "UCSPYAY",
  "token": "..."
}
```

### POST /api/projects (Admin)

**Request:**
```json
{
  "project_name": "New Project",
  "description": "Project description",
  "author": "John Doe",
  "group_members": ["Jane Smith"],
  "year": 2,
  "semester": 3,
  "tech_stack": ["React", "Node.js"],
  "github_link": "https://github.com/..."
}
```

**Response:**
```json
{
  "id": "123",
  "project_name": "New Project",
  ...
}
```

---

This architecture ensures:
- ✅ Scalability
- ✅ Security (RLS, authentication, authorization)
- ✅ Performance (indexed queries)
- ✅ Maintainability (clear separation of concerns)
- ✅ Type safety (TypeScript throughout)
