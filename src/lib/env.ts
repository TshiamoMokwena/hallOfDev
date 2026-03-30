/**
 * Environment variable validation utility
 * Ensures all required environment variables are set before the application starts
 */

const requiredEnvVars = {
  DATABASE_URL: 'PostgreSQL database connection string',
  GOOGLE_GENAI_API_KEY: 'Google AI API key for Gemini',
  NEXTAUTH_URL: 'Base URL for authentication',
  NEXTAUTH_SECRET: 'Secret for NextAuth.js session encryption',
} as const

const optionalEnvVars = {
  NODE_ENV: 'development',
  PORT: '9002',
  GITHUB_CLIENT_ID: undefined,
  GITHUB_CLIENT_SECRET: undefined,
} as const

export function validateEnv() {
  const missing: string[] = []
  const warnings: string[] = []

  // Check required variables
  for (const [key, description] of Object.entries(requiredEnvVars)) {
    if (!process.env[key]) {
      missing.push(`${key}: ${description}`)
    }
  }

  // Check for development defaults
  if (process.env.NEXTAUTH_SECRET === 'development-secret-change-in-production' && 
      process.env.NODE_ENV === 'production') {
    warnings.push('⚠️  NEXTAUTH_SECRET is using development default in production!')
  }

  // Report missing variables
  if (missing.length > 0) {
    console.error('\n❌ Missing required environment variables:\n')
    missing.forEach(item => console.error(`  - ${item}`))
    console.error('\n💡 Copy .env.example to .env and fill in the values\n')
    
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Missing required environment variables')
    } else {
      console.warn('⚠️  Continuing in development mode with missing variables...\n')
    }
  }

  // Report warnings
  if (warnings.length > 0) {
    console.warn('\n⚠️  Environment warnings:\n')
    warnings.forEach(warning => console.warn(`  ${warning}`))
    console.warn('')
  }

  // Success message
  if (missing.length === 0 && warnings.length === 0) {
    console.log('✅ All environment variables validated successfully')
  }
}

export function getEnv(key: keyof typeof requiredEnvVars | keyof typeof optionalEnvVars): string {
  const value = process.env[key]
  
  if (!value && key in requiredEnvVars) {
    throw new Error(`Environment variable ${key} is required but not set`)
  }
  
  return value || (optionalEnvVars as any)[key] || ''
}
