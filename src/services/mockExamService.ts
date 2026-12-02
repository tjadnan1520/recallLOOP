// Demo stand-in: fixed sample questions and keyword grading. The PDF is not read.
import type { ExamType, Grade, Material, McqQuestion, Question, WrittenQuestion } from '../types'

const mcq = (prompt: string, options: string[], correctIndex: number, explanation: string): McqQuestion =>
  ({ type: 'mcq', prompt, options, correctIndex, explanation })

const written = (prompt: string, modelAnswer: string, keywords: string[]): WrittenQuestion =>
  ({ type: 'written', prompt, modelAnswer, keywords })

const MCQ = [
  mcq('Which data structure follows First In, First Out order?', ['Stack', 'Queue', 'Tree', 'Graph'], 1, 'A queue removes items in the order they were added.'),
  mcq('What is the time complexity of binary search on a sorted array?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], 2, 'Each step halves the search range.'),
  mcq('Which protocol is used to send email between servers?', ['SMTP', 'FTP', 'SSH', 'DNS'], 0, 'SMTP is the Simple Mail Transfer Protocol.'),
  mcq('What does a primary key guarantee in a database table?', ['Sorted rows', 'Unique identification of each row', 'Encrypted data', 'Faster inserts'], 1, 'A primary key is unique and not null.'),
  mcq('Which of these is volatile memory?', ['SSD', 'ROM', 'RAM', 'Hard disk'], 2, 'RAM loses its contents without power.'),
  mcq('In object-oriented programming, hiding internal state is called what?', ['Inheritance', 'Polymorphism', 'Recursion', 'Encapsulation'], 3, 'Encapsulation exposes behaviour and hides data.'),
  mcq('Which HTTP status code means "Not Found"?', ['200', '301', '404', '500'], 2, '404 means the server has no resource at that address.'),
  mcq('Which component schedules processes on a computer?', ['Compiler', 'Operating system kernel', 'Web browser', 'BIOS only'], 1, 'The kernel decides which process runs next.'),
  mcq('What is 1010 in binary as a decimal number?', ['8', '10', '12', '5'], 1, '8 + 2 = 10.'),
  mcq('Which layer of the OSI model handles routing?', ['Physical', 'Transport', 'Network', 'Session'], 2, 'The network layer routes packets between networks.'),
]

const WRITTEN = [
  written('Explain the difference between a stack and a queue.', 'A stack is Last In, First Out: the last item added is removed first. A queue is First In, First Out: the first item added is removed first.', ['last', 'first', 'stack', 'queue']),
  written('What is database normalization and why is it used?', 'Normalization organizes tables to reduce redundancy and avoid insert, update and delete anomalies, which protects data integrity.', ['redundancy', 'table', 'anomal', 'integrity']),
  written('What is the difference between a process and a thread?', 'A process is a running program with its own memory. A thread is a unit of execution inside a process and shares that memory with other threads.', ['process', 'thread', 'memory', 'share']),
  written('Describe how binary search works.', 'On a sorted list, compare the middle element with the target, then discard the half that cannot contain it and repeat until found.', ['sorted', 'middle', 'half', 'repeat']),
  written('Why is HTTPS safer than HTTP?', 'HTTPS uses TLS to encrypt traffic and verifies the server with a certificate, so data cannot easily be read or altered in transit.', ['encrypt', 'tls', 'certificate', 'server']),
]

export const BANK_SIZE: Record<ExamType, number> = { mcq: MCQ.length, written: WRITTEN.length }

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function generateQuestions(_material: Material, type: ExamType, count: number): Promise<Question[]> {
  await delay(700)
  const pool: Question[] = [...(type === 'mcq' ? MCQ : WRITTEN)]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

export async function gradeWritten(question: WrittenQuestion, answer: string): Promise<Grade> {
  await delay(400)
  const text = answer.toLowerCase()
  const missing = question.keywords.filter((k) => !text.includes(k))
  const score = (question.keywords.length - missing.length) / question.keywords.length
  const feedback = !text.trim()
    ? 'No answer given.'
    : missing.length === 0
      ? 'All key points covered.'
      : `Key terms not found: ${missing.join(', ')}.`
  return { score, feedback }
}
