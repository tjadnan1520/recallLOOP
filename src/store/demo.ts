import { mail, uid, type Data } from './store'

export function addDemoData(data: Data): Data {
  const day = (n: number) => {
    const date = new Date(Date.now() + n * 86_400_000)
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
  }
  const materialId = uid()
  const folderId = uid()
  return {
    ...data,
    assignments: [...data.assignments, { id: uid(), title: 'Stacks and queues', instructions: 'Give one real-life example of each.', due: day(5) }],
    slots: [...data.slots, { id: uid(), start: `${day(2)}T10:00`, booked: false }, { id: uid(), start: `${day(3)}T15:30`, booked: false }],
    messages: [...data.messages, { id: uid(), from: 'teacher', text: 'Welcome! Message me if anything is unclear.', at: Date.now() }],
    mails: [mail('New assignment: Stacks and queues', `Due ${day(5)}.`), ...data.mails],
    materials: [...data.materials, { id: materialId, name: 'Computer Science Basics.pdf', size: 845_000, uploadedAt: Date.now() }],
    folders: [...data.folders, { id: folderId, name: 'CSE 101' }],
    cards: [
      ...data.cards,
      { id: uid(), folderId, front: 'What does CPU stand for?', back: 'Central Processing Unit', missCount: 0 },
      { id: uid(), folderId, front: 'What is an algorithm?', back: 'A finite sequence of steps that solves a problem.', missCount: 0 },
    ],
  }
}
