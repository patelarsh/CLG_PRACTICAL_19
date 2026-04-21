import { API_BASE_URL } from '../config/api'
import { parseApiResponse } from './http'
import type { Student, StudentForm } from '../types/models'

type StudentsResponse = {
  success: boolean
  students: Student[]
}

type StudentResponse = {
  success: boolean
  student: Student
}

export async function fetchStudentsApi(): Promise<Student[]> {
  const response = await fetch(`${API_BASE_URL}/api/students`)
  const payload = await parseApiResponse<StudentsResponse>(response)
  return payload.students || []
}

export async function createStudentApi(studentForm: StudentForm): Promise<Student> {
  const response = await fetch(`${API_BASE_URL}/api/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...studentForm,
      fee: Number(studentForm.fee)
    })
  })

  const payload = await parseApiResponse<StudentResponse>(response)
  return payload.student
}

export async function updateStudentApi(studentId: string, studentForm: StudentForm): Promise<Student> {
  const response = await fetch(`${API_BASE_URL}/api/students/${studentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...studentForm,
      fee: Number(studentForm.fee)
    })
  })

  const payload = await parseApiResponse<StudentResponse>(response)
  return payload.student
}

export async function deleteStudentApi(studentId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/students/${studentId}`, {
    method: 'DELETE'
  })

  await parseApiResponse<{ success: boolean; message: string }>(response)
}
