import Link from "next/link"
import { SignIn } from "@clerk/nextjs"

export default function LoginPage() {
  return <SignIn redirectUrl="/dashboard" />
}
