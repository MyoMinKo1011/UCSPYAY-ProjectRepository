# Project File Structure

Complete file tree of the Project Repository application.

```
project-root/
│
├── 📄 README.md                          # Main documentation
├── 📄 QUICK_START.md                     # 5-minute quick start guide
├── 📄 SUPABASE_SETUP.md                  # Detailed database setup
├── 📄 PROJECT_SUMMARY.md                 # What was built overview
├── 📄 ARCHITECTURE.md                    # System architecture & diagrams
├── 📄 DEPLOYMENT_CHECKLIST.md            # Pre-deployment checklist
├── 📄 FILE_STRUCTURE.md                  # This file
│
├── 📁 app/
│   ├── 📄 layout.tsx                     # Root layout component
│   ├── 📄 page.tsx                       # Public homepage route
│   ├── 📄 globals.css                    # Global styles & Tailwind config
│   │
│   ├── 📁 admin/
│   │   ├── 📁 login/
│   │   │   └── 📄 page.tsx               # Admin login page
│   │   │
│   │   └── 📁 dashboard/
│   │       └── 📄 page.tsx               # Admin dashboard page
│   │
│   └── 📁 api/
│       ├── 📁 projects/
│       │   └── 📄 route.ts               # GET/POST/PUT/DELETE projects API
│       │
│       └── 📁 admin/
│           ├── 📁 login/
│           │   └── 📄 route.ts           # POST login endpoint
│           │
│           ├── 📁 logout/
│           │   └── 📄 route.ts           # POST logout endpoint
│           │
│           └── 📁 import-csv/
│               └── 📄 route.ts           # POST CSV import endpoint
│
├── 📁 components/
│   ├── 📁 ui/
│   │   ├── 📄 button.tsx                 # shadcn Button component
│   │   ├── 📄 input.tsx                  # shadcn Input component
│   │   ├── 📄 card.tsx                   # shadcn Card component
│   │   └── ... (other shadcn components)
│   │
│   ├── 📁 public/
│   │   ├── 📄 project-repository.tsx     # Main search/filter interface
│   │   └── 📄 project-card.tsx           # Individual project card
│   │
│   └── 📁 admin/
│       ├── 📄 admin-project-form.tsx     # Add/Edit project form
│       ├── 📄 admin-project-list.tsx     # Project management list
│       └── 📄 admin-csv-import.tsx       # CSV import interface
│
├── 📁 hooks/
│   └── 📄 use-admin-auth.ts              # Admin authentication hook
│
├── 📁 lib/
│   └── 📄 utils.ts                       # Utility functions (cn, etc)
│
├── 📁 scripts/
│   ├── 📄 01-init-database.sql           # SQL to create database tables
│   └── 📄 setup-db.js                    # Node.js script to setup database
│
├── 📁 public/
│   └── 📄 example-projects.csv           # Example CSV for bulk import
│
├── 📄 package.json                       # NPM dependencies
├── 📄 tsconfig.json                      # TypeScript configuration
├── 📄 next.config.mjs                    # Next.js configuration
├── 📄 .env.local.example                 # Environment variables template
├── 📄 .gitignore                         # Git ignore rules
└── 📄 .eslintrc.json                     # ESLint configuration
```

## File Descriptions

### Root Level Files

| File | Purpose |
|------|---------|
| `README.md` | Complete setup and usage documentation |
| `QUICK_START.md` | 5-minute quick start guide |
| `SUPABASE_SETUP.md` | Detailed Supabase database setup |
| `PROJECT_SUMMARY.md` | Overview of what was built |
| `ARCHITECTURE.md` | System design and architecture diagrams |
| `DEPLOYMENT_CHECKLIST.md` | Pre-launch verification checklist |
| `FILE_STRUCTURE.md` | This file - directory structure |

### App Directory (`/app`)

| File/Dir | Purpose |
|----------|---------|
| `layout.tsx` | Root layout wrapping all pages |
| `page.tsx` | Public homepage route |
| `globals.css` | Global styles & Tailwind configuration |
| `admin/login/page.tsx` | Admin login page |
| `admin/dashboard/page.tsx` | Admin control panel |
| `api/projects/route.ts` | REST API for project CRUD |
| `api/admin/login/route.ts` | Authentication endpoint |
| `api/admin/logout/route.ts` | Logout endpoint |
| `api/admin/import-csv/route.ts` | CSV import endpoint |

### Components Directory (`/components`)

| File/Dir | Purpose |
|----------|---------|
| `ui/*` | shadcn/ui pre-built components |
| `public/project-repository.tsx` | Main search & filter interface |
| `public/project-card.tsx` | Individual project display card |
| `admin/admin-project-form.tsx` | Add/Edit project form |
| `admin/admin-project-list.tsx` | Project management list |
| `admin/admin-csv-import.tsx` | CSV file upload interface |

### Other Key Directories

| Dir | Purpose |
|-----|---------|
| `hooks/` | React hooks (e.g., authentication) |
| `lib/` | Utility functions and helpers |
| `scripts/` | Database setup and initialization |
| `public/` | Static files (CSV example) |

## Key Component Files

### Public Components

#### `project-repository.tsx`
- Main search and filter interface
- ~340 lines
- Handles search input and all filter dropdowns
- Manages filtered project list state
- Calls `/api/projects` with filter params

#### `project-card.tsx`
- Individual project display card
- ~120 lines
- Shows project details in card format
- Displays tech stack tags
- Shows group members
- Links to GitHub repository

### Admin Components

#### `admin-project-form.tsx`
- Add or Edit project form
- ~330 lines
- Form for all project fields
- Tag input for group members
- Tag input for tech stack
- Create and update operations

#### `admin-project-list.tsx`
- Project management list
- ~210 lines
- Displays all projects
- Edit button for each project
- Delete button with confirmation
- Shows all project details

#### `admin-csv-import.tsx`
- CSV file upload interface
- ~170 lines
- File input with validation
- CSV format instructions
- Upload progress and status
- Success/error messages

## API Route Files

### `api/projects/route.ts` (~190 lines)
```
GET   /api/projects          - Fetch projects with filters
POST  /api/projects          - Create project (admin)
PUT   /api/projects          - Update project (admin)
DELETE /api/projects?id=X    - Delete project (admin)
```

### `api/admin/login/route.ts` (~85 lines)
```
POST /api/admin/login        - Authenticate admin user
```

### `api/admin/logout/route.ts` (~15 lines)
```
POST /api/admin/logout       - Clear authentication
```

### `api/admin/import-csv/route.ts` (~155 lines)
```
POST /api/admin/import-csv   - Bulk import from CSV
```

## Database Files

### `scripts/01-init-database.sql` (~65 lines)
- Creates `admin` table
- Creates `projects` table
- Sets up indexes
- Configures RLS policies

### `scripts/setup-db.js` (~80 lines)
- Node.js script to execute SQL
- Generates bcrypt hashes
- Creates admin user
- Tests database connection

## Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `next.config.mjs` | Next.js configuration |
| `.env.local` | Environment variables (local) |
| `.env.production` | Environment variables (production) |
| `.gitignore` | Git ignore patterns |
| `.eslintrc.json` | Linting rules |

## Static Files

### `/public` Directory
- `example-projects.csv` - Example CSV for bulk import
- Favicon and other static assets

## Line Count Summary

```
Frontend Components:      ~2,500 lines
API Routes:              ~400 lines
Database Setup:          ~150 lines
Configuration:           ~150 lines
Documentation:          ~1,500 lines
───────────────────────────────────
Total Code:            ~4,700 lines
```

## Typical Workflow Through Files

### Public User Journey
1. Visits `/` → loads `app/page.tsx`
2. Renders `components/public/project-repository.tsx`
3. Calls `app/api/projects/route.ts` for data
4. Shows `components/public/project-card.tsx` components

### Admin User Journey
1. Visits `/admin/login` → loads `app/admin/login/page.tsx`
2. Submits to `app/api/admin/login/route.ts`
3. Redirects to `/admin/dashboard` → loads `app/admin/dashboard/page.tsx`
4. Can:
   - View projects via `components/admin/admin-project-list.tsx`
   - Add/edit via `components/admin/admin-project-form.tsx`
   - Import via `components/admin/admin-csv-import.tsx`

### Database Setup Journey
1. Run `scripts/setup-db.js`
2. Or manually run `scripts/01-init-database.sql`
3. Creates tables, indexes, and RLS policies
4. Initializes admin user with hashed password

## Important Notes

- All React components use `'use client'` for client-side rendering
- API routes are server-side only
- TypeScript is used throughout for type safety
- shadcn/ui components come pre-installed
- Supabase client is configured in components
- No external API keys needed besides Supabase

---

For more information, see:
- **README.md** - Full documentation
- **ARCHITECTURE.md** - System design
- **QUICK_START.md** - Quick setup guide
