import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { dueCards, useStore } from '../store/store'

export default function Review() {
  const { data, update } = useStore()
  const [params] = useSearchParams()
  const folderId = params.get('folder')
  // The queue is fixed when the session starts.
  const [queue, setQueue] = useState(() => {
    const cards = data.cards.filter((c) => !folderId || c.folderId === folderId)
    return (params.get('all') ? cards : dueCards(cards)).map((c) => c.id)
  })
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)

  const card = data.cards.find((c) => c.id === queue[0])

  function mark(result: 'knew' | 'missed') {
    update((d) => ({
      ...d,
      cards: d.cards.map((c) => c.id === card!.id
        ? { ...c, lastResult: result, missCount: c.missCount + (result === 'missed' ? 1 : 0) }
        : c),
    }))
    // A missed card goes to the back of the queue until it is known.
    setQueue(([first, ...rest]) => (result === 'missed' ? [...rest, first] : rest))
    if (result === 'knew') setDone(done + 1)
    setFlipped(false)
  }

  if (!card)
    return <><Title>Review</Title><Empty text={done ? `Done. You reviewed ${done} card(s).` : 'No cards to review right now.'} to="/student/flashcards" action="Go to flashcards" /></>

  return (
    <div className="mx-auto max-w-xl">
      <Title sub={`${queue.length} card(s) left`}>Review</Title>
      <button className="card flex min-h-56 w-full flex-col items-center justify-center gap-3 text-center" onClick={() => setFlipped(!flipped)}>
        <span className="text-xs uppercase tracking-wide text-slate-400">{flipped ? 'Answer' : 'Question'}</span>
        <span className="whitespace-pre-wrap text-lg">{flipped ? card.back : card.front}</span>
        <span className="text-xs text-slate-400">Click to flip</span>
      </button>
      {flipped && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn-ghost" onClick={() => mark('missed')}>Missed it</button>
          <button className="btn" onClick={() => mark('knew')}>Knew it</button>
        </div>
      )}
    </div>
  )
}
