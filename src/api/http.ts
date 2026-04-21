export async function parseApiResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json()) as T & { message?: string }
  if (!response.ok) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}
