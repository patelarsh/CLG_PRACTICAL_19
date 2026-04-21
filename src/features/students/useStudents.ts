import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { Student, StudentForm } from '../../types/models'
import { initialStudentForm } from '../../types/models'
import { createStudentApi, deleteStudentApi, fetchStudentsApi, updateStudentApi } from '../../api/studentApi'

type UseStudentsResult = {
  students: Student[]
  studentForm: StudentForm
  setStudentForm: Dispatch<SetStateAction<StudentForm>>
  editingStudentId: string | null
  isLoadingStudents: boolean
  fetchStudents: () => Promise<void>
  handleSaveStudent: (event: FormEvent<HTMLFormElement>) => Promise<void>
  handleEditStudent: (student: Student) => void
  handleDeleteStudent: (studentId: string) => Promise<void>
  resetStudentForm: () => void
  clearStudentsForSignOut: () => void
}

export function useStudents(
  isAuthenticated: boolean,
  setStatusMessage: (message: string) => void
): UseStudentsResult {
  const [students, setStudents] = useState<Student[]>([])
  const [studentForm, setStudentForm] = useState<StudentForm>(initialStudentForm)
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null)
  const [isLoadingStudents, setIsLoadingStudents] = useState(false)

  const fetchStudents = async () => {
    setIsLoadingStudents(true)
    try {
      const list = await fetchStudentsApi()
      setStudents(list)
      setStatusMessage('Student records loaded from MongoDB.')
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Failed to load students.')
    } finally {
      setIsLoadingStudents(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      void fetchStudents()
    }
  }, [isAuthenticated])

  const resetStudentForm = () => {
    setStudentForm(initialStudentForm)
    setEditingStudentId(null)
  }

  const handleSaveStudent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      if (editingStudentId) {
        await updateStudentApi(editingStudentId, studentForm)
        setStatusMessage('Student updated successfully.')
      } else {
        await createStudentApi(studentForm)
        setStatusMessage('Student created successfully.')
      }

      resetStudentForm()
      void fetchStudents()
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to save student record.')
    }
  }

  const handleEditStudent = (student: Student) => {
    setEditingStudentId(student._id)
    setStudentForm({
      studentId: student.studentId,
      name: student.name,
      course: student.course,
      branch: student.branch,
      fee: String(student.fee)
    })
  }

  const handleDeleteStudent = async (studentId: string) => {
    try {
      await deleteStudentApi(studentId)
      setStatusMessage('Student deleted successfully.')
      if (editingStudentId === studentId) {
        resetStudentForm()
      }
      void fetchStudents()
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to delete student record.')
    }
  }

  const clearStudentsForSignOut = () => {
    setStudents([])
    resetStudentForm()
  }

  return {
    students,
    studentForm,
    setStudentForm,
    editingStudentId,
    isLoadingStudents,
    fetchStudents,
    handleSaveStudent,
    handleEditStudent,
    handleDeleteStudent,
    resetStudentForm,
    clearStudentsForSignOut
  }
}
