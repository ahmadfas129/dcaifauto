'use client'
import Logo from '@/components/site/Logo'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault(); setLoading(true)
    const r = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) })
    const d = await r.json(); setLoading(false)
    if (!r.ok) return toast.error(d.error || 'Signup failed')
    toast.success('Account created')
    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot opacity-10"/>
        <div className="relative"><Link href="/"><Logo variant="light" /></Link></div>
        <div className="relative">
          <h2 className="text-3xl font-semibold leading-tight max-w-md">Put your operations on autopilot.</h2>
          <p className="mt-3 text-slate-300 max-w-md">Start a free pilot in minutes. Measurable ROI from day one.</p>
        </div>
        <div className="relative text-xs text-slate-400">© 2025 DCAIFAuto</div>
      </div>
      <div className="flex items-center justify-center p-8">
        <form onSubmit={submit} className="w-full max-w-sm">
          <Link href="/" className="md:hidden block mb-8"><Logo /></Link>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Create your account</h1>
          <p className="text-sm text-slate-500 mt-1">Free 14-day trial. No credit card required.</p>
          <div className="mt-6 space-y-4">
            <div><Label htmlFor="n">Full name</Label><Input id="n" value={name} onChange={e=>setName(e.target.value)} className="mt-1.5" required /></div>
            <div><Label htmlFor="e">Work email</Label><Input id="e" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1.5" required /></div>
            <div><Label htmlFor="p">Password</Label><Input id="p" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1.5" required minLength={6} /></div>
          </div>
          <Button disabled={loading} className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-11">{loading?'Creating…':'Create account'}</Button>
          <div className="mt-4 text-sm text-slate-500 text-center">Have an account? <Link href="/login" className="text-slate-900 font-medium">Sign in</Link></div>
        </form>
      </div>
    </main>
  )
}
