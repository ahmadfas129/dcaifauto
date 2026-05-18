'use client'
import Nav from '@/components/site/Nav'
import Footer from '@/components/site/Footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'

const plans = [
  { id: 'starter', name: 'Starter', price: 49, desc: 'For teams getting started with AI optimization', features: ['Basic AI optimization','5 automation systems','Basic analytics','Email support'] },
  { id: 'professional', name: 'Professional', price: 199, desc: 'For growing operations with predictive needs', popular: true, features: ['Advanced industrial AI','25 optimization systems','Predictive analytics','Team collaboration','API access','Priority email support'] },
  { id: 'enterprise', name: 'Enterprise', price: 599, desc: 'For mission-critical industrial deployments', features: ['Unlimited optimization systems','Dedicated AI infrastructure','Autonomous automation','Priority support','Custom integrations','SLA + dedicated CSM'] },
]

export default function PricingPage() {
  const [loading, setLoading] = useState(null)
  async function checkout(planId) {
    setLoading(planId)
    try {
      const r = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ planId }) })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || 'Failed')
      window.location.href = d.url
    } catch (e) { toast.error(e.message); setLoading(null) }
  }
  return (
    <main className="min-h-screen bg-white">
      <Nav />
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Pricing</div>
        <h1 className="mt-3 text-5xl tracking-tight font-semibold text-slate-900">Scale autonomously.</h1>
        <p className="mt-3 text-slate-500 max-w-xl mx-auto">Transparent plans for every operation. Cancel anytime.</p>
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-6">
        {plans.map(p => (
          <Card key={p.id} className={`p-8 rounded-2xl ${p.popular ? 'border-slate-900 ring-2 ring-slate-900 relative' : 'border-slate-200'}`}>
            {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 text-[10px] font-semibold bg-slate-900 text-white px-3 py-1 rounded-full"><Sparkles className="h-3 w-3"/>MOST POPULAR</div>}
            <div className="text-sm font-semibold text-slate-700">{p.name}</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-5xl font-semibold text-slate-900">${p.price}</span>
              <span className="text-slate-500">/month</span>
            </div>
            <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
            <Button onClick={() => checkout(p.id)} disabled={loading===p.id} className={`mt-6 w-full rounded-full h-11 ${p.popular ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white border border-slate-300 text-slate-900 hover:bg-slate-50'}`}>
              {loading===p.id ? 'Redirecting…' : `Get ${p.name}`}
            </Button>
            <ul className="mt-8 space-y-3 text-sm text-slate-700">
              {p.features.map(f => <li key={f} className="flex gap-2.5"><Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0"/>{f}</li>)}
            </ul>
          </Card>
        ))}
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="rounded-2xl border border-slate-200 p-8 bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Need a custom enterprise plan?</h3>
            <p className="text-sm text-slate-500 mt-1">Custom SLAs, on-prem deployment, dedicated AI infrastructure.</p>
          </div>
          <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6">Talk to sales</Button>
        </div>
      </section>
      <Footer />
    </main>
  )
}
