# Deployment Checklist

Complete this checklist to prepare your Project Repository for production.

## Pre-Deployment Setup (Local)

- [ ] **Node.js Version**: Verify Node.js 18+ is installed
  ```bash
  node --version
  ```

- [ ] **Dependencies Installed**: Run installation
  ```bash
  pnpm install
  ```

- [ ] **Environment Variables**: Create `.env.local` with all required variables
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`

- [ ] **Local Testing**: Test application locally
  ```bash
  pnpm dev
  ```
  - [ ] Public site loads at `http://localhost:3000`
  - [ ] Admin login works at `http://localhost:3000/admin/login`
  - [ ] Can create test projects
  - [ ] Can search and filter projects
  - [ ] Admin logout works

## Database Preparation

- [ ] **Supabase Account**: Created at https://supabase.com
- [ ] **Project Created**: New Supabase project created
- [ ] **Database Tables Created**: Tables exist in database
  - [ ] `admin` table (username, password_hash)
  - [ ] `projects` table (with all fields)
- [ ] **Indexes Created**: Performance indexes exist
  - [ ] `idx_projects_year_semester`
  - [ ] `idx_projects_author`
  - [ ] `idx_projects_name`
- [ ] **RLS Policies**: Row Level Security enabled
  - [ ] Projects table RLS policies set
  - [ ] Admin table RLS policies set
- [ ] **Admin User**: Default admin user created/verified
  - [ ] Username: `UCSPYAY`
  - [ ] Password hash stored securely
- [ ] **API Keys Secured**: Keys are in environment variables
  - [ ] Not in version control (.gitignore configured)
  - [ ] Service Role Key never in client code

## Code Quality Checks

- [ ] **No Console Errors**: Build without errors
  ```bash
  pnpm build
  ```

- [ ] **TypeScript Checks**: No type errors
  ```bash
  pnpm tsc --noEmit
  ```

- [ ] **Linting**: No linting issues (if configured)
  ```bash
  pnpm lint
  ```

- [ ] **Security**: Check for security issues
  - [ ] No hardcoded credentials in code
  - [ ] No sensitive data in console.log
  - [ ] Service Role Key never exposed to client

## Documentation Ready

- [ ] **README.md**: Complete and updated
- [ ] **QUICK_START.md**: Reviewed for accuracy
- [ ] **ARCHITECTURE.md**: Explains the system
- [ ] **PROJECT_SUMMARY.md**: Lists all features
- [ ] **Example CSV**: Available in `/public/example-projects.csv`

## Production Environment Setup

### Option A: Vercel (Recommended)

- [ ] **Git Repository**: Code pushed to GitHub
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin <your-repo-url>
  git push -u origin main
  ```

- [ ] **Vercel Account**: Created at https://vercel.com

- [ ] **Connect Project**: Project connected to Vercel
  - [ ] New Project created
  - [ ] GitHub repository selected
  - [ ] Build settings configured

- [ ] **Environment Variables**: Added to Vercel project
  - [ ] Go to Settings → Environment Variables
  - [ ] [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] All three marked as "Production"

- [ ] **Deploy**: First deployment
  ```bash
  git push origin main
  ```
  - [ ] Watch deployment in Vercel dashboard
  - [ ] Deployment completes successfully
  - [ ] No errors in deployment logs

- [ ] **Post-Deployment Tests**: Verify production
  - [ ] Visit production URL
  - [ ] Public site works
  - [ ] Admin login works
  - [ ] Search/filter works
  - [ ] Can create/edit/delete projects

### Option B: Self-Hosted

- [ ] **Server Prepared**: Web server ready
  - [ ] Node.js 18+ installed
  - [ ] pnpm or npm installed

- [ ] **Production Variables**: `.env` file created
  - [ ] With production database credentials
  - [ ] With production Supabase keys

- [ ] **Build Process**: Application built
  ```bash
  pnpm build
  ```

- [ ] **Server Running**: Start application
  ```bash
  pnpm start
  ```

- [ ] **Process Manager**: Running under process manager
  - [ ] PM2, systemd, or similar configured
  - [ ] Auto-restart on failure enabled

- [ ] **Reverse Proxy**: Nginx/Apache configured
  - [ ] Proxying to localhost:3000
  - [ ] SSL/TLS certificate configured
  - [ ] HTTPS enforced

## Production Security Checklist

- [ ] **Change Admin Password**: Update from default
  - [ ] Run this SQL in Supabase:
    ```sql
    UPDATE admin 
    SET password_hash = 'YOUR_NEW_BCRYPT_HASH'
    WHERE username = 'UCSPYAY';
    ```
  - [ ] Can login with new password
  - [ ] Old password no longer works

- [ ] **Database Backups**: Automated backups enabled
  - [ ] Supabase backups configured
  - [ ] Schedule set appropriately

- [ ] **Database Monitoring**: Monitoring enabled
  - [ ] Query performance monitored
  - [ ] Errors tracked

- [ ] **API Rate Limiting**: Consider implementing
  - [ ] Prevents abuse of import endpoints
  - [ ] Prevents brute force attacks

- [ ] **CORS Configuration**: Reviewed
  - [ ] Only allow your domain
  - [ ] Admin endpoints protected

- [ ] **HTTPS**: Production uses HTTPS
  - [ ] SSL certificate installed
  - [ ] All traffic redirects to HTTPS

## Feature Verification

- [ ] **Public Features**:
  - [ ] Homepage loads
  - [ ] Search works
  - [ ] Year filter works
  - [ ] Semester filter works
  - [ ] Tech stack filter works
  - [ ] Author filter works
  - [ ] GitHub links work
  - [ ] Responsive on mobile

- [ ] **Admin Features**:
  - [ ] Login page loads
  - [ ] Login with credentials works
  - [ ] Dashboard loads when authenticated
  - [ ] Projects list shows
  - [ ] Create project works
  - [ ] Edit project works
  - [ ] Delete project works (with confirmation)
  - [ ] Logout works

- [ ] **CSV Import**:
  - [ ] Import page loads
  - [ ] Can select CSV file
  - [ ] Validation works
  - [ ] Import succeeds with valid data
  - [ ] Import fails with invalid data
  - [ ] Success message shows count

## Monitoring & Maintenance

- [ ] **Error Tracking**: Set up error monitoring
  - [ ] Sentry, LogRocket, or similar
  - [ ] Alerted on errors

- [ ] **Performance Monitoring**: Track performance
  - [ ] Page load times monitored
  - [ ] Database query performance tracked

- [ ] **Logs**: Access to application logs
  - [ ] Can view deployment logs
  - [ ] Can view runtime errors

- [ ] **Database Health**: Regular checks
  - [ ] Database size monitored
  - [ ] Backups verified working

## Post-Launch Tasks

- [ ] **Announce to Users**: Tell students about the repository
  - [ ] Email announcement sent
  - [ ] Posted on university website
  - [ ] Social media announcement

- [ ] **Gather Feedback**: Set up feedback channel
  - [ ] Email address for feedback
  - [ ] Feedback form on site (optional)

- [ ] **Initial Data**: Add first projects
  - [ ] Upload example projects via CSV
  - [ ] Or manually create 5-10 projects
  - [ ] Show students populated repository

- [ ] **Train Admins**: Document admin procedures
  - [ ] Instructions for adding projects
  - [ ] Instructions for managing projects
  - [ ] Troubleshooting guide

## Ongoing Maintenance (Monthly)

- [ ] **Review Logs**: Check for errors
- [ ] **Verify Backups**: Test database restore
- [ ] **Update Dependencies**: Keep packages current
  ```bash
  pnpm upgrade
  ```
- [ ] **Check Disk Space**: Monitor storage
- [ ] **Review User Feedback**: Address issues

## Ongoing Maintenance (Quarterly)

- [ ] **Security Audit**: Check for vulnerabilities
- [ ] **Performance Review**: Optimize slow queries
- [ ] **Database Optimization**: Run maintenance
- [ ] **Update Password**: Change admin password
- [ ] **Review Access Logs**: Check for suspicious activity

## Disaster Recovery Plan

- [ ] **Backup Strategy**: Document backup process
  - [ ] How to restore from backup
  - [ ] How often backups run
  - [ ] Where backups are stored

- [ ] **Data Loss Plan**: Know recovery procedure
  - [ ] Can restore lost projects
  - [ ] Can restore lost admin user
  - [ ] Tested restoration process

- [ ] **Downtime Communication**: Plan for outages
  - [ ] How to inform users
  - [ ] Expected recovery time
  - [ ] Contact information for admins

## Completion

- [ ] **All Checkboxes**: Complete all items above

- [ ] **Go Live**: Application is production-ready
  - [ ] Date: _______________
  - [ ] Deployed by: _______________
  - [ ] Verified by: _______________

---

## Helpful Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://app.supabase.com
- **GitHub**: https://github.com
- **Documentation**: See README.md
- **Quick Start**: See QUICK_START.md

## Notes

Use this space for deployment notes:

```
_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

_________________________________________________________________
```

---

**Deployment Date:** _______________

**Deployed to:** _______________

**Admin Contact:** _______________

**Support Email:** _______________
