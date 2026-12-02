import { Link } from 'react-router-dom'
import { dueCards, percent, useStore } from '../store/store'

export default function Dashboard() {
  const { data } = useStore()
  const due = dueCards(data.cards).length
  const isNew = !data.materials.length && !data.cards.length && !data.attempts.length && !data.assignments.length
  const stats = [
    ['Materials', data.materials.length, '/student/materials'],
    ['Exams taken', data.attempts.length, '/student/exam/new'],
    ['Cards to review', due, '/student/review'],
  ] as const

  const features = [
    ['Materials', 'Upload the PDFs you are studying.', '/student/materials', 'border-sky-200 bg-sky-50 text-sky-800'],
    ['Exams', 'Check yourself with MCQ or written questions.', '/student/exam/new', 'border-emerald-200 bg-emerald-50 text-emerald-800'],
    ['Flashcards', 'Organize cards into folders by course.', '/student/flashcards', 'border-violet-200 bg-violet-50 text-violet-800'],
    ['Review', 'Revise the questions you got wrong.', '/student/review', 'border-rose-200 bg-rose-50 text-rose-800'],
  ]

  return (
    <>
      <section className="mb-6 rounded-2xl bg-linear-to-br from-brand-600 to-brand-700 p-6 text-white md:p-10">
        <h1 className="text-3xl font-bold md:text-4xl">Welcome back, student</h1>
        <p className="mt-2 max-w-lg text-brand-100">Upload a PDF, test yourself, and revise what you got wrong.</p>
        <Link to="/student/exam/new" className="mt-5 inline-block rounded-full bg-white px-6 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">Start an exam</Link>
      </section>
      {isNew && (
        <div className="card mb-6 flex flex-wrap items-center gap-3">
          <p className="mr-auto text-sm text-slate-600">New here? Upload your first PDF or load some sample data.</p>
          <Link to="/student/materials" className="btn">Upload PDF</Link>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value, to]) => (
          <Link key={label} to={to} className="card hover:border-brand-300">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-8 mb-3 font-semibold">Explore</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([title, text, to, color]) => (
          <Link key={title} to={to} className={`rounded-2xl border-2 p-5 transition hover:-translate-y-1 hover:shadow-md ${color}`}>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-8 mb-3 font-semibold">Recent scores</h2>
      {data.attempts.length === 0 ? (
        <p className="text-sm text-slate-500">No exams yet.</p>
      ) : (
        <ul className="card divide-y divide-slate-100 py-1">
          {data.attempts.slice(0, 5).map((a) => (
            <li key={a.id}>
              <Link to={`/student/result/${a.id}`} className="flex items-center gap-3 py-3 text-sm">
                <span className="min-w-0 flex-1 truncate">{a.materialName}</span>
                <span className="text-slate-500">{a.type === 'mcq' ? 'MCQ' : 'Written'}, {new Date(a.takenAt).toLocaleDateString()}</span>
                <span className="w-12 text-right font-semibold">{percent(a)}%</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
