import { Link, useParams } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { PASS_MARK } from '../services/examService'
import { percent, useStore } from '../store/store'

export default function Result() {
  const { id } = useParams()
  const { data } = useStore()
  const attempt = data.attempts.find((a) => a.id === id)
  if (!attempt) return <Empty text="Result not found." to="/student" action="Go to dashboard" />

  return (
    <div className="mx-auto max-w-2xl">
      <Title sub={attempt.materialName}>Result: {percent(attempt)}%</Title>
      <div className="card mb-6 flex flex-wrap items-center gap-3">
        <p className="mr-auto text-sm">
          {attempt.cardsAdded + attempt.cardsRepeated === 0
            ? 'Nothing missed. No flashcards needed.'
            : `${attempt.cardsAdded} new flashcard(s) created, ${attempt.cardsRepeated} missed again.`}
        </p>
        <Link to="/student/review" className="btn">Review cards</Link>
        <Link to={`/student/exam/new?material=${attempt.materialId}`} className="btn-ghost">Another exam</Link>
      </div>
      <ol className="space-y-3">
        {attempt.items.map(({ question, answer, grade }, i) => {
          const passed = grade.score >= PASS_MARK
          const given = question.type === 'mcq' ? question.options[Number(answer || -1)] : answer.trim()
          return (
            <li key={i} className={`card border-l-4 text-sm ${passed ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
              <p className="font-medium">{i + 1}. {question.prompt}</p>
              <p className={`mt-1 text-xs font-semibold ${passed ? 'text-emerald-700' : 'text-red-700'}`}>
                {passed ? 'Passed' : 'Missed'}{question.type === 'written' && ` (${Math.round(grade.score * 100)}%)`}
              </p>
              <p className="mt-2 whitespace-pre-wrap"><span className="text-slate-500">Your answer: </span>{given || 'No answer'}</p>
              <p className="mt-1"><span className="text-slate-500">Correct answer: </span>
                {question.type === 'mcq' ? question.options[question.correctIndex] : question.modelAnswer}</p>
              <p className="mt-1 text-slate-500">{grade.feedback}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
