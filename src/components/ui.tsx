import { Link } from 'react-router-dom'

export function Title({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold">{children}</h1>
      {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
    </div>
  )
}

export function Empty({ text, to, action }: { text: string; to?: string; action?: string }) {
  return (
    <div className="card text-center">
      <p className="text-slate-500">{text}</p>
      {to && <Link to={to} className="btn mt-4">{action}</Link>}
    </div>
  )
}
