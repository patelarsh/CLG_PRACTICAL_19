import type { FormEvent } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { StudentForm } from '../../../types/models'
import Card from '../../../shared/ui/Card'

type StudentFormSectionProps = {
  editingStudentId: string | null
  studentForm: StudentForm
  setStudentForm: Dispatch<SetStateAction<StudentForm>>
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  onClear: () => void
}

function StudentFormSection({
  editingStudentId,
  studentForm,
  setStudentForm,
  onSubmit,
  onClear
}: StudentFormSectionProps) {
  return (
    <Card>
      <h3>{editingStudentId ? 'Update Student' : 'Register Student'}</h3>
      <form className="form-grid two-col" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Student ID"
          value={studentForm.studentId}
          onChange={(event) => setStudentForm((prev) => ({ ...prev, studentId: event.target.value }))}
          required
        />
        <input
          type="text"
          placeholder="Student Name"
          value={studentForm.name}
          onChange={(event) => setStudentForm((prev) => ({ ...prev, name: event.target.value }))}
          required
        />
        <input
          type="text"
          placeholder="Course"
          value={studentForm.course}
          onChange={(event) => setStudentForm((prev) => ({ ...prev, course: event.target.value }))}
          required
        />
        <input
          type="text"
          placeholder="Branch"
          value={studentForm.branch}
          onChange={(event) => setStudentForm((prev) => ({ ...prev, branch: event.target.value }))}
          required
        />
        <input
          type="number"
          placeholder="Fee"
          value={studentForm.fee}
          onChange={(event) => setStudentForm((prev) => ({ ...prev, fee: event.target.value }))}
          required
        />
        <div className="button-row">
          <button type="submit">{editingStudentId ? 'Update' : 'Save'}</button>
          <button type="button" onClick={onClear}>Clear</button>
        </div>
      </form>
    </Card>
  )
}

export default StudentFormSection
