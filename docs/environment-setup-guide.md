# Environment Setup Guide

## Prerequisites

Before setting up HALL OF DEV, ensure you have:

- **Node.js 18+** installed
- **PostgreSQL 14+** installed (local or cloud)
- **Google AI API key** (for Gemini integration)

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd hallOfDev

# Install dependencies
npm install
```

## Step 2: Environment Configuration

### Create .env File

Copy the example environment file:

```bash
cp .env.example .env
```

### Configure Environment Variables

Edit `.env` and set the following:

#### 1. Database Configuration

**Option A: Local PostgreSQL**
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/hallofdev"
```

**Option B: Cloud PostgreSQL (e.g., Vercel Postgres, Supabase)**
```env
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
```

To create a local database:
```bash
# Using psql
createdb hallofdev

# Or via SQL
psql -U postgres
CREATE DATABASE hallofdev;
```

#### 2. Google AI (Gemini) API Key

Get your API key from: https://aistudio.google.com/app/apikey

```env
GOOGLE_GENAI_API_KEY="your_actual_api_key_here"
```

#### 3. Authentication (Phase 1)

Generate a secure secret:
```bash
openssl rand -base64 32
```

```env
NEXTAUTH_URL="http://localhost:9002"
NEXTAUTH_SECRET="your_generated_secret_here"
```

#### 4. GitHub OAuth (Phase 3)

Create an OAuth app at: https://github.com/settings/developers

- Homepage URL: `http://localhost:9002`
- Callback URL: `http://localhost:9002/api/auth/callback/github`

```env
GITHUB_CLIENT_ID="your_github_client_id"
GITHUB_CLIENT_SECRET="your_github_client_secret"
```

## Step 3: Database Setup

### Understanding Prisma 7 Configuration

Prisma 7 introduced a new configuration format:
- **Schema file** (`prisma/schema.prisma`): Defines models and relationships only
- **Config file** (`prisma/prisma.config.ts`): Defines datasource URLs and settings
- The `DATABASE_URL` is now set in `prisma.config.ts`, not in the schema file

### Generate Prisma Client

```bash
npm run db:generate
```

### Run Database Migrations

```bash
npm run db:migrate
```

This will:
- Create all database tables
- Set up relationships
- Apply indexes

### Seed the Database

```bash
npm run db:seed
```

This creates:
- 1 test user
- 3 developer tenants
- 4 sample projects with features

### Verify Database Setup

```bash
npm run db:studio
```

Opens Prisma Studio at http://localhost:5555 to browse your data.

## Step 4: Run the Application

### Development Mode

```bash
npm run dev
```

Application runs at: http://localhost:9002

### With Genkit UI (AI Development)

```bash
# Terminal 1: Next.js app
npm run dev

# Terminal 2: Genkit development UI
npm run genkit:dev
```

Genkit UI runs at: http://localhost:4000

## Step 5: Run Tests

```bash
# Run tests in watch mode
npm test

# Run tests once (CI mode)
npm run test:ci

# Run tests with coverage
npm run test:coverage
```

## Troubleshooting

### Database Connection Issues

**Error: "Can't reach database server"**
- Ensure PostgreSQL is running
- Check your DATABASE_URL format
- Verify credentials are correct

**Test connection:**
```bash
psql "postgresql://user:password@localhost:5432/hallofdev"
```

### Prisma Issues

**Error: "Prisma Client is not generated"**
```bash
npm run db:generate
```

**Error: "Database schema is not in sync"**
```bash
npm run db:migrate
```

**Reset database (development only):**
```bash
npx prisma migrate reset
```

### Environment Variable Issues

**Error: "Missing required environment variables"**
- Check that all required variables in `.env` are set
- Ensure no typos in variable names
- Restart the development server after changing `.env`

### Port Conflicts

**Error: "Port 9002 is already in use"**

Change port in `.env`:
```env
PORT="3000"
```

Or run with custom port:
```bash
PORT=3000 npm run dev
```

## Environment Checklist

Before running the application, verify:

- [ ] `.env` file exists and is configured
- [ ] PostgreSQL is running and accessible
- [ ] DATABASE_URL is correct
- [ ] Database migrations are applied
- [ ] Database is seeded (optional but recommended)
- [ ] GOOGLE_GENAI_API_KEY is valid
- [ ] Node modules are installed
- [ ] No port conflicts

## Next Steps

After setup is complete:

1. Access the application at http://localhost:9002
2. View the dashboard with sample projects
3. Test the tenant switcher
4. Try the AI project revival feature
5. Explore Prisma Studio to see your data

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Use a strong `NEXTAUTH_SECRET`
3. Use a production-grade database
4. Enable SSL for database connections
5. Configure proper CORS settings
6. Set up monitoring and logging
7. Follow the deployment guide in `/docs`

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Genkit Documentation](https://firebase.google.com/docs/genkit)
