import { createContext, useContext, useEffect, useState } from 'react'
import { PASS_MARK } from '../services/examService'
import type { Assignment, Attempt, Flashcard, Folder, Mail, Material, Message, Slot } from '../types'

export interface Data {
  materials: Material[]
  attempts: Attempt[]
  folders: Folder[]
  cards: Flashcard[]
  assignments: Assignment[]
  slots: Slot[]
  messages: Message[]
  mails: Mail[]
}

const KEY = 'educateme-v1'
export const EMPTY: Data = { materials: [], attempts: [], folders: [], cards: [], assignments: [], slots: [], messages: [], mails: [] }

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

function load(): Data {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return EMPTY
  }
}

/** Saves an attempt and turns each failed question into a flashcard. */
export function recordAttempt(data: Data, input: Omit<Attempt, 'cardsAdded' | 'cardsRepeated'>): Data {
  const folders = [...data.folders]
  const cards = [...data.cards]
  let cardsAdded = 0
  let cardsRepeated = 0

  for (const { question, grade } of input.items) {
    if (grade.score >= PASS_MARK) continue
    const sourceKey = `${input.materialId}:${question.type}:${question.prompt}`
    const existing = cards.findIndex((c) => c.sourceKey === sourceKey)
    if (existing >= 0) {
      cards[existing] = { ...cards[existing], missCount: cards[existing].missCount + 1, lastResult: 'missed' }
      cardsRepeated++
      continue
    }
    let folder = folders.find((f) => f.materialId === input.materialId)
    if (!folder) {
      folder = { id: uid(), name: input.materialName.replace(/\.pdf$/i, ''), materialId: input.materialId }
      folders.push(folder)
    }
    const back = question.type === 'mcq'
      ? `${question.options[question.correctIndex]}\n\n${question.explanation}`
      : question.modelAnswer
    cards.push({ id: uid(), folderId: folder.id, front: question.prompt, back, missCount: 1, lastResult: 'missed', sourceKey })
    cardsAdded++
  }

  return { ...data, folders, cards, attempts: [{ ...input, cardsAdded, cardsRepeated }, ...data.attempts] }
}

export const mail = (subject: string, body: string): Mail => ({ id: uid(), subject, body, at: Date.now() })

/** Cards not yet marked "knew it", most-missed first. */
export const dueCards = (cards: Flashcard[]) =>
  cards.filter((c) => c.lastResult !== 'knew').sort((a, b) => b.missCount - a.missCount)

export const percent = (attempt: Attempt) =>
  Math.round((attempt.items.reduce((sum, i) => sum + i.grade.score, 0) / attempt.items.length) * 100)

const Context = createContext<{ data: Data; update: (fn: (d: Data) => Data) => void } | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(data)), [data])
  // keep a student tab and a teacher tab in step
  useEffect(() => {
    const sync = (e: StorageEvent) => { if (e.key === KEY) setData(load()) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  return <Context.Provider value={{ data, update: setData }}>{children}</Context.Provider>
}

export const useStore = () => useContext(Context)!
