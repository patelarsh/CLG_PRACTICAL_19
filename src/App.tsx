import { useState } from 'react'
import AuthScreen from './features/auth/AuthScreen'
import { useAuth } from './features/auth/useAuth'
import StudentDashboard from './features/students/StudentDashboard'
import { useStudents } from './features/students/useStudents'

function App() {
  const [statusMessage, setStatusMessage] = useState('')
  const auth = useAuth(setStatusMessage)
  const students = useStudents(auth.isAuthenticated, setStatusMessage)

  const handleSignOut = () => {
    auth.signOut()
    students.clearStudentsForSignOut()
  }

  if (!auth.isAuthenticated) {
    return (
      <AuthScreen
        authMode={auth.authMode}
        onAuthModeChange={auth.setAuthMode}
        signupName={auth.signupName}
        setSignupName={auth.setSignupName}
        signupEmail={auth.signupEmail}
        setSignupEmail={auth.setSignupEmail}
        signupContact={auth.signupContact}
        setSignupContact={auth.setSignupContact}
        signupPassword={auth.signupPassword}
        setSignupPassword={auth.setSignupPassword}
        signinEmail={auth.signinEmail}
        setSigninEmail={auth.setSigninEmail}
        signinPassword={auth.signinPassword}
        setSigninPassword={auth.setSigninPassword}
        onSignUp={auth.handleSignUp}
        onSignIn={auth.handleSignIn}
        statusMessage={statusMessage}
      />
    )
  }

  return (
    <StudentDashboard
      currentUserName={auth.currentUser?.name ?? 'User'}
      onLoadStudents={students.fetchStudents}
      onSignOut={handleSignOut}
      editingStudentId={students.editingStudentId}
      studentForm={students.studentForm}
      setStudentForm={students.setStudentForm}
      onSaveStudent={students.handleSaveStudent}
      onClearStudentForm={students.resetStudentForm}
      students={students.students}
      isLoadingStudents={students.isLoadingStudents}
      onEditStudent={students.handleEditStudent}
      onDeleteStudent={students.handleDeleteStudent}
      statusMessage={statusMessage}
    />
  )
}

export default App
