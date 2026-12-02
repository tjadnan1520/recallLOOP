export interface Assignment {
  id: string
  title: string
  instructions: string
  /** yyyy-mm-dd */
  due: string
  submission?: string
  grade?: number
  feedback?: string
}

export interface Slot {
  id: string
  /** local date and time from a datetime-local input */
  start: string
  booked: boolean
}

export type Role = 'student' | 'teacher'

export interface Message {
  id: string
  from: Role
  text: string
  at: number
}

/** A simulated email. Nothing is actually sent. */
export interface Mail {
  id: string
  subject: string
  body: string
  at: number
}

export type ExamType = 'mcq' | 'written'

export interface Material {
  id: string
  name: string
  size: number
  uploadedAt: number
}

export interface McqQuestion {
  type: 'mcq'
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface WrittenQuestion {
  type: 'written'
  prompt: string
  modelAnswer: string
  keywords: string[]
}

export type Question = McqQuestion | WrittenQuestion

export interface Grade {
  /** 0 to 1 */
  score: number
  feedback: string
}

export interface AnsweredQuestion {
  question: Question
  answer: string
  grade: Grade
}

export interface Attempt {
  id: string
  materialId: string
  materialName: string
  type: ExamType
  takenAt: number
  items: AnsweredQuestion[]
  cardsAdded: number
  cardsRepeated: number
}

export interface Folder {
  id: string
  name: string
  /** set when the folder was created automatically for a PDF */
  materialId?: string
}

export interface Flashcard {
  id: string
  folderId: string
  front: string
  back: string
  missCount: number
  lastResult?: 'knew' | 'missed'
  /** identifies the exam question, so retakes don't duplicate cards */
  sourceKey?: string
}
