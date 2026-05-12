export interface User {
  id: string
  email: string
  displayName: string
}

/** Phase 1 stub: always returns null. Phase 2 will implement real auth. */
export async function getCurrentUser(): Promise<User | null> {
  return null
}
