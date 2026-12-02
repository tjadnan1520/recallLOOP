// The only place the real AI API plugs in. Replace the two functions below.
// Keep secret API keys out of frontend code: call your own server or serverless proxy.
import type { ExamType, Grade, Material, Question, WrittenQuestion } from '../types'
import * as mock from './mockExamService'

export const PASS_MARK = 0.6

export interface ExamService {
  generateQuestions(material: Material, type: ExamType, count: number): Promise<Question[]>
  gradeWritten(question: WrittenQuestion, answer: string): Promise<Grade>
}

export const examService: ExamService = mock
