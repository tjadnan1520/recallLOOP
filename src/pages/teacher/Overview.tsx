import { Link } from 'react-router-dom'
import { Title } from '../../components/ui'
import { percent, useStore } from '../../store/store'

export default function Overview() {
  const { data } = useStore()
  const stats = [
    ['To grade', data.assignments.filter((a) => a.submission && a.grade === undefined).length, '/teacher/assignments'],
    ['Booked sessions', data.slots.filter((s) => s.booked).length, '/teacher/slots'],
    ['Open slots', data.slots.filter((s) => !s.booked).length, '/teacher/slots'],
  ] as const
  const missed = data.cards.filter((c) => c.missCount > 0).sort((a, b) => b.missCount - a.missCount).slice(0, 5)

  return (
    <>
      <Title sub="One demo student, sharing data with the student demo in this browser.">Teacher overview</Title>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value, to]) => (
          <Link key={label} to={to} className="card hover:border-brand-300">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-8 mb-3 font-semibold">Student exam scores</h2>
      {data.attempts.length === 0 ? <p className="text-sm text-slate-500">The student has not taken an exam yet.</p> : (
        <ul className="card divide-y divide-slate-100 py-1 text-sm">
          {data.attempts.slice(0, 8).map((a) => (
            <li key={a.id} className="flex gap-3 py-3">
              <span className="min-w-0 flex-1 truncate">{a.materialName}</span>
              <span className="text-slate-500">{a.type === 'mcq' ? 'MCQ' : 'Written'}</span>
              <span className="w-12 text-right font-semibold">{percent(a)}%</span>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-8 mb-3 font-semibold">Where the student struggles</h2>
      {missed.length === 0 ? <p className="text-sm text-slate-500">No missed questions yet.</p> : (
        <ul className="card divide-y divide-slate-100 py-1 text-sm">
          {missed.map((c) => (
            <li key={c.id} className="flex gap-3 py-3"><span className="flex-1">{c.front}</span><span className="text-red-700">Missed {c.missCount}×</span></li>
          ))}
        </ul>
      )}
    </>
  )
}
