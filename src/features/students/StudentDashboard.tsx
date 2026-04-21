import Card from '../../shared/ui/Card'
import type { Student, StudentForm } from '../../types/models'
import type { FormEvent } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import StudentFormSection from './components/StudentFormSection'
import StudentTableSection from './components/StudentTableSection'

type StudentDashboardProps = {
  currentUserName: string
  onLoadStudents: () => Promise<void>
  onSignOut: () => void
  editingStudentId: string | null
  studentForm: StudentForm
  setStudentForm: Dispatch<SetStateAction<StudentForm>>
  onSaveStudent: (event: FormEvent<HTMLFormElement>) => Promise<void>
  onClearStudentForm: () => void
  students: Student[]
  isLoadingStudents: boolean
  onEditStudent: (student: Student) => void
  onDeleteStudent: (studentId: string) => Promise<void>
  statusMessage: string
}

function StudentDashboard({
  currentUserName,
  onLoadStudents,
  onSignOut,
  editingStudentId,
  studentForm,
  setStudentForm,
  onSaveStudent,
  onClearStudentForm,
  students,
  isLoadingStudents,
  onEditStudent,
  onDeleteStudent,
  statusMessage
}: StudentDashboardProps) {
  return (
    <main className="page">
      <Card className="header-row">
        <div>
          <p className="eyebrow">Main Page</p>
          <h2>Welcome, {currentUserName}</h2>
          <p>Manage student records with MongoDB CRUD operations.</p>
        </div>
        <div className="button-row">
          <button type="button" onClick={() => void onLoadStudents()}>
            Load Students
          </button>
          <button type="button" onClick={onSignOut}>Logout</button>
        </div>
      </Card>

      <StudentFormSection
        editingStudentId={editingStudentId}
        studentForm={studentForm}
        setStudentForm={setStudentForm}
        onSubmit={onSaveStudent}
        onClear={onClearStudentForm}
      />

      <StudentTableSection
        students={students}
        isLoadingStudents={isLoadingStudents}
        onEdit={onEditStudent}
        onDelete={onDeleteStudent}
      />

      <p className="status">{statusMessage}</p>
    </main>
  )
}

export default StudentDashboard
