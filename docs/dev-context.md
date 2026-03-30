# HALL OF DEV - Development Context

**Last Updated**: March 30, 2026  
**Current Phase**: Phase 0 - Foundation Setup  
**Version**: 0.1.0

> **Purpose**: This document provides AI assistants with complete context about the HALL OF DEV project, including current state, goals, decisions, and guidelines for development.

---

## 🎯 Project Vision

**HALL OF DEV** is a thematic "Project Graveyard" application where developers can document, manage, and potentially resurrect their dormant or abandoned projects. The application combines:
- Multi-tenant developer identity management
- Project lifecycle tracking with a gothic "graveyard" aesthetic
- AI-powered project revival suggestions using Google Gemini
- GitHub integration for repository data

---

## 📊 Current State Summary

### Project Status
- **Version**: 0.1.0 (Prototype)
- **Completion**: 35%
- **Phase**: Phase 0 - Foundation Setup
- **Deployment**: Not deployed
- **Environment**: Development only

### What's Working
✅ Frontend UI with 40+ ShadCN components  
✅ Dashboard with project cards and statistics  
✅ Multi-tenant switching via URL params  
✅ Project detail pages with tabs  
✅ AI revival suggestions (Genkit + Gemini)  
✅ Mock data layer with realistic samples  
✅ Dark theme with custom styling  
✅ Responsive design  

### Critical Gaps
❌ No authentication system  
❌ No database connection  
❌ No API routes or CRUD operations  
❌ No data persistence  
❌ No GitHub integration  
❌ No testing infrastructure  

---

## 🏗️ Architecture Overview

### Tech Stack

**Frontend**
- Next.js 15.5.9 (App Router, React 19.2.1)
- TypeScript 5
- Tailwind CSS 3.4.1 + ShadCN UI
- Radix UI primitives
- React Hook Form + Zod validation
- Lucide React icons

**Backend (Planned)**
- Next.js API Routes
- Prisma ORM
- PostgreSQL database
- NextAuth.js for authentication

**AI Integration**
- Genkit 1.28.0
- Google Gemini 2.5 Flash
- Zod schemas for structured output

**Deployment**
- Firebase App Hosting (configured)
- Environment: Node.js 18+

### Folder Structure
```
hallOfDev/
├── docs/                          # Documentation
│   ├── application-analysis-report.md
│   ├── blueprint.md
│   ├── CHANGELOG.md
│   ├── implementation-roadmap.md
│   ├── progress-tracker.md
│   └── dev-context.md (this file)
├── prisma/
│   └── schema.prisma             # Database schema (not connected)
├── src/
│   ├── ai/
│   │   ├── genkit.ts             # Genkit configuration
│   │   ├── dev.ts                # Genkit dev server entry
│   │   └── flows/
│   │       └── ai-project-revival-suggestions.ts
│   ├── app/
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Dashboard
│   │   ├── globals.css           # Global styles
│   │   └── projects/[id]/
│   │       └── page.tsx          # Project detail
│   ├── components/
│   │   ├── dashboard-nav.tsx     # Navigation
│   │   ├── project-card.tsx      # Project card
│   │   ├── tenant-switcher.tsx   # Tenant dropdown
│   │   └── ui/                   # ShadCN components
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   └── lib/
│       ├── mock-db.ts            # Mock data
│       ├── utils.ts              # Utilities
│       └── placeholder-images.ts
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

### Database Schema (Prisma)

**Models**: User, Tenant, Project, ProjectFeature, ProjectMedia

**Relationships**:
- User → many Tenants
- Tenant → many Projects
- Project → many ProjectFeatures
- Project → many ProjectMedia

**Prisma 7 Configuration**:
- ✅ Schema defined in `prisma/schema.prisma` (models only)
- ✅ Datasource configured in `prisma/prisma.config.ts` (Prisma 7 standard)
- ✅ Database URL loaded from environment variables
- ⚠️ Migrations need to be run: `npm run db:migrate`
- ⚠️ Prisma Client needs to be generated: `npm run db:generate`

---

## 🎨 Design System

### Color Palette
```css
--background: #19171B (very dark gray)
--primary: #594666 (muted deep purple)
--accent: #6666F0 (bright cool blue)
--foreground: #FAFAFA (off-white)
--border: hsl(260 8% 18%)
```

### Typography
- **Headlines**: Space Grotesk (bold, modern, industrial)
- **Body**: Inter (readable, versatile)
- **Code**: Source Code Pro (monospace)

### Theme
- Dark theme only (graveyard aesthetic)
- Gothic/catacomb atmosphere
- Subtle animations and transitions
- Purple and blue accents
- Card-based layouts with hover effects

### Component Patterns
- Use ShadCN UI components as base
- Consistent spacing (Tailwind scale)
- Radix UI for accessibility
- Responsive breakpoints: sm, md, lg, xl
- Loading states with skeletons
- Empty states with ghost icons
- Toast notifications for feedback

---

## 📋 Data Models

### Project Status Types
```typescript
'dormant' | 'active' | 'completed' | 'abandoned'
```

### Mock Data Structure
```typescript
interface Tenant {
  id: string
  name: string        // e.g., "Personal Profile"
  githubUsername: string
}

interface Project {
  id: string
  tenantId: string
  name: string
  description: string
  status: ProjectStatus
  progress: number    // 0-100
  githubRepoUrl: string
  liveUrl: string
  tags: string[]
  createdAt: string
}
```

### Planned Database Models
- User: auth, email, password
- Tenant: user relationship, GitHub account
- Project: all project data, README cache
- ProjectFeature: feature checklists
- ProjectMedia: screenshots, images

---

## 🤖 AI Integration

### Current Implementation
**Flow**: `aiProjectRevivalSuggestions`
- **Input**: Project name, description, status, GitHub URL, tags
- **Output**: Array of categorized suggestions
- **Categories**: Technical Debt, Feature Idea, Refactoring, Re-scoping, Marketing, Community, Learning, Other
- **Model**: Google Gemini 2.5 Flash
- **Status**: ✅ Working on mock data

### AI Suggestion Structure
```typescript
{
  title: string
  description: string
  category: SuggestionCategory
}
```

### Planned AI Features
- README analysis
- Code quality assessment
- Technology recommendations
- Feature prioritization
- Time estimation
- Skill gap analysis
- Auto-tagging
- Status detection

---

## 🚀 Development Workflow

### Current Phase: Phase 0 - Foundation Setup

**Goals**:
1. Fix Prisma schema for Prisma 7
2. Connect to PostgreSQL database
3. Set up environment variables
4. Fix TypeScript/ESLint errors
5. Install testing framework

**Next Steps**:
1. Create `.env.example`
2. Update Prisma schema
3. Initialize database
4. Run migrations
5. Test database connection

### Development Commands
```bash
# Development
npm run dev              # Start Next.js on :9002
npm run genkit:dev       # Start Genkit UI
npm run genkit:watch     # Genkit with watch mode

# Build
npm run build           # Production build
npm run start           # Production server

# Utilities
npm run lint            # Run ESLint
npm run typecheck       # TypeScript check
npm run zip             # Create project archive
```

### Git Workflow
1. Work on feature branches
2. Update CHANGELOG.md with changes
3. Update progress-tracker.md
4. Commit with conventional commits:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `refactor:` for code refactoring
   - `test:` for tests
   - `chore:` for maintenance

---

## 🎯 Implementation Priorities

### Immediate (This Week)
1. Fix Prisma schema
2. Set up PostgreSQL
3. Create `.env.example`
4. Fix build errors
5. Install Jest

### Short-term (This Month)
1. Complete Phase 0
2. Implement authentication (Phase 1)
3. Start API routes (Phase 2)
4. Create CRUD operations

### Medium-term (This Quarter)
1. Complete Phases 0-3
2. GitHub integration
3. Real README fetching
4. Enhanced UI features

### Long-term (Beyond Q2)
1. Complete Phases 4-6
2. Advanced AI features
3. Production deployment
4. Post-launch iteration

---

## ⚙️ Configuration Notes

### Environment Variables Required
```env
# Database
DATABASE_URL="postgresql://..."

# Authentication (planned)
NEXTAUTH_URL="http://localhost:9002"
NEXTAUTH_SECRET="..."

# AI
GOOGLE_GENAI_API_KEY="..."

# GitHub OAuth (planned)
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

### Known Issues & Workarounds

**Issue 1: Prisma 7 Compatibility**
- Error: `datasource.url` property deprecated
- Fix: Update schema to Prisma 7 format
- Priority: High

**Issue 2: Build Configuration**
- TypeScript errors ignored
- ESLint errors ignored
- Fix: Enable and resolve all errors
- Priority: High

**Issue 3: No Testing**
- No test framework installed
- Fix: Install Jest + React Testing Library
- Priority: Medium

---

## 📚 Code Conventions

### TypeScript
- Strict mode enabled
- Use interfaces for data models
- Use types for unions and utilities
- Avoid `any` - use `unknown` if needed
- Export types with values when applicable

### React Components
- Functional components only
- Use `"use client"` for client components
- Props typed with interfaces
- Use React hooks (useState, useEffect, etc.)
- Destructure props in function signature

### File Naming
- Components: PascalCase (e.g., `ProjectCard.tsx`)
- Pages: lowercase (e.g., `page.tsx`)
- Utilities: kebab-case (e.g., `mock-db.ts`)
- Hooks: kebab-case with `use-` prefix

### Styling
- Tailwind utility classes
- Use `cn()` helper to merge classes
- Custom styles in `globals.css` only when needed
- Follow existing color palette
- Use design tokens (CSS variables)

### API Routes (Planned)
- RESTful conventions
- `/api/resource` for collections
- `/api/resource/[id]` for single items
- Use HTTP methods correctly (GET, POST, PATCH, DELETE)
- Return consistent error formats
- Validate with Zod schemas

---

## 🧪 Testing Strategy (Planned)

### Unit Tests
- Utility functions
- React hooks
- API utilities
- Data transformations

### Integration Tests
- API endpoints
- Authentication flows
- Database operations
- AI flows (mocked)

### Component Tests
- User interactions
- Form submissions
- State changes
- Error states

### E2E Tests (Later)
- Critical user paths
- Authentication flow
- Project CRUD operations
- AI suggestion generation

---

## 🔒 Security Considerations

### Current State
⚠️ **No security implemented yet**

### Planned Security Measures
- NextAuth.js for authentication
- Password hashing with bcrypt
- CSRF protection
- Rate limiting on API routes
- Input validation and sanitization
- Secure session management
- Environment variable protection
- SQL injection prevention (via Prisma)
- XSS prevention (React default)

### GitHub Token Storage
- Encrypt tokens at rest
- Never expose in API responses
- Use secure token rotation
- Implement token expiration

---

## 📖 Key Decisions & Rationale

### Why Next.js 15?
- App Router for modern React patterns
- Server Components for performance
- API routes for backend
- Built-in optimization
- Vercel/Firebase deployment support

### Why Prisma?
- Type-safe database access
- Migration management
- Schema-first approach
- Good PostgreSQL support
- Active development

### Why Genkit?
- Google's official AI framework
- Structured outputs with Zod
- Development UI for testing
- Firebase integration
- TypeScript-first

### Why Mock Data?
- Frontend development without backend
- Demonstrates UI capabilities
- Easy to swap for real data
- Good for prototyping

### Why Dark Theme Only?
- Matches graveyard aesthetic
- Project's unique identity
- Developer preference
- Simplified development

---

## 🎓 Learning Resources

### Project Documentation
- [Application Analysis Report](./application-analysis-report.md)
- [Implementation Roadmap](./implementation-roadmap.md)
- [Progress Tracker](./progress-tracker.md)
- [Blueprint](./blueprint.md)
- [CHANGELOG](./CHANGELOG.md)

### External Resources
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Genkit Docs](https://firebase.google.com/docs/genkit)
- [ShadCN UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 💬 AI Assistant Guidelines

### When Helping with This Project

**DO**:
- ✅ Follow the phased roadmap
- ✅ Update progress tracker after changes
- ✅ Add changelog entries
- ✅ Maintain existing code style
- ✅ Use TypeScript strictly
- ✅ Follow design system
- ✅ Write tests for new code
- ✅ Ask for clarification when unclear
- ✅ Suggest improvements
- ✅ Reference this context doc

**DON'T**:
- ❌ Skip phases in roadmap
- ❌ Ignore existing patterns
- ❌ Use `any` type
- ❌ Add unnecessary dependencies
- ❌ Change color scheme
- ❌ Break existing functionality
- ❌ Add features not in roadmap
- ❌ Forget to update documentation

### For New Features
1. Check if it's in the roadmap
2. Verify it's in the current phase
3. Implement following patterns
4. Add tests
5. Update documentation
6. Update changelog
7. Update progress tracker

### For Bug Fixes
1. Identify root cause
2. Check for similar issues
3. Fix with minimal changes
4. Add regression test
5. Update changelog

### For Refactoring
1. Ensure tests exist first
2. Refactor incrementally
3. Keep tests passing
4. Document what changed
5. Update changelog

---

## 🗂️ Quick Reference

### Important Files
| File | Purpose |
|------|---------|
| `src/lib/mock-db.ts` | Mock data (temp) |
| `prisma/schema.prisma` | Database schema |
| `src/ai/genkit.ts` | AI configuration |
| `src/app/page.tsx` | Dashboard page |
| `src/app/globals.css` | Global styles |
| `tailwind.config.ts` | Theme configuration |
| `.env` | Environment variables |

### Key Components
| Component | Location | Purpose |
|-----------|----------|---------|
| DashboardNav | `components/dashboard-nav.tsx` | Top navigation |
| TenantSwitcher | `components/tenant-switcher.tsx` | Tenant dropdown |
| ProjectCard | `components/project-card.tsx` | Project display |
| UI Components | `components/ui/*` | ShadCN library |

### Current Data Flow
```
User Action → Component → Mock Data → Display
```

### Target Data Flow
```
User Action → Component → API Route → Prisma → Database
                                    ↓
                              Validation (Zod)
                                    ↓
                               Response → Display
```

---

## 📊 Metrics to Track

### Development Metrics
- [ ] Phase completion percentage
- [ ] Tasks completed per week
- [ ] Test coverage percentage
- [ ] Build time
- [ ] Type safety (no `any`)

### Application Metrics (Post-Launch)
- [ ] Page load time
- [ ] API response time
- [ ] Error rate
- [ ] User registration rate
- [ ] Project creation rate
- [ ] AI usage rate

---

## 🔄 Document Maintenance

### Update This Document When:
- Starting a new phase
- Making architectural decisions
- Adding new dependencies
- Changing data models
- Updating tech stack
- Discovering important patterns
- Resolving complex issues

### Review Frequency
- Before starting each phase
- When onboarding new contributors
- After major milestones
- Monthly minimum

---

## 📞 Contact & Resources

### Project Links
- Repository: TBD
- Deployment: Not yet
- Documentation: `/docs` folder
- Design: Figma/Sketch (if created)

### Team Structure
- Development: Solo/Small team
- Design: Self
- DevOps: Self

---

**Context Document Version**: 1.0  
**Created**: March 30, 2026  
**Last Updated**: March 30, 2026  
**Maintained By**: Development Team

---

> **Note to AI Assistants**: This is a living document. When you start a session, read this file first to understand the project state. Update it when making significant changes or decisions. Always work within the current phase unless explicitly instructed otherwise.
