import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Empty, Title } from '../components/ui'
import { uid, useStore } from '../store/store'

const isPdf = (f: File) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')

export default function Materials() {
  const { data, update } = useStore()
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  function add(files: FileList | null) {
    const all = Array.from(files ?? [])
    const pdfs = all.filter(isPdf)
    setError(pdfs.length < all.length ? 'Only PDF files are accepted.' : '')
    const added = pdfs.map((f) => ({ id: uid(), name: f.name, size: f.size, uploadedAt: Date.now() }))
    update((d) => ({ ...d, materials: [...added, ...d.materials] }))
  }

  return (
    <>
      <Title sub="In this prototype only the file name and size are saved.">Materials</Title>
      <label
        className={`card mb-2 block cursor-pointer border-2 border-dashed py-10 text-center focus-within:border-brand-500 ${dragging ? 'border-brand-500 bg-brand-50' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); add(e.dataTransfer.files) }}
      >
        <span className="font-medium">Drop PDF files here or click to choose</span>
        <input type="file" accept="application/pdf,.pdf" multiple className="sr-only"
          onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      </label>
      <p role="alert" className="mb-4 min-h-5 text-sm text-red-600">{error}</p>
      {data.materials.length === 0 ? (
        <Empty text="No materials uploaded yet." />
      ) : (
        <ul className="space-y-3">
          {data.materials.map((m) => (
            <li key={m.id} className="card flex flex-wrap items-center gap-3">
              <div className="mr-auto min-w-0">
                <p className="truncate font-medium">{m.name}</p>
                <p className="text-xs text-slate-500">{(m.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <Link to={`/student/exam/new?material=${m.id}`} className="btn">Take exam</Link>
              <button className="btn-ghost" onClick={() => {
                if (confirm(`Delete "${m.name}"? Its flashcards and scores are kept.`))
                  update((d) => ({ ...d, materials: d.materials.filter((x) => x.id !== m.id) }))
              }}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
