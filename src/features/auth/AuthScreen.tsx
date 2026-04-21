import type { FormEvent } from 'react'
import Card from '../../shared/ui/Card'

type AuthScreenProps = {
  authMode: 'signup' | 'signin'
  onAuthModeChange: (mode: 'signup' | 'signin') => void
  signupName: string
  setSignupName: (value: string) => void
  signupEmail: string
  setSignupEmail: (value: string) => void
  signupContact: string
  setSignupContact: (value: string) => void
  signupPassword: string
  setSignupPassword: (value: string) => void
  signinEmail: string
  setSigninEmail: (value: string) => void
  signinPassword: string
  setSigninPassword: (value: string) => void
  onSignUp: (event: FormEvent<HTMLFormElement>) => Promise<void>
  onSignIn: (event: FormEvent<HTMLFormElement>) => Promise<void>
  statusMessage: string
}

function AuthScreen({
  authMode,
  onAuthModeChange,
  signupName,
  setSignupName,
  signupEmail,
  setSignupEmail,
  signupContact,
  setSignupContact,
  signupPassword,
  setSignupPassword,
  signinEmail,
  setSigninEmail,
  signinPassword,
  setSigninPassword,
  onSignUp,
  onSignIn,
  statusMessage
}: AuthScreenProps) {
  return (
    <main className="page">
      <Card className="hero">
        <p className="eyebrow">Student Information Management</p>
        <h1>Project Login</h1>
        <p>Register and sign in to access student records and CRUD operations.</p>
      </Card>

      <Card className="auth-controls">
        <div className="button-row">
          <button type="button" onClick={() => onAuthModeChange('signup')} className={authMode === 'signup' ? 'active' : ''}>
            Sign-Up
          </button>
          <button type="button" onClick={() => onAuthModeChange('signin')} className={authMode === 'signin' ? 'active' : ''}>
            Sign-In
          </button>
        </div>

        {authMode === 'signup' && (
          <form className="form-grid" onSubmit={onSignUp}>
            <input type="text" placeholder="Name" value={signupName} onChange={(event) => setSignupName(event.target.value)} required />
            <input type="email" placeholder="Email" value={signupEmail} onChange={(event) => setSignupEmail(event.target.value)} required />
            <input type="text" placeholder="Contact Number" value={signupContact} onChange={(event) => setSignupContact(event.target.value)} required />
            <input type="password" placeholder="Password" value={signupPassword} onChange={(event) => setSignupPassword(event.target.value)} required />
            <button type="submit">Register User</button>
          </form>
        )}

        {authMode === 'signin' && (
          <form className="form-grid" onSubmit={onSignIn}>
            <input type="email" placeholder="Email" value={signinEmail} onChange={(event) => setSigninEmail(event.target.value)} required />
            <input type="password" placeholder="Password" value={signinPassword} onChange={(event) => setSigninPassword(event.target.value)} required />
            <button type="submit">Login</button>
          </form>
        )}

        <p className="status">{statusMessage}</p>
      </Card>
    </main>
  )
}

export default AuthScreen
