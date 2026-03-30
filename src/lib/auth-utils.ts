import { auth } from "@/lib/auth"

export { auth as getServerSession }

export async function getCurrentUser() {
  const session = await auth()
  return session?.user
}

export async function requireAuth() {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized")
  }
  return session
}
