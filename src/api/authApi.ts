import { API_BASE_URL } from '../config/api'
import { parseApiResponse } from './http'
import type { User } from '../types/models'

type SignUpPayload = {
  name: string
  email: string
  contactNumber: string
  password: string
}

type SignInPayload = {
  email: string
  password: string
}

type AuthResponse = {
  success: boolean
  message: string
  user: User
}

export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  return parseApiResponse<AuthResponse>(response)
}

export async function signIn(payload: SignInPayload): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  return parseApiResponse<AuthResponse>(response)
}
