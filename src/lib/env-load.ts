/**
 * Loads environment variables early
 * Import this file before Prisma Client to ensure DATABASE_URL is available
 */
import { config } from 'dotenv'

// Load environment variables from .env file
config()
