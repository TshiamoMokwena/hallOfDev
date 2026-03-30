import { config } from 'dotenv'
import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'
import path from 'path'

// Load environment variables from the project root
config({ path: path.resolve(__dirname, '..', '.env') })

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  console.error('ERROR: DATABASE_URL is not defined')
  process.exit(1)
}

// Create PostgreSQL adapter with connection string (for Node.js)
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

// Create Prisma client with adapter
const prisma = new PrismaClient({
  adapter,
  log: ['error'],
})

async function main() {
  console.log('🌱 Starting database seed...')

  // Create test user with proper bcrypt password hash
  // Password: password123
  const passwordHash = await bcrypt.hash('password123', 10)
  
  const user = await prisma.user.upsert({
    where: { email: 'test@hallofdev.com' },
    update: {},
    create: {
      email: 'test@hallofdev.com',
      passwordHash,
    },
  })
  console.log('✅ Created test user:', user.email)
  console.log('   Email: test@hallofdev.com')
  console.log('   Password: password123')

  // Create tenants
  const tenant1 = await prisma.tenant.upsert({
    where: { id: 't1' },
    update: {},
    create: {
      id: 't1',
      userId: user.id,
      name: 'Personal Profile',
      githubUsername: 'tshiamo-dev',
    },
  })

  const tenant2 = await prisma.tenant.upsert({
    where: { id: 't2' },
    update: {},
    create: {
      id: 't2',
      userId: user.id,
      name: 'Work / Corporate',
      githubUsername: 'acme-corp-t',
    },
  })

  const tenant3 = await prisma.tenant.upsert({
    where: { id: 't3' },
    update: {},
    create: {
      id: 't3',
      userId: user.id,
      name: 'Experimental Lab',
      githubUsername: 't-labs',
    },
  })
  console.log('✅ Created 3 tenants')

  // Create projects
  const project1 = await prisma.project.create({
    data: {
      tenantId: tenant1.id,
      name: 'SaaS Builder Kit',
      description: 'A robust starter kit for building SaaS applications with Next.js and Prisma.',
      status: 'dormant',
      progress: 45,
      githubRepoUrl: 'https://github.com/tshiamo-dev/saas-builder',
      liveUrl: 'https://saas-builder.example.com',
      features: {
        create: [
          { title: 'Authentication System', completed: true },
          { title: 'Dashboard Layout', completed: true },
          { title: 'Billing Integration', completed: false },
          { title: 'User Management', completed: false },
        ],
      },
    },
  })

  const project2 = await prisma.project.create({
    data: {
      tenantId: tenant1.id,
      name: 'Crypto Dashboard',
      description: 'Real-time cryptocurrency tracking dashboard with predictive analysis.',
      status: 'abandoned',
      progress: 20,
      githubRepoUrl: 'https://github.com/tshiamo-dev/crypto-dash',
      liveUrl: '',
      features: {
        create: [
          { title: 'Price Tracking', completed: true },
          { title: 'Portfolio Management', completed: false },
          { title: 'Alerts System', completed: false },
        ],
      },
    },
  })

  const project3 = await prisma.project.create({
    data: {
      tenantId: tenant2.id,
      name: 'Internal Asset Manager',
      description: 'Corporate tool to track hardware and software licenses across departments.',
      status: 'active',
      progress: 85,
      githubRepoUrl: 'https://github.com/acme-corp-t/asset-manager',
      liveUrl: 'https://assets.internal.acme.com',
      features: {
        create: [
          { title: 'Asset Inventory', completed: true },
          { title: 'License Tracking', completed: true },
          { title: 'Reporting Dashboard', completed: true },
          { title: 'Mobile App', completed: false },
        ],
      },
    },
  })

  const project4 = await prisma.project.create({
    data: {
      tenantId: tenant3.id,
      name: 'GenAI Recipe Generator',
      description: 'Experimenting with LLMs to generate recipes based on photos of leftovers.',
      status: 'dormant',
      progress: 10,
      githubRepoUrl: 'https://github.com/t-labs/chef-vision',
      liveUrl: '',
      features: {
        create: [
          { title: 'Image Upload', completed: true },
          { title: 'AI Integration', completed: false },
          { title: 'Recipe Database', completed: false },
        ],
      },
    },
  })

  console.log('✅ Created 4 projects with features')
  console.log('🎉 Seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
