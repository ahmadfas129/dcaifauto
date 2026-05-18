import Logo from './Logo'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 text-sm text-slate-500 max-w-sm">Autonomous industrial AI for operations, energy, and predictive optimization at enterprise scale.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900 mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link href="/#platform">Autonomous Control</Link></li>
            <li><Link href="/#solutions">Predictive Analytics</Link></li>
            <li><Link href="/#solutions">Energy Optimization</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900 mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/login">Sign in</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900 mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li>hello@dcaifauto.com</li>
            <li>San Francisco, CA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">© 2025 DCAIFAuto. All rights reserved.</div>
    </footer>
  )
}
