'use client'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Logo from '@/components/site/Logo'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

function SuccessInner() {
  const sp = useSearchParams()
  const sid = sp.get('session_id')
  const [data, setData] = useState(null)
  useEffect(() => {
    if (!sid) return
    fetch('/api/stripe/session?id=' + sid).then(r=>r.json()).then(d => setData(d.session))
  }, [sid])
  return (
    <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
      <Link href="/" className="flex justify-center mb-6"><Logo /></Link>
      <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto" />
      <h1 className="mt-4 text-2xl font-semibold text-slate-900">Subscription activated</h1>
      <p className="mt-2 text-sm text-slate-500">Thank you. Your DCAIFAuto subscription is now active.</p>
      {data && (
        <div className="mt-6 text-left p-4 rounded-xl bg-slate-50 text-xs space-y-1.5">
          <div className="flex justify-between"><span className="text-slate-500">Plan</span><span className="font-semibold text-slate-900 capitalize">{data.plan}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Amount</span><span className="font-semibold text-slate-900">${(data.amount_total/100).toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Status</span><span className="font-semibold text-emerald-600 capitalize">{data.payment_status}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="font-semibold text-slate-900">{data.customer_email}</span></div>
        </div>
      )}
      <Link href="/dashboard"><Button className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-11">Go to dashboard</Button></Link>
    </div>
  )
}

export default function BillingSuccess() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-slate-400">Loading…</div>}>
        <SuccessInner />
      </Suspense>
    </main>
  )
}
