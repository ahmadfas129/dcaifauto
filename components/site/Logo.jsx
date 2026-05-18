export default function Logo({ className = '', variant = 'dark' }) {
  const color = variant === 'dark' ? '#0F172A' : '#FFFFFF'
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative h-8 w-8">
        <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
          <rect x="2" y="2" width="36" height="36" rx="10" fill={color} />
          <path d="M12 14 L20 10 L28 14 L28 22 L20 26 L12 22 Z" stroke="#fff" strokeWidth="1.5" fill="none" opacity="0.4" />
          <circle cx="20" cy="20" r="3.2" fill="#3B82F6" />
          <path d="M20 12 L20 14 M20 26 L20 28 M12 20 L14 20 M26 20 L28 20" stroke="#3B82F6" strokeWidth="1.2" opacity="0.8" />
        </svg>
      </div>
      <span className="text-[17px] font-semibold tracking-tight" style={{ color }}>
        DCAIF<span className="text-blue-500">Auto</span>
      </span>
    </div>
  )
}
