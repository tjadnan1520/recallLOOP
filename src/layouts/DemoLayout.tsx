import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { APP_NAME } from '../brand'
import { addDemoData } from '../store/demo'
import { EMPTY, useStore } from '../store/store'
import type { Role } from '../types'

const ICONS = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5',
  pen: 'M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3',
  cards: 'M4 8h13v12H4zM8 4h12v12',
  task: 'M5 4h14v17H5zM9 12l2 2 4-5',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2',
  chat: 'M4 5h16v12H9l-5 4z',
}

const NAV: Record<Role, [string, string, keyof typeof ICONS][]> = {
  student: [
    ['/student', 'Dashboard', 'home'],
    ['/student/materials', 'Materials', 'file'],
    ['/student/exam/new', 'Take exam', 'pen'],
    ['/student/flashcards', 'Flashcards', 'cards'],
    ['/student/assignments', 'Assignments', 'task'],
    ['/student/slots', '1:1 sessions', 'clock'],
    ['/student/messages', 'Messages', 'chat'],
  ],
  teacher: [
    ['/teacher', 'Overview', 'home'],
    ['/teacher/assignments', 'Assignments', 'task'],
    ['/teacher/slots', '1:1 sessions', 'clock'],
    ['/teacher/messages', 'Messages', 'chat'],
  ],
}

export default function DemoLayout({ role }: { role: Role }) {
  const { update } = useStore()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const other: Role = role === 'student' ? 'teacher' : 'student'

  return (
    <div className="min-h-screen md:flex">
      <aside className={`flex shrink-0 flex-col text-white md:sticky md:top-0 md:h-screen ${role === 'student' ? 'bg-brand-600' : 'bg-slate-800'} ${collapsed ? 'md:w-18' : 'md:w-60'}`}>
        <div className="flex items-center justify-between gap-2 p-4">
          <Link to="/" className={`text-lg font-bold ${collapsed ? 'md:hidden' : ''}`}>{APP_NAME}</Link>
          <button className="hidden rounded-md px-3 py-1 hover:bg-white/15 md:block" onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? '»' : '«'}
          </button>
        </div>
        <nav className="flex flex-wrap gap-1 px-3 pb-3 md:flex-col">
          {NAV[role].map(([to, label, icon]) => (
            <NavLink key={to} to={to} end title={label} className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-white text-slate-900' : 'hover:bg-white/15'}`}>
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d={ICONS[icon]} />
              </svg>
              <span className={collapsed ? 'md:sr-only' : ''}>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-3">
          <span className="mr-auto text-sm font-semibold capitalize">{role} demo</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
            title="Sample questions, keyword grading, simulated email and calls. Data stays in this browser.">
            Demo mode
          </span>
          <button className="btn-ghost" onClick={() => update(addDemoData)}>Load demo data</button>
          <button className="btn-ghost" onClick={() => confirm('Erase all demo data in this browser?') && update(() => EMPTY)}>Reset</button>
          <Link to={`/${other}`} className="btn">Switch to {other}</Link>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">
          {/* key resets page state when the URL changes */}
          <Outlet key={location.pathname + location.search} />
        </main>
      </div>
    </div>
  )
}
