import { getServerSession } from "next-auth"
import { authOptions } from "./auth"
import { User } from "@/lib/types"

export async function getCurrentUser(): Promise<User | null> {
  const session = await getServerSession(authOptions)
  if (!session?.user) return null

  return {
    id: session.user.id,
    name: session.user.name || null,
    email: session.user.email || null,
    emailVerified: session.user.emailVerified || null,
    image: session.user.image || null,
    role: session.user.role
  }
}
