export type User = {
  id: string
  name: string
  email: string
  contactNumber: string
}

export type Student = {
  _id: string
  studentId: string
  name: string
  course: string
  branch: string
  fee: number
}

export type StudentForm = {
  studentId: string
  name: string
  course: string
  branch: string
  fee: string
}

export const initialStudentForm: StudentForm = {
  studentId: '',
  name: '',
  course: '',
  branch: '',
  fee: ''
}
