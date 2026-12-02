import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { examService } from '../services/examService'
import { recordAttempt, uid, useStore } from '../store/store'
import type { ExamType, Grade, Question } from '../types'

export default function Exam() {
  const { data, update } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const material = data.materials.find((m) => m.id === params.get('material'))
  const type: ExamType = params.get('type') === 'written' ? 'written' : 'mcq'
  const count = Number(params.get('count')) || 5

  const [questions, setQuestions] = useState<Question[]>()
  const [answers, setAnswers] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [grading, setGrading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!material) return
    let cancelled = false
    examService.generateQuestions(material, type, count)
      .then((q) => !cancelled && setQuestions(q))
      .catch(() => !cancelled && setError('Could not create the questions. Please try again.'))
    return () => { cancelled = true }
  }, [material?.id, type, count])

  if (!material) return <Empty text="That material no longer exists." to="/student/materials" action="Go to materials" />
  if (!questions)
    return error
      ? <Empty text={error} to="/student/exam/new" action="Back" />
      : <p className="text-center text-slate-500">Preparing your questions…</p>

  const question = questions[index]
  const answer = answers[index] ?? ''
  const last = index === questions.length - 1
  const unanswered = questions.filter((_, i) => !(answers[i] ?? '').trim()).length

  const setAnswer = (value: string) => setAnswers((prev) => {
    const next = [...prev]
    next[index] = value
    return next
  })

  async function submit() {
    if (unanswered && !confirm(`${unanswered} question(s) unanswered. Submit anyway?`)) return
    setGrading(true)
    setError('')
    try {
      const items = await Promise.all(questions!.map(async (q, i) => {
        const a = answers[i] ?? ''
        let grade: Grade
        if (q.type === 'written') grade = await examService.gradeWritten(q, a)
        else {
          const right = a === String(q.correctIndex)
          grade = { score: right ? 1 : 0, feedback: q.explanation }
        }
        return { question: q, answer: a, grade }
      }))
      const id = uid()
      update((d) => recordAttempt(d, { id, materialId: material!.id, materialName: material!.name, type, takenAt: Date.now(), items }))
      navigate(`/student/result/${id}`, { replace: true })
    } catch {
      setError('Grading failed. Your answers are still here, please submit again.')
      setGrading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Title sub={material.name}>{type === 'mcq' ? 'Multiple choice exam' : 'Written exam'}</Title>
      <p className="mb-1 text-sm text-slate-500">Question {index + 1} of {questions.length}</p>
      <div className="mb-4 h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-brand-600 transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
      </div>
      <div className="card">
        <p className="mb-4 font-medium">{question.prompt}</p>
        {question.type === 'mcq' ? (
          <div className="space-y-2">
            {question.options.map((option, i) => (
              <label key={option} className={`flex cursor-pointer gap-3 rounded-lg border p-3 text-sm ${answer === String(i) ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                <input type="radio" name={`q${index}`} checked={answer === String(i)} onChange={() => setAnswer(String(i))} />
                {option}
              </label>
            ))}
          </div>
        ) : (
          <textarea key={index} className="input min-h-40" aria-label="Your answer" placeholder="Write your answer…"
            value={answer} onChange={(e) => setAnswer(e.target.value)} />
        )}
      </div>
      <p role="alert" className="mt-2 min-h-5 text-sm text-red-600">{error}</p>
      <div className="flex justify-between">
        <button className="btn-ghost" disabled={index === 0 || grading} onClick={() => setIndex(index - 1)}>Previous</button>
        {last
          ? <button className="btn" disabled={grading} onClick={submit}>{grading ? 'Grading…' : 'Submit exam'}</button>
          : <button className="btn" onClick={() => setIndex(index + 1)}>Next</button>}
      </div>
    </div>
  )
}
