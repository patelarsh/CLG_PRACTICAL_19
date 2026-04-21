import { useState } from 'react'
import type { FormEvent } from 'react'
import type { User } from '../../types/models'
import { signIn, signUp } from '../../api/authApi'

type UseAuthResult = {
  authMode: 'signup' | 'signin'
  setAuthMode: (mode: 'signup' | 'signin') => void
  currentUser: User | null
  isAuthenticated: boolean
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
  handleSignUp: (event: FormEvent<HTMLFormElement>) => Promise<void>
  handleSignIn: (event: FormEvent<HTMLFormElement>) => Promise<void>
  signOut: () => void
}

export function useAuth(setStatusMessage: (message: string) => void): UseAuthResult {
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup')
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupContact, setSignupContact] = useState('')
  const [signupPassword, setSignupPassword] = useState('')

  const [signinEmail, setSigninEmail] = useState('')
  const [signinPassword, setSigninPassword] = useState('')

  const handleSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      await signUp({
        name: signupName,
        email: signupEmail,
        contactNumber: signupContact,
        password: signupPassword
      })

      setStatusMessage('Registration successful. Please sign in now.')
      setAuthMode('signin')
      setSigninEmail(signupEmail)
      setSignupName('')
      setSignupEmail('')
      setSignupContact('')
      setSignupPassword('')
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Sign-up failed.')
    }
  }

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const payload = await signIn({
        email: signinEmail,
        password: signinPassword
      })

      setCurrentUser(payload.user)
      setSigninPassword('')
      setStatusMessage(`Welcome ${payload.user.name}. Login successful.`)
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Sign-in failed.')
    }
  }

  const signOut = () => {
    setCurrentUser(null)
    setStatusMessage('Signed out successfully.')
  }

  return {
    authMode,
    setAuthMode,
    currentUser,
    isAuthenticated: currentUser !== null,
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
    handleSignUp,
    handleSignIn,
    signOut
  }
}
