import { useState } from 'react'
import { Title } from '../../components/ui'
import { uid, useStore } from '../../store/store'
import type { Role } from '../../types'

export default function Messages({ role }: { role: Role }) {
  const { data, update } = useStore()
  const [text, setText] = useState('')
  const [calling, setCalling] = useState(false)
  const other = role === 'student' ? 'teacher' : 'student'

  return (
    <div className="mx-auto max-w-2xl">
      <Title sub="Messages are shared between the two demos in this browser.">Chat with your {other}</Title>
      <button className="btn-ghost mb-3" onClick={() => setCalling(!calling)}>{calling ? 'End call' : 'Start video call'}</button>
      {calling && (
        <div className="mb-3 flex aspect-video items-center justify-center rounded-xl bg-slate-900 p-4 text-center text-sm text-white">
          Video call preview with your {other}. This is a mock-up: no camera or connection is used.
        </div>
      )}
      <ul className="card mb-3 flex max-h-96 min-h-48 flex-col gap-2 overflow-y-auto">
        {data.messages.length === 0 && <li className="m-auto text-sm text-slate-500">No messages yet.</li>}
        {data.messages.map((m) => (
          <li key={m.id} className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm break-words ${m.from === role ? 'self-end bg-brand-600 text-white' : 'self-start bg-slate-100'}`}>{m.text}</li>
        ))}
      </ul>
      <form className="flex gap-2" onSubmit={(e) => {
        e.preventDefault()
        if (!text.trim()) return
        update((d) => ({ ...d, messages: [...d.messages, { id: uid(), from: role, text: text.trim(), at: Date.now() }] }))
        setText('')
      }}>
        <input className="input" aria-label="Message" placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn" disabled={!text.trim()}>Send</button>
      </form>
    </div>
  )
}
