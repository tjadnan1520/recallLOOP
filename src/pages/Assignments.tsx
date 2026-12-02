import { useState } from 'react'
import { Empty, Title } from '../components/ui'
import { useStore } from '../store/store'
import type { Assignment } from '../types'

function Item({ a }: { a: Assignment }) {
  const { update } = useStore()
  const [text, setText] = useState(a.submission ?? '')
  const graded = a.grade !== undefined

  return (
    <li className="card text-sm">
      <p className="font-semibold">{a.title}</p>
      <p className="text-xs text-slate-500">Due {a.due}</p>
      <p className="my-2 whitespace-pre-wrap">{a.instructions}</p>
      {graded ? (
        <>
          <p className="whitespace-pre-wrap text-slate-600">Your answer: {a.submission}</p>
          <p className="mt-2 font-semibold text-emerald-700">Grade: {a.grade}/100</p>
          {a.feedback && <p>{a.feedback}</p>}
        </>
      ) : (
        <form onSubmit={(e) => {
          e.preventDefault()
          update((d) => ({ ...d, assignments: d.assignments.map((x) => x.id === a.id ? { ...x, submission: text.trim() } : x) }))
        }}>
          <textarea className="input" aria-label={`Answer for ${a.title}`} placeholder="Write your answer…" value={text} onChange={(e) => setText(e.target.value)} />
          <div className="mt-2 flex items-center gap-3">
            <button className="btn" disabled={!text.trim() || text.trim() === a.submission}>{a.submission ? 'Update' : 'Submit'}</button>
            {a.submission && <span className="text-xs text-emerald-700">Submitted, waiting for grade</span>}
          </div>
        </form>
      )}
    </li>
  )
}

export default function Assignments() {
  const { data } = useStore()
  return (
    <>
      <Title>Assignments</Title>
      {data.assignments.length === 0
        ? <Empty text="No assignments yet. Create one in the teacher demo, or load demo data." />
        : <ul className="space-y-3">{data.assignments.map((a) => <Item key={a.id} a={a} />)}</ul>}
      {data.mails.length > 0 && (
        <>
          <h2 className="mt-8 font-semibold">Email alerts</h2>
          <p className="mb-3 text-xs text-slate-500">Simulated: no email is actually sent.</p>
          <ul className="card divide-y divide-slate-100 py-1 text-sm">
            {data.mails.map((m) => (
              <li key={m.id} className="py-3"><p className="font-medium">{m.subject}</p><p className="text-slate-500">{m.body}</p></li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
