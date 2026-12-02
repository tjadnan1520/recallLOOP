import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { dueCards, uid, useStore } from '../store/store'
import type { Flashcard } from '../types'

export default function Flashcards() {
  const { data, update } = useStore()
  const [selected, setSelected] = useState('')
  const [name, setName] = useState('')
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [editing, setEditing] = useState<string>()

  const folder = data.folders.find((f) => f.id === selected) ?? data.folders[0]
  const cards = data.cards.filter((c) => c.folderId === folder?.id)

  const resetForm = () => { setEditing(undefined); setFront(''); setBack('') }

  function createFolder(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    const id = uid()
    update((d) => ({ ...d, folders: [...d.folders, { id, name: name.trim() }] }))
    setSelected(id)
    setName('')
    resetForm()
  }

  function saveCard(e: React.FormEvent) {
    e.preventDefault()
    if (!folder || !front.trim() || !back.trim()) return
    const text = { front: front.trim(), back: back.trim() }
    update((d) => ({
      ...d,
      cards: editing
        ? d.cards.map((c) => (c.id === editing ? { ...c, ...text } : c))
        : [...d.cards, { id: uid(), folderId: folder.id, missCount: 0, ...text }],
    }))
    resetForm()
  }

  const changeCard = (id: string, change: Partial<Flashcard>) =>
    update((d) => ({ ...d, cards: d.cards.map((c) => (c.id === id ? { ...c, ...change } : c)) }))

  function deleteFolder() {
    if (!folder || !confirm(`Delete folder "${folder.name}" and its ${cards.length} card(s)?`)) return
    update((d) => ({
      ...d,
      folders: d.folders.filter((f) => f.id !== folder.id),
      cards: d.cards.filter((c) => c.folderId !== folder.id),
    }))
    resetForm()
  }

  return (
    <>
      <Title sub="Group cards by course or any name you like.">Flashcards</Title>
      <div className="grid gap-6 md:grid-cols-[15rem_1fr]">
        <aside>
          <form onSubmit={createFolder} className="mb-3 flex gap-2">
            <input className="input" aria-label="New folder name" placeholder="New folder" value={name} onChange={(e) => setName(e.target.value)} />
            <button className="btn" disabled={!name.trim()}>Add</button>
          </form>
          <ul className="space-y-1">
            {data.folders.map((f) => (
              <li key={f.id}>
                <button onClick={() => { setSelected(f.id); resetForm() }}
                  className={`flex w-full justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm ${f.id === folder?.id ? 'bg-brand-50 font-semibold text-brand-700' : 'hover:bg-slate-100'}`}>
                  <span className="truncate">{f.name}</span>
                  <span className="text-slate-400">{data.cards.filter((c) => c.folderId === f.id).length}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {!folder ? (
          <Empty text="Create a folder to start adding cards. Missed exam questions also appear here." />
        ) : (
          <section className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-semibold">{folder.name}</h2>
              {dueCards(cards).length > 0
                ? <Link to={`/student/review?folder=${folder.id}`} className="btn">Review {dueCards(cards).length}</Link>
                : cards.length > 0 && <Link to={`/student/review?folder=${folder.id}&all=1`} className="btn-ghost">Practice all</Link>}
              <button className="btn-ghost" onClick={deleteFolder}>Delete folder</button>
            </div>
            <form onSubmit={saveCard} className="card mb-4 space-y-2">
              <input className="input" aria-label="Front" placeholder="Front (question)" value={front} onChange={(e) => setFront(e.target.value)} />
              <textarea className="input" aria-label="Back" placeholder="Back (answer)" value={back} onChange={(e) => setBack(e.target.value)} />
              <div className="flex gap-2">
                <button className="btn" disabled={!front.trim() || !back.trim()}>{editing ? 'Save changes' : 'Add card'}</button>
                {editing && <button type="button" className="btn-ghost" onClick={resetForm}>Cancel</button>}
              </div>
            </form>
            <ul className="space-y-3">
              {cards.map((c) => (
                <li key={c.id} className="card text-sm">
                  <p className="font-medium">{c.front}</p>
                  <p className="mt-1 whitespace-pre-wrap text-slate-600">{c.back}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    {c.missCount > 0 && <span className="rounded-full bg-red-50 px-2 py-0.5 text-red-700">Missed {c.missCount}×</span>}
                    <label className="ml-auto">Move to{' '}
                      <select className="rounded border border-slate-300 py-1" value={c.folderId}
                        onChange={(e) => { changeCard(c.id, { folderId: e.target.value }); if (editing === c.id) resetForm() }}>
                        {data.folders.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                      </select>
                    </label>
                    <button className="text-brand-600" onClick={() => { setEditing(c.id); setFront(c.front); setBack(c.back) }}>Edit</button>
                    <button className="text-red-600" onClick={() => {
                      if (!confirm('Delete this card?')) return
                      update((d) => ({ ...d, cards: d.cards.filter((x) => x.id !== c.id) }))
                      if (editing === c.id) resetForm()
                    }}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
            {cards.length === 0 && <p className="text-sm text-slate-500">No cards in this folder yet.</p>}
          </section>
        )}
      </div>
    </>
  )
}
