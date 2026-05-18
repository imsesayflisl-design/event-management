import Link from "next/link"
import { SignUp } from "@clerk/nextjs"

export default function SignupPage() {
  return <SignUp redirectUrl="/dashboard" />
}
