'use client'

export function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>
}

export function Button({ children, className = '', variant = 'primary', ...props }) {
  const base = variant === 'outline' ? 'btn-outline' : 'btn-primary'
  return (
    <button className={`${base} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function Input({ label, ...props }) {
  return (
    <label className="block">
      {label && <span className="block mb-1 text-sm text-slate-600">{label}</span>}
      <input className="input" {...props} />
    </label>
  )
}

export function Select({ label, children, ...props }) {
  return (
    <label className="block">
      {label && <span className="block mb-1 text-sm text-slate-600">{label}</span>}
      <select className="input" {...props}>{children}</select>
    </label>
  )
}

export function TextArea({ label, rows = 4, ...props }) {
  return (
    <label className="block">
      {label && <span className="block mb-1 text-sm text-slate-600">{label}</span>}
      <textarea className="input" rows={rows} {...props} />
    </label>
  )
}

