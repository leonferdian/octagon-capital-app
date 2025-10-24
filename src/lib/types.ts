import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      emailVerified?: Date | null
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | null
    image?: string | null
    role: string
  }
}

export type User = {
  id: string
  name: string | null
  email: string | null
  emailVerified: Date | null | undefined
  image: string | null
  role: string
}
