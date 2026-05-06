'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@auroraacademy.io')
  const [password, setPassword] = useState('password')
  const [role, setRole] = useState('admin')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 500))
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 flex items-center justify-center p-4 animate-fadeIn">
      <Card className="w-full max-w-md shadow-xl border-0 dark:border dark:border-border hover:shadow-2xl smooth-transition">
        <CardHeader className="space-y-2 text-center bg-gradient-to-r from-transparent via-blue-500/5 to-transparent dark:via-blue-500/10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg mx-auto mb-4 shadow-md group-hover:scale-110 smooth-transition">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              SA
            </span>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            SchoolCRM
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            School Management System - Aurora Academy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@auroraacademy.io"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-foreground mb-1.5">
                Login As
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent smooth-transition hover:border-border"
              >
                <option value="admin">Administrator</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
                <option value="parent">Parent</option>
              </select>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 hover:shadow-lg hover:shadow-blue-500/50 dark:hover:shadow-purple-500/50 text-white font-semibold smooth-transition disabled:opacity-50 disabled:cursor-not-allowed hover-lift"
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border/50">
            <p className="text-xs text-center text-muted-foreground mb-3 font-medium">
              Demo Credentials:
            </p>
            <div className="space-y-1.5 text-xs bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 p-4 rounded-lg border border-border/50 hover:border-border smooth-transition">
              <p className="text-foreground"><span className="font-semibold text-blue-600 dark:text-blue-400">Email:</span> <code className="bg-background px-2 py-1 rounded text-foreground/70">admin@auroraacademy.io</code></p>
              <p className="text-foreground"><span className="font-semibold text-blue-600 dark:text-blue-400">Password:</span> <code className="bg-background px-2 py-1 rounded text-foreground/70">password</code></p>
              <p className="text-foreground"><span className="font-semibold text-blue-600 dark:text-blue-400">Role:</span> <code className="bg-background px-2 py-1 rounded text-foreground/70">Administrator</code></p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
