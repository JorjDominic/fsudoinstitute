import type { Metadata } from 'next'
import { Login } from '@/features/auth/login'

export const metadata: Metadata = {
  title: 'Admin Sign In',
}

export default function AdminLoginPage() {
  return <Login />
}
