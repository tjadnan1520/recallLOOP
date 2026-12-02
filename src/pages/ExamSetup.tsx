import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { BANK_SIZE } from '../services/mockExamService'
import { useStore } from '../store/store'
import type { ExamType } from '../types'

export default function ExamSetup() {
  const { data } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [materialId, setMaterialId] = useState(params.get('material') ?? data.materials[0]?.id ?? '')
  const [type, setType] = useState<ExamType>('mcq')
  const [count, setCount] = useState(5)

  if (!data.materials.length)
    return <><Title>Take exam</Title><Empty text="Upload a PDF first." to="/student/materials" action="Upload PDF" /></>

  const counts = [3, 5, 10].filter((n) => n <= BANK_SIZE[type])

  return (
    <>
      <Title sub="Choose what to be tested on and how.">Take exam</Title>
      <form className="card max-w-lg space-y-5" onSubmit={(e) => {
        e.preventDefault()
        navigate(`/student/exam?material=${materialId}&type=${type}&count=${Math.min(count, BANK_SIZE[type])}`)
      }}>
        <label className="block text-sm font-medium">Material
          <select className="input mt-1" value={materialId} onChange={(e) => setMaterialId(e.target.value)}>
            {data.materials.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <fieldset>
          <legend className="mb-1 text-sm font-medium">Exam type</legend>
          <div className="grid grid-cols-2 gap-3">
            {(['mcq', 'written'] as const).map((t) => (
              <label key={t} className={`cursor-pointer rounded-lg border p-3 text-center text-sm ${type === t ? 'border-brand-600 bg-brand-50 font-semibold' : 'border-slate-300'}`}>
                <input type="radio" name="type" className="sr-only" checked={type === t} onChange={() => setType(t)} />
                {t === 'mcq' ? 'Multiple choice' : 'Written'}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm font-medium">Number of questions
          <select className="input mt-1" value={Math.min(count, BANK_SIZE[type])} onChange={(e) => setCount(Number(e.target.value))}>
            {counts.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <button className="btn w-full">Start exam</button>
      </form>
    </>
  )
}
