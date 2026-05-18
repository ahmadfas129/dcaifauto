'use client'
import Logo from '@/components/site/Logo'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@dcaifauto.com')
  const [password, setPassword] = useState('@Abc123456')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    const d = await r.json()
    setLoading(false)
    if (!r.ok) return toast.error(d.error || 'Login failed')
    toast.success('Welcome back')
    router.push(d.user.role === 'admin' ? '/admin' : '/dashboard')
  }

  return (
    <main className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot opacity-10"/>
        <div className="relative"><Link href="/"><Logo variant="light" /></Link></div>
        <div className="relative">
          <h2 className="text-3xl font-semibold leading-tight max-w-md">Autonomous AI control for industrial operations.</h2>
          <p className="mt-3 text-slate-300 max-w-md">247 sites • 18,492 daily decisions • 18% avg. energy saved.</p>
        </div>
        <div className="relative text-xs text-slate-400">© 2025 DCAIFAuto</div>
      </div>
      <div className="flex items-center justify-center p-8">
        <form onSubmit={submit} className="w-full max-w-sm">
          <Link href="/" className="md:hidden block mb-8"><Logo /></Link>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Sign in to DCAIFAuto</h1>
          <p className="text-sm text-slate-500 mt-1">Access your autonomous control platform.</p>
          <div className="mt-3 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-2.5">Demo admin: <b>admin@dcaifauto.com</b> / <b>@Abc123456</b></div>
          <div className="mt-6 space-y-4">
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1.5" required /></div>
            <div><Label htmlFor="password">Password</Label><Input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1.5" required /></div>
          </div>
          <Button disabled={loading} className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-11">{loading?'Signing in…':'Sign in'}</Button>
          <div className="mt-4 text-sm text-slate-500 text-center">No account? <Link href="/signup" className="text-slate-900 font-medium">Create one</Link></div>
        </form>
      </div>
    </main>
  )
}
