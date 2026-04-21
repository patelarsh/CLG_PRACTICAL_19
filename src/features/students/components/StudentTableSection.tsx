import type { Student } from '../../../types/models'
import Card from '../../../shared/ui/Card'

type StudentTableSectionProps = {
  students: Student[]
  isLoadingStudents: boolean
  onEdit: (student: Student) => void
  onDelete: (studentId: string) => Promise<void>
}

function StudentTableSection({
  students,
  isLoadingStudents,
  onEdit,
  onDelete
}: StudentTableSectionProps) {
  return (
    <Card>
      <h3>Student Table</h3>
      {isLoadingStudents ? (
        <p>Loading student data...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Branch</th>
              <th>Fee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={6}>No student records found. Click Load Students.</td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student._id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>{student.branch}</td>
                  <td>{student.fee}</td>
                  <td>
                    <div className="button-row compact">
                      <button type="button" onClick={() => onEdit(student)}>Edit</button>
                      <button type="button" onClick={() => void onDelete(student._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </Card>
  )
}

export default StudentTableSection
