import { Link } from 'react-router-dom'
import { APP_NAME, TAGLINE } from '../brand'

const FEATURES = [
  ['Exams from your PDF', 'Check what you studied with multiple choice or written questions.', 'AI generation planned; samples in demo'],
  ['Mistakes become flashcards', 'Missed questions are saved and keep returning until you know them.', ''],
  ['Your own folders', 'Group cards by course or any name you like.', ''],
  ['Assignments and grades', 'Teachers set work and grade it; students get an alert.', 'Email simulated in demo'],
  ['1:1 time slots', 'Teachers publish free times and students book them.', ''],
  ['Chat and video', 'Students and teachers stay in touch.', 'Simulated in demo'],
]

const STEPS = [
  ['Test', 'Upload a PDF and take an exam.'],
  ['Miss', 'See exactly what you got wrong.'],
  ['Revise', 'Review the flashcards made for you.'],
  ['Master', 'Repeat until nothing is left to review.'],
]

export default function Landing() {
  return (
    <div className="bg-white">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <span className="mr-auto text-xl font-bold text-brand-600">{APP_NAME}</span>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-brand-600">Features</a>
            <a href="#how" className="hover:text-brand-600">How it works</a>
            <a href="#sdg" className="hover:text-brand-600">SDG 4</a>
          </nav>
          <div className="flex gap-2">
            <Link to="/student" className="btn">Student demo</Link>
            <Link to="/teacher" className="btn-ghost">Teacher demo</Link>
          </div>
        </div>
      </header>

      <section className="bg-linear-to-br from-brand-600 to-brand-700 px-4 py-20 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-200">{TAGLINE}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold md:text-5xl">Turn every mistake into something you remember</h1>
        <p className="mx-auto mt-4 max-w-xl text-brand-100">A learning platform where students prove what they studied and teachers can step in when it matters.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/student" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50">Try as a student</Link>
          <Link to="/teacher" className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold hover:bg-white/10">Try as a teacher</Link>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Features</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([title, text, note]) => (
            <article key={title} className="card">
              <h3 className="font-semibold text-brand-700">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
              {note && <p className="mt-3 text-xs font-medium text-amber-700">{note}</p>}
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="scroll-mt-28 bg-slate-50 px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">How it works</h2>
        <ol className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="card">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="sdg" className="mx-auto max-w-3xl scroll-mt-28 px-4 py-16 text-center">
        <h2 className="text-3xl font-bold">SDG 4: Quality Education</h2>
        <p className="mt-4 text-slate-600">{APP_NAME} supports SDG 4 by helping students test their understanding and turn their mistakes into focused revision.</p>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">{APP_NAME}. Competition prototype.</footer>
    </div>
  )
}
