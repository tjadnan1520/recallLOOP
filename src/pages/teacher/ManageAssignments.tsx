import { useState } from 'react'
import { Empty, Title } from '../../components/ui'
import { mail, uid, useStore } from '../../store/store'
import type { Assignment } from '../../types'

function Submission({ a }: { a: Assignment }) {
  const { update } = useStore()
  const [grade, setGrade] = useState(a.grade?.toString() ?? '')
  const [feedback, setFeedback] = useState(a.feedback ?? '')

  return (
    <li className="card text-sm">
      <p className="font-semibold">{a.title}</p>
      <p className="text-xs text-slate-500">Due {a.due}</p>
      {!a.submission ? <p className="mt-2 text-slate-500">Not submitted yet.</p> : (
        <form className="mt-2 space-y-2" onSubmit={(e) => {
          e.preventDefault()
          update((d) => ({
            ...d,
            assignments: d.assignments.map((x) => x.id === a.id ? { ...x, grade: Number(grade), feedback: feedback.trim() } : x),
            mails: [mail(`Grade for ${a.title}: ${grade}/100`, feedback.trim() || 'No written feedback.'), ...d.mails],
          }))
        }}>
          <p className="whitespace-pre-wrap rounded-lg bg-slate-50 p-3">{a.submission}</p>
          <input className="input" type="number" min="0" max="100" required aria-label="Grade out of 100" placeholder="Grade out of 100" value={grade} onChange={(e) => setGrade(e.target.value)} />
          <input className="input" aria-label="Feedback" placeholder="Feedback (optional)" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
          <button className="btn">{a.grade === undefined ? 'Send grade' : 'Update grade'}</button>
          {a.grade !== undefined && <span className="ml-3 text-xs text-emerald-700">Graded. Alert simulated.</span>}
        </form>
      )}
    </li>
  )
}

export default function ManageAssignments() {
  const { data, update } = useStore()
  const [title, setTitle] = useState('')
  const [instructions, setInstructions] = useState('')
  const [due, setDue] = useState('')

  return (
    <>
      <Title sub="Alerts and grades appear in the student demo. No real email is sent.">Assignments</Title>
      <form className="card mb-6 space-y-2" onSubmit={(e) => {
        e.preventDefault()
        if (!title.trim() || !instructions.trim()) return
        update((d) => ({
          ...d,
          assignments: [{ id: uid(), title: title.trim(), instructions: instructions.trim(), due }, ...d.assignments],
          mails: [mail(`New assignment: ${title.trim()}`, `Due ${due}.`), ...d.mails],
        }))
        setTitle(''); setInstructions(''); setDue('')
      }}>
        <input className="input" required aria-label="Title" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="input" required aria-label="Instructions" placeholder="Instructions" value={instructions} onChange={(e) => setInstructions(e.target.value)} />
        <label className="block text-sm">Due date
          <input className="input mt-1" type="date" required value={due} onChange={(e) => setDue(e.target.value)} />
        </label>
        <button className="btn">Publish assignment</button>
      </form>
      {data.assignments.length === 0
        ? <Empty text="No assignments published yet." />
        : <ul className="space-y-3">{data.assignments.map((a) => <Submission key={a.id} a={a} />)}</ul>}
    </>
  )
}
