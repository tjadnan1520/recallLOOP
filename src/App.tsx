import { Route, Routes } from 'react-router-dom'
import DemoLayout from './layouts/DemoLayout'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Materials from './pages/Materials'
import ExamSetup from './pages/ExamSetup'
import Exam from './pages/Exam'
import Result from './pages/Result'
import Flashcards from './pages/Flashcards'
import Review from './pages/Review'
import Assignments from './pages/Assignments'
import Slots from './pages/shared/Slots'
import Messages from './pages/shared/Messages'
import Overview from './pages/teacher/Overview'
import ManageAssignments from './pages/teacher/ManageAssignments'
import { Empty } from './components/ui'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/student" element={<DemoLayout role="student" />}>
        <Route index element={<Dashboard />} />
        <Route path="materials" element={<Materials />} />
        <Route path="exam/new" element={<ExamSetup />} />
        <Route path="exam" element={<Exam />} />
        <Route path="result/:id" element={<Result />} />
        <Route path="flashcards" element={<Flashcards />} />
        <Route path="review" element={<Review />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="slots" element={<Slots role="student" />} />
        <Route path="messages" element={<Messages role="student" />} />
      </Route>
      <Route path="/teacher" element={<DemoLayout role="teacher" />}>
        <Route index element={<Overview />} />
        <Route path="assignments" element={<ManageAssignments />} />
        <Route path="slots" element={<Slots role="teacher" />} />
        <Route path="messages" element={<Messages role="teacher" />} />
      </Route>
      <Route path="*" element={<div className="mx-auto max-w-md p-8"><Empty text="Page not found." to="/" action="Go home" /></div>} />
    </Routes>
  )
}
