# Changelog

All notable changes to HALL OF DEV will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Phase 2: Core API & CRUD Operations

- Nothing yet

### Phase 3: GitHub Integration

- Nothing yet

---

## [0.3.0] - 2025-01-19

### Phase 1: Authentication & User Management ✅ COMPLETE

### Added

- **NextAuth.js v5 Integration**
  - Credentials provider for email/password authentication
  - JWT session strategy for stateless auth
  - Prisma adapter for database-backed user management
  - Session callbacks for user data enrichment
  
- **Authentication Pages**
  - Login page with form validation (`/auth/login`)
  - Registration page with password confirmation (`/auth/register`)
  - Error handling page (`/auth/error`)
  - User settings page (`/settings`) - protected route
  
- **API Routes**
  - POST `/api/auth/[...nextauth]` - NextAuth.js handler
  - POST `/api/auth/register` - User registration endpoint
  
- **Route Protection**
  - Middleware for protecting authenticated routes
  - Automatic redirects to login for unauthenticated users
  - Callback URL preservation
  - Protected routes: /dashboard, /projects, /analytics, /resurrect, /settings
  
- **Components**
  - SessionProvider wrapper for client-side session access
  - Toast notifications integrated in root layout
  
- **Utilities**
  - `auth-utils.ts` - Server-side authentication helpers
  - `getServerSession()` - Get current session
  - `getCurrentUser()` - Get current user
  - `requireAuth()` - Enforce authentication
  
- **TypeScript Types**
  - Extended NextAuth types with user ID in session
  - JWT token type definitions

### Changed

- **Updated Root Layout**
  - Wrapped app in SessionProvider
  - Added Toaster component for global notifications
  
- **Updated Prisma Client**
  - Switched from Neon serverless adapter to standard pg adapter
  - Better Node.js environment compatibility
  - Connection pooling optimization
  
- **Updated Seed Script**
  - Fixed for Prisma 7 adapter requirements
  - Uses pg adapter for Node.js environments
  - Creates test user with proper bcrypt password hash
  - Test credentials: test@hallofdev.com / password123

### Dependencies

- Added: `next-auth@^5.0.0-beta.25` (Next.js 15 compatible)
- Added: `@auth/prisma-adapter@^2.10.0`
- Added: `bcryptjs@^2.4.3` & `@types/bcryptjs@^2.4.6`
- Added: `@prisma/adapter-pg@^7.6.0`
- Added: `pg@^8.13.1` & `@types/pg@^8.11.10`
- Added: `zod@^3.24.1`
- Added: `react-hook-form@^7.54.2`
- Added: `@hookform/resolvers@^3.10.0`
- Removed: `@prisma/adapter-neon`, `@neondatabase/serverless`, `ws`

### Security

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based sessions
- CSRF protection (built into NextAuth.js)
- Environment variable protection for secrets
- Route protection middleware

---

### Phase 4: UI Enhancement & Missing Pages
- Nothing yet

### Phase 5: Advanced AI Features
- Nothing yet

### Phase 6: Polish & Production Readiness
- Nothing yet

---

## [0.2.0] - 2026-03-30 - Phase 0 Complete ✅

### Added
- **Environment Configuration**
  - Created `.env.example` file with all required and optional variables
  - Added environment variable documentation and descriptions
  - Created comprehensive environment setup guide (`docs/environment-setup-guide.md`)
  - Added environment validation utility (`src/lib/env.ts`)
  - Configured proper `.env` file with all necessary variables

- **Database Setup (Prisma 7)**
  - Upgraded to Prisma 7.0.0 (latest version)
  - Added `@prisma/client` and `@prisma/adapter-pg` dependencies
  - Created `prisma.config.ts` for Prisma 7 datasource configuration (replaces DATABASE_URL in schema)
  - Updated Prisma schema to use new Prisma 7 format (removed url from datasource)
  - Created Prisma client singleton (`src/lib/prisma.ts`)
  - Added database seed script (`prisma/seed.ts`) with sample data
  - Added database npm scripts: `db:generate`, `db:migrate`, `db:push`, `db:studio`, `db:seed`

- **Testing Infrastructure**
  - Installed Jest 29.7.0 and React Testing Library
  - Configured Jest for Next.js with `jest.config.js`
  - Added `jest.setup.js` for test environment setup
  - Created sample unit tests for utilities (`src/lib/__tests__/utils.test.ts`)
  - Created sample tests for mock database (`src/lib/__tests__/mock-db.test.ts`)
  - Created component test for Badge UI component (`src/components/ui/__tests__/badge.test.tsx`)
  - Added test scripts: `test`, `test:ci`, `test:coverage`
  - Configured test coverage thresholds

- **Documentation**
  - Created detailed environment setup guide with troubleshooting
  - Updated README with database setup instructions
  - Updated README with complete script documentation
  - Added database connection examples for local and cloud PostgreSQL

### Changed
- Updated package.json with Prisma 7 and testing dependencies
- Updated `.env` to use `GOOGLE_GENAI_API_KEY` (was `GEMINI_API_KEY`)
- README now includes comprehensive setup steps

### Fixed
- **Build Configuration**
  - Removed `typescript.ignoreBuildErrors` from `next.config.ts`
  - Removed `eslint.ignoreDuringBuilds` from `next.config.ts`
  - Application now requires clean builds with no errors
  - All TypeScript strict mode enabled and enforced

- **Prisma Schema**
  - Updated to Prisma 7 configuration format
  - Removed deprecated `url` property from schema.prisma datasource
  - Created `prisma.config.ts` for datasource configuration (Prisma 7 standard)
  - Schema now validates without warnings

### Database
- Initial Prisma schema ready for migration
- Seed script creates:
  - 1 test user (test@hallofdev.com)
  - 3 tenant identities (Personal, Work, Experimental)
  - 4 sample projects with features
- Database logging configured for development

### Configuration
- Required environment variables now documented
- Environment validation on startup (development)
- PostgreSQL connection string format documented
- NextAuth configuration prepared for Phase 1
- GitHub OAuth configuration prepared for Phase 3

### Testing
- Jest configured for Next.js environment
- Module path aliases working (@/* imports)
- Test coverage reporting enabled
- Sample tests demonstrate testing patterns
- Tests ready for CI/CD integration

### Dependencies
- Added: `@prisma/client@^7.0.0`
- Added: `prisma@^7.0.0` (dev)
- Added: `jest@^29.7.0` (dev)
- Added: `@testing-library/react@^14.1.2` (dev)
- Added: `@testing-library/jest-dom@^6.1.5` (dev)
- Added: `@testing-library/user-event@^14.5.1` (dev)
- Added: `@types/jest@^29.5.11` (dev)
- Added: `jest-environment-jsdom@^29.7.0` (dev)
- Added: `tsx@^4.7.0` (dev)

### Breaking Changes
- Environment variable renamed: `GEMINI_API_KEY` → `GOOGLE_GENAI_API_KEY`
- Database setup now required before running application
- TypeScript errors now block builds (no longer ignored)
- ESLint errors now block builds (no longer ignored)

---

## [0.1.0] - 2026-03-30 - Initial Prototype

### Added
- Initial Next.js 15 application setup with App Router
- Complete ShadCN UI component library (40+ components)
- Dashboard navigation with tenant switcher
- Project card component with status badges and progress indicators
- Project detail page with tabs (README, Features, Burial Log)
- Multi-tenant support with URL-based filtering
- Mock data layer with 3 tenants and 4 sample projects
- Prisma schema for User, Tenant, Project, ProjectFeature, and ProjectMedia
- AI project revival suggestions using Google Gemini (Genkit)
- Dark theme with custom graveyard aesthetic
- Custom color palette and typography
- Firebase App Hosting configuration
- Development scripts for Next.js and Genkit
- README with project overview and setup instructions
- Blueprint document with core features and style guidelines

### Technical Stack
- Next.js 15.5.9 with React 19.2.1
- TypeScript 5
- Tailwind CSS 3.4.1
- Genkit 1.28.0 with Google AI
- Prisma ORM
- Radix UI primitives
- React Hook Form with Zod validation

### Known Issues
- No authentication system implemented
- No database connection (Prisma schema only)
- No API routes for CRUD operations
- All data is mock and not persisted
- TypeScript errors ignored in build (`ignoreBuildErrors: true`)
- ESLint errors ignored in build (`ignoreDuringBuilds: true`)
- Prisma schema has deprecation warning (Prisma 7 compatibility)
- Cannot create, edit, or delete projects
- GitHub integration not implemented
- Search and filter functionality not wired
- Analytics and Resurrect Tool pages not implemented
- Settings page not implemented

---

## Changelog Entry Template

Use this template for future entries:

```markdown
## [Version] - YYYY-MM-DD - Phase Name

### Added
- New features that have been added

### Changed
- Changes to existing functionality

### Deprecated
- Features that will be removed in upcoming releases

### Removed
- Features that have been removed

### Fixed
- Bug fixes

### Security
- Security improvements or fixes

### Performance
- Performance improvements

### Database
- Database schema changes
- Migration notes

### API
- New API endpoints
- API breaking changes
- API deprecations

### UI/UX
- User interface improvements
- User experience enhancements

### Documentation
- Documentation updates
- README changes

### Testing
- New tests added
- Test improvements

### Dependencies
- Dependency updates
- New dependencies added
- Dependencies removed

### Configuration
- Configuration changes
- Environment variable changes

### Breaking Changes
- Any changes that break backward compatibility
```

---

## Changelog Guidelines

### When to Update
- After completing a significant task or feature
- After fixing a bug
- After making breaking changes
- At the end of each development session
- Before deploying to production

### Version Numbering (Semantic Versioning)
- **Major (X.0.0)**: Breaking changes, major features
- **Minor (0.X.0)**: New features, backward compatible
- **Patch (0.0.X)**: Bug fixes, small improvements

### Categories to Use

**Added**: New features, files, functionality  
**Changed**: Modifications to existing features  
**Deprecated**: Features marked for future removal  
**Removed**: Deleted features or files  
**Fixed**: Bug fixes  
**Security**: Security-related changes  
**Performance**: Performance improvements  
**Database**: Schema or data changes  
**API**: API-related changes  
**UI/UX**: Interface improvements  
**Documentation**: Docs updates  
**Testing**: Test-related changes  
**Dependencies**: Package updates  
**Configuration**: Config changes  
**Breaking Changes**: Backward-incompatible changes

### Best Practices
1. **Be specific**: Describe what was changed and why
2. **Use present tense**: "Add feature" not "Added feature"
3. **Reference issues/PRs**: Link to GitHub issues when applicable
4. **Group related changes**: Keep similar changes together
5. **Date entries**: Always include the date
6. **Link commits**: Reference commit hashes for major changes
7. **Explain impact**: Note how changes affect users or developers

### Example Entry

```markdown
## [0.2.0] - 2026-04-15 - Phase 0 Complete

### Added
- Environment validation on app startup (#12)
- PostgreSQL database connection with Prisma
- Database migrations for User, Tenant, and Project models
- `.env.example` file with all required variables
- Jest and React Testing Library setup
- Sample unit tests for utility functions

### Changed
- Updated Prisma schema to Prisma 7 format
- Removed `ignoreBuildErrors` from Next.js config
- Improved error messages for missing environment variables

### Fixed
- Prisma datasource URL deprecation warning
- TypeScript errors in component files
- ESLint warnings across the codebase

### Database
- Initial migration: `20260415_init_schema`
- Seed script with test users and projects

### Configuration
- Added `DATABASE_URL` to required environment variables
- Added `NEXTAUTH_URL` and `NEXTAUTH_SECRET` placeholders

### Testing
- Added test script: `npm test`
- Added test coverage script: `npm run test:coverage`
- Configured Jest for Next.js environment

### Breaking Changes
- None (first proper release)
```

---

## Migration Notes

Document database migrations here:

### Pending Migrations
- None yet

### Applied Migrations
- None yet

### Migration Commands
```bash
# Create a new migration
npx prisma migrate dev --name migration_name

# Apply migrations to production
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset

# View migration status
npx prisma migrate status
```

---

**Changelog Started**: March 30, 2026  
**Maintained By**: Development Team  
**Review Frequency**: After each phase completion
