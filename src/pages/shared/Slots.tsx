import { useState } from 'react'
import { Empty, Title } from '../../components/ui'
import { uid, useStore } from '../../store/store'
import type { Role } from '../../types'

export default function Slots({ role }: { role: Role }) {
  const { data, update } = useStore()
  const [start, setStart] = useState('')
  const teacher = role === 'teacher'
  const slots = [...data.slots].sort((a, b) => a.start.localeCompare(b.start))
  const setBooked = (id: string, booked: boolean) =>
    update((d) => ({ ...d, slots: d.slots.map((s) => s.id === id ? { ...s, booked } : s) }))

  return (
    <>
      <Title sub={teacher ? 'Publish times when you are free.' : 'Book a time with your teacher.'}>1:1 sessions</Title>
      {teacher && (
        <form className="card mb-4 flex flex-wrap gap-2" onSubmit={(e) => {
          e.preventDefault()
          if (!data.slots.some((s) => s.start === start))
            update((d) => ({ ...d, slots: [...d.slots, { id: uid(), start, booked: false }] }))
          setStart('')
        }}>
          <input className="input flex-1" type="datetime-local" required aria-label="Slot start" value={start} onChange={(e) => setStart(e.target.value)} />
          <button className="btn">Add slot</button>
        </form>
      )}
      {slots.length === 0 ? <Empty text="No time slots published yet." /> : (
        <ul className="space-y-3">
          {slots.map((s) => (
            <li key={s.id} className="card flex flex-wrap items-center gap-3 text-sm">
              <span className="mr-auto font-medium">{new Date(s.start).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
              <span className={s.booked ? 'text-emerald-700' : 'text-slate-500'}>{s.booked ? 'Booked' : 'Open'}</span>
              {!teacher && <button className={s.booked ? 'btn-ghost' : 'btn'} onClick={() => setBooked(s.id, !s.booked)}>{s.booked ? 'Cancel' : 'Book'}</button>}
              {teacher && (
                <button className="btn-ghost" onClick={() => {
                  if (s.booked && !confirm('This slot is booked. Remove it anyway?')) return
                  update((d) => ({ ...d, slots: d.slots.filter((x) => x.id !== s.id) }))
                }}>Remove</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
