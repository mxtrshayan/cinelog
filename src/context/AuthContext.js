import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function isAllowedUser(user) {
  if (!user) return false

  const usesGoogle = user.providerData.some(
    (provider) => provider.providerId === 'google.com',
  )

  return usesGoogle || user.emailVerified
}
